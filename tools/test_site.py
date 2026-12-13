"""Regression checks for the published Yesenin essay. Run from the repo root."""
from collections import Counter
from html.parser import HTMLParser
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest

import build


ROOT = Path(__file__).resolve().parents[1]
SLUG = "yesenin-grubym-daetsya-radost"
POEM = ROOT / "poems" / SLUG


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = Counter()
        self.links = set()
        self.classes = Counter()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids[attrs["id"]] += 1
        if attrs.get("href", "").startswith("#"):
            self.links.add(attrs["href"][1:])
        self.classes.update(attrs.get("class", "").split())


class EditionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page = Page()
        cls.page.feed((ROOT / "docs/index.html").read_text(encoding="utf-8"))
        js = (ROOT / f"docs/data/{SLUG}.js").read_text(encoding="utf-8")
        cls.stanzas = json.loads(js.removeprefix("window.POEM = ").rstrip(";\n"))["stanzas"]

    def test_reproducible(self):
        with TemporaryDirectory() as directory:
            subprocess.run([sys.executable, ROOT / "tools/build.py", POEM],
                           cwd=directory, check=True)
            for path in ["docs/index.html", f"docs/data/{SLUG}.js"]:
                self.assertEqual((Path(directory) / path).read_bytes(), (ROOT / path).read_bytes(), path)

    def test_fragments(self):
        self.assertFalse(self.page.links - self.page.ids.keys())
        self.assertFalse([key for key, count in self.page.ids.items() if count != 1])
        for key in ["1", "2", "3", "4", "5", "6", "7", "original", "how", "english", "assessment"]:
            self.assertIn(key, self.page.ids)
        for s in self.stanzas:
            for name in ("original", "english", "drafts", "ledger"):
                self.assertIn(f"{name}-s{s['n']}", self.page.ids)
            for attempt in s["attempts"]:
                self.assertIn(f"draft-s{s['n']}-{attempt['n']}", self.page.ids)
            for feature in s["features"]:
                self.assertIn(feature["id"], self.page.ids)

    def test_full_record(self):
        for name, key in (("draft", "attempts"), ("feature", "features"), ("choice", "choices")):
            self.assertEqual(self.page.classes[name], sum(len(s[key]) for s in self.stanzas))
        for side, filename in [("ru", "original.ru.txt"), ("en", "translation.en.txt")]:
            expected = build.stanzas_of(POEM / filename)
            for s in self.stanzas:
                self.assertEqual(["".join(run["t"] for run in line) for line in s[side]],
                                 expected[s["n"] - 1])

    def test_selected_phrases(self):
        for n, key, ru, en in [
            (3, "s3-pants", ["штаны"], ["The shirt off his back"]),
            (3, "s3-retort", ["Иль"], ["or not?"]),
            (5, "s5-loose-rhyme", ["сух", "носу"], ["dry", "nose"]),
            (7, "s7-already", ["уж"], []),
        ]:
            for side, expected in (("ru", ru), ("en", en)):
                phrases = ["".join(r["t"] for r in line if key in r.get("f", []))
                           for line in self.stanzas[n - 1][side]]
                self.assertEqual(list(filter(None, phrases)), expected, key)

    def test_ambiguous_or_stale_anchors(self):
        self.assertEqual(list(build.explicit_anchors([[1, "Я", 2]], ["Я … Я"])), [(0, 4, 5)])
        for bad in ([[2, "Я", 1]], [[1, "я", 1]], [[1, "Я", 3]], [[1, "", 1]]):
            with self.assertRaises(ValueError):
                list(build.explicit_anchors(bad, ["Я … Я"]))
