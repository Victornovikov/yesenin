# Working on Yesenin

Yesenin is a close reading of Russian poetry through the process of translating it into English. The site lets readers follow what the Russian does, see the drafts and the choices behind them, and judge what made it into the final English. Preserve the poem, the finished translation, and the record of how it was made.

## Literary workflow

1. Read the whole Russian poem before drafting verse in English. Describe what each stanza does and how it changes the reading of the others. Scan the lines, listen for rhyme and echoes, and track shifts of register, idioms, and recurring images. Keep textual observations, interpretations, and open questions distinct in `reading.md`.
2. When an existing translation is available, audit it against the same features. Use the comparison to decide what the new English should prioritize. Cite and link published translations. Store public-domain originals and the translations made for this project.
3. Set the English form and rank the features each stanza needs to carry. The Russian of «Грубым дается радость…» uses a three-beat dolnik, with loose rhymes on odd lines and firm rhymes on even lines. The English started with three-beat accentual lines and exact rhyme on even lines. The final version uses some slant rhymes. The opening claim comes undone across the poem, lofty diction lands on ordinary or coarse words, and the soul becomes an opening in the body. Read local choices in light of those patterns.
4. Work stanza by stanza. Start with the Russian, a literal line-by-line gloss, and the named features. Draft, critique against those features, revise, and lock the stanza with Victor. Both collaborators can draft and challenge a reading. Victor has the final say on the sense of the Russian and whether the English sounds like a person. The agent supplies scansion, options, and the tradeoffs of each choice.
5. After each lock, compare the Russian and English side by side with beats in bold and meaning threads in color. Revisit earlier stanzas when a later choice exposes drift, an unintended echo, or a repeated word. Preserve the earlier attempt and record why the new one took its place.
6. When a line stalls, return to the reading. Ask what the passage is doing and turn the answer into a concrete constraint on the English. Check consequential claims about dialect, word history, or period usage. Record the source and the limits of what it supports. Distinguish scansion on the page from a reading aloud, and record outside feedback when it exists.

The rules for this translation came from drafts that failed. Leave the source of the speaker’s pain unstated, preserve the poem’s own connections between stanzas, keep its direct statements, and let low words land where they have force. Give each word a job beyond filling a beat or reaching a rhyme. Keep dialect markers proportionate to the Russian. Derive each new poem’s rules from its own reading and attempts.

## Record the translation

Each poem lives under `poems/<slug>/`. `poem.yaml` holds metadata, form, rights, and unresolved factual questions. `original.ru.txt` and `translation.en.txt` hold the clean texts, `gloss.en.txt` holds the literal crib, and `reading.md` holds the interpretation behind the translation.

- In `original.marked.ru.md` and `translation.marked.en.md`, use `**…**` for a syllable carrying a beat and `[…]{thread}` for a span belonging to a thread. A beat can sit inside a thread span, as in `[**ра**дость]{joy}`. Define thread IDs in `path.yaml` and keep both marked texts identical to their clean counterparts once the markup is stripped. Keep the gloss aligned by stanza and line.
- In `path.yaml`, give each feature a stable ID, a short name, the Russian evidence, and its English counterpart. Use `carried` for the same device in the same place, `moved` for the same job in a new place, `changed` for a substitute, and `lost` when nothing takes its place. For example, the rhyme between *печаль* and *жаль* becomes the echo between “sorrow” and “sorry” and is marked `changed`.
- Record word choices with the options considered and the reason for the pick. Keep full stanza attempts in chronological order and mark each `kept`, `superseded`, or `rejected`. Link the reasons to feature IDs through `serves` and `breaks`. For a locked stanza, the one `kept` attempt must match `final` and the clean English. Update the marked English and affected feature entries when a locked line changes.
- Record what the English introduces under `additions`. Keep poem-specific principles with the attempts that prompted them. Use the ledger for counts and verdicts so summaries reflect the current record.

## Site and verification

GitHub Pages serves `docs/` as plain HTML, CSS, and JavaScript. `docs/index.html` loads the current poem’s generated `docs/data/<slug>.js`, which sets `window.POEM` for `docs/app.js`. The seven views are Original, Word for word, Sound, Threads, Attempts, English, and What survived. Keep them aligned with the source files so readers can follow a feature from the Russian to the final comparison.

Edit the poem sources and regenerate the tracked data file whenever a source change affects it. Run these commands from the repo root with Python 3 and PyYAML.

```sh
python3 tools/check.py poems/yesenin-grubym-daetsya-radost
python3 tools/build.py poems/yesenin-grubym-daetsya-radost
```

Read the checker’s output for `ERRORS` and review its beat-count notes. It currently expects seven stanzas. The builder matches whole-word fragments in feature `ru` and `en` fields to text in the marked stanzas. Quote the verse there when possible. Warnings can be appropriate for abstract features or losses. Inspect new warnings for anchors that should be clickable.

For changes to the rendered experience, serve `docs/` locally with `python3 -m http.server --directory docs 8000` and open `http://localhost:8000`. Check the affected layers and verify that any changed highlights, feature cards, attempts, or comparisons agree with the poem files.
