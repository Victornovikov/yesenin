"""Check the tags that crawlers can read without rendering the page."""
from html.parser import HTMLParser
from pathlib import Path
import unittest

from edition import read_yaml
from metadata import metadata


ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
ORIGIN = "https://" + (DOCS / "CNAME").read_text(encoding="utf-8").strip()


class Head(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.tags = {}
        self.feed(html.split("</head>")[0])

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "link" and attrs.get("rel") == "canonical":
            name, value = "canonical", attrs["href"]
        elif tag == "meta" and "content" in attrs:
            name, value = attrs.get("property", attrs.get("name")), attrs["content"]
        else:
            return
        if name in self.tags:
            raise ValueError(f"duplicate metadata: {name}")
        self.tags[name] = value


class MetadataTests(unittest.TestCase):
    def test_static_sharing_tags(self):
        cycle = read_yaml(ROOT / "collection.yaml")
        tags = {}
        for path in ["", "poems", *cycle["poems"]]:
            with self.subTest(path=path):
                html = (DOCS / path / "index.html").read_text(encoding="utf-8")
                page = tags[path] = Head(html).tags
                poem = path in cycle["poems"]
                self.assertEqual(page["canonical"], ORIGIN + (f"/{path}/" if poem else "/"))
                self.assertEqual(page["og:url"], page["canonical"])
                self.assertEqual(page["og:type"], "article" if poem else "website")
                self.assertEqual(page["og:site_name"], "Yesenin in English")
                self.assertEqual(page["og:description"], page["description"])
                self.assertTrue(page["description"] and page["author"])
                self.assertEqual(page["twitter:card"], "summary_large_image")
                for key in ["title", "description", "image", "image:alt"]:
                    self.assertTrue(page["og:" + key])
                    self.assertEqual(page["twitter:" + key], page["og:" + key])
                self.assertEqual(page["og:image"], ORIGIN + "/images/theatrical-stage.jpg")
                self.assertEqual(page["og:image:type"], "image/jpeg")
                self.assertEqual((page["og:image:width"], page["og:image:height"]), ("1376", "768"))
                self.assertTrue((DOCS / "images/theatrical-stage.jpg").is_file())
                self.assertEqual(html.count("www.googletagmanager.com/gtag/js"), 1)
                self.assertEqual(html.count("gtag('config'"), 1)
                self.assertIn(f"location.origin === '{ORIGIN}'", html)
        self.assertEqual(tags[""], tags["poems"])
        for key in ("og:title", "description"):
            self.assertEqual(len({t[key] for t in tags.values()}), len(cycle["poems"]) + 1)

    def test_escaped_metadata(self):
        title, description = 'First & "last"', 'Line <1922> and "quoted words"'
        tags = Head(metadata(title, description)).tags
        self.assertEqual(tags["og:title"], title)
        self.assertEqual(tags["description"], description)
