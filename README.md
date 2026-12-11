# yesenin

Russian poems, starting with Yesenin, their English translations, and the path from one to the other.

The aim is a website where a reader can peel a poem layer by layer: see what the Russian is doing, watch each attempt at the English, and see what survived the crossing and what did not.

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
```

Adding a poem means adding a folder.

The site lives in `docs/` and is plain HTML, CSS and JavaScript with no framework. `tools/` holds the two scripts that go with it.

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

## The seven steps the site will show

1. Original
2. Word-for-word gloss
3. Sound: beats and rhyme
4. Threads across stanzas
5. Attempts and reasons
6. Final English
7. The English with the same layers, linked back to the Russian, each feature marked carried, moved, changed or lost

## Building the site

```
python3 tools/check.py poems/yesenin-grubym-daetsya-radost
python3 tools/build.py poems/yesenin-grubym-daetsya-radost
```

`check.py` confirms that every reason in `path.yaml` points at a real feature and that the marked texts match the clean ones. `build.py` compiles the folder into `docs/data/<slug>.js`, which the page reads. Both need PyYAML. The compiled file is committed, so GitHub Pages can serve `docs/` as it is.

`build.py` places each feature in the text by looking for the words in its `ru` and `en` fields, so those fields should quote the poem where they can.

## Rights

Originals must be in the public domain. Translations by other people are not stored here; cite and link them instead.

Everything written for this repository is under the MIT license in `LICENSE`.

## Poems

| Poem | Author | Status |
|---|---|---|
| [Грубым дается радость…](poems/yesenin-grubym-daetsya-radost/) | Sergei Yesenin, 1923 | complete |
