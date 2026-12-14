"""Build the cycle index, adjacent links and Russian-only editions."""
from html import escape
from pathlib import Path
import re
from string import Template

from edition import read_yaml, stanzas_of
from render import prose


def read_collection(path):
    cycle = read_yaml(path)
    poems = []
    for slug in cycle["poems"]:
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug) or slug in {"poems", "data", "fonts", "vendor"}:
            raise ValueError(f"invalid poem slug: {slug}")
        meta = read_yaml(path.parent / "poems" / slug / "poem.yaml")
        if meta["slug"] != slug or meta["cycle"] != cycle["title_ru"]:
            raise ValueError(f"{slug}: wrong slug or cycle in poem.yaml")
        if meta["status"] not in ("wip", "complete"):
            raise ValueError(f"{slug}: unknown publication status")
        if meta.get("homepage") and meta["status"] != "complete":
            raise ValueError(f"{slug}: the homepage must be a complete edition")
        poems.append(meta)
    if len(set(cycle["poems"])) != len(poems):
        raise ValueError("duplicate poem in collection")
    if sum(bool(p.get("homepage")) for p in poems) != 1:
        raise ValueError("expected one homepage in collection")
    return cycle, poems


def original(folder, meta):
    """Only the explicitly released original is public while translation is in progress."""
    if meta["slug"] != folder.name or meta["status"] != "wip":
        raise ValueError(f"{folder}: expected a Russian-only WIP")
    source = meta["source"]
    if not (source["url"].startswith("https://") and source["edition"] and meta["rights"]["original"]):
        raise ValueError(f"{folder}: missing edition, source or rights")
    stanzas = stanzas_of(folder / meta["files"]["original"])
    if not all(line.strip() for stanza in stanzas for line in stanza):
        raise ValueError(f"{folder}: empty original or blank line")
    if not stanzas[0][0].startswith(meta["title_ru"].rstrip("…")):
        raise ValueError(f"{folder}: check the opening line against the title")
    return stanzas


def href(meta, base="../"):
    return base if meta.get("homepage") else f'{base}{meta["slug"]}/'


def neighbors(poems, index):
    base = "./" if poems[index].get("homepage") else "../"
    links = []
    for position, rel, label in ((index - 1, "prev", "← Previous poem"), (index + 1, "next", "Next poem →")):
        if 0 <= position < len(poems):
            p = poems[position]
            links.append(f'<a rel="{rel}" href="{href(p, base)}">{label}'
                         f'<span lang="ru">{escape(p["title_ru"])}</span></a>')
    return '<nav class="neighbors" aria-label="In this cycle">' + "".join(links) + '</nav>'


def page(title, body):
    template = Path(__file__).with_name("collection.html").read_text(encoding="utf-8")
    return Template(template).substitute(title=escape(title), body=body)


def contents(cycle, poems):
    entries = []
    for p in poems:
        work = p["status"] == "wip"
        subtitle = "" if work else f'<span>{escape(p["title_en"])}</span>'
        status = '<strong class="wip">WIP</strong>' if work else "Full reading"
        entries.append(f'<li><a href="{href(p)}"><span class="incipit"><span lang="ru">'
                       f'{escape(p["title_ru"])}</span>{subtitle}</span>'
                       f'<span class="availability">{status}</span></a></li>')
    return page(cycle["title_en"], f"""
    <h1>{escape(cycle["title_en"])}</h1>
    <p class="cycle-ru" lang="ru">{escape(cycle["title_ru"])}</p>
    <ol class="cycle-list">{"".join(entries)}</ol>
    <div class="source-note">
      <p><strong class="wip">WIP</strong> The complete Russian poem is available. The English translation and close reading are in progress.</p>
      <p>{prose(cycle["order_note"])} <a href="{escape(cycle["order_source"])}">Bibliography</a></p>
    </div>""")


def russian_page(folder, poems, index):
    meta = poems[index]
    source = meta["source"]
    blocks = []
    for n, lines in enumerate(original(folder, meta), 1):
        verse = "\n".join(f'<span>{escape(line)}</span>' for line in lines)
        blocks.append(f'<p id="original-s{n}">{verse}</p>')
    note = ""
    if source.get("note"):
        note = (f'<p>{escape(source["note"])} '
                f'<a href="{escape(source["notes_url"])}">Примечания</a></p>')
    return page(meta["title_ru"], f"""
    <article class="russian-poem" lang="ru">
      <h1 class="sr">{escape(meta["title_ru"])}</h1>
      <div class="cycle-kicker"><a href="../poems/">{escape(meta["cycle"])}</a> · {index + 1} из {len(poems)}</div>
      <div class="byline">{escape(meta["author_ru"])} · {escape(str(meta["dated"]))}</div>
      <p class="work-note"><strong class="wip" lang="en">WIP</strong> Перевод и разбор в работе</p>
      <div class="russian-text" id="original">{"".join(blocks)}</div>
      <div class="source-note"><p><a href="{escape(source["url"])}">Текст</a> · {escape(source["edition"])}</p>{note}</div>
    </article>
    {neighbors(poems, index)}""")
