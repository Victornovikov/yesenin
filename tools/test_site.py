"""Regression checks for the published Yesenin essay. Run from the repo root."""
from collections import Counter
from html.parser import HTMLParser
from html import unescape
import json
from pathlib import Path
import re
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest

import edition
import verse


ROOT = Path(__file__).resolve().parents[1]
SLUG = "yesenin-grubym-daetsya-radost"
POEM = ROOT / "poems" / SLUG


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = Counter()
        self.links = set()
        self.classes = Counter()
        self.lines = {}
        self.active = None
        self.aliases = {}
        self.anchors = set()
        self.frames = {}

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids[attrs["id"]] += 1
        if "data-alias" in attrs:
            self.aliases[attrs["id"]] = attrs["data-alias"]
        self.anchors.update(attrs.get("data-f", "").split())
        if attrs.get("href", "").startswith("#"):
            self.links.add(attrs["href"][1:].split("?", 1)[0])
        self.classes.update(attrs.get("class", "").split())
        if "take" in attrs.get("class", "").split():
            self.frames[attrs["id"]] = (int(attrs["data-built"]), attrs["data-move"])
        if tag == "div" and attrs.get("class") in ("ru", "gl", "en"):
            self.active = attrs["class"]
            self.lines.setdefault(self.active, []).append("")

    def handle_data(self, value):
        if self.active:
            self.lines[self.active][-1] += value

    def handle_endtag(self, tag):
        if tag == "div":
            self.active = None


class EditionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page = Page()
        html = (ROOT / "docs" / SLUG / "index.html").read_text(encoding="utf-8")
        cls.page.feed(html)
        cls.edition = json.loads(re.search(r'id="edition-data">(.*?)</script>', html, re.S)[1])
        js = (ROOT / f"docs/data/{SLUG}.js").read_text(encoding="utf-8")
        data = json.loads(js.removeprefix("window.POEM = ").rstrip(";\n"))
        cls.stanzas = data["stanzas"]
        cls.date = str(data["meta"]["dated"])

    def test_reproducible(self):
        with TemporaryDirectory() as directory:
            subprocess.run([sys.executable, ROOT / "tools/build.py", POEM],
                           cwd=directory, check=True)
            for path in [f"docs/{SLUG}/index.html", f"docs/data/{SLUG}.js", f"poems/{SLUG}/path.yaml"]:
                self.assertEqual((Path(directory) / path).read_bytes(), (ROOT / path).read_bytes(), path)

    def test_fragments(self):
        self.assertFalse(self.page.links - self.page.ids.keys())
        self.assertFalse(set(self.page.aliases.values()) - self.page.ids.keys())
        self.assertFalse(set(self.page.aliases.values()) & self.page.aliases.keys())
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

    def test_continuous_readings_and_lenses(self):
        self.assertEqual(len(self.edition["acts"]), 7)
        self.assertEqual(self.page.classes["pair"], 28)
        self.assertEqual(self.page.classes["stanza-note"], 2 * len(self.stanzas))
        self.assertEqual(self.page.classes["trip"], 56)
        self.assertEqual(self.page.classes["marks"], 2)
        self.assertEqual(self.page.aliases["v23-4"], "combined")
        self.assertEqual(self.page.aliases["v01-2"], "opening")
        self.assertEqual(self.page.classes["study-draft"], 6)
        self.assertEqual(self.page.classes["appendix-page"], 10)
        self.assertTrue(self.page.anchors <= {f["id"] for s in self.stanzas for f in s["features"]})
        for s in self.stanzas:
            for lens in ["plain", "meaning-pity", "sound", "compare", "rus", "read"]:
                self.assertIn(f'{lens}-{s["n"]}', self.page.ids)

    def test_english_reveal_schedule(self):
        frames = self.page.frames
        self.assertEqual(len(frames), 58)
        self.assertEqual({move for _, move in frames.values()}, set("PIZHCB"))
        self.assertEqual({int(key[1:3]) for key in frames}, set(range(3, 23)))
        self.assertEqual(self.page.classes['map'], 0)
        self.assertEqual(self.page.classes['return-map'], 0)
        self.assertEqual(self.page.classes['earlier-verse'], 13)
        for old, new in {'v03-4': 'v03-3', 'v04-2': 'v04-3', 'v04-4': 'v04-3', 'v15-2': 'v15-1',
                         'v06-4': 'v07-1', 'v09-2': 'v09-1', 'v10-2': 'v10-3',
                         'v23-3': 'combined', 'v24-1': 'english', 'v24-2': 'english'}.items():
            self.assertEqual(self.page.aliases[old], new)
        self.assertEqual(list(frames)[list(frames).index('v04-1') + 1], 'v04-3')
        reveals = [[2, 2, 4], [6, 8, 8], [9, 10, 12], [13, 14, 16],
                   [18, 19, 20], [21, 22, 24], [25, 27, 28]]
        for i, expected in enumerate(reveals, 15):
            self.assertEqual([n for key, (n, _) in frames.items() if key.startswith(f'v{i}-')], expected)
        self.assertEqual(sorted(n for n, _ in frames.values()), [n for n, _ in frames.values()])
        self.assertEqual(self.page.classes["entering"], 28)
        for key in ["v04-3", "v16-1", "v23-4", "v24-1", "ax03", "d2-6", "w1-3", "s6-dialect"]:
            self.assertIn(key, self.page.ids)

    def test_rendered_text(self):
        # Both complete editions must preserve all three witnesses.
        for key, path in [("ru", "original.ru.txt"), ("gl", "gloss.en.txt"), ("en", "translation.en.txt")]:
            blocks = edition.stanzas_of(POEM / path)
            if blocks[-1] == [self.date]:
                blocks.pop()
            original = [line for stanza in blocks for line in stanza]
            self.assertEqual(self.page.lines[key][-2 * len(original):], original * 2)

    def test_gloss_links(self):
        for invalid in [{"missed": ["a"]}, {"dogs": ["missing"]}, {"dogs": ["a"], "dog": ["a"]}]:
            with self.assertRaises(ValueError):
                list(verse.gloss_runs("dogs", invalid, {"a"}))

    def test_whole_poem_and_record(self):
        for source, s in zip(self.stanzas, self.edition["stanzas"], strict=True):
            self.assertEqual(s["features"], source["features"])
            self.assertEqual(s["choices"], source["choices"])
            for attempt, original in zip(s["attempts"], source["attempts"], strict=True):
                self.assertEqual({k: attempt[k] for k in original}, original)
            for i, row in enumerate(s["rows"]):
                self.assertEqual(row["n"], 4 * (s["n"] - 1) + i + 1)
                self.assertNotRegex(row["gl"], r"<(em|strong)>")
                for key in ["ru", "gl", "en"]:
                    plain = unescape(re.sub(r"<[^>]*>", "", row[key]))
                    expected = (source["gloss"][i] if key == "gl"
                                else "".join(run["t"] for run in source[key][i]))
                    self.assertEqual(plain, expected)

    def test_combined_lenses(self):
        stanzas = self.edition["stanzas"]
        rows = [r for s in stanzas for r in s["rows"]]
        self.assertEqual(len(rows), 28)
        for r in rows[3:5]:
            for k in ["ru", "gl", "en"]:
                self.assertIn('data-thread="pity"', r[k])
        self.assertIn("<em><strong>жаль</strong></em>", rows[3]["ru"])
        for i in (17, 19):
            self.assertIn("<em>", rows[i]["ru"])
            self.assertNotIn("<em>", rows[i]["en"])
        self.assertEqual(rows[19]["en"].count("<strong>"), 2)
        self.assertEqual(stanzas[1]["attempts"][5]["compare"], [["Straight to"], ["Into"]])
        self.assertEqual(stanzas[4]["attempts"][4]["compare"], [["runny", "sunny"], ["drippy", "happy"]])

    def test_full_record(self):
        for name, key in (("draft", "attempts"), ("feature", "features"), ("choice", "choices")):
            self.assertEqual(self.page.classes[name], sum(len(s[key]) for s in self.stanzas))
        for side, filename in [("ru", "original.ru.txt"), ("en", "translation.en.txt")]:
            expected = edition.stanzas_of(POEM / filename)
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
        self.assertEqual(list(verse.explicit_anchors([[1, "Я", 2]], ["Я … Я"])), [(0, 4, 5)])
        for bad in ([[2, "Я", 1]], [[1, "я", 1]], [[1, "Я", 3]], [[1, "", 1]]):
            with self.assertRaises(ValueError):
                list(verse.explicit_anchors(bad, ["Я … Я"]))
