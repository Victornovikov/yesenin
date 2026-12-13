"""Static reading edition. Only the editorial HTML in essay.yaml is trusted."""
from collections import Counter, defaultdict
from difflib import SequenceMatcher
from html import escape
from itertools import groupby
from pathlib import Path
import re
from string import Template

import yaml


def prose(text):
    """Mark changes of language inside the bilingual notebook."""
    return re.sub(r"[А-Яа-яЁё]+(?: [А-Яа-яЁё]+)*", r'<span lang="ru">\g<0></span>', escape(text))


def lines_of(stanza, side):
    return ["".join(run["t"] for run in line) for line in stanza[side]]


def verse(lines):
    return "".join(f'<div class="line">{escape(line)}</div>' for line in lines)


def pair(ru_html, gloss):
    return (f'<div class="pair"><div lang="ru">{ru_html}</div>'
            f'<div class="literal">{escape(gloss)}</div></div>')


def marker(section, n):
    return f'<a class="number" href="#{section}-s{n}" aria-label="Stanza {n}">{n}</a>'


def original(stanza):
    n = stanza["n"]
    pairs = "".join(pair(escape(line), gloss) for line, gloss in
                    zip(lines_of(stanza, "ru"), stanza["gloss"], strict=True))
    return f'<div class="stanza" id="original-s{n}">{marker("original", n)}{pairs}</div>'


def translation(stanza):
    n = stanza["n"]
    return f"""<div class="stanza translated" id="english-s{n}">
      {marker("english", n)}
      <div class="final">{verse(lines_of(stanza, "en"))}</div>
      <details class="facing" open>
        <summary>Russian original</summary>
        <div lang="ru">{verse(lines_of(stanza, "ru"))}</div>
      </details>
    </div>"""


def passages(stanzas, essay):
    # A marked thread may straddle beat boundaries. Give each continuous
    # occurrence a single address even when the excerpt repeats it.
    counts = Counter()
    excerpts = []
    for s, p in zip(stanzas, essay["passages"], strict=True):
        rows = []
        for line, gloss in zip(s["ru"], s["gloss"], strict=True):
            parts = []
            for thread, group in groupby(line, key=lambda run: run.get("th")):
                pieces = []
                for run in group:
                    text = escape(run["t"])
                    if run.get("b"):
                        text = f'<span class="beat">{text}</span>'
                    if p["rhyme"] in run.get("f", []):
                        text = f'<span class="rhyme">{text}</span>'
                    pieces.append(text)
                phrase = "".join(pieces)
                if thread:
                    index = counts[thread]
                    phrase = f'<span data-thread="{thread}" data-occ="{index}">{phrase}</span>'
                    counts[thread] += 1
                parts.append(phrase)
            rows.append(pair("".join(parts), gloss))
        if not any('class="rhyme"' in row for row in rows):
            raise ValueError(f"missing rhyme in passage {s['n']}")
        excerpts.append(rows)
    if counts != {k: len(v) for k, v in essay["threads"].items()}:
        raise ValueError("thread commentary and marked occurrences differ")
    for i, (rows, p) in enumerate(zip(excerpts, essay["passages"])):
        following = p.get("following", 0)
        extra = ""
        if following:
            continuation = "".join(excerpts[i + 1][:following])
            extra = f'<div class="continuation">{continuation}</div>'
        yield (f'<div class="excerpt" data-stanza="{i+1}" data-cue="{escape(p["cue"])}">'
               f'{"".join(rows)}{extra}</div>')


def thread_guide(threads, essay):
    """Readable notes double as the source for the interactive passage."""
    for thread in threads:
        key = thread["id"]
        entries = "".join(f"<li>{escape(line)}</li>" for line in essay["threads"][key])
        yield (f'<details class="note"><summary>{escape(thread["name"])}</summary>'
               f'<ol id="thread-{key}">{entries}</ol></details>')


def comparison(stanzas, config):
    n, first, last = config
    records = stanzas[n - 1]["attempts"]
    a, b = (next(d for d in records if d["n"] == index) for index in (first, last))
    # Compare words, preserving the exact whitespace and punctuation in each draft.
    tokens = [re.findall(r"\s+|[^\s]+", d["text"].strip()) for d in (a, b)]
    words = [[w for w in line if not w.isspace()] for line in tokens]
    matcher = SequenceMatcher(None, *words, autojunk=False)
    unchanged = [set(), set()]
    for i, j, length in matcher.get_matching_blocks():
        unchanged[0].update(range(i, i + length))
        unchanged[1].update(range(j, j + length))
    blocks = []
    for side, draft in enumerate((a, b)):
        pieces = []
        word = 0
        for token in tokens[side]:
            text = escape(token)
            if not token.isspace():
                if matcher.ratio() >= 0.5 and word not in unchanged[side]:
                    text = f"<mark>{text}</mark>"
                word += 1
            pieces.append(text)
        blocks.append(f"""<div><div class="label">Attempt {draft["n"]} · {escape(draft["verdict"])}</div>
          <div class="draft-text">{"".join(pieces)}</div></div>""")
    return (f'<div id="comparison" class="wide"><div class="comparison">{"".join(blocks)}</div>'
            f'<a href="#drafts-s{n}">See all {len(records)} attempts at stanza {n} →</a></div>')


def annotated(stanza, side):
    lines = []
    for line in stanza[side]:
        parts = []
        for ids, runs in groupby(line, key=lambda r: r.get("f")):
            phrase = escape("".join(r["t"] for r in runs))
            if ids:
                phrase = f'<span data-ids="{escape(" ".join(ids))}">{phrase}</span>'
            parts.append(phrase)
        lines.append(f'<div class="line">{"".join(parts)}</div>')
    return f'<div lang="{side}" class="evidence">{"".join(lines)}</div>'


def link(target, label):
    return f'<a href="#{escape(target)}">{escape(label)}</a>'


def references(record, names):
    refs = []
    for key, title in (("serves", "Serves"), ("breaks", "Breaks")):
        if record.get(key):
            links = " · ".join(link(fid, names[fid]) for fid in record[key])
            refs.append(f'<p class="refs"><b>{title}</b> {links}</p>')
    return "".join(refs)


def history(s, names, reverse, example):
    n = s["n"]
    blocks = []
    for kind, records in (("draft", s["attempts"]), ("choice", s["choices"])):
        for index, record in enumerate(records, 1):
            number = record.get("n", index)
            key = f"{kind}-s{n}-{number}"
            if kind == "draft":
                title = f'Attempt {number} · {record["verdict"]}'
                body = f'<div class="draft-text">{escape(record["text"].strip())}</div>'
                label = f"{n}.{number} {record['verdict']}"
            else:
                title = f'{record["for"]} → {record["picked"]}'
                options = " · ".join(escape(option) for option in record["options"])
                body = f'<div class="options">{options}</div>'
                label = record["picked"]
            for field in ("serves", "breaks"):
                for fid in record.get(field, []):
                    reverse[fid].append(link(key, label))
            blocks.append(f"""<article id="{key}" class="{kind}" tabindex="-1">
                <h5><a href="#{key}">{prose(title)}</a></h5>{body}
                <p>{prose(record["why"])}</p>{references(record, names)}
              </article>""")
    split = len(s["attempts"])
    back = link("comparison", "Return to the comparison ↑") if n == example else ""
    return f"""<details id="drafts-s{n}" class="history">
      <summary>Stanza {n} <span>{split} attempts · {len(s["choices"])} choices</span></summary>
      <div class="inside">{back}
        <h4>{escape(s["role"])}</h4>{"".join(blocks[:split])}
        <h4>Word choices</h4>{"".join(blocks[split:])}
        {back or link(f"english-s{n}", "Return to the translation ↑")}
      </div></details>"""


def feature(f, reverse, states):
    fid = f["id"]
    state = f["state"]
    verdict = prose(f.get("note") or states[state].capitalize() + ".")
    if f.get("source"):
        verdict += f' <a href="{escape(f["source"])}">Source ↗</a>'
    refs = " · ".join(reverse[fid])
    if refs:
        refs = f'<p class="refs"><b>Drafts and choices</b> {refs}</p>'
    return f"""<details class="feature" id="{fid}" data-verdict="{state}">
      <summary>{escape(f["name"])} <span>{state.capitalize()}</span></summary>
      <div class="explanation">
        <p>{prose(f["ru"])} → {escape(f["en"])}</p>
        <p>{prose(f["what"])} {verdict}</p>{refs}
      </div>
    </details>"""


def ledger(s, reverse, states):
    n = s["n"]
    notes = "".join(feature(f, reverse, states) for f in s["features"])
    return f"""<details class="ledger-stanza" id="ledger-s{n}">
      <summary>Stanza {n} <span>{escape(lines_of(s, "en")[0])}</span></summary>
      <div class="alignment">
        <div class="witnesses">{annotated(s, "ru")}{annotated(s, "en")}</div>
        <p class="prompt" hidden>Select an underlined phrase in either language to see how it fits the translation.</p>
        <div class="annotation" hidden>
          <button class="close" aria-label="Close word note">×</button>
          <div class="note-body" aria-live="polite"></div>
        </div>
      </div>
      <div class="feature-list">{notes}</div>
      {link(f"drafts-s{n}", f'See all {len(s["attempts"])} attempts →')}
    </details>"""


def render(data, folder, page, base=""):
    meta = data["meta"]
    essay = yaml.safe_load((folder / page).read_text(encoding="utf-8"))
    stanzas = data["stanzas"]
    names = {f["id"]: f["name"] for s in stanzas for f in s["features"]}
    counts = Counter(f["state"] for s in stanzas for f in s["features"])
    filters = "".join(f'<button data-filter="{k}">{k.capitalize()} {v}</button>'
                      for k, v in [("all", len(names)), *((k, counts[k]) for k in data["states"])])
    reverse = defaultdict(list)
    histories = "".join(history(s, names, reverse, essay["compare"][0]) for s in stanzas)
    ledger_html = "".join(ledger(s, reverse, data["states"]) for s in stanzas)
    quotes = {}
    for key, ranges in essay["quotes"].items():
        blocks = []
        for n, start, end in ranges:
            lines = lines_of(stanzas[n - 1], "en")
            if not 1 <= start <= end <= len(lines):
                raise ValueError(f"quotation {key} has invalid lines")
            blocks.append(f"<div>{verse(lines[start - 1:end])}</div>")
        quotes[key] = f'<blockquote>{"".join(blocks)}</blockquote>'
    result = Template(essay["assessment"]).substitute(
        quotes, comparison=comparison(stanzas, essay["compare"]))
    additions = "".join(
        f'<p>{prose(a["what"])} {prose(a.get("note", ""))} ' +
        " · ".join(link(f"english-s{n}", f"Stanza {n}") for n in a["where"]) + "</p>"
        for a in data["additions"])
    principles = "".join(f'<p><b>{prose(p["rule"])}</b> {prose(p["learned_from"])}</p>'
                         for p in data["principles"])
    template = Template(Path(__file__).with_name("page.html").read_text(encoding="utf-8"))
    fields = {k: escape(str(meta[k])) for k in ("author", "dated", "title_ru", "title_en")}
    fields.update({k: essay[k] for k in ("intro", "reading", "portrait", "portrait_source",
                                          "portrait_credit", "performance", "reader",
                                          "sound", "meaning", "parallels", "method", "alignment")})
    return template.substitute(
        fields, base=base, translator=escape(meta["translation"]["translator"]),
        original="\n".join(map(original, stanzas)), translation="\n".join(map(translation, stanzas)),
        passages="\n".join(passages(stanzas, essay)),
        guide="\n".join(thread_guide(data["threads"], essay)),
        stanza_options="".join(f'<option value="{s["n"]}">Stanza {s["n"]}</option>' for s in stanzas),
        thread_options="".join(f'<option value="{t["id"]}">{escape(t["name"])}</option>'
                               for t in data["threads"]),
        assessment=result, principles=principles, additions=additions, features=ledger_html,
        histories=histories, filters=filters, total=len(names), add_count=len(data["additions"]),
        attempt_count=sum(len(s["attempts"]) for s in stanzas),
        choice_count=sum(len(s["choices"]) for s in stanzas))
