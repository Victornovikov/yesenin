"""Checks for the cycle and for publishing the Russian text ahead of the translation."""
from html import unescape
from pathlib import Path
import re
from shutil import copytree
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest

import collection
import edition


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "collection.yaml"


class CollectionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.cycle, cls.poems = collection.read_collection(MANIFEST)

    def test_cycle_order_and_status(self):
        self.assertEqual([p["title_ru"] for p in self.poems], [
            "Я обманывать себя не стану…", "Да! Теперь решено. Без возврата…",
            "Снова пьют здесь, дерутся и плачут…", "Грубым дается радость…", "Эта улица мне знакома…",
        ])
        self.assertEqual(self.poems[3]["slug"], self.cycle["legacy_reader"])
        for path, base in [("docs/index.html", "./"), ("docs/poems/index.html", "../")]:
            index = (ROOT / path).read_text(encoding="utf-8")
            self.assertNotIn("WIP", index)
            self.assertIn(f'<h1>{self.cycle["title_en"]}</h1>', index)
            links = re.findall(r'<li><a href="([^"]+)">(.*?)</a></li>', index)
            for meta, (href, text) in zip(self.poems, links, strict=True):
                self.assertEqual(href, f'{base}{meta["slug"]}/')
                self.assertIn(meta["title_ru"], text)
                self.assertIn("Russian only" if meta["status"] == "wip" else "Translation &amp; analysis", text)

    def test_old_bookmarks_without_scripts(self):
        slug = self.cycle["legacy_reader"]
        home = (ROOT / "docs/index.html").read_text(encoding="utf-8")
        reader = (ROOT / "docs" / slug / "index.html").read_text(encoding="utf-8")
        old = set(re.findall(r' id="([^"]+)"', reader))
        links = dict(re.findall(r'<a hidden id="([^"]+)" href="([^"]+)"', home))
        self.assertEqual(set(links), old)
        self.assertEqual(links["reading"], slug + "/#original")
        for href in links.values():
            path, key = href.split("#")
            self.assertEqual(path, slug + "/")
            self.assertIn(key, old)
        self.assertEqual(len(re.findall(r' id="([^"]+)"', home)), len(set(re.findall(r' id="([^"]+)"', home))))

    def test_static_publication(self):
        with TemporaryDirectory() as directory:
            subprocess.run([sys.executable, ROOT / "tools/build.py", MANIFEST],
                           cwd=directory, check=True, capture_output=True)
            docs = Path(directory) / "docs"
            for page in ("index.html", "poems/index.html"):
                self.assertEqual((docs / page).read_bytes(), (ROOT / "docs" / page).read_bytes())
            for meta, count in zip(self.poems, (7, 7, 8, 7, 9), strict=True):
                if meta["status"] != "wip":
                    continue
                slug = meta["slug"]
                path = Path(slug) / "index.html"
                self.assertEqual((docs / path).read_bytes(), (ROOT / "docs" / path).read_bytes())
                page = (docs / path).read_text(encoding="utf-8")
                self.assertNotIn("<script", page.split("</head>")[1])
                self.assertNotIn("app.js", page)
                self.assertNotIn('href="#english"', page)
                self.assertNotIn("WIP", page)
                self.assertIn("Russian only", page)
                self.assertIn(meta["source"]["url"], page)
                self.assertFalse((docs / "data" / f"{slug}.js").exists())
                self.assertFalse((Path(directory) / "poems" / slug / "path.yaml").exists())
                stanzas = edition.stanzas_of(ROOT / "poems" / slug / "original.ru.txt")
                self.assertEqual([len(s) for s in stanzas], [4] * count)
                for n, lines in enumerate(stanzas, 1):
                    segment = page.split(f'id="original-s{n}">')[1].split("</p>")[0]
                    self.assertEqual([unescape(v) for v in re.findall(r"<span>(.*?)</span>", segment)], lines)

    def test_drafts_stay_out_of_wip(self):
        with TemporaryDirectory() as directory:
            source = ROOT / "poems" / self.poems[0]["slug"]
            folder = copytree(source, Path(directory) / source.name)
            (folder / "translation.en.txt").write_text("unfinished translation")
            (folder / "gloss.en.txt").write_text("unpublished gloss")
            page = collection.russian_page(folder, self.poems, 0)
            self.assertNotIn("unfinished translation", page)
            self.assertNotIn("unpublished gloss", page)
            (folder / "original.ru.txt").write_text("")
            with self.assertRaisesRegex(ValueError, "empty original"):
                collection.russian_page(folder, self.poems, 0)
