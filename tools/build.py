#!/usr/bin/env python3
"""Compile a poem folder into a static reading edition and its data.

    python3 tools/build.py collection.yaml
    python3 tools/build.py poems/yesenin-grubym-daetsya-radost

Compile stanza sources and the poem-wide texts to HTML, JS and the public
path.yaml export. Pass --refresh-excerpts after editing verse or scansion.

Each line of verse becomes a list of runs:
    t   text
    b   1 if the run is a syllable that carries a beat
    a   index, inside t, of the stressed vowel (beat runs only)
    th  thread id, if the run belongs to a meaning thread
    f   ids of the features anchored on this run
"""
import argparse
import json
from pathlib import Path
import sys

import yaml

import check
import collection
from edition import export_ledger, load
from verse import explicit_anchors, find, fragments, parse_marked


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


def complete_outputs(folder, refresh_excerpts, neighbors):
    source = load(folder, refresh_excerpts=refresh_excerpts)
    errors = check.validate(source)
    if errors:
        raise ValueError("\n".join(errors))
    meta, path = source.meta, source.ledger
    ru = source.texts["original_marked"]
    en = source.texts["translation_marked"]
    gloss = source.texts["gloss"]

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
                if side in f.get("anchors", {}):
                    for li, a, b in explicit_anchors(f["anchors"][side], plain):
                        per_line[li].append((f["id"], a, b))
                    continue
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
        "form": meta.get("form", {}),
        "states": path["states"],
        "threads": path["threads"],
        "principles": path["principles"],
        "additions": path["additions"],
        "stanzas": stanzas,
    }
    from render import render
    directory = Path("docs") / meta["slug"]
    html = render(data, source, base="../", neighbors=neighbors)
    script = "window.POEM = " + json.dumps(data, ensure_ascii=False, default=str) + ";\n"
    # Keep the GitHub URL in the colophon useful. This export is never a build input.
    outputs = {
        directory / "index.html": html,
        Path("docs/data") / f"{meta['slug']}.js": script,
        Path("poems") / meta["slug"] / "path.yaml": export_ledger(path),
        **source.updates,
    }
    if unanchored:
        print("features with no place in the text:", ", ".join(unanchored))
    return outputs


def build(folder, refresh_excerpts=False):
    folder = Path(folder).resolve()
    entire = folder.is_file()
    manifest = folder if entire else folder.parent.parent / "collection.yaml"
    outputs = {}
    if manifest.exists():
        cycle, poems = collection.read_collection(manifest)
        if entire:
            indices = range(len(poems))
        else:
            indices = [cycle["poems"].index(folder.name)]
        for i in indices:
            meta = poems[i]
            source = manifest.parent / "poems" / meta["slug"]
            if meta["status"] == "wip":
                path = Path("docs") / meta["slug"] / "index.html"
                outputs[path] = collection.russian_page(source, poems, i)
            else:
                outputs.update(complete_outputs(source, refresh_excerpts, collection.neighbors(poems, i)))
        if entire:
            reader = outputs[Path("docs") / cycle["legacy_reader"] / "index.html"]
            outputs[Path("docs/index.html")] = collection.contents(cycle, poems, reader)
            outputs[Path("docs/poems/index.html")] = collection.contents(cycle, poems)
    else:
        outputs = complete_outputs(folder, refresh_excerpts, "")

    # Validate all editions before overwriting any of the published files.
    for out, content in outputs.items():
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(content, encoding="utf-8")
        print(f"wrote {out} ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument("--refresh-excerpts", action="store_true",
                        help="update only the generated verse tables in stanza.md")
    args = parser.parse_args()
    try:
        build(args.folder, args.refresh_excerpts)
    except (OSError, yaml.YAMLError, ValueError, KeyError, TypeError) as error:
        sys.exit(f"ERRORS: {error}")
