"""Render the guided reading and its complete, linkable reference material."""
from collections import Counter, defaultdict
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
PEOPLE = {"both": "Victor and Claude", "victor": "Victor Novikov", "claude": "Claude"}


def prose(value):
    return re.sub(r"[А-Яа-яЁё]+(?: [А-Яа-яЁё]+)*", r'<span lang="ru">\g<0></span>',
                  escape(str(value).strip(), quote=False))


def link(key, label, attrs=""):
    return f'<a href="#{escape(key)}"{attrs}>{escape(str(label))}</a>'


def alias(old, key):
    return f'<span id="{old}" data-alias="{key}"></span>'


def ref(label):
    return f'<div class="ref">{escape(label)}</div>'


def mark(text, phrases):
    if not phrases:
        return escape(text, quote=False)
    pattern = "|".join(map(re.escape, sorted(phrases, key=len, reverse=True)))
    return "".join(f"<mark>{escape(part, quote=False)}</mark>" if i % 2
                   else escape(part, quote=False)
                   for i, part in enumerate(re.split(f"({pattern})", text)))


def stanza_of(number):
    return (number - 1) // 4 + 1


def line_numbers(n):
    return range(n * 4 - 3, n * 4 + 1)


def quad(attempt, phrases=(), numbers=None):
    lines = attempt["text"].rstrip().splitlines()
    if numbers:
        lines = [lines[i - 1] for i in numbers]
    body = "".join(f"<span>{mark(line, phrases)}</span>" for line in lines)
    return f'<div class="quad" data-draft="{attempt["n"]}">{body}</div>'


def verse(lines, stanza, essay, side, scene):
    kind = "meaning" if scene.get("meaning") else ""
    phrases = scene.get("mark", [])
    rows = []
    for number in lines:
        s = stanza[stanza_of(number) - 1]
        index = (number - 1) % 4
        runs = s[side][index]
        if scene.get("beats"):
            words = "".join(f'<strong>{escape(r["t"])}</strong>' if r.get("b")
                            else escape(r["t"]) for r in runs)
        else:
            words = mark("".join(r["t"] for r in runs), phrases)
        row = f'<span class="ln" aria-hidden="true">{number:02}</span>'
        if side == "en":
            row += f'<div class="en">{words}</div>'
            style = "entry"
        else:
            row += f'<div class="ru" lang="ru">{words}</div>'
            if scene.get("pronounce"):
                guide = mark(essay["pronunciation"][number - 1], phrases)
                row += f'<div class="pron" lang="ru-Latn">{guide}</div>'
            row += f'<div class="gl">{mark(s["gloss"][index], phrases)}</div>'
            style = "pair"
        rows.append(f'<div class="{style}" data-line="{number}">{row}</div>')
    return f'<div class="verse {kind}">{"".join(rows)}</div>'


def excerpts(scene, stanzas, essay):
    def lines(numbers, side="ru"):
        return verse(numbers, stanzas, essay, side, scene)

    if "html" in scene:
        return scene["html"]
    if "echo" in scene:
        excerpts = []
        for line, word in zip(scene["echo"], scene["mark"], strict=True):
            n = stanza_of(line)
            runs = stanzas[n - 1]["en"][(line - 1) % 4]
            phrase = mark("".join(r["t"] for r in runs), [word])
            context = verse(line_numbers(n), stanzas, essay, "en", {"mark": [word]})
            excerpts.append(f'<details class="context"><summary><span class="ref">Stanza {n}</span>'
                            f'<span class="en">{phrase}</span></summary>{context}</details>')
        return f'<div class="chain">{"".join(excerpts)}</div>'
    if "attempts" in scene:
        n = scene["stanza"]
        selection = scene["lines"]
        label = {1: "Last line", 4: "Full draft"}.get(len(selection), "Excerpt")
        blocks = []
        for number in scene["attempts"]:
            attempt = stanzas[n - 1]["attempts"][number - 1]
            sample = quad(attempt, scene["mark"], selection)
            title = ref(f"Stanza {n} · Draft {number} · {label}")
            blocks.append(f'<div class="extract">{title}{sample}</div>')
        return "".join(blocks) if len(selection) == 1 else f'<div class="two">{"".join(blocks)}</div>'

    result = []
    if scene.get("separate"):
        result.append('<div class="gather meaning">')
        for n, group in groupby(scene["lines"], stanza_of):
            result.append(f'<div class="extract">{ref(f"Stanza {n}")}{lines(group)}</div>')
        result.append("</div>")
    elif "lines" in scene:
        result.append(lines(scene["lines"]))

    labels = scene.get("english_labels", {})
    group = []
    for number in scene.get("english", []):
        if str(number) in labels:
            if group:
                result.append(lines(group, "en"))
                group = []
            result.append(ref(labels[str(number)]))
        group.append(number)
    if group:
        result.append(lines(group, "en"))
    return "".join(result)


def unit(key, scene, stanzas, essay):
    n = scene["stanza"]
    heading = f'<h3 tabindex="-1">{escape(scene["title"])}</h3>' if "title" in scene else ""
    note = f'<p>{scene["note"]}</p>{scene.get("more", "")}'
    if "attempt" in scene:
        drafts = stanzas[n - 1]["attempts"]
        i = scene["attempt"]
        attempt = drafts[i - 1]
        caption = f"Stanza {n} · Draft {i} of {len(drafts)}"
        sample = quad(attempt, scene.get("mark"))
        compare = (link(f"compare{i}", f"Compare with draft {i - 1}") if i > 1
                   else link(f"plain-{n}", "Check the Russian"))
        note += (f'<div class="verdict">{attempt["verdict"]}</div>'
                 f'<div class="links">{compare}{link("six", "All six drafts")}</div>')
    else:
        caption = scene["caption"]
        sample = excerpts(scene, stanzas, essay)
    ids = " ".join(scene["features"])
    return f"""<section id="{key}" class="unit" data-stanza="{n}" data-feature="{ids}">
      <div class="left">{heading}{ref(caption)}{sample}</div>
      <aside>{note}</aside>
    </section>"""


def comparisons(stanzas, essay):
    drafts = stanzas[1]["attempts"]

    def panel(key, title, attempts, marks, note=""):
        blocks = []
        for attempt, words in zip(attempts, marks, strict=True):
            label = f'Draft {attempt["n"]} of {len(drafts)}'
            blocks.append(f'<div class="draftblock"><p class="label">{label}</p>'
                          f'{quad(attempt, words)}<p class="verdict">{attempt["verdict"]}</p></div>')
        return (f'<section class="panel drawer" id="{key}" data-title="{title}">'
                f'<h2 class="fallback">{title}</h2><div class="two">{"".join(blocks)}</div>'
                f'<p class="copy">{note}</p></section>')

    panels = [panel("six", "All six drafts", drafts, [()] * len(drafts))]
    for i in range(2, len(drafts) + 1):
        scene = essay["scenes"][f"draft-{i}"]
        panels.append(panel(f"compare{i}", f"Drafts {i - 1} and {i}", drafts[i - 2:i],
                            scene.get("compare", [(), ()]), scene["note"]))
    return "\n".join(panels)


def poem(stanzas, essay, side, guided=False):
    sections = []
    for s in stanzas:
        n = s["n"]
        text = verse(line_numbers(n), stanzas, essay, side, {})
        if guided:
            jump = link(f"plain-{n}", f"Russian · {n:02}", f' aria-label="Russian and gloss for stanza {n}"')
            text += f'<div class="pairtools">{jump}</div>'
            key = f"english-s{n}"
        elif side == "ru":
            key = f"rus-{n}"
            text = alias(f"original-s{n}", key) + text
        else:
            key = f"read-{n}"
        sections.append(f'<section class="estanza" id="{key}" data-stanza="{n}">{text}</section>')
    return "\n".join(sections)


def chapters(data, essay, counts):
    stanzas, meta = data["stanzas"], data["meta"]
    contents, chapters = [], []
    for number, chapter in enumerate(essay["chapters"], 1):
        key, title = chapter["id"], escape(chapter["title"])
        contents.append(f'<a href="#{key}"><span>{number:02}</span>{title}</a>')
        chapters.append(f'<section class="chapter" id="{key}" data-chapter="{number}">'
                        f'<div class="cap"><span>{number:02}</span><h2 tabindex="-1">{title}</h2></div>')
        if key == "original":
            chapters.append(alias("1", key) + alias("2", "rus-1") + alias("gloss", "rus-1"))
        if key == "difficulty":
            chapters.append(alias("how", key))
        if key == "assessment":
            chapters.append(alias("7", key) + f'<p class="standfirst">{escape(essay["assessment"])}</p>')
        for draft, keys in groupby(chapter["scenes"], lambda k: "attempt" in essay["scenes"][k]):
            if draft:
                chapters.append('<div class="draftseq">')
            for name in keys:
                chapters.append(unit(name, essay["scenes"][name], stanzas, essay))
            if draft:
                chapters.append("</div>")
        if key == "assessment":
            chapters.append(finish(data, essay, counts))
        chapters.append("</section>")
        if key == "making":
            contents.append('<a href="#constraints" class="extra">All six drafts of stanza 2</a>'
                            '<a href="#english" class="extra">Read the finished English</a>')
            chapters.append(f"""<section class="reading" data-chapter="{number}" data-stanza="1" id="english">
              {alias("6", "english")}<div class="poempage">{ref("The English translation")}
              <h2 tabindex="-1">{escape(meta["title_en"])}</h2>
              <div class="by">{escape(meta["author"])} · {meta["dated"]}</div>
              {poem(stanzas, essay, "en", guided=True)}
              <p class="by">Translated by {escape(meta["translation"]["translator"])}</p>
              </div></section>""")
    return "\n".join(chapters), "\n".join(contents)


def finish(data, essay, counts):
    total = sum(counts.values()) - counts["added"]
    filters = "".join(f'<a href="#record-{key}"><b>{count}</b> {key}</a>' for key, count in counts.items())
    drafts = sum(len(s["attempts"]) for s in data["stanzas"])
    choices = sum(len(s["choices"]) for s in data["stanzas"])
    principles = "".join(f'<p>{prose(p["rule"])} <em>{prose(p["learned_from"])}</em></p>'
                         for p in data["principles"])
    return f"""<section class="finish" id="assessment-record">
      {ref("The translation record")}<h3 tabindex="-1">Do you agree?</h3>
      <p>Our reading names {total} features in the Russian. The {counts["added"]} additions
      belong to the English and are counted separately.</p>
      <nav class="counts" aria-label="Translation outcomes">{filters}</nav>
      <div class="links">{link("record", f"All {total} features ↗")}{link("attempts", f"All {drafts} drafts ↗")}
      {link("wordbook", f"All {choices} choices ↗")}{link("sound-1", "Explore the poem ↗")}</div>
    </section>
    <section class="colophon" id="credits">{alias("method", "credits")}<h3>How we made this</h3>
      {essay["method"].replace("$principles", principles)}
    </section>"""


def annotated(runs):
    parts = []
    for run in runs:
        classes = ["beat"] if run.get("b") else []
        if run.get("th"):
            classes.append("th-" + run["th"])
        attrs = f' class="{" ".join(classes)}"' if classes else ""
        if run.get("f"):
            attrs += f' data-f="{" ".join(run["f"])}"'
        value = escape(run["t"], quote=False)
        parts.append(f"<span{attrs}>{value}</span>" if attrs else value)
    return "".join(parts)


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


def thread_notes(stanzas, essay, aliases):
    """One editorial observation per contiguous marked phrase, across beat boundaries."""
    counts = Counter()
    notes = defaultdict(list)
    for s in stanzas:
        for line in s["ru"]:
            for key, group in groupby(line, key=lambda part: part.get("th")):
                if not key:
                    continue
                aliases.setdefault(f"thread-{key}", f'meaning-{key}-{s["n"]}')
                phrase = escape("".join(part["t"] for part in group))
                note = essay["threads"][key][counts[key]]
                notes[s["n"]].append(f'<p data-thread="{key}"><b lang="ru">{phrase}</b> · {prose(note)}</p>')
                counts[key] += 1
    if counts != {key: len(items) for key, items in essay["threads"].items()}:
        raise ValueError("Thread commentary and marked occurrences differ")
    return notes


def passage(s, essay, threads, notes):
    n = s["n"]
    cue = essay["passages"][n - 1]
    ids = {f["id"] for f in s["features"]}
    if cue["rhyme"] not in ids:
        raise ValueError(f"Missing sound feature in stanza {n}")
    jumps = "".join(f'<span id="meaning-{t["id"]}-{n}"></span>' for t in threads)
    aligned = []
    for i, number in enumerate(line_numbers(n)):
        gloss = gloss_runs(s["gloss"][i], essay["gloss_links"][n - 1][i], ids)
        aligned.append(f"""<div class="trip" data-line="{number}"><div class="origline">
          <div class="ru" lang="ru">{annotated(s["ru"][i])}</div>
          <div class="pron" lang="ru-Latn">{escape(essay["pronunciation"][number - 1])}</div>
          <div class="gl">{annotated(gloss)}</div></div>
          <div class="en">{annotated(s["en"][i])}</div></div>""")
    return f"""<section class="inspect" id="plain-{n}" data-n="{n}" data-default="{cue["rhyme"]}">
      <span id="sound-{n}"></span><span id="compare-{n}"></span>{jumps}
      <div class="fallback">{ref(f"Stanza {n}")}</div>
      <p class="soundcopy">{escape(cue["cue"])} Bold type marks the beats.</p>
      <div class="align">{"".join(aligned)}</div><div class="focusnote"></div>
      <div class="thread-notes">{"".join(notes)}</div>
      <div class="links">{link(f"wordbook-{n}", "Words")}{link(f"attempts-{n}", "Drafts")}
      {link(f"features-{n}", "Features")}</div></section>"""


def reasons(item, names, key, label, reverse):
    parts = []
    for kind, title in (("serves", "Protects"), ("breaks", "Costs")):
        ids = item.get(kind, [])
        if ids:
            for fid in ids:
                reverse[fid].append(link(key, label))
            refs = " · ".join(link(fid, names[fid]) for fid in ids)
            parts.append(f'<p class="why"><b>{title}</b> {refs}</p>')
    return "".join(parts)


def history(s, names, reverse):
    n = s["n"]
    choices = [f'<section class="recordgroup" id="wordbook-{n}">{ref(f"Stanza {n}")}']
    attempts = s["attempts"]
    drafts = [f'<section class="recordgroup" id="attempts-{n}">{alias(f"drafts-s{n}", f"attempts-{n}")}'
              f'{ref(f"Stanza {n} · {len(attempts)} attempts")}']
    for i, choice in enumerate(s["choices"], 1):
        key = f"choice-{n}-{i}"
        refs = reasons(choice, names, key, choice["picked"], reverse)
        choices.append(f"""<details class="word choice" id="{key}">
          <summary>{prose(choice["for"])} → {prose(choice["picked"])}</summary>
          {alias(f"choice-s{n}-{i}", key)}
          <p class="hint">Considered</p><p>{" · ".join(map(prose, choice["options"]))}</p>
          <p>{prose(choice["why"])}</p>{refs}<p class="hint">Chosen by {PEOPLE[choice["by"]]}</p>
        </details>""")
    for attempt in attempts:
        i = attempt["n"]
        key = f"attempt-{n}-{i}"
        refs = reasons(attempt, names, key, f"Draft {n}.{i}", reverse)
        drafts.append(f"""<article class="witness draft" id="{key}">{alias(f"draft-s{n}-{i}", key)}
          <div class="ref">Draft {i} · {PEOPLE[attempt["by"]]}</div>{quad(attempt)}
          <div class="verdict">{attempt["verdict"]}</div><p>{prose(attempt["why"])}</p>{refs}
        </article>""")
    return "".join(choices) + "</section>", "".join(drafts) + "</section>"


def feature(f, n, reverse):
    key = f["id"]
    notes = f'<p>{prose(f["note"])}</p>' if f.get("note") else ""
    if f.get("source"):
        notes += f'<a href="{escape(f["source"])}" target="_blank" rel="noopener">Source ↗</a>'
    if reverse[key]:
        notes += f'<div class="why"><b>Drafts and choices</b> {" · ".join(reverse[key])}</div>'
    return f"""<details class="feature" id="{key}" data-state="{f["state"]}">
      <summary><b>{escape(f["name"])}</b><small>{f["state"]}</small></summary>
      <div class="sourcepair"><span>{prose(f["ru"])}</span><span>→</span><span>{prose(f["en"])}</span></div>
      <p>{prose(f["what"])}</p>{notes}
      <div class="links"><a href="#compare-{n}" data-focus="{key}">Show in verse</a>
      {link(f"attempts-{n}", "See drafts")}</div></details>"""


def record(data, names, counts):
    stanzas = data["stanzas"]
    reverse = defaultdict(list)
    choices, drafts = zip(*(history(s, names, reverse) for s in stanzas))
    nav = (f'<nav class="shelfLinks" aria-label="Translation record">{link("record", "Features")}'
           f'{link("wordbook", "Choices")}{link("attempts", "Drafts")}</nav>')
    sections = ['<section class="drawer" id="record" data-title="Translation record">',
                alias("ledger", "record"), '<h2 class="fallback">Translation record</h2>', nav,
                '<nav id="filters" aria-label="Feature status">', link("record", f"All {len(names)}")]
    sections.extend(link(f"record-{k}", f"{k.capitalize()} {count}") for k, count in counts.items())
    sections.append('</nav><p class="hint" id="filter-note">A phrase can correspond to the Russian '
                    'even when the effect is lost.</p>')
    sections.extend(f'<span id="record-{k}"></span>' for k in data["states"])
    for s in stanzas:
        n = s["n"]
        sections.append(f'<div class="recordgroup" id="features-{n}">{alias(f"ledger-s{n}", f"features-{n}")}'
                        f'{ref(f"Stanza {n}")}')
        sections.extend(feature(f, n, reverse) for f in s["features"])
        sections.append("</div>")
    sections.append(f'<section id="record-added">{alias("additions", "record-added")}'
                    f'{ref("Added in English · Counted separately")}')
    for item in data["additions"]:
        links = "".join(link(f"plain-{n}", f"Stanza {n}") for n in item["where"])
        note = f'<p class="hint">{prose(item["note"])}</p>' if item.get("note") else ""
        sections.append(f'<div class="addition"><p>{prose(item["what"])}</p>{note}'
                        f'<div class="links">{links}</div></div>')
    sections.append("</section></section>")
    for key, title, blocks in [("wordbook", "Word choices", choices), ("attempts", "Draft history", drafts)]:
        sections.append(f'<section class="drawer" id="{key}" data-title="{title}">'
                        f'<h2 class="fallback">{title}</h2>{nav}<nav class="pickrow" aria-label="{title} by stanza">')
        for s in stanzas:
            n = s["n"]
            sections.append(link(f"{key}-{n}", n, f' aria-label="Stanza {n}"'))
        sections.extend(["</nav>", *blocks, "</section>"])
    return "\n".join(sections)


def marked(runs, echo=None, glossary=()):
    """Intersect sound, thread and feature boundaries without changing a character."""
    text = "".join(r["t"] for r in runs)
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
                          bool(run.get("b")), " ".join(run.get("f", []))))
    parts = []
    for (thread, rhyme, beat, features), group in groupby(chars, key=lambda c: c[1:]):
        part = escape("".join(c[0] for c in group), quote=False)
        if beat:
            part = f"<strong>{part}</strong>"
        if rhyme:
            part = f"<em>{part}</em>"
        attrs = (f' data-thread="{thread}"' if thread else "") + (f' data-f="{features}"' if features else "")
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
    reading, contents = chapters(data, essay, counts)
    marks = yaml.safe_load((folder / annotations).read_text(encoding="utf-8")) if annotations else {
        "sound": {"ru": {}, "en": {}}, "joint": [p["cue"] for p in essay["passages"]], "gloss": {}
    }
    title = meta["title_en"]
    ending = essay["title_break"]
    if not title.endswith(ending):
        raise ValueError("Cover line break must use the end of the English title")
    display = f'{escape(title.removesuffix(ending).strip())}<br><span>{escape(ending)}</span>'
    aliases = {"3": "sound-1", "4": "meaning-pity-1", "5": "attempts", "sound": "sound-1",
               "meaning": "meaning-pity-1", "drafts": "attempts", "comparison": "six",
               "sections": "contents", "title": "opening", "features": "record", "passage": "plain-1",
               "how-title": "difficulty", "english-title": "english", "assessment-title": "assessment"}
    notes = thread_notes(stanzas, essay, aliases)
    jumps = "".join(alias(old, target) for old, target in aliases.items())
    paths = ["app.js", "style.css", "fonts/fonts.css"]
    version = sha256(b"".join((TOOLS.parent / "docs" / path).read_bytes() for path in paths)).hexdigest()[:12]
    return Template((TOOLS / "page.html").read_text(encoding="utf-8")).substitute(
        base=base, version=version, edition_data=reader_data(data, essay, marks, counts),
        author=escape(meta["author"]), dated=meta["dated"], translator=escape(meta["translation"]["translator"]),
        artwork=escape(essay["artwork"]), title_ru=escape(meta["title_ru"]), title_en=escape(title),
        display_title=display, intro=essay["intro"], performance=escape(essay["performance"]),
        reader=escape(essay["reader"]), chapters=reading, contents=contents,
        clean_english=poem(stanzas, essay, "en"), russian=poem(stanzas, essay, "ru"),
        passages="\n".join(passage(s, essay, data["threads"], notes[s["n"]]) for s in stanzas),
        record=jumps + record(data, names, counts), comparisons=comparisons(stanzas, essay))
