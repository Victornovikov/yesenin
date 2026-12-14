"""Check the poem texts, annotations, and translation record before building."""

from collections import Counter
from pathlib import Path
import re
import sys

try:
    import yaml
except ImportError:
    sys.exit("PyYAML is required to check a poem.")

import collection
import edition
import verse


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
            chars = verse.parse_marked(marked)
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


def check_texts(source, threads, errors):
    form = source.meta.get("form") or {}
    for side, key in (("ru", "original"), ("en", "translation")):
        beats = declared_beats(form.get(side) or "")
        for i, clean in enumerate(source.texts[key]):
            marked = source.texts[key + "_marked"][i]
            check_marked(marked, clean, f"{side} {i + 1}", beats, threads, errors)


def check_notes(source, stanza, errors):
    n = stanza["n"]
    local = {f["id"] for f in stanza["features"]}
    if source.essay["passages"][n - 1]["rhyme"] not in local:
        errors.append(f"stanza {n}: unknown sound feature")
    for j, links in enumerate(source.essay["gloss_links"][n - 1]):
        line = 4 * (n - 1) + j + 1
        gloss = source.texts["gloss"][n - 1][j]
        try:
            list(verse.gloss_runs(gloss, links, local))
        except ValueError as error:
            errors.append(f"line {line}: {error}")
        for phrase in source.notes["gloss"].get(line, []):
            if gloss.count(phrase) != 1:
                errors.append(f"line {line}: missing or ambiguous gloss {phrase!r}")
        for lang, side in (("ru", "original"), ("en", "translation")):
            word = source.notes["sound"][lang].get(line)
            if word is not None and source.texts[side][n - 1][j].count(word) != 1:
                errors.append(f"line {line}: missing or ambiguous rhyme {word!r}")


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
            list(verse.explicit_anchors(entries, lines))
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
    folder = Path(folder)
    if folder.is_file():
        _, poems = collection.read_collection(folder)
        return [problem for p in poems
                for problem in check(folder.parent / "poems" / p["slug"])]
    meta = edition.read_yaml(folder / "poem.yaml")
    if meta["status"] == "wip":
        stanzas = collection.original(folder, meta)
        print(f'{folder.name}: WIP, {len(stanzas)} stanzas, {sum(map(len, stanzas))} lines')
        return []
    return validate(edition.load(folder))


def validate(source):
    ledger = source.ledger
    errors = []
    stanzas = ledger["stanzas"]
    if not stanzas:
        return ["the translation record has no stanzas"]
    threads = {thread["id"] for thread in ledger["threads"]}
    if len(threads) != len(ledger["threads"]):
        errors.append("duplicate thread ID")
    check_texts(source, threads, errors)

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
            lines = source.book["evidence"][name]["lines"]
            if not isinstance(lines, str):
                errors.append(f"{name}: quote evidence lines as a string")
                continue
            for span in lines.split(","):
                bounds = span.split("-")
                if (len(bounds) > 2 or not all(b.isdecimal() for b in bounds)
                        or not 1 <= int(bounds[0]) <= int(bounds[-1]) <= 4 * len(stanzas)):
                    errors.append(f"{name}: invalid evidence lines {lines}")

    for stanza in stanzas:
        check_record(stanza, features, errors)
        check_notes(source, stanza, errors)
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
        sys.exit("usage: python3 tools/check.py collection.yaml | poems/<slug>")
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
