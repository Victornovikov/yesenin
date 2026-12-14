# Layered scrolling and interactive text

Design research for the Yesenin translation site · 13 December 2026

**Try four named stops on a continuous reading page.** Let people scroll through the whole poem and use Previous, Next, or a section link to jump. Keep the literal English beside the Russian from the first line. Give the finished translation a quiet reading space. Put the reasons and drafts after it.

The [original report](original.md) preserves the full seven-layer proposal, technique catalogue, examples, evidence grades and prototype code as submitted. The [source review](sources.md) checks the central claims and links to the local papers. This note applies that evidence to the [four-view redesign](../../../plans/WEBSITE-REDESIGN.md). The four-stop layout is a proposal to test.

## What a reader would encounter

| Stop | Always visible | On request |
| --- | --- | --- |
| **Original and literal English** | Short English introduction, Russian paired with the gloss, then the fuller reading on the same page | Plain reading with annotations hidden |
| **How the poem works** | The poem and gloss, a short account of the sound and meaning, and a clear way to switch between them | Stress, rhyme or a selected thread, plus notes beside the passage |
| **The English translation** | Finished English first, larger and more prominent. Quieter Russian aligned by stanza | A plain English reading and a way back to the comparison |
| **What works and what doesn’t** | A judgment supported by actual lines, including a loss and something the English adds | How we translated it, earlier drafts in order, word choices, reasons and the detailed feature list |

The supplied study proposes seven steps and a bare Russian opening. The redesign combines the first two, brings Sound and Meaning together, and puts draft history after the translation. A **Plain** switch can hide the marks without taking away a beginner’s gloss. Turning notes back on should restore the reader’s stanza and selection.

On wide screens, place the gloss beside each line and notes in the margin where space permits. On phones, follow each Russian line immediately with the gloss. In the finished translation, let the English stanza run uninterrupted before its Russian counterpart. Open notes in place, with the selected word still visible.

## How to tell whether a design helps

**The turn across stanzas 1 and 2.** In Sound, mark the rhyme between *печаль* (sorrow) and *жаль* (pity). In Meaning, show how the final *не жаль* becomes *Жаль* in the next line. Keep the stanza boundary in view. If a pinned stanza hides the first line of stanza 2, it obscures the moment the speaker takes back his claim. This is the first case to try on a phone. [Reading notes](../../../poems/yesenin-grubym-daetsya-radost/reading.md)

**The boy in stanza 5.** Show “drippy / happy” in the finished poem. In the assessment, explain why the closer rhyme “runny / sunny” attached the boy to the previous stanza’s sunlight. Let the reader expand attempts 4 and 5 together. Mark the changed words lightly and keep both versions still. For larger rewrites show whole stanzas. A fixed word-overlap threshold needs testing, and line numbers alone cannot establish that two lines correspond. [Stanza 5 and its drafts](../../../poems/yesenin-grubym-daetsya-radost/stanzas/05/data.yaml#L215)

**A loss with words on both sides.** The words *сух / носу* and “dry / nose” can all be highlighted. What disappears is the Russian rhyme. Conversely, the three-beat pattern is marked carried even though the builder has no individual words to highlight for that entry. Show the editor’s verdict independently of the alignment. Give readers a stanza-level route to every feature. [Rhyme entry](../../../poems/yesenin-grubym-daetsya-radost/stanzas/05/data.yaml#L174) · [Beat entry](../../../poems/yesenin-grubym-daetsya-radost/stanzas/01/data.yaml#L100)

**The final corks.** Give the long *o* in “home, hole, nose, whole, soul” as much room as a loss. Count the four English additions separately from the 63 Russian features. Those 63 comprise 38 carried, 2 moved, 15 changed and 8 lost. Let readers filter after they have seen the examples. The 28 drafts and 22 word choices supply the evidence behind the judgments. [Translation record](../../../poems/yesenin-grubym-daetsya-radost/path.yaml)

## What the current site already does

Local review of revision `c6744bc` and the generated poem data. These observations concern the repository. The deployed site and assistive technology still need testing.

| Area | Current behavior | Implication for a prototype |
| --- | --- | --- |
| Reading without scripts | The HTML supplies a masthead and a JavaScript notice. The poem comes from `window.POEM`. The notice refers to a missing repository link. | Have the existing builder emit readable sections with unique IDs and native disclosure elements. Include the gloss, interpretation, final English and assessment in the HTML. [Page](../../../docs/index.html) · [Builder](../../../tools/build.py) |
| Navigation | A named step, previous and next, seven numbered buttons, arrow keys and `aria-current="step"` already exist. Numeric hashes use `replaceState`. | Keep the explicit controls. Use real section links for intentional jumps so Back works. Preserve the current preview fallback if history updates fail. [Navigation](../../../docs/app.js#L235) |
| Layout | At 60rem and above, steps 6 and 7 use equal columns. The literal gloss still sits under each line. The fixed bar already accounts for the safe area. At a 16px root, numbered buttons are about 30px square and arrows 44px. | Test a four-stop label and jump menu on narrow screens. Check wrapping, zoom and keyboard focus above the bar. [Styles](../../../docs/style.css#L347) |
| Focus and marks | Each selection rebuilds much of the page. Stress marks change rendered text. Russian passages carry language tags. Cards already honor reduced motion. | Preserve focus when switching lenses, return it on close and test copying and finding unaccented words. Offer one thread at a time with text labels. [Rendering](../../../docs/app.js#L53) |
| Alignment | The builder searches for words in each feature’s descriptions. In the current data, 60 features have anchors in both languages, two only in Russian and one in neither. | Reuse shared feature IDs for paired highlighting. Add explicit phrase links only where editorial review calls for them. Support groups of words, repeated occurrences and a missing counterpart. [Matching](../../../tools/build.py#L125) · [Generated data](../../../docs/data/yesenin-grubym-daetsya-radost.js) |

## Navigation and preservation

Give each destination a real HTML anchor. Keep existing shared links useful with a small compatibility mapping. Suggested destinations follow.

| Existing link | Destination |
| --- | --- |
| `#1`, `#2` | `#original` with the gloss |
| `#3`, `#4` | `#sound`, `#meaning` within How the poem works |
| `#5` | `#drafts` within the final assessment |
| `#6` | `#english` |
| `#7` | `#assessment` |

Use section-specific stanza IDs such as `#english-s5` wherever the same stanza appears twice. Deep links to a draft should reveal its enclosing note. Let passive scrolling update the progress indicator without stealing focus or adding a history entry for every line.

Keep the existing poem folders, YAML, marked texts and Python build workflow. A second poem can have its own static page, a shared stylesheet and script, and a link from a short index. Generate fallback HTML and interactive data from the same inputs. Check Cyrillic and Latin with external fonts blocked. Preserve a plain copyable text path for both languages.

## What to test first

1. Give an English-only reader the opening on a phone. Can they explain who gets joy and what the speaker retracts without opening a note?
2. Compare a stacked page with anchored navigation against a one-section-at-a-time stepper using identical copy. Record whether readers reach the translation, how they explain the turn, and where they lose their place. Ask about preference separately.
3. Switch between Sound and Meaning around the stanza break. Follow *жаль* in both directions. Open a draft, return to the English and use Back. Repeat by keyboard, at enlarged text size and with a screen reader.
4. Try a direct stanza link with scripts disabled and again with the data script unavailable. Check that the whole reading path remains available and that notes can still be reached.
5. Only then try a guided **Read with notes** mode. Keep ordinary scrolling and reuse the same stanza, lens and feature selection. Release the pin when the stanza and note cannot fit together. Test reverse scrolling, fast jumps, landscape orientation and the two-stanza turn.

Audio with voluntary playback and line tracking, optional draft attribution, and usage measurement are separate research questions. For the first comparison, observe whether readers can find and explain a particular line. A click count alone cannot answer that question.
