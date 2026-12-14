# yesenin

Russian poems, starting with Yesenin, their English translations, and the path from one to the other.

Each poem is a continuous essay for someone who knows no Russian. The original and a literal gloss lead into a close reading, the finished translation and an assessment of the choices behind it.

## Layout

```
poems/
  <author>-<first-line>/
    poem.yaml                   author, date, rights, form
    original.ru.txt             clean original
    original.marked.ru.md       original with beats and threads
    gloss.en.txt                word-for-word crib
    translation.en.txt          clean translation
    translation.marked.en.md    translation with beats and threads
    path.yaml                   features, choices, attempts, reasons
    reading.md                  the interpretation behind the translation
    essay.yaml                  edited prose, selected passages and references
```

GitHub Pages serves plain HTML, CSS, JavaScript and local fonts from `docs/`. The poem with `homepage: true` builds to `docs/index.html`. A second poem with an essay builds to `docs/<slug>/index.html`. Add its link to the homepage and the list below when it is ready.

## Markup

The marked files use two marks and nothing else.

| Mark | Meaning | Example |
|---|---|---|
| `**…**` | a syllable that carries a beat | `**Гру**бым` |
| `[…]{thread}` | a span that belongs to a meaning thread | `[**ра**дость]{joy}` |

Thread ids are defined at the top of each poem's `path.yaml`.

## The path

`path.yaml` holds three things for each stanza.

**Features** are named, specific things the original does: a rhyme pair, an echo, an idiom, a shift of register, a beat pattern. Each feature has a short plain-English `name`, records its English counterpart, and carries one of four states.

| State | Meaning |
|---|---|
| carried | same thing, same place |
| moved | same job, different spot |
| changed | a substitute doing similar work |
| lost | nothing took its place |

**Choices** are word-level forks: the options weighed, the one picked, and why.

**Attempts** are whole-stanza versions in the order they were written, each kept, superseded or rejected.

Every verdict cites the features it `serves` or `breaks`. That link is what lets the site answer "what did this word in the Russian force in the English?"

The file also keeps a list of `additions`: things the English does that the Russian does not. They are recorded so they are not mistaken for fidelity.

## Reading and editing

The template is `tools/page.html`. The five chapters in `essay.yaml` order the scenes of the guided reading. Its HTML is trusted editorial copy. The builder takes quoted lines and drafts from the poem files. Scene fields `lines` and `english` count from one across the poem. In a comparison of `attempts`, `lines` counts within the draft. The six consecutive drafts in chapter four belong to stanza two of this poem. Another poem would need its own selection and reading sequence.

The site presents the Russian with a literal gloss, then follows the speaker and the translation choices through to the finished English and the assessment. Read poem opens a clean text. Explore switches between Plain, Sound, Meaning and Compare. The pronunciation guide is provisional. Each entry in `gloss_links` matches an exact phrase in the corresponding gloss line to one or more feature IDs from that stanza.

Link to the first draft at `#draft-1`, all six at `#six`, the translation at `#english` or the assessment at `#assessment`. Examples of direct links include `#sound-2`, `#meaning-soul-6`, `#compare-6/s6-dialect` and `#record-lost`. The old numbered and stanza links still work.

## Building the site

```
python3 tools/check.py poems/yesenin-grubym-daetsya-radost
python3 tools/build.py poems/yesenin-grubym-daetsya-radost
python3 -m unittest discover -s tools
python3 -m http.server --directory docs 8000
```

`check.py` checks the clean and marked verse, line counts, decisions and feature references. `build.py` generates the HTML and a standalone data export in `docs/data/<slug>.js`. Both scripts require Python 3.10+ and PyYAML. Keep both generated files under version control. Open [the local site](http://localhost:8000/) with and without JavaScript. The reading and notebook are in the HTML. JavaScript adds the lenses, paired selections, filters and reading preferences.

`build.py` normally matches quotations in the feature’s `ru` and `en` fields. For ambiguous matches add `anchors` to the feature. Each entry specifies a line, exact case-sensitive phrase and occurrence on that line, counted from one. An empty list indicates no matching words on that side. Omitting a side keeps automatic matching.

```yaml
anchors:
  ru: [[1, уж, 1]]
  en: []
```

## Rights

Originals must be in the public domain. Translations by other people are not stored here; cite and link them instead.

Project code and translations use the MIT license in `LICENSE`. Font licenses are included in `docs/fonts/`. See [sources and acknowledgments](sources.md) for editions, readings and artwork.

## Poems

| Poem | Author | Status |
|---|---|---|
| [Грубым дается радость…](poems/yesenin-grubym-daetsya-radost/) | Sergei Yesenin, 1923 | complete |
