# Working on Yesenin

Yesenin is a close reading of Russian poetry through the process of translating it into English. The site lets readers follow what the Russian does, see the drafts and the choices behind them, and judge what made it into the final English. Preserve the poem, the finished translation, and the record of how it was made.

## Literary workflow

1. Read the whole Russian poem before drafting verse in English. Describe what each stanza does and how it changes the reading of the others. Scan the lines, listen for rhyme and echoes, and track shifts of register, idioms, and recurring images. Keep textual observations, interpretations, and open questions distinct in the relevant `stanza.md` and in `reading.md` for the poem as a whole.
2. When an existing translation is available, audit it against the same features. Use the comparison to decide what the new English should prioritize. Cite and link published translations. Store public-domain originals and the translations made for this project.
3. Set the English form and rank the features each stanza needs to carry. The Russian of «Грубым дается радость…» uses a three-beat dolnik, with loose rhymes on odd lines and firm rhymes on even lines. The English started with three-beat accentual lines and exact rhyme on even lines. The final version uses some slant rhymes. The opening claim comes undone across the poem, lofty diction lands on ordinary or coarse words, and the soul becomes an opening in the body. Read local choices in light of those patterns.
4. Work stanza by stanza. Start with the Russian, a literal line-by-line gloss, and the named features. Draft, critique against those features, revise, and lock the stanza with Victor. Both collaborators can draft and challenge a reading. Victor has the final say on the sense of the Russian and whether the English sounds like a person. The agent supplies scansion, options, and the tradeoffs of each choice.
5. After each lock, compare the Russian and English side by side with beats in bold and meaning threads in color. Revisit earlier stanzas when a later choice exposes drift, an unintended echo, or a repeated word. Preserve the earlier attempt and record why the new one took its place.
6. When a line stalls, return to the reading. Ask what the passage is doing and turn the answer into a concrete constraint on the English. Check consequential claims about dialect, word history, or period usage. Record the source and the limits of what it supports. Distinguish scansion on the page from a reading aloud, and record outside feedback when it exists.

The rules for this translation came from drafts that failed. Leave the source of the speaker’s pain unstated, preserve the poem’s own connections between stanzas, keep its direct statements, and let low words land where they have force. Give each word a job beyond filling a beat or reaching a rhyme. Keep dialect markers proportionate to the Russian. Derive each new poem’s rules from its own reading and attempts.

## Editorial standards for commentary

Write as a translator documenting a close reading for an English-speaking reader who may know no Russian. Use precise, ordinary English. Use established literary and linguistic terms when they help, and explain them through the lines on screen.

### What a note should add

- Identify a specific feature of the language, verse or cultural context. Explain what it contributes to this passage. Assume the reader can already see the highlighted words and read the literal gloss.
- Where translation is difficult, say exactly what needs preserving and why natural English makes that difficult. Show the difference with a short example. In the close reading, establish the problem. In the translation section, use the recorded drafts and choices to explain the decision and its cost.
- Distinguish textual observations from interpretations. Support readings with specific words or constructions. Leave motives, causes and symbolic meanings open where the evidence is inconclusive.

### Style

- State the point directly. Avoid rhetorical questions, instructions to the reader (“Listen”, “Notice”, “Look at”), manufactured suspense and dramatic reveals.
- Use complete sentences. Avoid poetic imitation, fragments for emphasis and clever closing lines. Explain how the verse produces an effect without trying to reproduce it in the commentary.

### Examples from editorial review

| Rejected wording | More useful commentary |
| --- | --- |
| “On the very next beat, he takes it back.” | “The last word of the first stanza, *жаль*, opens the second. It occurs first in the negative and then in the affirmative.” |
| “Who hands out these gifts?” | “The repeated *дается* (‘is given’) leaves the giver unspecified. ‘Are destined for’ makes the suggestion of fate explicit.” |
| “The adjectives are doing the work.” | “In this stanza the strongest rhyme falls on the odd lines, linking the two descriptions of the boy, *сопливый* and *счастливый*.” |
| “How far should the boy put his finger in?” | “An adult would usually tell a child to stop picking his nose. The speaker encourages him twice and calls him *мой милый* (‘my dear’).” |

Before accepting a note, check each sentence against the verse, the highlights and the surrounding notes. Cut paraphrase, repetition and anything written primarily for effect. Merge or remove a note if it has too little substance to justify a separate stop in the reading.

## Record the translation

Use `collection.yaml` for cycle order. For a Russian-only release, record the source, date, rights and `status: wip` in `poem.yaml` and put the entire original in `original.ru.txt`. Keep its URL and stanza anchors as the edition grows. Keep `wip` internal. The reader-facing label is “Russian only”. Add translation records as the work proceeds. See the [progressive publishing plan](plans/COLLECTION-AND-PROGRESSIVE-PUBLISHING.md) for future stages.

Use Option B for every stanza under `poems/<slug>/stanzas/NN/`. Victor can edit Markdown directly. The agent maintains the structured records as the work proceeds. When asked to record a discussion, update the relevant files together. Preserve what was said, who proposed a line, the reasons for rejecting it and any uncertainty. Never infer a verdict, attribution, cause or approval from a later draft.

- **`stanza.md`** holds the close reading, translation rationale, sound and meaning notes, feature assessments, draft and choice commentary, and local references. Start with the generated table of the original, literal English and English verse. Add working observations, interpretations and open questions under separate unkeyed headings. The table is a preview. Change the complete texts to correct the verse.
- **`data.yaml`** holds the line annotations, aligned words, rhyme pairs, features, choices and full draft history. Preserve the historical `why` even if the explanation for a reader changes. Keep earlier reviews and the six-draft case study distinct from the original decisions.
- **`poem.yaml`** names the poem-wide inputs and records metadata, form, rights and factual questions. `reading.md` is the interpretation of the whole poem. `edition.md` holds the introduction, commentary spanning stanzas and appendix prose. Keep sources and limitations with the readings they support. The project bibliography is `sources.md` at the repository root.
- **`translation.yaml`** defines states, threads, principles, additions and open questions shared across the poem. Record the draft that prompted each new principle. Count the English additions separately from the features of the Russian.
- **`presentation/screenplay.yaml`** controls sequence, camera, framing, focus, navigation and redirects. Refer to the literary records by ID. Preserve existing URLs when changing the sequence. `presentation/essay.yaml` retains the earlier edition, including unpublished material. Its media credits, chapters and assessment are still used.

### Text and references

1. Keep `original.ru.txt`, `gloss.en.txt` and `translation.en.txt` complete and aligned. The original may end with a separate date. In `original.marked.ru.md` and `translation.marked.en.md`, mark a beat with `**…**` and a thread with `[…]{thread}`, for example `[**ра**дость]{joy}`. Stripping the marks must reproduce the clean texts.
2. A Markdown heading ending in `{#s2-reading-reversal}` identifies the prose up to the next heading. Use `'@s2-reading-reversal'` in YAML. A feature, draft or choice ID also selects the Markdown block with the same ID for its public explanation. Preserve these IDs when editing headings or wording. Each keyed block must be unique, nonempty and used. Ordinary headings are for notes that stay out of the site. Preserve meaningful line breaks.
3. Under `lines` in the stanza data, keep one entry per line in order. Record provisional pronunciation, literal `gloss_links` to feature IDs, and the gloss and observation for each marked Russian thread in reading order. An alignment lists exact Russian, literal and optionally literary English phrases. An empty string skips a language. The screenplay refers to these by stanza, local line and name, such as `s2.l4.led`. When a word moves between lines, reference both positions. In stanza 2 the English “has led me” is on line 3 and Russian *привела* on line 4.
4. Rhyme pairs and explicit feature anchors use **local** line numbers from one. Mark the precise sound endpoints for each language. Keep the choice of a sound endpoint separate from a word's meaning. Feature evidence `lines` and screenplay ranges use **whole-poem** numbers. Quote a single number as a string. A cross-stanza feature such as `s2-hinge` can cover `04-06`.
5. Give each feature a stable ID, name, kind, Russian evidence, English counterpart and state. Use `carried` for the same device in the same place, `moved` for the same job in a new place, `changed` for a substitute and `lost` when nothing takes its place. The *печаль / жаль* rhyme becomes a “sorrow / sorry” echo and is marked `changed`. The builder matches whole words in `ru` and `en`. Use `anchors` for ambiguous matches, with triples of local line, exact phrase and occurrence, counted from one. An empty list intentionally leaves a side unmarked.
6. Append choices as `s2-c1`, `s2-c2` and drafts as `s2-d1`, `s2-d2` in chronological order. Record options, the pick, attribution and reasons. Link decisions to features with `serves` and `breaks`. Keep every complete draft, including punctuation and line breaks. For a locked stanza exactly one draft must be `kept` and match the clean translation. Mark the rest `rejected` or `superseded`. A `compare` entry names phrases in the previous and current drafts. On reopening, preserve the original text and record the new decision.

## Site and verification

GitHub Pages serves `docs/` from main. `tools/edition.py` assembles the sources. `tools/build.py` generates the cycle in `docs/index.html` and `docs/poems/index.html` and each poem at `docs/<slug>/index.html`. Keep the historical root bookmarks pointing at the poem named by `legacy_reader`. For a full reading the builder generates HTML with embedded reading data, the standalone `docs/data/<slug>.js` export and `poems/<slug>/path.yaml` for the public “Drafts and decisions” link. Never hand-edit generated outputs. The current edition has seven quatrains, 28 guided positions (16 on the Russian and 12 on translation, including three paired comparisons of stanza 2 drafts), the full comparison, the English poem and the appendix.

Run from the repository root with Python 3.10+, PyYAML and Node. After changing the poem, gloss or beat marks, run the build once with `--refresh-excerpts` to update only the generated tables inside the Markdown files, then run the checks below.

```sh
python3 tools/check.py collection.yaml
python3 tools/build.py collection.yaml
python3 -m unittest discover -s tools
node --test tools/camera.test.cjs
git diff --check
```

Review beat counts, unresolved anchors and references. The two-beat line at English 5.4 is intentional. Check that a structural migration preserves every record, including unpublished notes, and leaves the entire `docs/` tree byte-identical. For a reader change, serve `docs/` locally with `python3 -m http.server --bind 127.0.0.1 --directory docs 8000` and run `node tools/reader.browser.cjs http://127.0.0.1:8000/` with Playwright and Chromium. Verify affected highlights, comparisons, drafts, direct links and the reading without JavaScript.
