"""Build the cycle index, adjacent links and Russian-only editions."""
from hashlib import sha256
from html import escape
from pathlib import Path
import re
from string import Template

from edition import read_yaml, stanzas_of
from metadata import metadata, poem_metadata


TOOLS = Path(__file__).resolve().parent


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
        poems.append(meta)
    if len(set(cycle["poems"])) != len(poems):
        raise ValueError("duplicate poem in collection")
    if not any(p["slug"] == cycle["legacy_reader"] and p["status"] == "complete" for p in poems):
        raise ValueError("old homepage links must lead to a complete reading in this cycle")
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


def neighbors(poems, index):
    links = []
    for position, rel, label in ((index - 1, "prev", "← Previous poem"), (index + 1, "next", "Next poem →")):
        if 0 <= position < len(poems):
            p = poems[position]
            links.append(f'<a rel="{rel}" href="../{p["slug"]}/">{label}'
                         f'<span lang="ru">{escape(p["title_ru"])}</span></a>')
    return '<nav class="neighbors" aria-label="In this cycle">' + "".join(links) + '</nav>'


def page(tags, body, *, base="../", head="", index=False):
    template = (TOOLS / "collection.html").read_text(encoding="utf-8")
    docs = TOOLS.parent / "docs"
    version = sha256((docs / "style.css").read_bytes() + (docs / "analytics.js").read_bytes()).hexdigest()[:12]
    home = base == "./"
    return Template(template).substitute(
        metadata=tags, body=body, base=base, head=head, version=version,
        mast="cycle-mast" if home else "mast", main="cycle-home" if home else "reading",
        skip="cycle-poems" if index else "reading",
        navigation='' if index else '    <nav aria-label="Collection"><a href="../#cycle-poems">Poems</a></nav>')


def old_links(slug, reader):
    """Fragments never reach GitHub Pages. Forward them to the original reader intact."""
    script = f"""  <script>
    function followReadingLink() {{
      const hash = location.hash;
      if (hash && !['#cycle-home', '#cycle-poems', '#cycle-mast'].includes(hash)) {{
        window.forwardingBookmark = true;
        location.replace('./{slug}/' + location.search + hash);
      }}
    }}
    addEventListener('hashchange', followReadingLink);
    followReadingLink();
  </script>"""
    # Without JS, :target reveals just the link matching the old bookmark.
    aliases = dict(re.findall(r'id="([^"]+)" data-alias="([^"]+)"', reader))
    targets = re.findall(r' id="([a-zA-Z0-9_-]+)"', reader)
    links = ''.join(f'<a hidden id="{key}" href="{slug}/#{aliases.get(key, key)}">Open this passage →</a>'
                    for key in targets)
    return script, f'<noscript class="old-passage">{links}</noscript>'


def contents(cycle, poems, reader=None):
    base = "./" if reader is not None else "../"
    slug = cycle["legacy_reader"]
    head, fallback = old_links(slug, reader) if reader is not None else ('', '')
    entries = []
    for p in poems:
        translated = p["status"] == "complete"
        subtitle = f'<span>{escape(p["title_en"])}</span>' if translated else ""
        status = '<strong>Translation &amp; analysis</strong>' if translated else "Russian only"
        entries.append(f'<li><a href="{base}{p["slug"]}/"><span class="incipit"><span lang="ru">'
                       f'{escape(p["title_ru"])}</span>{subtitle}</span>'
                       f'<span class="availability">{status}</span></a></li>')
    tags = metadata(f'{cycle["title_en"]} · {cycle["title_ru"]}', cycle["description"])
    return page(tags, f"""
{fallback}
    <h1>{escape(cycle["title_en"])}</h1>
    <p class="cycle-ru" lang="ru">{escape(cycle["title_ru"])}</p>
    <ol class="cycle-list" id="cycle-poems" tabindex="-1" aria-label="Poems in the cycle">{"".join(entries)}</ol>""",
                base=base, head=head, index=True)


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
    return page(poem_metadata(meta), f"""
    <article class="russian-poem" lang="ru">
      <h1 class="sr">{escape(meta["title_ru"])}</h1>
      <div class="cycle-kicker"><a href="../#cycle-poems">{escape(meta["cycle"])}</a> · {index + 1} из {len(poems)}</div>
      <div class="byline">{escape(meta["author_ru"])} · {escape(str(meta["dated"]))}</div>
      <p class="availability" lang="en">Russian only</p>
      <div class="russian-text" id="original">{"".join(blocks)}</div>
      <div class="source-note"><p><a href="{escape(source["url"])}">Текст</a> · {escape(source["edition"])}</p>{note}</div>
    </article>
    {neighbors(poems, index)}""")
