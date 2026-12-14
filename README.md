# yesenin

Russian poems, starting with Yesenin, their English translations, and the path from one to the other.

The reader opens on all seven Russian stanzas with a literal English gloss. A vertical close reading follows the speaker, reveals the English verse line by line and ends with the uninterrupted translation. The reader can then explore rhythm, sound and meaning or follow the drafts in the appendix.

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
    annotations.yaml            rhyme and echo spans, gloss threads and comparison notes
    screenplay.yaml             shot order, line ranges, cues, commentary and appendix
```

GitHub Pages serves HTML, CSS, JavaScript and local fonts from `docs/` on main. The poem with `homepage: true` builds to `docs/index.html`. The seven-stanza screenplay and appendix are specific to this poem.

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

Edit `screenplay.yaml` for the seven acts. The builder uses `tools/screenplay.py` and `tools/page.html` to generate the two continuous readings, 63 guided positions and the appendix. The poem and draft texts come from the poem files. The pronunciation, artwork, performance reference, thread observations, gloss links and some draft comparisons still come from `essay.yaml`. Pronunciations are provisional.

Each shot has an ID such as `v04-3`, a move and a desktop `view`. Optional `laptop` and `phone` values change the framing. Line ranges count from one across the poem. Commas separate distant passages. The `through` field records the last completed English line. An `earlier` entry such as `5.4.1-3` selects the first three lines of the fourth English draft of stanza 5. The `redirects` map preserves links to merged shots. Each `focus` entry matches literal phrases in the Russian, gloss and verse. The builder checks these against the text.

In `docs/camera.js` the moves P, I, Z, H, C and B pan, move closer, widen, hold, compare and change columns. The reading uses native scrolling and adds travel for content taller than the viewport. Very short windows, reduced motion and unavailable animation libraries use the continuous article.

Use Contents to change text size, paper, pronunciation and motion or to copy a link. Try `#v04-3` for the reversal, `#v16-1` for the translation at the same break, `#english-s5` for the finished verse, `#together/4` for all lenses, `#ax03` for the six drafts, or `#s6-dialect` for an individual feature. Earlier links such as `#guide/reversal` and `#drafts/5?draft=6&show=compare` are supported.

## Building the site

```
python3 tools/check.py poems/yesenin-grubym-daetsya-radost
python3 tools/build.py poems/yesenin-grubym-daetsya-radost
python3 -m unittest discover -s tools
node --test tools/camera.test.cjs
python3 -m http.server --directory docs 8000
```

`check.py` checks the clean and marked verse, line counts, decisions and feature references. `build.py` generates the HTML and a standalone data export in `docs/data/<slug>.js`. Both scripts require Python 3.10+ and PyYAML. Rebuild after changing reader scripts or styles so the HTML references the new asset versions. Keep both generated files under version control.

Open [the local site](http://localhost:8000/) with and without JavaScript. With Playwright and Chromium available, run `node tools/reader.browser.cjs` from another terminal. It checks forward and reverse scrolling, mobile glosses, lenses, appendix links, history and fallback layouts. It accepts an optional site URL.

`build.py` normally matches quotations in the feature’s `ru` and `en` fields. For ambiguous matches add `anchors` to the feature. Each entry specifies a line, exact case-sensitive phrase and occurrence on that line, counted from one. An empty list indicates no matching words on that side. Omitting a side keeps automatic matching.

```yaml
anchors:
  ru: [[1, уж, 1]]
  en: []
```

## Rights

Originals must be in the public domain. Translations by other people are not stored here; cite and link them instead.

Project code and translations use the MIT license in `LICENSE`. Font licenses are included in `docs/fonts/`. The two unmodified browser files from the npm package `gsap@3.15.1` in `docs/vendor/gsap/` are distributed under the [GSAP standard license](https://gsap.com/standard-license/). See [sources and acknowledgments](sources.md) for editions, readings and artwork.

## Poems

| Poem | Author | Status |
|---|---|---|
| [Грубым дается радость…](poems/yesenin-grubym-daetsya-radost/) | Sergei Yesenin, 1923 | complete |
