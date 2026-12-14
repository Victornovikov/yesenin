# yesenin

Russian poems, starting with Yesenin, their English translations, and the path from one to the other.

The [homepage](docs/index.html) lists the five poems in the «Москва кабацкая» section of *Стихи (1920–24)*. Four are available in Russian only. [The publishing plan](plans/COLLECTION-AND-PROGRESSIVE-PUBLISHING.md) describes the stages leading to a full reading of each poem.

The [full reading of «Грубым дается радость…»](docs/yesenin-grubym-daetsya-radost/index.html) opens on all seven stanzas with a literal English gloss. A vertical close reading follows the speaker, reveals the English verse line by line and ends with the uninterrupted translation. The reader can then explore rhythm, sound and meaning or follow the drafts in the appendix.

## Layout

The order in [collection.yaml](collection.yaml) determines the index and the links between poems. A Russian-only edition needs just `poem.yaml` with `status: wip`, source and rights, and `original.ru.txt`. It builds to `docs/<slug>/index.html`. The following layout applies to a full edition with `status: complete`.

```
poems/
  <author>-<first-line>/
    poem.yaml                   author, date, rights, form
    original.ru.txt             clean original
    original.marked.ru.md       original with beats and threads
    gloss.en.txt                word-for-word crib
    translation.en.txt          clean translation
    translation.marked.en.md    translation with beats and threads
    reading.md                  interpretation of the whole poem
    edition.md                  introduction, cross-stanza notes and appendix
    translation.yaml            threads, principles, additions and open questions
    stanzas/
      01/ … 07/
        stanza.md               reading, commentary and translation rationale
        data.yaml               alignments, sound, features, choices and drafts
    presentation/
      screenplay.yaml           camera, sequence, highlights and navigation
      essay.yaml                earlier edition, media and chapter metadata
    path.yaml                   generated export of drafts and decisions
```

GitHub Pages serves HTML, CSS, JavaScript and local fonts from `docs/` on main. The cycle builds to `docs/index.html` and remains available at `/poems/`. Each poem lives at `/<slug>/`. The `legacy_reader` field in `collection.yaml` identifies the poem that previously occupied the homepage. Old bookmarks such as `/#english-s5` open that poem at the same passage. With JavaScript disabled, a bookmark targeting an HTML section offers a direct link to it. The seven-stanza screenplay and appendix belong to that reading.

## Markup

The marked files use two marks and nothing else.

| Mark | Meaning | Example |
|---|---|---|
| `**…**` | a syllable that carries a beat | `**Гру**бым` |
| `[…]{thread}` | a span that belongs to a meaning thread | `[**ра**дость]{joy}` |

Thread IDs are defined in `translation.yaml`.

## Editing one stanza

Start with [stanza 2](poems/yesenin-grubym-daetsya-radost/stanzas/02/stanza.md) and its [structured record](poems/yesenin-grubym-daetsya-radost/stanzas/02/data.yaml). The table at the top is generated from the marked verse and gloss. The text between the table markers is replaced only when you request a refresh.

A heading ending in `{#s2-reading-reversal}` gives the following prose an ID. The screenplay requests that note with `copy: ['@s2-reading-reversal']`. The next heading ends the block. Working notes under headings without IDs stay out of the reader. Use a single line per paragraph unless you intend a line break.

In `data.yaml`, each line has a pronunciation, links to features in the literal text, and optional thread observations and alignments. In stanza 2, `s2.l4.led` selects *привела* and “has-led”. The corresponding English verse appears on the previous line, so the same shot also selects `s2.l3.has-led-me`. Pair endpoints and explicit anchors use local line numbers. Feature evidence uses whole-poem line numbers so it can cross stanza boundaries.

### Translation history

The Markdown blocks for a feature (`s2-hinge`), draft (`s2-d1`) or choice (`s2-c1`) share the corresponding YAML record's ID. Historical reasons and later commentary can differ. Keep both.

**Features** describe devices such as rhyme, echoes, idioms, shifts of register and beat patterns. Each feature has a short plain-English `name`, records its English counterpart, and carries one of four states.

| State | Meaning |
|---|---|
| carried | same thing, same place |
| moved | same job, different spot |
| changed | a substitute doing similar work |
| lost | nothing took its place |

**Choices** record the options considered for a word, the choice and the reason.

**Drafts** preserve complete versions in order. Each is kept, superseded or rejected.

Every verdict cites the features it `serves` or `breaks`. That link is what lets the site answer "what did this word in the Russian force in the English?"

`translation.yaml` separately records what English introduces under `additions`.

## Presenting the reading

Edit `presentation/screenplay.yaml` for the seven acts. The builder uses `tools/screenplay.py` and `tools/page.html` to generate two continuous readings, 62 guided positions and the appendix. The earlier scenes in `presentation/essay.yaml` are retained for reference. Its artwork, performance reference, chapter metadata and assessment still feed the reader. Pronunciations are provisional.

Each shot has an ID such as `v04-3`, a move and a desktop `view`. Optional `laptop` and `phone` values change the framing. Line ranges count from one across the poem. Commas separate distant passages. The `through` field records the last completed English line. An `earlier` entry such as `5.4.1-3` selects the first three lines of the fourth English draft of stanza 5. The `redirects` map preserves links to merged shots. Each `focus` entry selects a named alignment. The builder checks the quoted phrases against the Russian, gloss and verse.

In `docs/camera.js` the moves P, I, Z, H, C and B pan, move closer, widen, hold, compare and change columns. The reading uses native scrolling and adds travel for content taller than the viewport. Very short windows, reduced motion and unavailable animation libraries use the continuous article.

Use Contents to change text size, paper, pronunciation and motion or to copy a link. Try `#v04-3` for the reversal, `#v16-1` for the translation at the same break, `#english-s5` for the finished verse, `#together/4` for all lenses, `#ax03` for the six drafts, or `#s6-dialect` for an individual feature. Earlier links such as `#guide/reversal` and `#drafts/5?draft=6&show=compare` are supported.

## Building the site

```
python3 tools/check.py collection.yaml
python3 tools/build.py collection.yaml
python3 -m unittest discover -s tools
node --test tools/camera.test.cjs
python3 -m http.server --directory docs 8000
```

When the verse, beat marks or gloss change, run `python3 tools/build.py poems/yesenin-grubym-daetsya-radost --refresh-excerpts` before the checks above. This refreshes the Markdown tables and runs a full build.

`tools/collection.py` builds the cycle index and Russian-only pages. `tools/edition.py` assembles the Markdown blocks and structured records for full readings. `check.py` checks the texts, editorial references, decisions and annotations. `build.py` validates the sources and writes the static HTML. For a full reading it also generates `docs/data/<slug>.js` and the public `poems/<slug>/path.yaml` export linked from the colophon. Keep the generated files under version control. Both scripts require Python 3.10+ and PyYAML. Pass a poem folder to check or build only that poem. Rebuild the entire collection after changing metadata, order or shared assets.

Open [the local site](http://localhost:8000/) with and without JavaScript. With Playwright and Chromium available, run `node tools/reader.browser.cjs` from another terminal. It checks forward and reverse scrolling, mobile glosses, lenses, appendix links, history and fallback layouts. It accepts an optional site URL.

`build.py` normally matches quotations in the feature’s `ru` and `en` fields. For ambiguous matches add `anchors` to the feature. Each entry specifies a line, exact case-sensitive phrase and occurrence on that line, counted from one. An empty list indicates no matching words on that side. Omitting a side keeps automatic matching.

```yaml
anchors:
  ru: [[1, уж, 1]]
  en: []
```

## Sharing and analytics

The build renders [shared metadata](tools/metadata.html) into the HTML of every page. [The metadata helper](tools/metadata.py) reads the public domain from `docs/CNAME`. The cycle and `/poems/` share one canonical address. Each poem has its own address, title and description. The link preview uses the existing stage illustration. If the image changes, update its dimensions and alt text with it.

Google Analytics runs on the production origin in the **My Blog** web stream shared with victornovikov.com. Filter by **Host name** equal to `yesenin.victornovikov.com`. **Content group** separates the cycle, Russian-only poems and bilingual edition. Use **Page path** for individual poems.

### Reading reports

In GA4 Explore, use an open funnel of **users** reaching `original_view` → `close_reading_view` → `form_view` → `translation_process_view` → `comparison_view` → `english_view`. Allow intervening events. Compare with users going directly to English via `reading_jump`. Readers can start anywhere. For mobile usability, break down by device category and compare use of Next, the contents and language controls.

| Event | What it measures |
| --- | --- |
| `select_content` | A poem loaded from the cycle or a neighboring poem. The destination takes its ID from the canonical URL and infers the route from a same-site referrer. Direct visits, missing referrers, bookmarks, reloads and history traversal are excluded. |
| The six section views above | First qualifying verse line or guided note in each section. Russian-only editions also send `original_view`. |
| `reading_progress` | 25%, 50%, 75% and 100% of distinct lines or guided notes exposed within each section, in any order. |
| `original_end`, `comparison_end`, `english_end` | Last line exposed. A direct jump to the end can trigger this without 100% coverage. |
| `next_used`, `contents_open`, `reading_jump` | First use of Next per section, opening the contents, and intentional jumps by shortcut, contents, link or resume. For jumps, the section is the destination. |
| `annotation_change`, `language_change`, `meaning_explore` | Rhythm, rhyme, meaning, arcs and notes controls, language choices, and visits to a recurring meaning. |
| `note_open`, `appendix_view` | Explicitly opened notes, evidence or word choices, and first sustained visit to each appendix page. |
| `draft_explore`, `evidence_filter` | Changing the draft view, stanza, line, comparison or difference display, and filtering the feature record. |
| `share` | Copying a passage link succeeded. This cannot tell us whether someone sent it. |

Exposure requires 1.5 continuous seconds in a visible tab with the contents closed. At least half a verse row must be visible, or the guided note must be active. Counts reset on a new document load. These measures describe what was on screen. They cannot establish whether someone read or understood a passage. Use **Total users** for reach and **Event count** for repeated interactions.

For event-level breakdowns, the four parameters are `reading_section` (e.g. `comparison`), `reader_option` (e.g. `rhyme_on`), `poem_stanza` (e.g. `s2`) and `reading_milestone` (e.g. `75_percent`). Use [event-scoped custom dimensions](https://support.google.com/analytics/answer/14239696?hl=en) in GA4 for those fields. Only applicable fields are sent. The [event code](docs/analytics.js) uses Google's [recommended events](https://developers.google.com/analytics/devguides/collection/ga4/reference/events) for poem selections and sharing.

The site skips measurement on local previews, legacy bookmark forwarding pages and browsers signaling Global Privacy Control or Do Not Track. The tag disables Google signals and ad personalization. Page location omits fragments and retains only short campaign tags. Keep personal information out of campaign names. The reader sends no copied URLs, selected words or poem text as custom event data and stores no analytics progress across visits. With the local site running, `node tools/analytics.browser.cjs http://127.0.0.1:8000/` tests the event queue without sending hits to Google.

## Rights

Originals must be in the public domain. Translations by other people are not stored here; cite and link them instead.

Project code and translations use the MIT license in `LICENSE`. Font licenses are included in `docs/fonts/`. The two unmodified browser files from the npm package `gsap@3.15.1` in `docs/vendor/gsap/` are distributed under the [GSAP standard license](https://gsap.com/standard-license/). See [sources and acknowledgments](sources.md) for editions, readings and artwork.

## Poems

| Poem | Author | Status |
|---|---|---|
| [Я обманывать себя не стану…](poems/yesenin-ya-obmanyvat-sebya-ne-stanu/) | Sergei Yesenin, 1922 | Russian only |
| [Да! Теперь решено. Без возврата…](poems/yesenin-da-teper-resheno/) | Sergei Yesenin, 1922 | Russian only |
| [Снова пьют здесь, дерутся и плачут…](poems/yesenin-snova-pyut-zdes/) | Sergei Yesenin, ⟨1922⟩ | Russian only |
| [Грубым дается радость…](poems/yesenin-grubym-daetsya-radost/) | Sergei Yesenin, 1923 | complete |
| [Эта улица мне знакома…](poems/yesenin-eta-ulitsa-mne-znakoma/) | Sergei Yesenin, 1923 | Russian only |
