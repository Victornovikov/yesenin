"""Read the editorial sources once and assemble the existing publication formats."""
from dataclasses import dataclass
from pathlib import Path
import re

import yaml


class SourceLoader(yaml.SafeLoader):
    """An accidental duplicate key must never silently erase an editorial record."""

    def construct_mapping(self, node, deep=False):
        mapping = super().construct_mapping(node, deep)
        if len(mapping) != len(node.value):
            raise ValueError(f"duplicate YAML key in mapping at {node.start_mark}")
        return mapping


def read_yaml(path):
    with path.open(encoding="utf-8") as stream:
        return yaml.load(stream, Loader=SourceLoader)


def stanzas_of(path):
    text = path.read_text(encoding="utf-8").strip()
    return [block.split("\n") for block in re.split(r"\n\s*\n", text)]


def read_texts(files, date):
    texts = {k: stanzas_of(files[k]) for k in
             ("original", "translation", "gloss", "original_marked", "translation_marked")}
    count = len(texts["gloss"])
    for key, blocks in texts.items():
        if key in ("original", "translation") and date and blocks[-1] == [str(date)]:
            blocks.pop()
        if len(blocks) != count:
            raise ValueError(f"{files[key]}: expected {count} stanzas, found {len(blocks)}")
        for n, lines in enumerate(blocks, 1):
            if len(lines) != 4 or not all(line.strip() for line in lines):
                raise ValueError(f"{files[key]} stanza {n}: expected four nonempty lines")
    return texts


class Commentary:
    """Only headings ending in {#key} supply copy. Unkeyed sections are private notes."""

    def __init__(self):
        self.blocks = {}
        self.unused = set()

    def read(self, path):
        text = path.read_text(encoding="utf-8")
        for section in re.split(r"^#{1,6} +", text, flags=re.M):
            title, _, body = section.partition("\n")
            match = re.search(r" \{#([a-z0-9-]+)\}$", title)
            if not match:
                continue
            key = match[1]
            if key in self.blocks or not body.strip():
                raise ValueError(f"{path}: duplicate or empty Markdown block {key}")
            self.blocks[key] = body.strip()
            self.unused.add(key)
        return text

    def get(self, key):
        if key not in self.blocks:
            raise ValueError(f"missing Markdown block {{#{key}}}")
        self.unused.discard(key)
        return self.blocks[key]

    def resolve(self, value):
        if isinstance(value, dict):
            return {k: self.resolve(v) for k, v in value.items()}
        if isinstance(value, list):
            return [self.resolve(v) for v in value]
        if isinstance(value, str) and value.startswith("@"):
            # A literal YAML block can preserve a historical trailing newline.
            key, newline, rest = value[1:].partition("\n")
            if rest:
                raise ValueError(f"unexpected text after Markdown reference @{key}")
            return self.get(key) + newline
        return value


def excerpt(ru, gl, en):
    """Readable preview only. The complete texts own the wording and scansion."""
    def beats(line):
        return re.sub(r"\[([^]]+)\]\{[a-z]+\}", r"\1", line)

    rows = ["<!-- generated verse -->", "| Russian | Literal English | English verse |",
            "| --- | --- | --- |"]
    for a, b, c in zip(ru, gl, en, strict=True):
        rows.append(f"| {beats(a)} | {b} | {beats(c)} |")
    return "\n".join([*rows, "<!-- end generated verse -->"])


@dataclass
class Edition:
    meta: dict
    texts: dict
    ledger: dict
    essay: dict
    notes: dict
    book: dict
    updates: dict


def add_pairs(source, offset, book, notes):
    for key, pair in source.items():
        a, b = pair["lines"]
        if not isinstance(key, str) or key in book["pairs"] or "ru" not in pair or not 1 <= a < b <= 4:
            raise ValueError(f"duplicate or invalid rhyme pair {key}")
        lines = [offset + a, offset + b]
        result = {"lines": lines}
        for lang in ("ru", "en"):
            if lang not in pair:
                continue
            result[lang] = pair[lang]["style"]
            if result[lang] not in ("solid", "dotted"):
                raise ValueError(f"invalid rhyme style for {key}")
            for line, word in zip(lines, pair[lang]["words"], strict=True):
                if line in notes["sound"][lang]:
                    raise ValueError(f"duplicate rhyme endpoint {lang} {line}")
                notes["sound"][lang][line] = word
        result["note"] = pair["note"]
        book["pairs"][key] = result


def add_stanza(edition, stanza, prose):
    """Split publication notes from the historical record without modifying either text."""
    n = stanza["stanza"]
    offset = 4 * (n - 1)
    original = edition.texts["original"][n - 1]
    final = edition.texts["translation"][n - 1]
    marked = edition.texts["original_marked"][n - 1]
    book, notes, essay = edition.book, edition.notes, edition.essay
    for feat in stanza["features"]:
        key = feat["id"]
        if not key.startswith(f"s{n}-") or key in book["evidence"]:
            raise ValueError(f"misplaced or duplicate feature {key}")
        book["evidence"][key] = {"lines": feat.pop("lines"), "note": prose.get(key)}
    for kind, letter in (("drafts", "d"), ("choices", "c")):
        comments = []
        for i, item in enumerate(stanza[kind], 1):
            key = item.pop("id")
            if key != f"s{n}-{letter}{i}":
                raise ValueError(f"expected s{n}-{letter}{i}, got {key}")
            comments.append(prose.get(key))
            if kind == "drafts":
                if "compare" in item:
                    if i == 1:
                        raise ValueError(f"{key} has no preceding draft")
                    notes["comparisons"].setdefault(n, {})[i] = item.pop("compare")
                if "review" in item:
                    notes["reviews"].setdefault(n, {})[i] = item.pop("review")
                stanza[kind][i - 1] = {"n": i, **item}
        book[kind].append(comments)

    edition.ledger["stanzas"].append(dict(
        n=n, role=stanza["role"], ru="\n".join(original) + "\n", final="\n".join(final) + "\n",
        features=stanza["features"], choices=stanza["choices"], attempts=stanza["drafts"]))
    essay["passages"].append(stanza["passage"])
    notes["joint"].append(stanza["joint"])
    add_pairs(stanza["pairs"], offset, book, notes)
    links = []
    for j, (line, verse) in enumerate(zip(stanza["lines"], marked, strict=True), 1):
        essay["pronunciation"].append(line["pronunciation"])
        links.append(line["gloss_links"])
        threads = line.get("threads", [])
        if [t["id"] for t in threads] != re.findall(r"\]\{([a-z]+)\}", verse):
            raise ValueError(f"stanza {n} line {j}: threads differ from marked Russian")
        if threads:
            notes["gloss"][offset + j] = [t["gloss"] for t in threads]
            for thread in threads:
                essay["threads"][thread["id"]].append(thread["note"])
    essay["gloss_links"].append(links)


def resolve_cues(book, stanzas, texts):
    """Collect exact word alignments once. The camera chooses their order and timing."""
    alignments, examples = {}, {}
    for i, stanza in enumerate(stanzas):
        for key, example in stanza.get("examples", {}).items():
            if key in examples:
                raise ValueError(f"duplicate example {key}")
            examples[key] = example
        for j, line in enumerate(stanza["lines"]):
            for name, phrases in line.get("alignments", {}).items():
                key = f"s{i + 1}.l{j + 1}.{name}"
                if not isinstance(phrases, list) or not 1 <= len(phrases) <= 3 or not any(phrases):
                    raise ValueError(f"invalid alignment {key}")
                for phrase, side in zip(phrases, ("original", "gloss", "translation")):
                    if "|" in phrase or phrase not in texts[side][i][j]:
                        raise ValueError(f"{key}: missing {side} phrase {phrase!r}")
                alignments[key] = f"{4 * i + j + 1}:" + "|".join(phrases)

    book["echo_words"] = [alignments[key] for key in book["echo_words"]]
    for scene in book["scenes"]:
        for shot in scene["shots"]:
            sound = shot.get("sound", "")
            if sound != "all" and not set(sound.split()) <= book["pairs"].keys():
                raise ValueError(f"{shot['id']}: unknown rhyme pair in {sound!r}")
            try:
                if "focus" in shot:
                    shot["focus"] = [alignments[key] for key in shot["focus"]]
                for field in ("variant", "options"):
                    if field in shot:
                        shot[field] = examples[shot[field]]
            except KeyError as error:
                raise ValueError(f"{shot['id']}: unknown alignment or example {error}") from error


def load(folder, refresh_excerpts=False):
    folder = Path(folder)
    meta = read_yaml(folder / "poem.yaml")
    files = {k: folder / v for k, v in meta["files"].items()}
    for path in files.values():
        if not path.is_file():
            raise ValueError(f"missing file {path}")
    texts = read_texts(files, meta.get("dated"))
    count = len(texts["gloss"])
    root = folder / "stanzas"
    expected = [root / f"{i:02d}" for i in range(1, count + 1)]
    if not expected or sorted(p for p in root.iterdir() if p.is_dir()) != expected:
        raise ValueError(f"{root}: expected one numbered folder per stanza (01–{count:02d})")
    prose = Commentary()
    prose.read(files["commentary"])
    updates = {}
    for i, directory in enumerate(expected):
        path = directory / "stanza.md"
        text = prose.read(path)
        preview = excerpt(texts["original_marked"][i], texts["gloss"][i], texts["translation_marked"][i])
        revised, matches = re.subn(r"<!-- generated verse -->.*?<!-- end generated verse -->",
                                   lambda _: preview, text, flags=re.S)
        if matches != 1:
            raise ValueError(f"{path}: expected one generated verse table")
        if revised != text:
            if not refresh_excerpts:
                raise ValueError(f"{path}: stale verse table, run build.py with --refresh-excerpts")
            updates[path] = revised

    ledger = prose.resolve(read_yaml(files["record"]))
    if ledger["poem"] != meta["slug"] or "stanzas" in ledger:
        raise ValueError("invalid poem-wide translation record")
    ledger["stanzas"] = []
    essay = prose.resolve(read_yaml(files["essay"]))
    essay.update(pronunciation=[], gloss_links=[], passages=[],
                 threads={t["id"]: [] for t in ledger["threads"]})
    book = prose.resolve(read_yaml(files["screenplay"]))
    book.update(pairs={}, drafts=[], choices=[], evidence={})
    notes = dict(sound={"ru": {}, "en": {}}, gloss={}, joint=[], comparisons={}, reviews={})
    edition = Edition(meta, texts, ledger, essay, notes, book, updates)
    stanzas = [prose.resolve(read_yaml(directory / "data.yaml")) for directory in expected]
    for i, stanza in enumerate(stanzas):
        if stanza["stanza"] != i + 1:
            raise ValueError(f"{expected[i]}: expected stanza {i + 1}")
        add_stanza(edition, stanza, prose)
    resolve_cues(book, stanzas, texts)
    if prose.unused:
        raise ValueError(f"unreferenced Markdown blocks: {sorted(prose.unused)}")
    # Odd and even rhymes interleave. Publish endpoints in poem order.
    for lang, words in notes["sound"].items():
        notes["sound"][lang] = dict(sorted(words.items()))
    return edition


class LedgerDumper(yaml.SafeDumper):
    """Keep verse line breaks and short lists readable in the public export."""

    def increase_indent(self, flow=False, indentless=False):
        return super().increase_indent(flow, indentless=False)

    def represent_dict(self, value):
        return self.represent_mapping("tag:yaml.org,2002:map", value, flow_style=False)

    def represent_str(self, value):
        return self.represent_scalar("tag:yaml.org,2002:str", value,
                                     style="|" if "\n" in value else "'" if value.isdecimal() else None)


LedgerDumper.add_representer(dict, LedgerDumper.represent_dict)
LedgerDumper.add_representer(str, LedgerDumper.represent_str)


def export_ledger(ledger):
    header = ("# Generated by tools/build.py for the published Drafts and decisions link.\n"
              "# Edit translation.yaml and stanzas/NN/{stanza.md,data.yaml} instead.\n")
    return header + yaml.dump(ledger, Dumper=LedgerDumper, allow_unicode=True, width=105,
                              sort_keys=False, default_flow_style=None)
