"""Check the poem texts, annotations, and translation record before building."""

from collections import Counter
from pathlib import Path
import re
import sys

try:
    import yaml
except ImportError:
    sys.exit("PyYAML is required to check a poem.")

import build


def declared_beats(description):
    """Read a leading meter such as 'Three-beat dolnik' or '4-beat lines'."""
    match = re.match(r"(\w+)[- ]beats?\b", description.strip().lower())
    if not match:
        return None
    count = match.group(1)
    if count.isdecimal():
        return int(count)
    names = "one two three four five six seven eight nine ten".split()
    return names.index(count) + 1 if count in names else None


def check_marked(lines, clean, label, beats, threads, errors):
    for number, (marked, original) in enumerate(zip(lines, clean), 1):
        where = f"{label}.{number}"
        try:
            chars = build.parse_marked(marked)
        except ValueError as error:
            errors.append(f"{where}: {error}")
            continue
        for tag in {char[3] for char in chars if char[3]} - threads:
            errors.append(f"{where}: unknown thread tag {tag}")
        if "".join(char[0] for char in chars) != original:
            errors.append(f"{where}: marked text differs from clean text")
        count = len(re.findall(r"\*\*[^*]+\*\*", marked))
        if beats is not None and count != beats:
            unit = "beat" if count == 1 else "beats"
            print(f"note: {where} has {count} {unit}: {original}")


def check_texts(files, meta, stanzas, threads, errors):
    text_keys = ("original", "translation", "gloss", "original_marked", "translation_marked")
    texts = {key: build.stanzas_of(files[key]) for key in text_keys}

    # A clean text may include the date as a separate block after the last stanza.
    for key in ("original", "translation"):
        blocks = texts[key]
        if (meta.get("dated") is not None and len(blocks) == len(stanzas) + 1
                and blocks[-1] == [str(meta["dated"])]):
            blocks.pop()

    if any(len(blocks) != len(stanzas) for blocks in texts.values()):
        counts = ", ".join(f"{key}={len(blocks)}" for key, blocks in texts.items())
        errors.append(f"expected {len(stanzas)} stanzas, got {counts}")
        return

    form = meta.get("form") or {}
    for index, stanza in enumerate(stanzas):
        number = index + 1
        expected = len(stanza["ru"].strip().splitlines())
        for key, blocks in texts.items():
            lines = blocks[index]
            if len(lines) != expected or any(not line.strip() for line in lines):
                errors.append(f"{files[key].name} stanza {number}: expected {expected} nonempty lines")

        for side, key, field in (("ru", "original", "ru"), ("en", "translation", "final")):
            clean = texts[key][index]
            if clean != stanza[field].strip().splitlines():
                errors.append(f"stanza {number}: {field} differs from {files[key].name}")
            marked = texts[key + "_marked"][index]
            beats = declared_beats(form.get(side) or "")
            check_marked(marked, clean, f"{side} {number}", beats, threads, errors)


def check_anchors(feature, stanza, errors):
    if "anchors" not in feature:
        return
    anchors = feature["anchors"]
    if not isinstance(anchors, dict) or not anchors or anchors.keys() - {"ru", "en"}:
        errors.append(f"{feature['id']}: anchors must map ru or en to a list")
        return
    for side, entries in anchors.items():
        if not isinstance(entries, list):
            errors.append(f"{feature['id']}: {side} anchors must be a list")
            continue
        lines = stanza["ru" if side == "ru" else "final"].strip().splitlines()
        try:
            # Fully consume the same span resolver used for the published text.
            list(build.explicit_anchors(entries, lines))
        except ValueError as error:
            errors.append(f"{feature['id']} ({side}): {error}")


def check_references(item, where, features, errors):
    for key in ("serves", "breaks"):
        for reference in item.get(key, []):
            if reference not in features:
                errors.append(f"{where}: unknown feature {reference}")


def check_record(stanza, features, errors):
    where = f"stanza {stanza['n']}"
    attempts = stanza["attempts"]
    kept = [attempt for attempt in attempts if attempt["verdict"] == "kept"]
    if len(kept) != 1:
        errors.append(f"{where}: {len(kept)} kept attempts")
    elif kept[0]["text"].strip() != stanza["final"].strip():
        errors.append(f"{where}: kept attempt != final")

    for number, attempt in enumerate(attempts, 1):
        if attempt["n"] != number:
            errors.append(f"{where}: expected attempt {number}, got {attempt['n']}")
        if attempt["verdict"] not in ("kept", "rejected", "superseded"):
            errors.append(f"{where} attempt {number}: bad verdict")
        check_references(attempt, f"{where} attempt {number}", features, errors)

    for choice in stanza.get("choices", []):
        if choice["picked"] not in choice["options"]:
            errors.append(f"{where}: picked not in options: {choice['for']}")
        check_references(choice, f"{where} choice {choice['for']}", features, errors)


def check(folder):
    meta = yaml.safe_load((folder / "poem.yaml").read_text(encoding="utf-8"))
    files = {key: folder / name for key, name in meta["files"].items()}
    errors = [f"missing file {path.name}" for path in files.values() if not path.is_file()]
    if errors:
        return errors

    ledger = yaml.safe_load(files["path"].read_text(encoding="utf-8"))
    stanzas = ledger["stanzas"]
    if not stanzas:
        return ["the translation record has no stanzas"]
    threads = {thread["id"] for thread in ledger["threads"]}
    if len(threads) != len(ledger["threads"]):
        errors.append("duplicate thread ID")
    check_texts(files, meta, stanzas, threads, errors)

    # Choices may refer to a feature in a later stanza, so collect all IDs first.
    features = {}
    for number, stanza in enumerate(stanzas, 1):
        if stanza["n"] != number:
            errors.append(f"expected stanza {number}, got {stanza['n']}")
        for feature in stanza["features"]:
            name = feature["id"]
            if name in features:
                errors.append(f"duplicate feature {name}")
            features[name] = feature
            if feature["state"] not in ledger["states"]:
                errors.append(f"bad state {name}")
            if "thread" in feature and feature["thread"] not in threads:
                errors.append(f"bad thread on {name}")
            check_anchors(feature, stanza, errors)

    for stanza in stanzas:
        check_record(stanza, features, errors)
    for addition in ledger["additions"]:
        for number in addition.get("where", []):
            if number not in range(1, len(stanzas) + 1):
                errors.append(f"addition refers to unknown stanza {number}")

    print("states:", dict(Counter(f["state"] for f in features.values())))
    print("features:", len(features),
          "| attempts:", sum(len(s["attempts"]) for s in stanzas),
          "| choices:", sum(len(s.get("choices", [])) for s in stanzas))
    for state in ("lost", "moved"):
        print(f"{state}:", [key for key, f in features.items() if f["state"] == state])
    return errors


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("usage: python3 tools/check.py poems/<slug>")
    try:
        problems = check(Path(sys.argv[1]))
    except (OSError, yaml.YAMLError, ValueError, KeyError, TypeError) as error:
        sys.exit(f"ERRORS: {error}")
    if problems:
        print("ERRORS:")
        for problem in problems:
            print(" -", problem)
        sys.exit(1)
    print("OK: no errors")
