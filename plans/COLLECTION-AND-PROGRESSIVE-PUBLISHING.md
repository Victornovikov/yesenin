# Publishing «Москва кабацкая» one poem at a time

Every poem in the cycle should eventually give an English-speaking reader the same access to the Russian, the translation and the decisions behind it as [«Грубым дается радость…»](../poems/yesenin-grubym-daetsya-radost/). A reader can start with the complete Russian text today. Each later release adds reviewed material to the same page. The other poems can be at different stages.

## First release

The [homepage](../docs/index.html) lists all five complete originals in cycle order. Previous and next links follow the cycle. Contents, where present, navigates within the current poem. The index and individual pages say “Russian only” where that is the available text. The fourth entry links to the full translation and analysis.

| Order | Russian opening | Stanzas | Initial public content |
| --- | --- | ---: | --- |
| 1 | [Я обманывать себя не стану…](../poems/yesenin-ya-obmanyvat-sebya-ne-stanu/) | 7 | Russian only |
| 2 | [Да! Теперь решено. Без возврата…](../poems/yesenin-da-teper-resheno/) | 7 | Russian only |
| 3 | [Снова пьют здесь, дерутся и плачут…](../poems/yesenin-snova-pyut-zdes/) | 8 | Russian only |
| 4 | [Грубым дается радость…](../poems/yesenin-grubym-daetsya-radost/) | 7 | Full reading |
| 5 | [Эта улица мне знакома…](../poems/yesenin-eta-ulitsa-mne-znakoma/) | 9 | Russian only |

**Which cycle?** We follow the five-poem section in Krug’s 1924 *Стихи (1920–24)*. The standalone book *Москва кабацкая* has different contents. See the [academic bibliography, vol. VII, book 3, p. 378](https://biblio.imli.ru/images/abook/russliteratura/Esenin_PSS_7_t7-3_2001.pdf#page=379) and [the publication history](../sources.md#the-russian-poem).

**Which text?** Use the full academic texts. Each new poem records its source, page numbers and date in `poem.yaml`. In poem 3 this means including the sixth stanza, omitted from the Krug printing, and preserving the editors’ date ⟨1922⟩. The page links to the [editors’ note](https://rvb.ru/20vek/esenin/pss7/vol1/notes/099.html).

## What readers gain at each stage

Only the first and last stages are supported by the current build. The middle rows are the implementation plan. Keep work-in-progress status internal. The index should describe what is available to read at each stage.

| Stage | What appears on the page | Ready when |
| --- | --- | --- |
| Russian | Original, stanza anchors, author, date, source, any material textual variant and cycle navigation | Every line and stanza break has been checked against the cited text. |
| Literal English | An English gloss under each Russian line, plus a small explanation of any unfamiliar notation | Every line is aligned, the gloss has been reviewed in context and any uncertainty is identified. The first English title can wait for the verse. |
| Close reading | Sourced introduction and notes on specific sounds, words, form and meaning. Show only the available annotations. | The entire Russian poem has been read. Each published observation points to words the reader can see. Distinguish interpretation from textual and historical evidence. |
| English verse | The full English poem, a direct English link and a comparison with the original. The interlinear gloss remains available. | Victor has locked every stanza. The clean texts, stress marks and aligned passages agree. Recheck decisions that affect distant stanzas. |
| Full reading | An authored path through the whole poem and its translation, independent controls for sound and meaning, uninterrupted English, assessment, drafts, word choices, sources and credits | Each stanza is covered, the translation record is auditable, the reading works across screen sizes and the editorial review is complete. Mark the edition complete. |

A reviewed gloss can appear while the verse is still being drafted. A finished translation can appear while the guided sequence is being written. Work may proceed stanza by stanza in the repository. Publish continuous texts as whole poems so the reader never reaches an unexplained gap. For example, a draft for stanza 6 of poem 3 remains in its translation record while the public page continues to show the complete Russian and any released gloss.

## How to grow one edition

1. **Keep one address.** [collection.yaml](../collection.yaml) controls membership and order. The cycle is at `/` and the earlier `/poems/` URL still works. Each edition lives at `/<slug>/`. Preserve old root bookmarks such as `/#opening` by forwarding the original fragment and query to the edition named in `legacy_reader`. Keep the homepage’s own anchors under `#cycle-` to avoid collisions. Preserve `#original` and `#original-sN` when the presentation changes. Link to a section only when it exists.
2. **Separate publication from drafting.** Today `status: wip` releases only the cited original and `status: complete` invokes the full reader. Before releasing the first gloss, add an explicit list of reviewed sections to the poem metadata. Render the index, navigation and available controls from that list. A new file or a draft marked kept cannot publish itself. Fail a build that declares a section without its required data. Keep the previous release available until the new one passes.
3. **Build the literary record as work happens.** Read the whole Russian text and document its form, register and recurring features in `reading.md`. Check existing translations where available. Add `gloss.en.txt` and the marked Russian. Use [the two-file stanza format](../README.md#editing-one-stanza) for readings, choices, rejected drafts, revisions and reasons. Record the poem’s own principles and additions in `translation.yaml`. Keep unknowns open. Generate previews only for text that exists.
4. **Make the reader fit the poem.** Use stanza boundaries in the source to derive line references, progress and navigation. Remove fixed assumptions about seven quatrains, 28 lines, six threads and seven acts in the edition loader, renderer, screenplay and browser code. Test poem 3 with eight stanzas and poem 5 with nine. Keep the existing poem’s URLs, highlights and data exports covered by regression tests.
5. **Write a new guided reading for each poem.** Let its strongest translation problems determine the sequence. Choose examples from real decisions and retain all attempts in the appendix. Move special cases such as the six attempts at stanza 2 into the relevant poem’s presentation files. The [current screenplay](VISUAL-SCREENPLAY.md) is one example. No poem needs a fixed number of scenes, drafts or features.
6. **Check depth before marking an edition complete.** Compare the Russian and the finished English for each feature. Account for what was carried, moved, changed or lost and what the English added. Explain consequential tradeoffs with the actual wording. Include a sourced introduction, working credits, unresolved questions and limits of review. Preserve this record if a stanza is reopened.

## Reader and release checks

Follow the [design research](../research/design/layered-scrolling/README.md) and [reading sequence](WEBSITE-REDESIGN.md). Keep the full released texts readable in static HTML. Use ordinary vertical scrolling, an inline note on narrow screens and a margin note when space permits. Provide a direct route to each complete text. Emphasis needs a cue beyond colour. Motion, optional notes and draft comparisons must leave readers able to return to the passage.

- Check each source against the cited edition for word order, punctuation, line breaks, stanza divisions and editorial dates. Check the cycle order separately.
- Run the [collection build and tests](../README.md#building-the-site). Verify that private drafts do not appear in the generated HTML or scripts. Repository files remain accessible to anyone with repository access.
- On phone and desktop, follow the entire cycle in both directions, including the transition through the fourth poem. Test deep links, keyboard navigation, disabled JavaScript and reduced motion. Confirm that a Russian-only page offers no controls for missing sections.
- Compare the previous release before publishing. Check existing translations, notes, drafts and links for unintended changes. Release each poem independently when its new material is approved.

**Next milestone.** Prepare one complete interlinear gloss and test the intermediate release alongside the other three Russian-only pages and the existing full reading. Poem 3 would exercise the longer layout and the distinction between a 1924 printing and a later scholarly text.
