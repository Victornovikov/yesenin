#!/usr/bin/env python3
"""Compile a poem folder into the data file the site reads.

    python3 tools/build.py poems/yesenin-grubym-daetsya-radost

Reads the marked texts, the gloss, poem.yaml and path.yaml, and writes
docs/data/<slug>.js, which sets window.POEM. Requires PyYAML.

Each line of verse becomes a list of runs:
    t   text
    b   1 if the run is a syllable that carries a beat
    a   index, inside t, of the stressed vowel (beat runs only)
    th  thread id, if the run belongs to a meaning thread
    f   ids of the features anchored on this run
"""
import json
import pathlib
import re
import sys

import yaml

STRONG_VOWELS = "аеёиоуыэюяАЕЁИОУЫЭЮЯaeiouAEIOU"
WEAK_VOWELS = "yY"
SPLIT = re.compile(r"\s*(?:/|→|…|,)\s*")


def parse_marked(line):
    """Marked line -> list of [char, beat, accent, thread]."""
    out = []

    def walk(text, thread):
        i, beat, start = 0, False, None
        while i < len(text):
            if text.startswith("**", i):
                if beat:
                    mark_accent(out, start)
                else:
                    start = len(out)
                beat = not beat
                i += 2
            elif text[i] == "[":
                close = text.index("]", i)
                m = re.match(r"\{([a-z]+)\}", text[close + 1:])
                if not m:
                    raise ValueError(f"span without a thread tag: {text}")
                if beat:
                    raise ValueError(f"beat mark straddles a span: {text}")
                walk(text[i + 1:close], m.group(1))
                i = close + 1 + m.end()
            else:
                out.append([text[i], beat, False, thread])
                i += 1
        if beat:
            raise ValueError(f"unclosed beat mark: {text}")

    walk(line, None)
    return out


def mark_accent(chars, start):
    """Flag the stressed vowel of the beat syllable that begins at start."""
    for pool in (STRONG_VOWELS, WEAK_VOWELS):
        for c in chars[start:]:
            if c[0] in pool:
                c[2] = True
                return


def fragments(label):
    """'печаль / жаль' -> ['печаль', 'жаль']. Parenthesised notes are skipped."""
    if not label or label.strip().startswith("("):
        return []
    return [f.strip() for f in SPLIT.split(label) if f.strip()]


def find(fragment, text):
    """Whole-word matches of fragment in text. Single letters match case-sensitively."""
    flags = 0 if len(fragment) == 1 else re.IGNORECASE
    pattern = r"(?<!\w)" + re.escape(fragment) + r"(?!\w)"
    return [(m.start(), m.end()) for m in re.finditer(pattern, text, flags)]


def to_runs(chars, anchors):
    """Group characters that share beat, thread and feature set."""
    runs = []
    for i, (ch, beat, accent, thread) in enumerate(chars):
        feats = tuple(dict.fromkeys(fid for fid, a, b in anchors if a <= i < b))
        key = (beat, thread, feats)
        if runs and runs[-1]["key"] == key:
            run = runs[-1]
        else:
            run = {"key": key, "t": ""}
            if beat:
                run["b"] = 1
            if thread:
                run["th"] = thread
            if feats:
                run["f"] = list(feats)
            runs.append(run)
        if accent:
            run["a"] = len(run["t"])
        run["t"] += ch
    for run in runs:
        del run["key"]
    return runs


def stanzas_of(path):
    text = path.read_text(encoding="utf-8").strip()
    return [block.split("\n") for block in re.split(r"\n\s*\n", text)]


def build(folder):
    folder = pathlib.Path(folder)
    meta = yaml.safe_load((folder / "poem.yaml").read_text(encoding="utf-8"))
    path = yaml.safe_load((folder / "path.yaml").read_text(encoding="utf-8"))
    files = meta["files"]
    ru = stanzas_of(folder / files["original_marked"])
    en = stanzas_of(folder / files["translation_marked"])
    gloss = stanzas_of(folder / files["gloss"])

    unanchored = []
    stanzas = []
    for s in path["stanzas"]:
        n = s["n"]
        sides = {}
        for side, marked in (("ru", ru[n - 1]), ("en", en[n - 1])):
            lines = [parse_marked(line) for line in marked]
            plain = ["".join(c[0] for c in line) for line in lines]
            per_line = [[] for _ in lines]
            for f in s["features"]:
                hit = False
                for frag in fragments(f.get(side)):
                    for li, text in enumerate(plain):
                        for a, b in find(frag, text):
                            per_line[li].append((f["id"], a, b))
                            hit = True
                if not hit:
                    unanchored.append(f"{f['id']} ({side})")
            sides[side] = [to_runs(line, anchors) for line, anchors in zip(lines, per_line)]
        stanzas.append({
            "n": n,
            "role": s["role"],
            "ru": sides["ru"],
            "en": sides["en"],
            "gloss": gloss[n - 1],
            "features": s["features"],
            "choices": s.get("choices", []),
            "attempts": s["attempts"],
        })

    data = {
        "meta": {k: meta[k] for k in ("slug", "title_ru", "title_en", "author", "author_ru", "dated", "translation")},
        "states": path["states"],
        "threads": path["threads"],
        "principles": path["principles"],
        "additions": path["additions"],
        "stanzas": stanzas,
    }
    out = pathlib.Path("docs/data") / f"{meta['slug']}.js"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("window.POEM = " + json.dumps(data, ensure_ascii=False, default=str) + ";\n", encoding="utf-8")
    print(f"wrote {out} ({out.stat().st_size // 1024} KB)")
    if unanchored:
        print("features with no place in the text:", ", ".join(unanchored))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    build(sys.argv[1])
