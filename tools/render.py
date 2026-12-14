"""Render the guided reading and its complete, linkable reference material."""
from collections import Counter
from copy import deepcopy
import json
from hashlib import sha256
from html import escape
from itertools import groupby
from pathlib import Path
import re
from string import Template

import yaml


TOOLS = Path(__file__).resolve().parent


def prose(value):
    return re.sub(r"[А-Яа-яЁё]+(?: [А-Яа-яЁё]+)*", r'<span lang="ru">\g<0></span>',
                  escape(str(value).strip(), quote=False))


def link(key, label, attrs=""):
    return f'<a href="#{escape(key)}"{attrs}>{escape(str(label))}</a>'


def alias(old, key):
    return f'<span id="{old}" data-alias="{key}"></span>'


def ref(label):
    return f'<div class="ref">{escape(label)}</div>'


def stanza_of(number):
    return (number - 1) // 4 + 1


def line_numbers(n):
    return range(n * 4 - 3, n * 4 + 1)


def gloss_runs(line, anchors, features):
    """Fail on missing, overlapping or stale references instead of linking the wrong word."""
    for word, ids in anchors.items():
        if word not in line or not set(ids) <= features:
            raise ValueError(f"Invalid gloss link {word!r} in {line!r}")
    pattern = "|".join(map(re.escape, sorted(anchors, key=len, reverse=True)))
    found = set()
    for part in re.split(f"({pattern})", line):
        if part in anchors:
            found.add(part)
            yield {"t": part, "f": anchors[part]}
        else:
            yield {"t": part}
    if found != anchors.keys():
        raise ValueError(f"Overlapping gloss link in {line!r}")


def marked(runs, echo=None, glossary=(), focus=()):
    """Intersect sound, thread and feature boundaries without changing a character."""
    text = "".join(r["t"] for r in runs)
    cues = {}
    for order, phrase in focus:
        matches = list(re.finditer(r"(?<!\w)" + re.escape(phrase) + r"(?!\w)", text))
        if not matches:
            raise ValueError(f"Stale focus cue {phrase!r} in {text!r}")
        for match in matches:
            cues.update(dict.fromkeys(range(*match.span()), order))
    boundaries = []
    for phrase, thread in glossary:
        if text.count(phrase) != 1:
            raise ValueError(f"Ambiguous gloss {phrase!r} in {text!r}")
        start = text.index(phrase)
        boundaries.append((start, start + len(phrase), thread))
    if echo and text.count(echo) != 1:
        raise ValueError(f"Missing or ambiguous sound {echo!r} in {text!r}")
    start = text.index(echo) if echo else -1
    chars = []
    for run in runs:
        for ch in run["t"]:
            pos = len(chars)
            meaning = run.get("th") or next((th for a, b, th in boundaries if a <= pos < b), "")
            chars.append((ch, meaning, bool(echo and start <= pos < start + len(echo)),
                          bool(run.get("b")), " ".join(run.get("f", [])), cues.get(pos)))
    parts = []
    for (thread, rhyme, beat, features, cue), group in groupby(chars, key=lambda c: c[1:]):
        part = escape("".join(c[0] for c in group), quote=False)
        if beat:
            part = f"<strong>{part}</strong>"
        if rhyme:
            part = f"<em>{part}</em>"
        attrs = (f' data-thread="{thread}"' if thread else "") + (f' data-f="{features}"' if features else "")
        if cue:
            attrs += f' data-cue="{cue}"'
        parts.append(f"<span{attrs}>{part}</span>" if attrs else part)
    return "".join(parts)


def reader_data(data, essay, notes, counts):
    """Prepare the enhanced reading without changing the standalone poem export."""
    data = deepcopy(data)
    data.update(chapters=essay["chapters"], assessment=essay["assessment"], counts=counts)
    used = Counter()
    for stanza in data["stanzas"]:
        i = stanza["n"] - 1
        ids = {f["id"] for f in stanza["features"]}
        rows, observations = [], []
        for j, (ru, en, gloss) in enumerate(zip(stanza["ru"], stanza["en"], stanza["gloss"], strict=True)):
            line = 4 * i + j + 1
            keys = []
            for thread, runs in groupby(ru, lambda r: r.get("th")):
                if thread:
                    phrase = "".join(r["t"] for r in runs)
                    note = essay["threads"][thread][used[thread]]
                    linked = notes["gloss"].get(line, [])
                    observations.append([thread, phrase, note, linked[len(keys)] if linked else phrase])
                    keys.append(thread)
                    used[thread] += 1
            anchor = list(gloss_runs(gloss, essay["gloss_links"][i][j], ids))
            pairs = zip(notes["gloss"].get(line, []), keys, strict=True) if notes["gloss"] else ()
            rows.append(dict(n=line, pron=essay["pronunciation"][line - 1],
                             ru=marked(ru, notes["sound"]["ru"].get(line)),
                             gl=marked(anchor, glossary=pairs),
                             en=marked(en, notes["sound"]["en"].get(line))))
        stanza.update(rows=rows, observations=observations, cue=essay["passages"][i]["cue"],
                      joint=notes["joint"][i], sound=essay["passages"][i]["rhyme"])
        for key in ("ru", "en", "gloss"):
            del stanza[key]
        for draft in stanza["attempts"]:
            if i == 1 and f'draft-{draft["n"]}' in essay["scenes"]:
                entry = essay["scenes"][f'draft-{draft["n"]}']
                draft["review"] = entry["note"]
                draft["compare"] = entry.get("compare")
            else:
                draft["compare"] = notes.get("comparisons", {}).get(i + 1, {}).get(draft["n"])
            if draft["compare"]:
                previous = stanza["attempts"][draft["n"] - 2]
                for version, terms in zip((previous, draft), draft["compare"], strict=True):
                    if any(term not in version["text"] for term in terms):
                        raise ValueError(f"Stale draft comparison in stanza {i + 1}")
    return json.dumps(data, ensure_ascii=False, default=str).replace("<", "\\u003c")


def render(data, folder, page, base="", annotations=None):
    essay = yaml.safe_load((folder / page).read_text(encoding="utf-8"))
    stanzas, meta = data["stanzas"], data["meta"]
    features = [f for s in stanzas for f in s["features"]]
    names = {f["id"]: f["name"] for f in features}
    for key, scene in essay["scenes"].items():
        if not set(scene["features"]) <= names.keys():
            raise ValueError(f"Unknown feature in scene {key}")
    if len(essay["pronunciation"]) != sum(len(s["ru"]) for s in stanzas):
        raise ValueError("Supply one pronunciation per line")
    totals = Counter(f["state"] for f in features)
    counts = {k: totals[k] for k in data["states"]}
    counts["added"] = len(data["additions"])

    from screenplay import Edition
    notes = yaml.safe_load((folder / annotations).read_text(encoding="utf-8"))
    book = yaml.safe_load((folder / 'screenplay.yaml').read_text(encoding="utf-8"))
    payload = json.loads(reader_data(data, essay, notes, counts))
    edition = Edition(data, payload, book, notes, names)
    paths = ["app.js", "camera.js", "style.css", "fonts/fonts.css"]
    version = sha256(b"".join((TOOLS.parent / "docs" / path).read_bytes() for path in paths)).hexdigest()[:12]
    title, ending = meta["title_en"], essay["title_break"]
    if not title.endswith(ending):
        raise ValueError("Invalid title break")
    display = f'{escape(title.removesuffix(ending).strip())}<br><span>{escape(ending)}</span>'
    payload.update(acts=book["acts"], pairs=book["pairs"], words=notes["sound"],
                   observations=essay["threads"], example=book["appendix"][3]["blocks"][2])
    return Template((TOOLS / "page.html").read_text(encoding="utf-8")).substitute(
        base=base, version=version,
        edition_data=json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c"),
        author=escape(meta["author"]), dated=meta["dated"], translator=escape(meta["translation"]["translator"]),
        artwork=escape(essay["artwork"]), title_ru=escape(meta["title_ru"]), title_en=escape(title),
        display_title=display, intro=prose(book["intro"]), performance=escape(essay["performance"]),
        reader=escape(essay["reader"]), legend=prose(book["legend"]), **edition.sections())
