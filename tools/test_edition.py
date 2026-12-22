"""Editorial sources, including fields that never appear on the public page."""
from collections import Counter
from contextlib import redirect_stdout
import io
from pathlib import Path
from shutil import copytree
from tempfile import TemporaryDirectory
import unittest

import check
import edition


POEM = Path(__file__).resolve().parents[1] / "poems" / "yesenin-grubym-daetsya-radost"


class RecordTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = edition.load(POEM)

    def test_all_stanzas_and_full_export(self):
        ledger = self.source.ledger
        self.assertEqual(ledger, edition.read_yaml(POEM / "path.yaml"))
        stanzas = ledger["stanzas"]
        self.assertEqual([len(s["attempts"]) for s in stanzas], [4, 6, 3, 2, 5, 3, 5])
        self.assertEqual([len(s["choices"]) for s in stanzas], [4, 2, 3, 2, 3, 3, 5])
        features = [f for s in stanzas for f in s["features"]]
        self.assertEqual(Counter(f["state"] for f in features),
                         {"carried": 38, "changed": 15, "lost": 8, "moved": 2})
        self.assertEqual({f["id"] for f in features}, set(self.source.book["evidence"]))
        self.assertEqual(len(ledger["principles"]), 7)
        self.assertEqual(len(ledger["additions"]), 4)
        self.assertIn("kiddo", ledger["open"][0])

    def test_draft_history_and_public_explanations_are_distinct(self):
        # The verdict, earlier review, appendix and case study were written separately.
        versions = [self.source.ledger["stanzas"][1]["attempts"][1]["why"],
                    self.source.notes["reviews"][2][2],
                    self.source.book["drafts"][1][1],
                    self.source.book["appendix"][2]["blocks"][2]]
        self.assertEqual(len(set(versions)), 4)
        self.assertEqual(self.source.notes["comparisons"][2][6], [["Straight to"], ["Into"]])
        self.assertEqual(len(self.source.essay["scenes"]), 28)
        self.assertIn("stanza", self.source.essay["scenes"]["reversal"])

    def test_line_references_cross_stanzas_and_languages(self):
        shots = {shot["id"]: shot for scene in self.source.book["scenes"] for shot in scene["shots"]}
        self.assertEqual(shots["v16-1"]["focus"][:3],
                         ["4:не жаль|no one is a pity|sorry for", "5:Жаль|A-pity|Sorry for",
                          "6:Жалко|A-pity|Sorry for"])
        self.assertIn("8:привела|has-led|", shots["v05-1"]["focus"])
        self.assertIn("7:||has led me", shots["v05-1"]["focus"])
        self.assertEqual(self.source.book["pairs"]["2"]["lines"], [6, 8])
        self.assertEqual(self.source.notes["sound"]["ru"][8], "кабак")
        self.assertEqual(self.source.notes["sound"]["en"][8], "hole")


class EditingTests(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.folder = copytree(POEM, Path(tmp.name) / POEM.name)
        self.notes = self.folder / "stanzas/02/stanza.md"
        self.data = self.folder / "stanzas/02/data.yaml"
        self.camera = self.folder / "presentation/screenplay.yaml"

    def replace(self, path, before, after):
        text = path.read_text(encoding="utf-8")
        self.assertIn(before, text)
        path.write_text(text.replace(before, after, 1), encoding="utf-8")

    def test_commentary_edit_reaches_shot_without_touching_history(self):
        (self.folder / "path.yaml").unlink()  # Only the temporary export.
        self.replace(self.notes, "{#s2-reading-reversal}\n\n", "{#s2-reading-reversal}\n\nRevised note ")
        edited = edition.load(self.folder)
        shot = next(s for c in edited.book["scenes"] for s in c["shots"] if s["id"] == "v04-3")
        self.assertTrue(shot["copy"][0].startswith("Revised note"))
        self.assertEqual(edited.ledger, edition.read_yaml(POEM / "path.yaml"))

    def test_private_notes_and_broken_references(self):
        text = self.notes.read_text(encoding="utf-8")
        self.notes.write_text(text + "\n## Working notes\n\nUnpublished.\n", encoding="utf-8")
        self.assertNotIn("Unpublished.", str(edition.load(self.folder).book))
        for heading, message in [("{#s2-hinge}", "duplicate"), ("{#unused}", "unreferenced")]:
            self.notes.write_text(text + f"\n## Extra {heading}\n\nA note.\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, message):
                edition.load(self.folder)
        self.notes.write_text(text, encoding="utf-8")
        self.replace(self.camera, "@s2-reading-reversal", "@missing")
        with self.assertRaisesRegex(ValueError, "missing Markdown block"):
            edition.load(self.folder)

    def test_preview_can_be_refreshed_without_replacing_prose(self):
        original = self.notes.read_text(encoding="utf-8")
        self.replace(self.notes, "A-pity", "outdated")
        with self.assertRaisesRegex(ValueError, "stale verse table"):
            edition.load(self.folder)
        updated = edition.load(self.folder, refresh_excerpts=True)
        self.assertEqual(updated.updates, {self.notes: original})

    def test_rejects_invalid_references(self):
        for path, before, after, issue in [
            (self.data, "stanza: 2", "stanza: 2\nstanza: 3", "duplicate YAML key"),
            (self.data, "id: s2-d4", "id: s2-d3", "expected s2-d4"),
            (self.data, "id: pity", "id: joy", "threads differ"),
            (self.data, "little: [немного", "little: [нет", "missing original phrase"),
            (self.camera, "s2.l4.led", "s2.l4.unknown", "unknown alignment"),
        ]:
            with self.subTest(issue=issue):
                saved = path.read_bytes()
                self.replace(path, before, after)
                with self.assertRaisesRegex(ValueError, issue):
                    edition.load(self.folder)
                path.write_bytes(saved)

    def test_rejects_stale_rhyme_and_unlocked_final(self):
        self.replace(self.data, "[собак, кабак]", "[собак, трактир]")
        self.replace(self.data, "verdict: kept", "verdict: superseded")
        with redirect_stdout(io.StringIO()):
            errors = check.check(self.folder)
        self.assertIn("stanza 2: 0 kept attempts", errors)
        self.assertTrue(any("трактир" in error for error in errors))
