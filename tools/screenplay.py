"""Turn the camera score into a complete linear article, also readable without JS."""
from collections import defaultdict
from html import escape
import re

from render import alias, link, line_numbers, marked, prose, ref, stanza_of

THREADS = dict(pity="Pity", joy="Joy", high="Elevated diction", low="Everyday language",
               heat="Heat", soul="Body and soul")
LEGACY = {
    "title": "opening", "sections": "contents", "1": "original", "2": "original",
    "3": "sound-1", "4": "meaning-pity-1", "5": "ax04", "6": "english", "7": "ax02",
    "poem": "original", "rus": "original", "plain": "original", "reading": "original",
    "read": "english", "unmarked": "english", "essay-text": "v03-1", "guide": "v03-1",
    "claim": "v03-2", "rhyme": "v04-1", "reversal": "v04-3", "road": "v05-1",
    "crowd": "v06-1", "heat": "v07-1", "boy": "v08-1", "joy": "v08-4",
    "warning": "v09-1", "bottles": "v10-1", "gesture": "v11-2", "beats": "v12-1",
    "rhythm": "v12-3", "constraints": "v14-3", "first-english": "v15-2",
    "discovery": "v23-3", "sound": "sound-1", "meaning": "meaning-pity-1",
    "together": "compare-1", "how": "v12-1", "difficulty": "v03-1", "how-title": "v12-1",
    "assessment": "ax02", "assessment-title": "ax02", "english-title": "english",
    "ledger": "ax06", "features": "ax06", "record": "ax06", "additions": "ax07",
    "record-added": "ax07", "attempts": "ax04", "drafts": "ax04", "wordbook": "ax05",
    "choices": "ax05", "comparison": "ax03", "six": "ax03", "sunny": "w5-2",
    "village": "w6-2", "voice": "ax09-5", "endings": "ax02-4", "host": "w7-3",
    "method": "ax08", "credits": "ax10", "colophon": "ax10", "appendix": "ax01",
    "v01-1": "opening", "v01-2": "opening", "v24-2": "english", "explore": "v26-1",
    "ax01-1": "ax01", "ax01-2": "english", "ax04-1": "ax04", "ax04-2": "d1-1",
    "ax04-3": "attempts-2", "ax04-4": "attempts-2", "ax04-5": "ax04",
    "ax05-1": "ax05", "ax05-2": "w1-3", "ax05-3": "wordbook-1",
    "ax06-1": "ax06", "ax06-2": "s6-dialect", "ax06-3": "w6-2", "ax06-4": "ax06",
    "ax10-1": "ax10", "ax10-2": "opening",
}


def numbers(spec):
    """Inclusive ranges, retaining a gap between distant excerpts."""
    result = []
    if spec:
        for pair in spec.split(","):
            limits = list(map(int, pair.split("-")))
            result.extend(range(limits[0], limits[-1] + 1))
    return result


def rich(text):
    """The score uses just links, emphasis and paragraph breaks."""
    parts = re.split(r'(\[[^\]]+\]\((?:https://|#)[^ )]+\))', text)
    for i, value in enumerate(parts):
        if i % 2:
            caption, url = value[1:-1].split('](')
            ext = ' target="_blank" rel="noopener"' if url.startswith('https://') else ''
            parts[i] = f'<a href="{escape(url)}"{ext}>{prose(caption)}</a>'
        else:
            html = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', prose(value))
            html = re.sub(r'\*(.+?)\*', r'<i>\1</i>', html)
            parts[i] = (' ' if value[:1].isspace() else '') + html + (' ' if value[-1:].isspace() else '')
    return '<p>' + ''.join(parts).replace('\n\n', '</p><p>').replace('\n', '<br>') + '</p>'


def quad(text):
    return '<div class="quad">' + ''.join(f'<div>{prose(row)}</div>' for row in text.strip().splitlines()) + '</div>'


def thread_list(spec, n):
    if spec == 'all':
        return list(THREADS)
    output = []
    for item in spec.split():
        key, _, subset = item.partition(':')
        if not subset or n in numbers(subset):
            output.append(key)
    return output


def tags(keys):
    return ''.join(f'<span class="tag" data-tone="{k}">{THREADS[k]}</span>' for k in keys)


def gap(a, b):
    label = f'Line {a}' if a == b else f'Lines {a}–{b}'
    return f'<div class="gap">{label} omitted</div>'


class Edition:
    def __init__(self, data, payload, book, notes, names):
        self.stanzas = data["stanzas"]
        self.rows = {r["n"]: r for s in payload["stanzas"] for r in s["rows"]}
        self.notes, self.book, self.names = notes, book, names
        self.counts = payload["counts"]
        self.assessment = payload["assessment"]
        self.names["s1-love-overtone"] = "A possible shade of love"
        redirects = book["redirects"]
        self.aliases = {key: redirects.get(dest, dest) for key, dest in LEGACY.items()}
        self.aliases.update(redirects)
        self.reverse = defaultdict(list)
        self.frontier = 0
        self.analysis = {s['id']: s['copy'][-1] for scene in book['scenes'] if scene['act'] == 2
                         for s in scene['shots']}
        if set(names) != set(book["evidence"]):
            raise ValueError("Update the screenplay evidence with the translation record")
        for key, pair in book["pairs"].items():
            for lang in ("ru", "en"):
                if lang in pair:
                    for n in pair["lines"]:
                        if n not in notes["sound"][lang]:
                            raise ValueError(f"Missing sound endpoint for {key} at {n}")

    def language(self, n, side, shot):
        cues = []
        for index, entry in enumerate(shot.get("focus", []), 1):
            line, triple = entry.split(':', 1)
            col = ("ru", "gl", "en").index(side)
            parts = triple.split('|')
            if int(line) == n and col < len(parts) and parts[col]:
                cues.append((index, parts[col]))
        if not cues:
            return self.rows[n][side]
        s, i = self.stanzas[stanza_of(n) - 1], (n - 1) % 4
        if side == "gl":
            keys = [r["th"] for j, r in enumerate(s["ru"][i]) if r.get("th")
                    and (j == 0 or r["th"] != s["ru"][i][j-1].get("th"))]
            return marked([{"t": s["gloss"][i]}], glossary=zip(self.notes["gloss"].get(n, []), keys, strict=True),
                          focus=cues)
        return marked(s[side][i], self.notes["sound"][side].get(n), focus=cues)

    def workshop(self, spec):
        columns = []
        for index, marks, lines in zip(spec['drafts'], spec['marks'], spec['excerpt'], strict=True):
            draft = self.stanzas[1]['attempts'][index - 1]
            text = draft['text']
            if any(term not in text for term in marks):
                raise ValueError(f'Stale draft highlight in 2.{index}')
            pattern = '|'.join(re.escape(escape(term)) for term in marks)
            rows = [re.sub(pattern, r'<mark>\g<0></mark>', escape(row)) for row in text.splitlines()]
            excerpt = ''.join(f'<div><span class="draft-line">{i}</span>{rows[i-1]}</div>'
                              for i in numbers(lines))
            verdict = 'Final' if draft['verdict'] == 'kept' else draft['verdict'].capitalize()
            columns.append(f'<div class="witness"><small>Draft {index} · {verdict}</small>'
                           f'<div class="draft-full">{"<br>".join(rows)}</div>'
                           f'<div class="draft-excerpt">{excerpt}</div></div>')
        skip = link('v16-4', 'Skip to final version ↓') if spec['drafts'][1] < 6 else ''
        pair_id = f'drafts-from-{spec["drafts"][0]}'
        return (f'<button class="expand-drafts" aria-expanded="false" aria-controls="{pair_id}">Show complete drafts</button>'
                f'<div class="draft-pair" id="{pair_id}">{"".join(columns)}</div>' + skip)

    def scansion(self, spec):
        rows = []
        for lang in ('ru', 'en'):
            words = spec[lang]
            n = spec['line']
            runs = self.stanzas[stanza_of(n)-1][lang][(n-1) % 4]
            clean = lambda value: re.sub(r'\W', '', value)
            if (clean(''.join(r['t'] for r in runs)) != ''.join(words) or
                    [clean(r['t']) for r in runs if r.get('b')] != [words[i-1] for i in spec['beats']]):
                raise ValueError(f'Stale {lang} scansion at line {n}')
            cells = ''.join(f'<b>{escape(word)}</b>' if i in spec['beats'] else f'<span>{escape(word)}</span>'
                            for i, word in enumerate(words, 1))
            rows.append(f'<div lang="{lang}">{cells}</div>')
        return '<div class="scansion"><small>Six syllables · beats 1, 4, 6</small>' + ''.join(rows) + '</div>'

    def endings(self, revisions):
        rows = []
        for n in revisions:
            draft = self.stanzas[4]['attempts'][n-1]
            verse = draft['text'].splitlines()
            label = 'Final' if draft['verdict'] == 'kept' else f'Draft {n}'
            cells = []
            for i in [0, 2]:
                phrase = verse[i].split("there's ")[-1].split(', ')[-1].rstrip('.,')
                start, word = phrase.rsplit(' ', 1)
                cells.append(f'<td>{escape(start)} <mark>{escape(word)}</mark></td>')
            rows.append(f'<tr><th scope="row">{label}</th>{"".join(cells)}</tr>')
        return ('<table class="endings"><thead><tr><th>Version</th><th>Line 1</th><th>Line 3</th></tr></thead>'
                f'<tbody>{"".join(rows)}</tbody></table>')

    def comparison(self, shot):
        """Earlier lines come from the same witnesses as the full draft history."""
        items = []
        for earlier in shot.get('earlier', []):
            stanza, revision, lines = earlier.split('.')
            draft = self.stanzas[int(stanza)-1]['attempts'][int(revision)-1]
            verse = draft['text'].splitlines()
            excerpt = '<br>…<br>'.join('<br>'.join(prose(verse[i-1]) for i in numbers(group))
                                       for group in lines.split(','))
            items.append(f'<div class="earlier-verse"><small>Draft {revision}</small>{excerpt}</div>')
        if 'variant' in shot:
            v = shot['variant']
            items.append(f'<div class="earlier-verse"><small>Yesenin’s draft · line {v["line"]}</small>'
                         f'{prose(v["before"])}<span class="literal">{prose(v["gloss"])}</span></div>')
        if 'options' in shot:
            options = ''.join(f'<dt>{prose(term)}</dt><dd>{prose(reason)}</dd>'
                              for term, reason in shot['options'])
            items.append(f'<dl class="alternatives">{options}</dl>')
        if 'endings' in shot:
            items.append(self.endings(shot['endings']))
        if 'workshop' in shot:
            items.append(self.workshop(shot['workshop']))
        if 'scansion' in shot:
            items.append(self.scansion(shot['scansion']))
        return ''.join(items)

    def frame(self, shot, scene):
        key = shot['id']
        desk = shot['view']
        laptop = shot.get('laptop', desk)
        phone = shot.get('phone', laptop)
        views = [spec.split() for spec in [desk, laptop, phone]]
        presets = ' '.join(f'{size}-{spec[0]}' for size, spec in zip('dlm', views))
        windows = [numbers(spec[1]) for spec in views]
        lines = sorted(set().union(*windows))
        through = shot.get('through', 0)
        if not self.frontier <= through <= len(self.rows):
            raise ValueError(f"Inconsistent English reveal at {key}")
        if not set(range(self.frontier+1, through+1)) <= set.intersection(*map(set, windows)):
            raise ValueError(f"New English lines missing at {key}")
        added = range(self.frontier+1, through+1)
        self.frontier = through
        sound = shot.get('sound', shot.get('optional_sound', ''))
        pairs = [k for k in self.book['pairs'] if sound == 'all' or k in sound.split()]
        flags = ' solo' if shot.get('english_only') else ' parallel' if 'through' in shot else ''
        if 'workshop' in shot:
            flags += ' workshop'
        if 'optional_sound' in shot:
            flags += ' optional-sound'
        attrs = f'data-move="{shot["move"]}" data-built="{through}" data-act="{scene["act"]}"'
        body = []
        if key == 'v07-2':
            body.append('<div class="study"><span lang="ru">тоска</span> <small>aching</small></div>')
        if key == 'v15-1':
            body.append('<div class="languages"><small>Russian &amp; literal English</small><small>Poetic English</small></div>')
        previous = None
        for n in lines:
            if previous and n > previous + 1 and not shot.get('english_only'):
                body.append(gap(previous + 1, n - 1))
            classes = ['verse-row']
            if previous and n == previous + 1 and (n-1) % 4 == 0:
                classes.append('break')
            previous = n
            classes += [f'omit-{s}' for s, window in zip('dlm', windows) if n not in window]
            if n in numbers(shot.get('beats')):
                classes.append('beats')
            if n in numbers(shot.get('pron')):
                classes.append('saying')
            if any(n in self.book['pairs'][k]['lines'] for k in pairs):
                classes.append('sound')
            classes += ['th-' + t for t in thread_list(shot.get('threads', ''), n)]
            if n <= through:
                classes.append('built')
            if n in added:
                classes.append('entering')
            ru, gl, en = (self.language(n, side, shot) for side in ('ru', 'gl', 'en'))
            body.append(f'''<div class="{' '.join(classes)}" data-line="{n}">
                <div class="ru" lang="ru">{ru}</div><div class="gl">{gl}</div>
                <div class="pron" lang="ru-Latn">{self.rows[n]["pron"]}</div>
                <div class="en">{en}</div></div>''')
        names = list(dict.fromkeys(t for n in lines for t in thread_list(shot.get('threads', ''), n)))
        copy = shot.get('copy', [])
        quote = ''.join(f'<div class="call">{prose(item)}</div>' for item in copy[:-1])
        note = rich(copy[-1]) if copy else ''
        if 'through' in shot and 'workshop' not in shot:
            verse = '<br>'.join(self.rows[n]["en"] for n in (added or lines))
            quote = f'<div class="translation-quote"><small>In the translation</small>{verse}</div>' + quote
        if shot.get('aside'):
            note += f'<aside class="context">{rich(shot["aside"])}</aside>'
        if 'recall' in shot:
            original = ''.join(rich(self.analysis[ref]) for ref in shot['recall'])
            note += f'<details class="support recall"><summary>Original analysis</summary>{original}</details>'
        for label, text in shot.get('notes', {}).items():
            extra = ''
            if key == 'v03-3' and label == 'Nothing and nobody':
                extra = ('<div class="word-change" lang="ru">'
                         '<span>ни<b>че</b>го</span><span>ни<b>ко</b>го</span></div>')
            if 'optional_sound' in shot:
                for pair in shot['optional_sound'].split():
                    spec = self.book['pairs'][pair]
                    words = [self.notes['sound']['ru'][line] for line in spec['lines']]
                    kind = 'Exact rhyme' if spec['ru'] == 'solid' else 'Loose rhyme'
                    extra += f'<div class="sound-key">{prose(" / ".join(words))} · {kind}</div>'
            note += f'<details class="support"><summary>{prose(label)}</summary>{extra}{rich(text)}</details>'
        labels = f'<div class="tags">{tags(names)}</div>' if names else ''
        caption = f'<div class="caption">{quote}{self.comparison(shot)}{note}{labels}</div>'
        lead = ''
        if key == 'v15-1':
            stanzas = ''.join('<p lang="ru">' + '<br>'.join(self.rows[n]['ru'] for n in line_numbers(i))
                              + '</p>' for i in range(1, len(self.stanzas)+1))
            lead = (f'<header class="pass-intro"><h2>Translating the poem</h2>{rich(self.book["transition"])}'
                    f'<details><summary>Full Russian poem</summary><div>{stanzas}</div></details></header>')
        return f'''<section class="take {presets}{flags}" id="{key}" {attrs}
           data-name="{escape(scene["title"])}" data-pairs="{' '.join(pairs)}">
          <h3 class="shot-heading">{escape(scene["title"])}</h3>
          <div class="composition">{lead}
            <div class="passage">{"".join(body)}</div>
            <div class="margin">{caption}</div>
          </div>
        </section>'''

    def poem(self, kind='original'):
        stanzas = []
        for s in self.stanzas:
            n = s['n']
            target = f'compare-{n}' if kind == 'comparison' else f'{kind}-s{n}'
            if kind != 'comparison':
                english = kind == 'english'
                self.aliases[f'v{25 if english else 2:02}-{n}'] = target
                self.aliases[('read-' if english else 'rus-') + str(n)] = target
            start = f'<section class="stanza" id="{target}" data-n="{n}" aria-label="Stanza {n}">'
            if kind == 'english':
                start += f'<span id="plain-{n}"></span><span id="sound-{n}"></span>'
                start += ''.join(f'<span id="meaning-{key}-{n}"></span>' for key in THREADS)
            for i in line_numbers(n):
                r = self.rows[i]
                ru = f'<div class="ru" lang="ru">{r["ru"]}</div><div class="gl">{r["gl"]}</div>'
                english_line = self.language(i, 'en', {'focus': self.book['echo_words']}) if kind == 'comparison' else r['en']
                en = f'<div class="en">{english_line}</div>'
                if kind != "original":
                    line = f'<div class="counterpart">{ru}</div>{en}'
                    rowclass = "trip"
                else:
                    line = ru + f'<div class="pron" lang="ru-Latn">{r["pron"]}</div>' + en
                    rowclass = "pair"
                start += f'<div class="{rowclass}" data-line="{i}">{line}</div>'
            if kind != "original":
                start += self.stanza_note(n, s, target)
            elif n == 1:
                start += ('<aside id="v01-3" class="gloss-note" aria-label="Hyphens in the literal English">'
                          f'{rich(self.book["gloss_note"])}</aside>')
            stanzas.append(start + '</section>')
        return '\n'.join(stanzas)

    def stanza_note(self, n, stanza, target):
        prefix = 'compare-' if target.startswith('compare-') else ''
        evidence = ''.join(link(f['id'], self.names[f['id']]) for f in stanza["features"])
        keys = []
        for k, p in self.book['pairs'].items():
            lo, hi = p['lines']
            if stanza_of(lo) != n:
                continue
            for side in ('en', 'ru'):
                if side in p:
                    a, b = (self.notes['sound'][side][i] for i in (lo, hi))
                    lang = ' lang="ru"' if side == 'ru' else ''
                    name = 'Rhyme' if p[side] == 'solid' else 'Echo'
                    keys.append(f'<div class="key-{side}"><small>{name} · {lo} / {hi}</small> '
                                f'<i{lang}>{escape(a)} — {escape(b)}</i></div>')
            keys.append(f'<p>{prose(p["note"])}</p>')
        return f'''<details class="stanza-note" id="{prefix}note-{n}"><summary>Stanza {n} notes</summary>
          {rich(self.notes["joint"][n-1])}
          <details><summary>Sound pairs</summary>{"".join(keys)}</details>
          <details><summary>See the evidence</summary><nav class="evidence-links">{evidence}</nav></details>
          <nav class="links">{link(f"attempts-{n}", "Drafts of this stanza")}
          {link(f"wordbook-{n}", "Word choices")}<a href="#{target}" data-fold>Return to the poem</a></nav>
        </details>'''

    def excerpt(self, lines, mode='both', selected=None, sound=False):
        rows = []
        previous = None
        for n in numbers(lines):
            if previous and n != previous+1:
                rows.append(gap(previous+1, n-1))
            elif previous and n % 4 == 1:
                rows.append('<div class="break"></div>')
            previous = n
            r = self.rows[n]
            pron = f'<span class="literal pronunciation">{r["pron"]}</span>' if sound and n in (17,19) else ''
            pair = (f'<div><span lang="ru">{r["ru"]}</span><span class="literal">{r["gl"]}</span>{pron}</div>'
                    if mode != 'english' else '')
            poetic = f'<div>{r["en"]}</div>' if mode != 'source' else ''
            rows.append(f'<div class="example-line">{pair}{poetic}</div>')
        html = "".join(rows)
        if selected:
            targets = selected.split()
            html = re.sub(r'data-f="([^"]+)"', lambda m: m[0] + (' class="cited"' if
                          any(key in m[1].split() for key in targets) else ''), html)
        music = ' music' if sound else ''
        return f'<div class="example {mode}{music}">{html}</div>'

    def references(self, item, key, name):
        parts = []
        for kind, label in [('serves', 'Preserves'), ('breaks', 'Costs')]:
            refs = []
            for fid in item.get(kind, []):
                self.reverse[fid].append(link(key, name))
                refs.append(link(fid, self.names[fid]))
            if refs:
                parts.append(f'<div class="related"><small>{label}</small> {" · ".join(refs)}</div>')
        return ''.join(parts)

    def archive(self):
        drafts, words, ledger = [], [], []
        for s in self.stanzas:
            n = s['n']
            r = f'{n*4-3}-{n*4}'
            self.aliases.update({f'drafts-s{n}': f'attempts-{n}', f'ledger-s{n}': f'features-{n}'})
            given = self.book['drafts'][n-1]
            blocks = []
            for a, reason in zip(s['attempts'], given, strict=True):
                j = a['n']
                key = f'd{n}-{j}'
                self.aliases.update({f'attempt-{n}-{j}': key, f'draft-s{n}-{j}': key})
                refs = self.references(a, key, f'Draft {n}.{j}')
                blocks.append(f'''<article class="draft" id="{key}">
                  {ref(f"Stanza {n} · Draft {j} of {len(given)} · {a['verdict']}")}
                  {quad(a['text'])}{rich(reason)}{refs}</article>''')
            drafts.append(f'''<section class="group" id="attempts-{n}" data-n="{n}">
              <h3>Stanza {n}</h3>{self.excerpt(r)}
              <div class="witnesses">{"".join(blocks)}</div><div class="compare-view"></div></section>''')
            blocks = []
            for j, (c, reason) in enumerate(zip(s['choices'], self.book['choices'][n-1], strict=True), 1):
                key = f'w{n}-{j}'
                self.aliases.update({f'choice-{n}-{j}': key, f'choice-s{n}-{j}': key})
                pick = c["picked"]
                refs = self.references(c, key, f'Word {n}.{j} · {pick}')
                options = " · ".join((f'<b>{prose(x)}</b>' if x == pick else prose(x)) for x in c["options"])
                intro = rich(self.book['appendix'][4]['blocks'][1]) if key == 'w1-3' else ''
                lines = '2,4-5' if key == 'w1-3' else r
                blocks.append(f'''<details class="choice" id="{key}">
                  <summary>{prose(c["for"])} → {prose(pick)}</summary>{intro}
                  {self.excerpt(lines)}{ref("Words we tried")}<p>{options}</p>
                  {rich(reason)}{refs}<nav class="links">{link(f"compare-{n}", "Read it in the stanza")}
                  {link(f"attempts-{n}", "See the drafts")}</nav></details>''')
            words.append(f'<section class="group" data-n="{n}" id="wordbook-{n}"><h3>Stanza {n}</h3>{"".join(blocks)}</section>')

        for s in self.stanzas:
            n = s['n']
            blocks = []
            for f in s['features']:
                fid = f['id']
                item = self.book['evidence'][fid]
                lines = item['lines']
                anchor = numbers(lines)[0]
                reverse = ' · '.join(self.reverse[fid]) or "No separate decision was recorded for this feature."
                en = 'No corresponding words' if f['en'].startswith('(') else f['en']
                blocks.append(f'''<details id="{fid}" class="feature" data-state="{f["state"]}">
                  <summary>{escape(self.names[fid])} <small>{f["state"]}</small></summary>
                  {ref(f"Stanza {n} · Lines {lines}")}{self.excerpt(lines, selected=fid)}
                  <p class="comparison">{prose(f['ru'])} → {prose(en)}</p>
                  {rich(item['note'])}<div class="related"><small>Drafts and choices</small> {reverse}</div>
                  <nav class="links"><a href="#compare-{stanza_of(anchor)}" data-evidence="{fid}" data-at="{anchor}">Return to line {anchor}</a>
                  {link(f"attempts-{n}","Read the stanza drafts")}</nav></details>''')
            ledger.append(f'<section class="group" data-n="{n}" id="features-{n}"><h3>Stanza {n}</h3>{"".join(blocks)}</section>')
        return ''.join(drafts), ''.join(words), ''.join(ledger)

    def appendix(self):
        parts = self.book["appendix"]
        drafts, words, ledger = self.archive()
        def copy(n, i=0):
            return parts[n-1]["blocks"][i]

        index = ''.join(f'<a href="#ax{i:02}"><span>{p["title"]}</span><em>{p["description"]}</em></a>'
                        for i, p in enumerate(parts[1:], 2))
        contents = [rich(copy(1).splitlines()[1]) + f'<nav class="toc">{index}</nav>']
        assessment = [rich(self.assessment)]
        selections = ['s1-rhyme-sorrow-pity s2-hinge', 's3-pants s3-small-price', '',
                      's7-host s7-mine s7-plug']
        for i, lines in enumerate(["2,4-6", "9-12", "17-20", "22-28"], 1):
            extract = self.excerpt(lines, selected=selections[i-1], sound=i==3)
            key = ''
            if i == 3:
                key = '<div class="key">' + ''.join(
                    f'<p>{prose(self.book["pairs"][x]["note"])}</p>' for x in ('5a','5b')) + '</div>'
            assessment.append(f'<article id="ax02-{i}">{extract}{key}{rich(copy(2,i-1))}</article>')
        assessment.append(f'''<div id="ax02-5">{rich(copy(2,4).splitlines()[0])}</div>
          <nav class="links">{link("english","Read the English again")}{link("ax03","Follow the six drafts")}</nav>''')
        contents.append(''.join(assessment))
        steps = [rich(copy(3)), self.excerpt('4-8', 'source'), quad("No one I'm sorry for.")]
        for a in self.stanzas[1]["attempts"]:
            j = a['n']
            self.aliases[f'draft-{j}'] = f'ax03-{j}'
            if j > 1:
                self.aliases[f'compare{j}'] = f'ax03-{j}'
            phrases = (["door"], ["That"], ["a little", "nothing more"], ["home", "barroom"],
                       ["straight", "Straight"], ["Into"])[j-1]
            verse = quad(a['text'])
            for phrase in phrases:
                verse = verse.replace(phrase, f'<mark>{phrase}</mark>')
            previous = '<div class="earlier">Earlier · Straight to a drinking hole.</div>' if j == 6 else ''
            steps.append(f'''<article class="study-draft" id="ax03-{j}">
               <details><summary>Show the Russian</summary>{self.excerpt("5-8","source")}</details>
               <div>{ref(f"Draft {j} of 6 · {a['verdict']}")}{verse}{previous}
               {rich(copy(3,j))}{link(f'd2-{j}',"See the evidence")}</div></article>''')
        steps.append(f'''<article id="ax03-7">{rich(copy(3,7).splitlines()[0])}{self.excerpt("4-8","english")}
          <nav class="links">{link("w1-3","Alternatives to “sorry for”")}{link("attempts-2","See all the drafts")}</nav></article>''')
        contents.append(''.join(steps))
        def jumps(prefix):
            links = ''.join(link(f"{prefix}-{i}", f'Stanza {i}') for i in range(1, 8))
            return f'<nav class="links numbers">{links}</nav>'
        contents.append(rich(copy(4).splitlines()[0]) + jumps('attempts') + '''
          <div class="archive-tools enhanced">
            <label>Stanza <select id="draft-stanza"></select></label>
            <label>View <select id="draft-mode"><option>Whole stanza</option><option>Follow a line</option>
            <option>Compare two drafts</option></select></label>
            <label hidden>Line <select id="line-number"></select></label>
            <label hidden>Earlier draft <select id="earlier"></select></label>
            <label hidden>Later draft <select id="later"></select></label>
            <label hidden><input type="checkbox" id="diff" checked> Show changes</label>
          </div>''' + drafts)
        contents.append(rich(copy(5).splitlines()[0]) + jumps("wordbook") + words)
        options = [("all", len(self.names)), *self.counts.items()]
        filters = ''.join(f'<button data-filter="{k}" aria-pressed="{str(k=="all").lower()}">{k.title()} {count}</button>'
                          for k, count in options if k != "added")
        for key in self.counts:
            if key != "added":
                self.aliases['record-' + key] = 'ax06'
        legend = copy(6).splitlines()
        contents.append(rich(legend[0]) + f'''<div class="links">
          <nav class="enhanced filters">{filters}</nav>
          {link("ax07",f"Added in English {self.counts['added']}")}</div>
          <div class="key">{''.join(rich(item) for item in legend[2:])}</div>
          <div class="enhanced archive-tools"><label>Stanza <select id="feature-stanza"></select></label>
          <output id="total"></output><button data-clear>Clear filters</button></div>''' + ledger)
        gains = []
        for i, (title, lines) in enumerate([("A vowel", "6,8,17,20,22,24"), ("A hole", "8,22-24"),
                                            ("Shirt and shot", "12"), ("Haze", "13-16")], 1):
            source = self.excerpt("13", "source") if i == 4 else ""
            gains.append(f'<article id="ax07-{i}"><h3>{title}</h3>{source}{self.excerpt(lines,"english")}'
                         f'{rich(copy(7,i-1).splitlines()[0])}</article>')
        contents.append(''.join(gains) + '<nav class="links">' + link("ax06",parts[5]["title"])
                        + link("english","Read the English again") + '</nav>')
        rules = ''.join('<li>'+rich(t)+'</li>' for t in parts[7]['rules'])
        contents.append(f'''<article id="ax08-1">{rich(copy(8))}{self.excerpt('2,4-5')}</article>
          <article id="ax08-2"><h3>Translation decisions</h3><ol>{rules}</ol></article>
          <article id="ax08-3"><h3>The rhythm in English</h3>{rich(copy(8,1))}</article>''')
        context = ["Dating the poem", "The tavern poems", "Regional speech", "Recorded reading", "Limits of this reading", "Words and idioms"]
        contents.append(''.join(f'<article id="ax09-{i}"><h3>{label}</h3>{rich(copy(9,i-1))}'
                                + ({1:self.excerpt("9-12","source"),3:self.excerpt("23")}.get(i,""))
                                + '</article>' for i,label in enumerate(context,1)))
        contents.append(rich(copy(10).split(" · Back to the opening")[0]) + link("opening", "Back to the opening"))
        output = []
        for i, (part, body) in enumerate(zip(parts, contents, strict=True), 1):
            back = '<a href="#english" data-resume>Return to the poem</a>'
            nav = (link("ax01", "Appendix") if i != 1 else '<span>Appendix</span>') + back
            output.append(f'''<section class="appendix-page" id="ax{i:02}">
            <nav class="folio">{nav}</nav><h2 tabindex="-1">{part["title"]}</h2>{body}
            <nav class="folio">{nav}</nav></section>''')
        return '\n'.join(output)

    def sections(self):
        scenes, links, acts = [], [], []
        for scene in self.book['scenes']:
            first = scene["shots"][0]["id"]
            links.append(link(first, scene["title"]))
            for shot in scene['shots']:
                scenes.append(self.frame(shot, scene))
        for i, key in enumerate(["original", "v03-1", "v15-1", "combined", "english", "v26-1"]):
            acts.append(link(key, self.book['acts'][i]))
        original, comparison, english = self.poem(), self.poem("comparison"), self.poem("english")
        appendix = self.appendix()
        chapters = ''.join(acts)
        for key in THREADS:
            first = next(n for n, r in self.rows.items() if f'data-thread="{key}"' in r['ru'])
            self.aliases[f'thread-{key}'] = f'meaning-{key}-{stanza_of(first)}'
        aliases = ''.join(alias(old, dest) for old, dest in self.aliases.items())
        opening = self.book["opening"]
        return dict(guided='\n'.join(scenes), original=original, comparison=comparison, english=english, appendix=appendix,
                    project=''.join(rich(p) for p in opening["project"]),
                    introduction=''.join(rich(p) for p in opening["introduction"]),
                    quotation=prose(opening["quotation"]), critic=prose(opening["critic"]),
                    publication=prose(opening["publication"]),
                    quote_source=escape(opening["source"]),
                    comparison_controls=self.controls('comparison'), english_controls=self.controls('english'),
                    echo=rich(self.book['echo']),
                    chapters=chapters, scenes=''.join(links), aliases=aliases,
                    stanza_links=''.join(f'<div>{ref(name)}<nav class="links">'
                                         + ''.join(link(f'{key}{j}', str(j)) for j in range(1,8))+'</nav></div>'
                                         for key, name in [('original-s','Original with literal English'),
                                                           ('compare-','Full comparison'), ('english-s','English translation')]))

    def controls(self, section):
        threads = ''.join(f'<button data-thread-key="{k}">{v}</button>' for k, v in THREADS.items())
        return f'''<div class="marks enhanced" role="group" aria-label="Reading options">
          <div class="mark-row">
            <div class="switches">
              <button data-lens="beat">Rhythm</button>
              <button data-lens="sound">Rhyme</button>
              <button data-lens="meaning">Meaning</button>
            </div>
            <div class="switches languages-wide">
              <button data-action="russian">Russian</button>
              <button data-action="gloss">Literal English</button>
            </div>
            <select class="language-pair" aria-label="Languages">
              <option value="poetic">Russian + English</option>
              <option value="literal">Russian + literal English</option>
              <option value="english">English only</option>
            </select>
            <button data-action="options" aria-expanded="false" aria-controls="{section}-options">More</button>
          </div>
          <div id="{section}-options" class="mark-options" hidden>
            <div class="links"><button data-action="notes">Stanza notes</button>
              <button data-action="clear">Clear marks</button></div>
            <div data-help="beat"><button data-action="syllables">Show beats for this line</button> <output></output></div>
            <div data-help="sound">
              <p>Solid arcs join rhymes. Dotted arcs join echoes.</p>
              <div class="links"><button data-action="arcs">Show arcs</button>
                <button data-action="pairs">Sound pairs</button></div>
            </div>
            <div data-help="meaning">
              <div class="links"><button data-thread-key="all">All meanings</button>{threads}</div>
              <div class="links"><button data-action="previous">← Previous occurrence</button>
                <button data-action="next">Next occurrence →</button></div>
            </div>
          </div>
        </div>'''
