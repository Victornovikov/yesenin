"""Static link previews and the production Google tag for every reading page."""
from html import escape
from pathlib import Path
from string import Template


TOOLS = Path(__file__).resolve().parent
ORIGIN = "https://" + (TOOLS.parent / "docs/CNAME").read_text(encoding="utf-8").strip()
HEAD = Template((TOOLS / "metadata.html").read_text(encoding="utf-8"))


def metadata(title, description, *, slug="", author="Sergei Yesenin", russian=False):
    """Use the same canonical address for the cycle and its /poems/ alias."""
    url = f"{ORIGIN}/{slug}/" if slug else ORIGIN + "/"
    alt = ("Чёрная сценическая конструкция, красный круг и голубая плоскость на светлой бумаге."
           if russian else "A black stage frame, a red disc and a translucent blue plane on cream paper.")
    return HEAD.substitute(
        origin=escape(ORIGIN), url=escape(url), title=escape(title),
        group="yesenin_cycle" if not slug else "yesenin_russian" if russian else "yesenin_bilingual",
        description=escape(description), author=escape(author), alt=escape(alt),
        kind="article" if slug else "website", locale="ru_RU" if russian else "en_US")


def poem_metadata(meta):
    if meta["status"] == "wip":
        return metadata(
            f'{meta["title_ru"]} · {meta["author_ru"]}',
            f'«{meta["title_ru"]}» из цикла «{meta["cycle"]}». '
            f'Сергей Есенин, {meta["dated"]}. Полный текст на русском языке.',
            slug=meta["slug"], author=meta["author_ru"], russian=True)
    return metadata(
        f'{meta["title_en"]} · {meta["author"]}',
        f'«{meta["title_ru"]}» in Russian, with a line-by-line gloss, '
        f'{meta["translation"]["translator"]}’s English verse translation and a close reading of the drafts.',
        slug=meta["slug"], author=meta["author"])
