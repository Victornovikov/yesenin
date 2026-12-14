# Yesenin in English · Visual screenplay

**Грубым дается радость… · Joy is given to the rough**<br>
Sergei Yesenin · 1923 · English verse by Victor Novikov

[Running order](#order) · [Camera and reading](#camera) · [First frame](#v01-1) · [Turn at the stanza break](#v04-3) · [English enters](#v15-1) · [All lenses](#v23-3) · [Clean English](#v24-2) · [Appendix](#appendix) · [Full texts and marks](#lines) · [Draft register](#drafts) · [Word register](#choices) · [Feature register](#ledger) · [Build and test](#build) · [Audit](#audit)

**A reader who does nothing but scroll down should see a whole Russian poem, learn how it works, watch a whole English poem take shape, then read it in silence.** Work back up the page to look again. The English reader need never know Cyrillic to follow the argument.

This is the implementation script for the next edition. It supersedes the competing layouts in the [earlier plan](WEBSITE-REDESIGN.md) for this exercise. It describes a proposed experience. The present production reader remains a source of texts, decisions, assets and working controls. The script makes no release changes.

## 01 · How to read this file

- **A scene** asks one literary question. Each has a source reference and a test. **A viewport** is a composition that can be left at rest. **A transition** describes the arrival at that composition from the previous one. Read the schedule from top to bottom. Each outgoing move is specified once, on its destination.
- **94 positions** through V26.2 form the complete vertical path. Fourteen of those are reading checkpoints inside two continuous poems. V27.1–V28.3 describe eight optional states, combinable in any order. AX identifies an optional appendix destination. IDs are production references. Keep them off the printed page.
- **Reader copy** is set in blockquotes, literal control labels in quotes, and the complete registers in this file. Render each cited verse range from the [line register](#lines), including punctuation. “No added copy” means that the verse or the picture carries the moment alone. Diagram brackets, line codes, omissions indicated by dots in drawings and camera instructions are for the team. Preserve the poet’s own ellipses. A repeated quotation in a diagram never adds another note. Where the diagram abbreviates a line, the register supplies the full wording. In quoted cues the slash between pronunciation examples separates voices or phrases. It adds no verse punctuation.
- The cover’s title is the sole advance glimpse of the English verse on the default path. The two readings are uninterrupted. Explanation of abandoned possibilities, the assessment, statistics and attribution of collaboration live in the appendix. The reader can leave the path deliberately and come back.
- **Working duration** around 10–15 minutes with the two readings. The scripted cues through V26 contain roughly 1,250 words, including repeated titles and control labels. Most of the length of this file is implementation detail and optional evidence. This is a pacing hypothesis. Nobody has to keep up with a clock. Check reading times and willingness to continue with readers before deciding which captions to trim.

<a id="order"></a>

## 02 · Running order

The seven act names are the exact Contents labels. Each scene name after its number is the short label for a saved place. The editorial questions below guide the team.

| Act | Question | First and last visible change |
|---|---|---|
| I · First reading | Can I read the whole thing now? | Painted title → every Russian line with its gloss → 1923 |
| II · A man in a tavern | How does “no one” lead to corks? | First claim → a warning to a boy → a possible answer |
| III · How the lines work | What does the ear know before we do? | Three beats → shifting rhymes → six paths of meaning |
| IV · The English takes shape | Can the second voice follow the first? | Empty right measure → all seven English stanzas |
| V · Together | Can the eye follow several connections at once? | Two possessives → all marks on both poems |
| VI · The English poem | How does it read alone? | Marks and Russian withdraw → 28 clean English lines |
| VII · Read it another way | What would I like to check? | Optional lenses → a quiet ending and a way into the appendix |


| Scene | Viewports | Editorial question or action |
|---|---|---|
| [01 · On the threshold](#scene-01) | V01.1–V01.3 | Offer a question an English reader can carry into the tavern. |
| [02 · Read to the last line](#scene-02) | V02.1–V02.7 | Let all seven stanzas pass before offering an interpretation. These seven position marks are a single continuous reading. |
| [03 · Who gets what?](#scene-03) | V03.1–V03.4 | Establish the speaker’s rule and the exception he makes for himself. |
| [04 · One word across the white space](#scene-04) | V04.1–V04.5 | Let the reader catch the reversal a beat before the explanation. |
| [05 · Who does the walking?](#scene-05) | V05.1–V05.3 | Connect the dogs to the tavern by sound and leave the cause of his drinking open. |
| [06 · The room](#scene-06) | V06.1–V06.4 | Show the single attempt to join a crowd and the drop from national belonging to a pair of trousers. |
| [07 · Through the glass](#scene-07) | V07.1–V07.3 | Follow his gaze from the silent room to the street. Give the pain a name without an explanation. |
| [08 · The one happy person](#scene-08) | V08.1–V08.4 | Let the boy put the opening rule in doubt. Give his adjectives time to sound together. |
| [09 · An instruction to a stranger](#scene-09) | V09.1–V09.4 | Turn a gesture of the boy into a warning from the man. |
| [10 · What his hands are doing](#scene-10) | V10.1–V10.3 | Hear his certainty break and allow the corks to appear before the interpretation. |
| [11 · Why corks?](#scene-11) | V11.1–V11.3 | Offer a reading that accounts for both figures. Leave the cause of the ache open. |
| [12 · What keeps time](#scene-12) | V12.1–V12.5 | Teach three beats through variation. Bring back the sound of the speaker in the room, the street and the confession. |
| [13 · The ends of the lines](#scene-13) | V13.1–V13.3 | Separate a firm landing from a glancing echo. Let the ear travel the whole poem. |
| [14 · Where the words go](#scene-14) | V14.1–V14.4 | Follow six paths through the Russian and prepare the work of translating. |
| [15 · A place for the English](#scene-15) | V15.1–V15.4 | Give the literary translation its own measure. Establish a first pair of lines, then finish the denial. |
| [16 · Carry a phrase across the gap](#scene-16) | V16.1–V16.3 | Complete the turn with the same words, then allow the road to lead. |
| [17 · The turn of a question](#scene-17) | V17.1–V17.3 | Bring the challenge to the room into an English speaking voice. |
| [18 · Where the heat begins](#scene-18) | V18.1–V18.3 | Make the line break, the gaze and the wet word audible in English. |
| [19 · How the boy comes in](#scene-19) | V19.1–V19.3 | Let the words and the spacing do the work here. Give the boy the easiest breath of the English poem. |
| [20 · From the nose to the soul](#scene-20) | V20.1–V20.3 | Carry the gesture and the tenderness through a change of address. |
| [21 · Finish with the corks](#scene-21) | V21.1–V21.3 | Build the last four lines in three breaths. Make the last word a possessive. |
| [22 · Two possessives](#scene-22) | V22.1–V22.2 | Use the very last word to bring the previous warning back. Keep the register intimate. |
| [23 · Together](#scene-23) | V23.1–V23.4 | Let the reader see how the three systems intersect before the page falls quiet. |
| [24 · Let the English stand](#scene-24) | V24.1–V24.2 | Remove the guides in the order they can now be spared. Give the finished verse its own page immediately. |
| [25 · Read it through](#scene-25) | V25.1–V25.7 | Let the new poem be read at the reader’s own speed. The English exists once from title to final period. |
| [26 · Read it another way](#scene-26) | V26.1–V26.2 | Make exploration optional and attach its controls to the English the reader has just finished. |
| [27 · Lenses on the English](#scene-27) | V27.1–V27.5 | Describe every result a reader can call up. These are alternate views of the same line, outside the compulsory scroll. |
| [28 · Bring back the Russian](#scene-28) | V28.1–V28.3 | Allow a reader to check the finished English against its source and reach the record for the line they chose. |

<a id="camera"></a>

## 03 · What stays on the page

### The sheet and its margins

Treat the poem as a sheet with seven four-line groups. The screen is a window onto the sheet. **R04** means the fourth Russian line with **G04** set immediately beneath in muted, upright, warm gray. **E04** is the fourth line of finished verse. **P04** is a pronunciation aid. All four are printed in the [register](#lines). A range includes both endpoints. A plus sign between ranges means two honestly separated excerpts. Each omission has a numbered label. No other lines silently disappear inside an excerpt.

The table in every scene gives three arrangements. A number is the desired extent of the shot. Put the named evidence in the safe area first. A reading range can extend below the fold. Allow its remaining lines to scroll into view at their full size. Spare surrounding lines may show quietly at an edge if there is room. Do not hide nearby words just to simulate a crop.

| Reference | Working composition | Where commentary goes |
|---|---|---|
| **D · 1440 × 900** | Allow 64 px above for the masthead. Center a sheet up to 1,296 px wide. Before English, about 56% for R/G and 32% for the note. In parallel, about 36% R/G, 36% E, 22% for the note, with gutters between. | Put it level with the evidence. A brief floating note may cross vacant paper if no line, arc or shortcut sits behind it. |
| **L · 1280 × 720** | Allow 56 px above. Up to 1,168 px of working width. Keep full reading size by shedding peripheral lines. Allow two verse measures of roughly 420 px, then the remaining margin. | Use the margin if it fits. Otherwise move the note below the focused group and let it scroll. A short screen can stay in this shot for several scrolls. |
| **M · 390 × 844** | Allow 52 px above, 18–22 px on either side, one column. Each Russian line owns one lower English line, plus pronunciation on the named sound cues. Give arcs a narrow outside gutter. | Put the note below the last line it discusses. Pin at most the active pair or short group, only when it occupies at most 40% of the usable height and the next note fits. Release before its last line would be obscured. |

The dimensions are references at normal text size. Test 320 × 600, landscape 740 × 375, 200% zoom and enlarged system text as well. Use the width and height left after controls, safe areas and wraps. Give a narrow desktop window the single-column arrangement. A tablet may support parallel verse with a note underneath. Readers can always use browser zoom.

### Type, drawing and emphasis

Use [the edited empty stage](../docs/images/theatrical-stage.jpg) once, with the [local typefaces](../docs/fonts/fonts.css). Preserve the black structure on the left, the opening of white paper and the vermilion plane. Fit the live English title into the plane. On a tight crop extend the paper to keep every letter visible. Use a single drawn rule at act changes and the same fine line for sound arcs. Keep the rest of the sheet quiet. Decorative art is silent to assistive technology.

| Frame name | D / L / M target size in CSS px | Intended use |
|---|---|---|
| Cover | Oranienbaum 58 / 48 / 29 for English, Spectral italic 28 / 24 / 18 for Russian | Adjust the crop and two lines as a unit. Keep the Russian as live type. |
| Body | Golos Text 18 / 17 / 16 for notes, 14 / 14 / 14 for controls | Up to 42 characters per note line, about 1.45 leading. Up to 60 characters for appendix prose. |
| Page | Spectral 24 / 22 / 20 | Standard reading. Set verse at about 1.3 leading. |
| Wide | Spectral 21 / 20 / 19 | Context across a break. Trim context before reducing type. |
| Close | Spectral 32 / 28 / 23 | Two or three lines. Wrap with a hanging indent if needed. |
| Word | Spectral 60 / 48 / 34 for the separate word study | The complete source line stays at Page size with its own gloss. |
| Pair | Spectral 24 / 22 / 20 | Selected passages stacked in their original order, with explicit omissions. Use 22 / 20 / 19 when both languages are present. |
| Band | Spectral 22 / 20 / 19 | Russian paired with literary English. Single lower line on M. |
| Map | Seven groups of four marks, plus Page-size evidence | A locator for the entire sheet. If all 28 pairs fit at Wide size, keep real type. Otherwise use short strokes proportional to the lines and a full-size inset of the named evidence. Never ask anyone to read miniature verse. |
| Solo | Spectral 26 / 24 / 21 | Single English poem, left aligned in a centered measure, normal verse spacing and six generous stanza breaks. |

**Gloss.** Golos Text 15 / 14 / 14 px, regular, immediately under the complete Russian line, 1.35 leading. If R wraps, its continuation comes before G. Use roughly 2 px between R and G, 10–14 px before the next R, and an additional 24–32 px between stanzas. A gloss can turn a thread color or receive a short cue. It never receives scansion, an italic sound mark or a sound arc. In parallel, align the R/E first baselines and let the taller cell determine row height. Solo closes those extra spaces.

**Paper.** Warm paper `#FAF7F0`, ink `#201B18`, gloss `#645B52`, red `#A32C20`, blue `#325874`. Start with the six named colors in the [thread key](#threads). Keep unselected verse legible, even during focus. Check the resulting composited contrast at a minimum of 4.5 to 1 for normal text. Use full ink when uncertain. User-selected dark or white paper needs corresponding contrasts and a separate light cover plate.

**Focus.** A brief cue uses a slim underline and normal weight. A named thread uses color, a keyed label and a faint baseline stripe. A beat uses true 700 weight on just the marked syllable. Sound uses italics on the selected whole phrase plus a fine external arc. Use the true bold italic face where those marks overlap. A focused Russian phrase lights its literal counterpart and the corresponding literary phrase whenever built and visible. The light moves by meaning. The two arcs independently follow the actual sounds. Never join the two languages by a line across the gutter.

### What the reader can do from the start

- **Masthead** · “Yesenin in English” links to the opening. “Original”, “English”, “Contents” and a fine overall progress rule. D/L show “{act number} of 7 · {act name}”. M shortens the brand to “Yesenin” and puts the act label, shortcuts and progress words in Contents. Keep Contents one tap away. Use “Open contents” on its icon. Retreat to a small edge control during the clean English reading. Never float it over a line.
- **Contents** · “Read from the beginning”, the seven act names above, “Original with literal English”, “English translation”, “Appendix”, “Listen in Russian ↗”, “Reading settings”, “Close”. Offer “Stanza 1” through “Stanza 7” inside each complete poem. The cover’s “Read the poem ↓” goes to V02.1 and “Read in English ↗” to V24.2. A deliberate shortcut can read ahead. On return offer “Resume at {scene name}”. Preserve a separate place for the main narrative.
- **Reading settings** · “Text size” with “Small”, “Regular”, “Large”. “Paper” with “Warm”, “White”, “Dark”. “Reduce motion”, “Read without camera movement”, “Reset reading settings”. Motion preferences from the operating system take precedence. “Listen in Russian ↗” opens the [archived performance](https://staroeradio.ru/audio/18186). “Read by Rafael Kleiner. Opens the recording archive.” Audio is optional, external and never starts automatically.
- **Literal / Poetic on M** · The Russian stays above the switchable lower line in comparisons. Default Literal through V15.1. From V15.2 onward the automatic choice is Poetic on completed lines and Literal on lines still waiting for verse. Label a mixed block once, “Literal until the verse arrives”. On an explicit choice apply it to the whole passage, including future lines, and retain it through later scenes. An explicit Poetic request can look ahead. Use a quiet “Reading ahead” label and “Follow the story” to restore the automatic choice. Make both actions available from Contents even before Act IV. Honor a return to Literal without losing the synchronized highlights or changing the authored frontier. D/L always keep G under R on the narrative path.
- **Solo exception** · At V24.2 everyone gets clean E alone. No two-option switch is needed here. Preserve the earlier preference for a backward scroll. After the last line, “Show Russian” restores the optional comparison. Its initial M lower line is Poetic. A manual choice there belongs to exploration.

<a id="flow"></a>

## 04 · Directing a vertical scroll

**All progress is distance down a normal page.** Scroll down advances the argument. A camera pan toward an earlier stanza can travel up the sheet even while the reader continues downward. A pan to the English is accomplished by downward scrolling. There is no horizontal gesture, scroll locking, snap point, auto-advance, time limit or click needed to finish the story.

Let **H** be the available reading height after the masthead, safe areas and persistent controls. Measure rendered text after fonts load and at every change of width or type size. Each viewport has an arrival, a readable resting composition and, when needed, a continuation. The percentage ranges below apply only to the local arrival. These are starting values to test.

| Arrival | Suggested travel | What moves during the indicated scroll progress |
|---|---|---|
| O · Opening | 0 H | Present the title and controls at rest. All type is already legible. |
| F · Read | Actual block height | 0–100% native document movement. Adjacent F rows describe checkpoints on one sheet. Introduce no extra spacer between stanzas. |
| P · Pan | 0.38 H | 0–15% release the prior note. 15–60% track the specified lines. 60–80% settle focus and cues. 80–100% show the complete note and hold. |
| I · Move closer | 0.34 H | 0–20% hold the target in its old place. 20–60% move the frame toward the target and enlarge by one type step. 60–80% apply the named marks. 80–100% rest. |
| Z · Widen | 0.45 H | 0–20% clear the old note. 20–50% show surrounding lines or the map. 50–75% register the target, reopening it if named. 75–100% rest. |
| H · Hold | 0.24 H | Camera fixed. 0–20% remove obsolete marks. 20–60% introduce successive cues in reading order. 60–100% hold with the new words. A specified percentage in a cue overrides the default. |
| C · Compare | 0.40 H | 0–25% locate both endpoints, using the map for a distant pair. 25–55% change to the labeled extracts or local relationship. 55–75% show matching cues. 75–100% hold. |
| B · Change the columns | 0.48 H | 0–20% clear the note. 20–55% pan toward the new measure. 55–75% settle line spacing and language. 75–100% hold. M exchanges the lower text in place or starts Solo in flow. |
| T · Reader choice | No scroll charge | On tap, keyboard activation or choice change, update the selected state immediately. Keep the evidence and its offset. Repeating the action restores the preceding state where applicable. |
| J · Named jump | No scroll charge | Save the old anchor and open the requested target with a heading and visible focus. Back restores the saved position. |

**Reading takes priority over choreography.** Every positioned view has a full-size reading block. If the combined text, pronunciation, controls and note exceed H, release the pin and let the extra height pass naturally in the same viewport ID. The end marker comes after the last visible line and note. A later editorial move cannot begin until that marker has entered the safe area on the way down. A frame that fits holds through its last interval. Give prose actual layout height, even if a floating copy is drawn beside the poem. Do not stack artificial blank pause screens after short captions.

**Example.** For a 1,200 px stack and 800 px available, the continuation takes at least 400 px of ordinary document travel before the next move. For a phone with a 1,650 px stack and 690 px available it takes 960 px. If the next position only changes marks on those same lines, preserve the anchor and add just the new material. No miniature scroll area inside a stanza. In V02 and V25, measure the continuous reading once, never sum overlapping windows.

On the phone a hold with a new comment can become ordinary vertical travel of that comment while the passage stays in place. If it cannot fit, release the passage, precede the note with the two relevant words and continue under the same ID. Retain both sides of the denial at 04–05 whenever possible. For a very short screen, repeat the pair as “не жаль · Жаль” with “no one is a pity · A-pity” above the note. In English use “sorry for · Sorry for”. Decorative duplicates do not enter the accessible reading order.

**Reversal.** Going up unwinds the same intervals. First retrace any continuation. Restore the outgoing words, previous zoom, selected phrases, earlier English frontier and camera anchor in reverse order. Reaching 04 from 05 never skips the gap. Reaching V24.1 from V24.2 brings the Russian and gloss back together. Explicit reader settings survive. Quick scrolling may skip animation but must land in a complete scene.

## 05 · The screenplay

Each framing cell gives the type preset and the evidence in the window. D and L keep the gloss with every R. M uses the lower-line rule. E ranges are the visible literary lines, with the earlier completed stanzas still on the sheet above. Unbuilt positions contain paper. Only the named marks are active per position, except where a cue explicitly carries them forward. The [arrival schedule](#flow) supplies percentages for every ID. The drawings show significant compositions, with the tables specifying every intermediate change.

## Act I · First reading

<a id="scene-01"></a>

### 01 · On the threshold

Offer a question an English reader can carry into the tavern.

```text
D / L   YESENIN IN ENGLISH                      Original   English   Contents
        Sergei Yesenin  ·  1923                 Грубым дается радость…
        |\\            /________________________
        | \\   (  *  )/    Joy is given         /   [paper]
        |__\\       /          to the rough   /
        A man in a tavern ...                  Read the poem ↓

M       Yesenin                    Contents
                  Грубым дается радость…
        |\\   ( * )   Joy is given
        |/                to the rough
        Sergei Yesenin  ·  1923
        [introduction, then both shortcuts]
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V01.1](#v01-1) · **O** | Cover · full plate | Cover · shallow plate | Cover · art then title copy |
| [V01.2](#v01-2) · **F** | Body · below plate | Body · under title | Body · below image |
| [V01.3](#v01-3) · **P** | Map · R01–28 at left | Map · R01–28 at left | Map · seven stanza groups above R01 |

<a id="v01-1"></a>

#### V01.1 · Open on the stage

**[O](#flow) at entry** · Set the Russian in the upper right paper, the two-line English title in white on the red plane. Keep the black left support. Print “Yesenin in English” and “Sergei Yesenin · 1923”.

> Грубым дается радость…<br>
> Joy is given<br>
> to the rough

<a id="v01-2"></a>

#### V01.2 · Travel down past the plate

**[F](#flow) from V01.1** · The title can leave by the top. Put the question and the two shortcuts in ordinary flow. Both links are optional.

> A man in a tavern tells us who gets to be happy. By the end he’s collecting corks. How does he get from one to the other?<br>
> Read the poem ↓<br>
> Read in English ↗

<a id="v01-3"></a>

#### V01.3 · Pan down to the head of the sheet

**[P](#flow) from V01.2** · Give a brief overview of the six breaks in the paper, with one empty writing space to the right on wide screens. Set the legend before R01. Use an abstract line map if type would be too small. No reader must decipher miniature verse.

> Russian with literal English<br>
> Each Russian line has its English meaning underneath. Hyphens join words that stand for a single Russian word.

**Source** · poem.yaml · essay.artwork · sources.md, The Russian poem

**Check** · The illustrated title is selectable. Both shortcuts work from the opening, including via Contents when the cover extends below the fold. No translation line has appeared in the poem yet.

<a id="scene-02"></a>

### 02 · Read to the last line

Let all seven stanzas pass before offering an interpretation. These seven position marks are a single continuous reading.

```text
D / L    01    Грубым дается радость,             [clear paper]
               To-the-coarse is-given joy,
               Нежным дается печаль.
               To-the-tender is-given sorrow.
               ...
               Мне никого не жаль.
               To-me no one is a pity.

         02    Жаль мне себя немного,
               A-pity to-me myself a-little,
               ...

M        01    Грубым дается радость,
               To-the-coarse is-given joy,
               ...
         02    Жаль мне себя немного,
               A-pity to-me myself a-little,
               [ordinary reading continues]
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V02.1](#v02-1) · **F** | Page · R01–12 | Page · R01–08 | Page · R01–06 |
| [V02.2](#v02-2) · **F** | Page · R05–16 | Page · R05–12 | Page · R05–10 |
| [V02.3](#v02-3) · **F** | Page · R09–20 | Page · R09–16 | Page · R09–14 |
| [V02.4](#v02-4) · **F** | Page · R13–24 | Page · R13–20 | Page · R13–18 |
| [V02.5](#v02-5) · **F** | Page · R17–28 | Page · R17–24 | Page · R17–22 |
| [V02.6](#v02-6) · **F** | Page · R21–28 | Page · R21–28 | Page · R21–26 |
| [V02.7](#v02-7) · **F** | Page · R25–28 | Page · R25–28 | Page · R25–28 |

<a id="v02-1"></a>

#### V02.1 · Open to reading size, then read down through stanza 1

**[F](#flow) from V01.3** · Open the first line at reading size. Keep the space after 04.

*No added copy.*

<a id="v02-2"></a>

#### V02.2 · Read down through stanza 2

**[F](#flow) from V02.1** · Let 05 follow 04 in silence. Keep the line break before 08.

*No added copy.*

<a id="v02-3"></a>

#### V02.3 · Read down through stanza 3

**[F](#flow) from V02.2** · Both questions and the small glass belong to the same block.

*No added copy.*

<a id="v02-4"></a>

#### V02.4 · Read down through stanza 4

**[F](#flow) from V02.3** · Leave the subject of 15 on 16. Preserve the one-line delay.

*No added copy.*

<a id="v02-5"></a>

#### V02.5 · Read down through stanza 5

**[F](#flow) from V02.4** · Allow 17 to wrap with a hanging indent. Keep all four verse units.

*No added copy.*

<a id="v02-6"></a>

#### V02.6 · Read down through stanza 6

**[F](#flow) from V02.5** · Keep the break between 23 and 24. No hint appears on the village word.

*No added copy.*

<a id="v02-7"></a>

#### V02.7 · Read down through stanza 7

**[F](#flow) from V02.6** · Show both ellipses on 25, the dash on 27 and the period on 28. Print “1923” below the final gloss, followed by one stanza gap.

*No added copy.*

**Source** · R01–28 · G01–28 · original.ru.txt · gloss.en.txt · poem.dated

**Check** · A reader can select through a stanza break. Count 28 Russian lines and 28 glosses. Going from 04 to 05 or 20 to 21 adds no label, note, pause, sticky reset or automatic jump.

## Act II · A man in a tavern

<a id="scene-03"></a>

### 03 · Who gets what?

Establish the speaker’s rule and the exception he makes for himself.

```text
D / L    [R01 + G01]               The coarse get joy.
         [R02 + G02]               The tender get sorrow.
         [R03 + G03]               ...
         [R04 + G04]

M        [R01 + G01]
         [R02 + G02]
          — The coarse get joy. ...
         [R03 + G03, R04 + G04 in next frame]
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V03.1](#v03-1) · **Z** | Wide · R01–08 | Wide · R01–06 | Page · R01–04 |
| [V03.2](#v03-2) · **I** | Close · R01–02 | Close · R01–02 | Close · R01–02 |
| [V03.3](#v03-3) · **H** | Close · R01–02 | Close · R01–02 | Close · R01–02 |
| [V03.4](#v03-4) · **P** | Page · R01–04 | Page · R01–04 | Page · R03–04 |

<a id="v03-1"></a>

#### V03.1 · Pull out from 28, return up the sheet, open on 01

**[Z](#flow) from V02.7** · Let the last line clear first. A line of ink from the plate points to the beginning. Use one change of scale through the overview. M cuts from the end marker to the first stanza.

> Let’s go back to his rule.

<a id="v03-2"></a>

#### V03.2 · Zoom in on the pair

**[I](#flow) from V03.1** · Cue Грубым ↔ To-the-coarse and Нежным ↔ To-the-tender. Then bring радость ↔ joy and печаль ↔ sorrow up to full ink.

> The coarse get joy. The tender get sorrow. Run a finger over those first two words. They could describe the feel of skin.

<a id="v03-3"></a>

#### V03.3 · Hold the pair

**[H](#flow) from V03.2** · Clear the four cues. Underline both дается ↔ is-given. Keep the recipients and the two gifts legible.

> Who hands out these gifts? The same verb comes twice. We never see the giver.

<a id="v03-4"></a>

#### V03.4 · Ease down to the two declarations

**[P](#flow) from V03.3** · Cue Мне ↔ To-me twice, then ничего ↔ nothing and никого ↔ no one. Keep the comma on 03 and the full stop on 04.

> Now he starts two lines with “to me”. He needs nothing. He pities nobody. Is he one of the coarse or one of the tender?

**Source** · claim · [s1-given](#s1-given) · [s1-rough-tender](#s1-rough-tender) · [s1-attack](#s1-attack) · [s1-emotion-last](#s1-emotion-last)

**Check** · Both instances of дается and is-given are visible together. Do not mark sorrow as the speaker’s until he speaks of himself.

<a id="scene-04"></a>

### 04 · One word across the white space

Let the reader catch the reversal a beat before the explanation.

```text
D / L                                    M
  Мне никого не жаль.                    Мне никого не жаль.
  To-me no one is a pity.                To-me no one is a pity.

  Жаль мне себя немного,    [silence]    Жаль мне себя немного,
  A-pity to-me myself a-little,          A-pity to-me myself a-little,
  Жалко бездомных собак.                 Жалко бездомных собак.
  A-pity the homeless dogs.              A-pity the homeless dogs.
                              04.4  ->   [note below the three lines]
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V04.1](#v04-1) · **C** | Page · R01–04 | Page · R02–04 | Page · R02–04 |
| [V04.2](#v04-2) · **P** | Page · R02–07 | Page · R03–06 | Page · R04–06 |
| [V04.3](#v04-3) · **H** | Page · R02–07 | Page · R03–06 | Page · R04–06 |
| [V04.4](#v04-4) · **H** | Page · R02–07 | Page · R03–06 | Page · R04–06 |
| [V04.5](#v04-5) · **I** | Close · R05–06 | Close · R05–06 | Close · R05–06 |

<a id="v04-1"></a>

#### V04.1 · Reframe the last words of 02 and 04

**[C](#flow) from V03.4** · Draw Russian arc A1. Gloss cues sorrow and pity. Print the two reading sounds in a small rail. Leave line 03 in place.

> pechál’ · zhál’<br>
> Sorrow and pity rhyme. Listen to the way the last word shuts the stanza. One syllable.

<a id="v04-2"></a>

#### V04.2 · Pan down until the gap is central

**[P](#flow) from V04.1** · Clear the arc and sound rail. Keep only не жаль and the gloss phrase “no one is a pity” in the Pity color. Show the next stanza in ordinary ink.

*No added copy.*

<a id="v04-3"></a>

#### V04.3 · Hold the gap

**[H](#flow) from V04.2** · Keep the denial. Bring up Жаль ↔ A-pity at 25%, Жалко ↔ A-pity at 55%. Reveal the Pity label. Leave the gap empty.

*No added copy.*

<a id="v04-4"></a>

#### V04.4 · Hold for the note

**[H](#flow) from V04.3** · Keep exactly those marks. Place the words beside the break on D/L and below 06 on M.

> The word that ends his denial begins his confession.

<a id="v04-5"></a>

#### V04.5 · Move in one line lower

**[I](#flow) from V04.4** · Clear the color. Cue немного ↔ a-little, then бездомных ↔ homeless. Let the second gloss run to its end.

> A little pity for himself. He measures it out. For the dogs, he puts no limit on it.

**Source** · rhyme · reversal · [s1-rhyme-sorrow-pity](#s1-rhyme-sorrow-pity) · [s1-hard-close](#s1-hard-close) · [s2-hinge](#s2-hinge) · [s2-a-little](#s2-a-little) · [s2-homeless](#s2-homeless)

**Check** · Read aloud only the glosses for 04–06. The denial must reverse even without color. At 390 × 844, 04 and 05 share a frame. Keep a real stanza gap and no note between them.

<a id="scene-05"></a>

### 05 · Who does the walking?

Connect the dogs to the tavern by sound and leave the cause of his drinking open.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V05.1](#v05-1) · **P** | Page · R05–08 | Page · R05–08 | Page · R05–08 |
| [V05.2](#v05-2) · **H** | Page · R05–08 | Page · R05–08 | Page · R05–08 |
| [V05.3](#v05-3) · **H** | Page · R05–08 | Page · R05–08 | Page · R05–08 |

<a id="v05-1"></a>

#### V05.1 · Pull back and pan down

**[P](#flow) from V04.5** · High word on 07, then Low landing on в кабак ↔ into the tavern. Use label and color for each.

> A straight road. Where would you expect an honest path to take him?

<a id="v05-2"></a>

#### V05.2 · Hold for the destination

**[H](#flow) from V05.1** · Clear the thread colors. Cue дорога ↔ road and привела ↔ has-led. Preserve the awkward word order in the gloss.

> Into a tavern. And look who does the leading. The road does. He never says why he went.

<a id="v05-3"></a>

#### V05.3 · Hold for the sound

**[H](#flow) from V05.2** · Arc A2 between 06 and 08. Keep the line about the road between the endpoints.

> sobák · kabák<br>
> Dogs and tavern. The rhyme puts him in the company of the strays.

**Source** · road · [s2-straight-road](#s2-straight-road) · [s2-led](#s2-led) · [s2-rhyme-dogs-tavern](#s2-rhyme-dogs-tavern) · [s2-tavern](#s2-tavern) · [s2-into](#s2-into)

**Check** · The first frame offers the road before the destination receives emphasis. No arrow connects pity to drinking.

<a id="scene-06"></a>

### 06 · The room

Show the single attempt to join a crowd and the drop from national belonging to a pair of trousers.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V06.1](#v06-1) · **P** | Wide · R07–12 | Page · R09–12 | Page · R09–12 |
| [V06.2](#v06-2) · **I** | Close · R10–12 | Close · R10–12 | Page · R10–12 |
| [V06.3](#v06-3) · **H** | Close · R10–12 | Close · R10–12 | Page · R10–12 |
| [V06.4](#v06-4) · **P** | Page · R10–14 | Page · R11–14 | Page · R12–13 |

<a id="v06-1"></a>

#### V06.1 · Pan from кабак into the room

**[P](#flow) from V05.3** · Cue вы ↔ you, дьяволы ↔ devils, then Иль ↔ Or. Keep both question marks.

> He speaks to the room. “Or” makes the second question sound like an answer to a charge we haven’t heard.

<a id="v06-2"></a>

#### V06.2 · Zoom to the claim of kinship

**[I](#flow) from V06.1** · Cue сын страны ↔ son of the country and Каждый из нас ↔ Each of us. Then hold the gloss for has-pawned (at some time).

> For the only time in the poem he can say “us”. What have they all done, at one time or another?

<a id="v06-3"></a>

#### V06.3 · Hold the two line ends

**[H](#flow) from V06.2** · Draw A3. High word on сын страны. Low landing on рюмку and штаны and their glosses. Leave a clear lane for the arc.

> straný · shtaný<br>
> Country rhymes with pants. The proof that he belongs is that they’ve all pawned their trousers for a small glass.

<a id="v06-4"></a>

#### V06.4 · Ease down past the unanswered question

**[P](#flow) from V06.3** · Clear everything. Leave the space before 13 open. Hold one short sentence beside that space or below 13.

> Nobody answers.

**Source** · crowd · [s3-address](#s3-address) · [s3-swear](#s3-swear) · [s3-retort](#s3-retort) · [s3-we](#s3-we) · [s3-habitual](#s3-habitual) · [s3-small-price](#s3-small-price) · [s3-pants](#s3-pants) · [s3-bathos-rhyme](#s3-bathos-rhyme)

**Check** · Иль stays at the head of the second question. The reader sees the words for country and pants before the note. No invented reply.

<a id="scene-07"></a>

### 07 · Through the glass

Follow his gaze from the silent room to the street. Give the pain a name without an explanation.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V07.1](#v07-1) · **P** | Page · R13–16 | Page · R13–16 | Page · R13–16 |
| [V07.2](#v07-2) · **I** | Word · R14 | Word · R14 | Word · R14 |
| [V07.3](#v07-3) · **Z** | Page · R13–16 | Page · R13–16 | Page · R14–16 |

<a id="v07-1"></a>

#### V07.1 · Pan down to the windows

**[P](#flow) from V06.4** · Cue Мутно ↔ Blearily, then В сердце ↔ In the heart. Keep 14 and 16 in the same reading block.

> He turns to the window. Before he tells us what he sees, he tells us what’s in his chest.

<a id="v07-2"></a>

#### V07.2 · Move in on one noun

**[I](#flow) from V07.1** · Place тоска above aching. Surround it with the intact pair R14/G14. The larger word replaces the cue, never the underlying line. M places the word study below the pair.

> toská<br>
> An ache. For whom? For what? This is as close as we get to a name for the pain.

<a id="v07-3"></a>

#### V07.3 · Open down the stanza

**[Z](#flow) from V07.2** · Heat on зной ↔ heat and в солнце измокнув ↔ in the sun having-got-soaked. Cue Катится ↔ Rolls, then Улица ↔ The street. Clear the enlarged word.

> Something rolls towards him, soaked in sunlight. We have to wait a line to find out what it is. The whole street.

**Source** · heat · [s4-bleary](#s4-bleary) · [s4-ache](#s4-ache) · [s4-heart-then-heat](#s4-heart-then-heat) · [s4-rolls](#s4-rolls) · [s4-wet-word](#s4-wet-word)

**Check** · Let 15 remain grammatically unfinished. No image invents a person, bereavement or romance to explain тоска.

<a id="scene-08"></a>

### 08 · The one happy person

Let the boy put the opening rule in doubt. Give his adjectives time to sound together.

```text
D / L   [01 + gloss]     Joy                M   [01 + gloss]
               .                                   ·
         [02–18 folded, marked as a gap]          Lines 2–18
               .                                   ·
         [19 + gloss]     happy                    [19 + gloss]
         [20 + gloss]            [question]        [20 + gloss]
                                                    [question]
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V08.1](#v08-1) · **P** | Wide · R15–20 | Page · R16–20 | Page · R16–19 |
| [V08.2](#v08-2) · **H** | Wide · R15–20 | Page · R16–20 | Page · R16–19 |
| [V08.3](#v08-3) · **Z** | Map · R01–28 | Map · R01–28 | Map · R01–28 |
| [V08.4](#v08-4) · **C** | Pair · R01 + R19–20 | Pair · R01 + R19–20 | Pair · R01 + R19–20 |

<a id="v08-1"></a>

#### V08.1 · Pan down through the repeated street

**[P](#flow) from V07.3** · Clear Heat. Cue Улица ↔ street on 16 and улице ↔ street on 17. Pass the emphasis to мальчик and Мальчик ↔ boy twice.

> First a street. Then a boy in it. Watch the two lines that end by describing him.

<a id="v08-2"></a>

#### V08.2 · Hold the boy in view

**[H](#flow) from V08.1** · A5a only, from сопливый to счастливый. Cue snotty and happy in their glosses. Give the sound pair its own quiet line.

> soplívy · schastlívy<br>
> Say them one after the other. For a moment it seems impossible for him to be snotty without being happy.

<a id="v08-3"></a>

#### V08.3 · Pull out to the whole sheet

**[Z](#flow) from V08.2** · Two Joy signals on 01 and 19. Keep the two words free of a rhyme arc between them. M uses the seven stanza groups with the same two locations picked out.

> Where have we seen happiness before?

<a id="v08-4"></a>

#### V08.4 · Bring two distant passages alongside

**[C](#flow) from V08.3** · Keep Joy. Print “Lines 2–18” at the omission. Show 20 in ordinary ink. Stack the excerpts in order, aligned at their first word.

> Joy was supposed to go to the coarse. The only person we actually see happy is a child. How thick is his skin? We have no idea.

**Source** · boy · joy · [s5-twins](#s5-twins) · [s5-snotty](#s5-snotty) · [s5-boy-twice](#s5-boy-twice) · [s5-fried-dry](#s5-fried-dry) · [s5-happy-not-joy](#s5-happy-not-joy) · [s5-loose-rhyme](#s5-loose-rhyme) · [s1-rough-tender](#s1-rough-tender)

**Check** · Highlight by sound first, by meaning later. When comparing 01 and 19 retain their line numbers and indicate the gap. There is no sound link between the opening’s joy and the child’s happiness.

<a id="scene-09"></a>

### 09 · An instruction to a stranger

Turn a gesture of the boy into a warning from the man.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V09.1](#v09-1) · **P** | Page · R18–22 | Page · R19–22 | Page · R19–22 |
| [V09.2](#v09-2) · **I** | Close · R21–22 | Close · R21–22 | Close · R21–22 |
| [V09.3](#v09-3) · **P** | Page · R21–24 | Page · R21–24 | Page · R21–24 |
| [V09.4](#v09-4) · **H** | Page · R21–24 | Page · R21–24 | Page · R21–24 |

<a id="v09-1"></a>

#### V09.1 · Return to continuous lines at the break

**[P](#flow) from V08.4** · Body and soul on ковыряет в носу ↔ picks in his nose, then Ковыряй, ковыряй ↔ Pick, pick. Keep the gap between 20 and 21.

> The boy picks his nose. The man takes up the boy’s verb, says it twice and starts talking to him.

<a id="v09-2"></a>

#### V09.2 · Move close on the address

**[I](#flow) from V09.1** · Cue мой милый ↔ my dear one. Then show весь ↔ whole. Let the second line finish before introducing the next question.

> “My dear one.” His only endearment goes to a child in the street. How far should the boy put his finger in? All the way.

<a id="v09-3"></a>

#### V09.3 · Move down to the warning

**[P](#flow) from V09.2** · Cue эфтой ↔ this-here and силой ↔ force. Move the point of emphasis from the gesture to свою ↔ your own. Leave the command in view.

> éftoy<br>
> At the tenderest moment a village word slips out. “This here” points back to the force of the boy’s finger.

<a id="v09-4"></a>

#### V09.4 · Hold both destinations

**[H](#flow) from V09.3** · Light 22 and 24 in Body and soul. Add A6 between весь and лезь. The gloss under each gives the two instructions.

> ves’ · lez’<br>
> Go as deep as you like in your nose. Just be careful where else you dig.

**Source** · warning · [s6-pick-again](#s6-pick-again) · [s6-endearment](#s6-endearment) · [s6-shove-rhythm](#s6-shove-rhythm) · [s6-dialect](#s6-dialect) · [s6-only](#s6-only) · [s6-force](#s6-force) · [s6-your-own](#s6-your-own) · [s6-nose-to-soul](#s6-nose-to-soul)

**Check** · The reader can follow picks → Pick, pick before the warning arrives. Mark эфтой as a form in this voice. Regional evidence and uncertainty belong in the appendix.

<a id="scene-10"></a>

### 10 · What his hands are doing

Hear his certainty break and allow the corks to appear before the interpretation.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V10.1](#v10-1) · **P** | Page · R23–28 | Page · R24–28 | Page · R24–27 |
| [V10.2](#v10-2) · **I** | Close · R25–27 | Close · R25–27 | Page · R25–27 |
| [V10.3](#v10-3) · **P** | Page · R25–28 | Page · R25–28 | Page · R25–28 |

<a id="v10-1"></a>

#### V10.1 · Pan from the warning to the speaker

**[P](#flow) from V09.4** · Clear the arc. Cue Я twice on 25 and once on 27 with the three I forms in the gloss. Let the ellipses remain full size.

> I … I … I. The man who knew how the world worked can barely get through a sentence about himself.

<a id="v10-2"></a>

#### V10.2 · Frame the inventory

**[I](#flow) from V10.1** · High word on рать ↔ host. Low landing on бутылок ↔ bottles' and пробки ↔ corks. Keep the rhyme for the next frame. Set the question after the dash.

> A whole host of bottles. He’s collecting the corks. What does he mean to stop up?

<a id="v10-3"></a>

#### V10.3 · Pan down one line and hold

**[P](#flow) from V10.2** · First show 28 and its literal English clean. Then connect рать and затыкать with A7. Keep пробки and Душу мою затыкать in focus.

> rat’ · zatykát’<br>
> The last word tells us what the corks are for.

**Source** · bottles · [s7-gone](#s7-gone) · [s7-already](#s7-already) · [s7-timid](#s7-timid) · [s7-three-i](#s7-three-i) · [s7-host](#s7-host) · [s7-empties](#s7-empties) · [s7-plug](#s7-plug) · [s7-mine](#s7-mine) · [s7-rhyme-line-mine](#s7-rhyme-line-mine)

**Check** · Count three Я over two lines. No soldiers or empty-bottle illustration. Give line 27 its dash and reveal 28 before the explanation.

<a id="scene-11"></a>

### 11 · Why corks?

Offer a reading that accounts for both figures. Leave the cause of the ache open.

```text
D / L   20   [picks in his nose]           M   20   [line and gloss]
         21   [Pick, pick]                      21   [line and gloss]
         22   [the finger whole]                22   [line and gloss]
                   ·                                 [gap]
         24   [your own soul]                   24   [line and gloss]
                   ·                -> READ           [gap]
         27   [corks]                           27   [line and gloss]
         28   [My soul to plug]                 28   [line and gloss]
         [comment in the margin]                     [comment]
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V11.1](#v11-1) · **Z** | Wide · R17–28 | Wide · R20–28 | Page · R20–28 |
| [V11.2](#v11-2) · **C** | Pair · R20–22 + R24 + R27–28 | Pair · R20–22 + R24 + R27–28 | Pair · R20–22 + R24 + R27–28 |
| [V11.3](#v11-3) · **C** | Pair · R04 + R27–28 | Pair · R04 + R27–28 | Pair · R04 + R27–28 |

<a id="v11-1"></a>

#### V11.1 · Widen back up the lower sheet

**[Z](#flow) from V10.3** · Keep every line in order. Body and soul from 20 through 24 and 28. Include 27 as a separate Low landing. M reads downward through the group with the same marks.

> The boy has a finger. The man has a cork.

<a id="v11-2"></a>

#### V11.2 · Gather the gesture into one view

**[C](#flow) from V11.1** · Fold in context, retain numbered gaps “Line 23” and “Lines 25–26”. Cue свою ↔ your own and мою ↔ My in the second half. Keep the two hands distinct.

> Perhaps the boy is happy because he hasn’t looked inside himself yet. The man sounds as though he has.

<a id="v11-3"></a>

#### V11.3 · Return to the first denial and the end

**[C](#flow) from V11.2** · Label “Lines 5–26”. Pity on the denial, Body and soul on 28. Hold the question and answer together. Remove the fold before leaving.

> We read the drink as a way to seal himself off. A man who says he feels nothing has to keep plugging the place where feeling gets in.

**Source** · gesture · reading.md · [s6-nose-to-soul](#s6-nose-to-soul) · [s6-your-own](#s6-your-own) · [s7-plug](#s7-plug) · [s7-mine](#s7-mine) · [s4-ache](#s4-ache)

**Check** · All excerpts carry numbers. The transition points to a shared gesture. “Perhaps” and “We read” belong to the copy. Preserve uncertainty at both ends of the argument.

## Act III · How the lines work

<a id="scene-12"></a>

### 12 · What keeps time

Teach three beats through variation. Bring back the sound of the speaker in the room, the street and the confession.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V12.1](#v12-1) · **I** | Close · R01–02 | Close · R01–02 | Close · R01–02 |
| [V12.2](#v12-2) · **Z** | Page · R01–04 | Page · R01–04 | Page · R01–04 |
| [V12.3](#v12-3) · **P** | Page · R09–12 | Page · R09–12 | Page · R09–12 |
| [V12.4](#v12-4) · **P** | Page · R16–20 | Page · R16–20 | Page · R16–20 |
| [V12.5](#v12-5) · **P** | Page · R25–28 | Page · R25–28 | Page · R25–28 |

<a id="v12-1"></a>

#### V12.1 · Return through the overview, enlarge 01

**[I](#flow) from V11.3** · Mark just Гру, ет and ра in bold in 01. Show P01 from the pronunciation register. Small ticks above the three beats stay clear of the gloss.

> Tap out the line with a finger. Three beats. Between the first two beats, two light syllables go by. Between the next two, just one.

<a id="v12-2"></a>

#### V12.2 · Open to the stanza

**[Z](#flow) from V12.1** · Set the recorded beats on all four Russian lines. Show P01–04 and the label “Beats”. The gloss stays in regular type.

> The distances change. The three beats keep coming back. This particular gait has a name in Russian verse, dolnik.

<a id="v12-3"></a>

#### V12.3 · Pan down to the loudest voice

**[P](#flow) from V12.2** · Beats on 09–12 with P09–12. Use a hairline after дья in дьяволы and кла in закладывал, outside the text. Show the overrun on the two odd lines.

> When he shouts at the room, each odd line runs two syllables past its last beat. Each even line stops on the beat.

<a id="v12-4"></a>

#### V12.4 · Follow the approach to the street

**[P](#flow) from V12.3** · Beats and P16–20. Set the weak middle beat of 16 as marked. Indicate the two unbolded opening syllables on 17. Give И on 20 a visible note “Light beat”.

> Two light syllables, “A na”, ease us into the street. Try the last line with a light beat on its first syllable. The gesture almost goes by itself.

<a id="v12-5"></a>

#### V12.5 · Move to the pauses

**[P](#flow) from V12.4** · Beats and P25–28. Leave both ellipses unmarked and let the third Я return after the exclamation.

> Even here the three beats hold. The breaks in his voice are there in the dots.

**Source** · beats · rhythm · [s1-three-beats](#s1-three-beats) · [s1-attack](#s1-attack) · [s3-spill](#s3-spill) · [s4-weak-beat](#s4-weak-beat) · [s5-run-in](#s5-run-in) · [s5-weak-and](#s5-weak-and) · [s7-three-i](#s7-three-i)

**Check** · On 01 the gaps contain two then one light syllable. Use the actual marked files. Hearing and counting are invited. No audio or tapping is required.

<a id="scene-13"></a>

### 13 · The ends of the lines

Separate a firm landing from a glancing echo. Let the ear travel the whole poem.

```text
D / L                            M
  13  окна          .---.           13  окна             .---.
  14  зной          | .---.         14  зной             | .---.
  15  измокнув      '---' |         15  измокнув         '---' |
  16  мной            '---'         16  мной               '---'
  [R + G rows shown by ends]         [glosses stay below each line]
  [dotted outside, solid inside]     [pair key below]
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V13.1](#v13-1) · **Z** | Map · R01–28 | Map · R01–28 | Map · R01–28 |
| [V13.2](#v13-2) · **I** | Page · R13–16 | Page · R13–16 | Page · R13–16 |
| [V13.3](#v13-3) · **P** | Page · R17–20 | Page · R17–20 | Page · R17–20 |

<a id="v13-1"></a>

#### V13.1 · Pull out and survey the right edge

**[Z](#flow) from V12.5** · Clear beat marks. Place a solid or dotted arc in the outside lane of each stanza using A1–A7 including both pairs in 4 and 5. Show the key “Rhyme · Echo”.

> Follow the ends of the lines. Most of the firm landings are on the second and fourth. Two stanzas complicate the pattern.

<a id="v13-2"></a>

#### V13.2 · Move in to the window

**[I](#flow) from V13.1** · A4a between окна and измокнув, then A4b between зной and мной. Show P13–16. Mark the four gloss counterparts with a fine cue.

> Say *ókna* and *izmóknuv*. Windows and a soaking. Those endings just brush against each other. Heat and “me” ring out together.

<a id="v13-3"></a>

#### V13.3 · Drop one stanza to the boy

**[P](#flow) from V13.2** · A5b first, then A5a. Show P17–20. Pair сух and носу lightly, then give the two adjectives full ink. Do not apply a sound mark to “dry” or “nose” in the gloss.

> sukh · nosú<br>
> Dry air and a nose make a faint pair. This time listen to the odd lines. The boy’s two adjectives are doing the work.

**Source** · rhyme · heat · boy · [s1-rhyme-sorrow-pity](#s1-rhyme-sorrow-pity) · [s3-bathos-rhyme](#s3-bathos-rhyme) · [s4-odd-rhyme](#s4-odd-rhyme) · [s4-rhyme-heat-street](#s4-rhyme-heat-street) · [s5-twins](#s5-twins) · [s5-loose-rhyme](#s5-loose-rhyme)

**Check** · All nine Russian pairs are discoverable at reading size. Crossed pairs have separate lanes. Preserve the difference in strength between a rhyme and an echo.

<a id="scene-14"></a>

### 14 · Where the words go

Follow six paths through the Russian and prepare the work of translating.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V14.1](#v14-1) · **Z** | Map · R01–28 | Map · R01–28 | Map · R01–28 |
| [V14.2](#v14-2) · **C** | Pair · R07–08 + R10 + R12 + R26–27 | Pair · R07–08 + R10 + R12 + R26–27 | Pair · R07–08 + R10 + R12 + R26–27 |
| [V14.3](#v14-3) · **Z** | Map · R01–28 | Map · R01–28 | Map · R01–28 |
| [V14.4](#v14-4) · **H** | Map · R01–28 | Map · R01–28 | Map · R01–28 |

<a id="v14-1"></a>

#### V14.1 · Widen and travel back through the whole

**[Z](#flow) from V13.3** · Cue High word and Low landing at 07–08, 10–12 and 26–27. For each pair show its English gloss words in a single small key.

> Straight road, tavern. Son of the country, pants. A host of bottles, corks. He keeps bringing his grand words down to earth.

<a id="v14-2"></a>

#### V14.2 · Set the three drops on one axis

**[C](#flow) from V14.1** · Keep both colors. Print “Line 9”, “Line 11” and “Lines 13–25” at the folds. Let the tall frame read in full on M.

> What would happen to his voice if we made any of those low words more dignified?

<a id="v14-3"></a>

#### V14.3 · Unfold the whole reading

**[Z](#flow) from V14.2** · Clear the pair. Show the six named threads on the original and gloss, in register order. Give the map a full-size key. The last emphasis belongs to Жаль.

> We’ll need his tenderness and his bad manners. Can the same English voice carry both?

<a id="v14-4"></a>

#### V14.4 · Hold before opening the English column

**[H](#flow) from V14.3** · Remove all six colors except Pity on 04–06. Clear the key. Let the blank space beside the page acquire a single fine rule. M places it below the map.

> Begin with the word he takes back.

**Source** · reading.md · path.threads · joy · gesture · constraints · [s2-straight-road](#s2-straight-road) · [s3-pants](#s3-pants) · [s4-wet-word](#s4-wet-word) · [s5-fried-dry](#s5-fried-dry) · [s7-host](#s7-host)

**Check** · Every thread is demonstrated with text labels. No rank or translation verdict is shown. The space reserved for poetic English stays empty until the next act.

## Act IV · The English takes shape

<a id="scene-15"></a>

### 15 · A place for the English

Give the literary translation its own measure. Establish a first pair of lines, then finish the denial.

```text
D / L
 Russian + literal English             Poetic English             [note]
 Грубым дается радость,                Joy is given to the rough,
 To-the-coarse is-given joy,
 Нежным дается печаль.                 Sorrow given to the tender.
 To-the-tender is-given sorrow.
 Мне ничего не надо,                   [empty until V15.3]
 To-me nothing is needed,

M · same position, either lower line
 [Literal]  Poetic                     Literal  [Poetic]
 Грубым дается радость,                Грубым дается радость,
 To-the-coarse is-given joy,           Joy is given to the rough,
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V15.1](#v15-1) · **B** | Band · R01–04 / E empty | Band · R01–04 / E empty | Page · R01–04 / Literal |
| [V15.2](#v15-2) · **H** | Band · R01–04 / E01–02 | Band · R01–04 / E01–02 | Page · R01–04 / E01–02 |
| [V15.3](#v15-3) · **H** | Band · R01–04 / E01–04 | Band · R01–04 / E01–04 | Page · R01–04 / E01–04 |
| [V15.4](#v15-4) · **C** | Band · R02–04 / E02–04 | Band · R02–04 / E02–04 | Page · R02–04 / E02–04 |

<a id="v15-1"></a>

#### V15.1 · Open on the left, pan right into the blank measure

**[B](#flow) from V14.4** · Return to 01. Keep Russian and gloss together. Make room for “Poetic English” to the right. M shows “Literal” and “Poetic” above the passage. Leave the translation space open until the next cue.

> Listen for the first heavy syllable in each line.

<a id="v15-2"></a>

#### V15.2 · Hold as the opening arrives

**[H](#flow) from V15.1** · Present E01 and E02 together, cueing each in reading order. Match радость ↔ joy ↔ Joy and печаль ↔ sorrow ↔ Sorrow. Cue дается twice and both forms of given. Unbuilt rows stay empty on D/L.

> Joy. Sorrow. The two words at the ends of the Russian lines have come to the front. The giving stays.

<a id="v15-3"></a>

#### V15.3 · Finish stanza one in place

**[H](#flow) from V15.2** · Reveal E03 and E04 together. Use a short underline on Мне and on There and No as openings. Beat marks on all four verse lines in both languages, regular gloss.

> Try starting each English line on the beat. Leave a breath after “for”.

<a id="v15-4"></a>

#### V15.4 · Close on the two sounds

**[C](#flow) from V15.3** · A1 and B1. The English arc joins “Sorrow” on 02 to “sorry” within 04. Use the inner margin before the English lines for B1. Keep the Russian arc on the far left or in its own lane.

> pechál’ · zhál’<br>
> Sorrow · sorry<br>
> Can you hear the end of the first stanza beginning to turn?

**Source** · first-english · [s1-given](#s1-given) · [s1-rough-tender](#s1-rough-tender) · [s1-attack](#s1-attack) · [s1-emotion-last](#s1-emotion-last) · [s1-rhyme-sorrow-pity](#s1-rhyme-sorrow-pity) · [s1-hard-close](#s1-hard-close) · [D1.4](#d1-4)

**Check** · E01–04 must match the kept first stanza exactly. The R and E baselines align even when the gloss wraps. No competing English appears below a Russian line on the phone.

<a id="scene-16"></a>

### 16 · Carry a phrase across the gap

Complete the turn with the same words, then allow the road to lead.

```text
D / L    Мне никого не жаль.            No one I'm sorry for.
         To-me no one is a pity.

         Жаль мне себя немного,         Sorry for myself, a little,
         A-pity to-me myself a-little,
         Жалко бездомных собак.         Sorry for dogs with no home.
         A-pity the homeless dogs.

M        Literal    [Poetic]
         Мне никого не жаль.
         No one I'm sorry for.

         Жаль мне себя немного,
         Sorry for myself, a little,
         Жалко бездомных собак.
         Sorry for dogs with no home.
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V16.1](#v16-1) · **P** | Band · R03–06 / E03–05 | Band · R04–06 / E04–05 | Page · R04–06 / E04–05 |
| [V16.2](#v16-2) · **H** | Band · R03–06 / E03–06 | Band · R04–06 / E04–06 | Page · R04–06 / E04–06 |
| [V16.3](#v16-3) · **P** | Band · R05–08 / E05–08 | Band · R05–08 / E05–08 | Page · R05–08 / E05–08 |

<a id="v16-1"></a>

#### V16.1 · Travel down a single stanza break

**[P](#flow) from V15.4** · Clear the arcs. Reveal only E05, below the space after 04. Apply Pity to all visible counterparts of 04–05. In this cue also underline the complete phrase “Sorry for”.

*No added copy.*

<a id="v16-2"></a>

#### V16.2 · Let the second admission enter

**[H](#flow) from V16.1** · Place E06. Extend the cue to the second “Sorry for”, then to немного ↔ a-little ↔ a little. Hold the three occurrences.

> He finishes with “sorry for”. He starts again with “Sorry for”. Then he says it once more, for the dogs.

<a id="v16-3"></a>

#### V16.3 · Pan from the dogs down the road

**[P](#flow) from V16.2** · Reveal E07–08. High word on 07 and Low landing on 08. Cue This straight road, has led me and Into with their counterparts. Add A2 and B2 after clearing the extra underlines.

> Read “home” and “hole” aloud. The vowel lingers. Keep that sound in your ear.

**Source** · first-english · road · [s2-hinge](#s2-hinge) · [s2-a-little](#s2-a-little) · [s2-homeless](#s2-homeless) · [s2-straight-road](#s2-straight-road) · [s2-led](#s2-led) · [s2-into](#s2-into) · [s2-rhyme-dogs-tavern](#s2-rhyme-dogs-tavern) · [D2.6](#d2-6)

**Check** · No rejected version leaks into the essay. Exactly one “straight” in E05–08. E04–06 are readable together. Pity is an editorial connection, separate from the sound arc.

<a id="scene-17"></a>

### 17 · The turn of a question

Bring the challenge to the room into an English speaking voice.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V17.1](#v17-1) · **P** | Band · R09–12 / E09–10 | Band · R09–12 / E09–10 | Page · R09–12 / E09–10 |
| [V17.2](#v17-2) · **H** | Band · R09–12 / E09–10 | Band · R09–12 / E09–10 | Page · R09–12 / E09–10 |
| [V17.3](#v17-3) · **H** | Band · R09–12 / E09–12 | Band · R09–12 / E09–12 | Page · R09–12 / E09–12 |

<a id="v17-1"></a>

#### V17.1 · Pan down to the first two questions

**[P](#flow) from V16.3** · Reveal E09–10. Match вы ↔ you ↔ you, then дьяволы ↔ devils ↔ bastards. Keep the other two positions open.

> “Bastards.” He wants an answer from these men. Hear how long he makes them wait for the question to end.

<a id="v17-2"></a>

#### V17.2 · Hold and move the emphasis across 10

**[H](#flow) from V17.1** · Focus Иль ↔ Or ↔ or not? in place. A short pointer sits under each phrase. No animated word travels through the page.

> The little “Or” that opened the Russian question is waiting at the very end of the English one.

<a id="v17-3"></a>

#### V17.3 · Let him answer for the crowd

**[H](#flow) from V17.2** · Place E11–12. First light Each of us, штаны and the shirt phrase, рюмку and shot. Then A3 and B3, with the meaning cues still present.

> “The shirt off his back.” And what will they give him for it? One shot.

**Source** · crowd · [s3-address](#s3-address) · [s3-swear](#s3-swear) · [s3-retort](#s3-retort) · [s3-we](#s3-we) · [s3-pants](#s3-pants) · [s3-small-price](#s3-small-price) · [s3-bathos-rhyme](#s3-bathos-rhyme) · [D3.3](#d3-3)

**Check** · Иль aligns to the end tag or not?. The pants align to the shirt. The sound endpoints in English are not and shot. Do not make shot translate штаны.

<a id="scene-18"></a>

### 18 · Where the heat begins

Make the line break, the gaze and the wet word audible in English.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V18.1](#v18-1) · **P** | Band · R12–16 / E12–14 | Band · R13–16 / E13–14 | Page · R13–16 / E13–14 |
| [V18.2](#v18-2) · **H** | Band · R13–16 / E13–15 | Band · R13–16 / E13–15 | Page · R13–16 / E13–15 |
| [V18.3](#v18-3) · **H** | Band · R13–16 / E13–16 | Band · R13–16 / E13–16 | Page · R13–16 / E13–16 |

<a id="v18-1"></a>

#### V18.1 · Ease down from the unanswered question

**[P](#flow) from V17.3** · Show E13–14. Cue Мутно ↔ Blearily ↔ Hazy, then тоска ↔ aching ↔ longing. Set the two ends of 14 in focus.

> “Heart” at one end of the line. “Heat” at the other. Longing sits between them.

<a id="v18-2"></a>

#### V18.2 · Hold on an incomplete sentence

**[H](#flow) from V18.1** · Reveal E15 only. Heat on 14–15. Cue Катится ↔ Rolls ↔ Rolling. Leave the space for E16 open.

> Rolling, sweating. What is?

<a id="v18-3"></a>

#### V18.3 · Land the subject on the last beat

**[H](#flow) from V18.2** · Set E16. Light Улица ↔ The street ↔ the street. Show A4b and B4. Mark the beats of 16 on both sides.

> The street. It takes until the very last word of the English stanza for it to come into view.

**Source** · heat · [s4-bleary](#s4-bleary) · [s4-ache](#s4-ache) · [s4-heart-then-heat](#s4-heart-then-heat) · [s4-rolls](#s4-rolls) · [s4-wet-word](#s4-wet-word) · [s4-weak-beat](#s4-weak-beat) · [s4-rhyme-heat-street](#s4-rhyme-heat-street) · [D4.2](#d4-2)

**Check** · The name of the ache still has no object. E16 starts with a light In. “Street” translates Улица and takes the rhyme position occupied by мной.

<a id="scene-19"></a>

### 19 · How the boy comes in

Let the words and the spacing do the work here. Give the boy the easiest breath of the English poem.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V19.1](#v19-1) · **P** | Band · R16–20 / E16–18 | Band · R16–19 / E16–18 | Page · R16–19 / E16–18 |
| [V19.2](#v19-2) · **H** | Band · R16–20 / E16–19 | Band · R16–19 / E16–19 | Page · R16–19 / E16–19 |
| [V19.3](#v19-3) · **P** | Band · R17–20 / E17–20 | Band · R17–20 / E17–20 | Page · R17–20 / E17–20 |

<a id="v19-1"></a>

#### V19.1 · Follow “street” over the break

**[P](#flow) from V18.3** · Add E17–18. Cue both streets. Mark beats on 17 only. Let “In the” run lightly into street. Heat on 18.

> One street ends the stanza. The same street opens the next. Suddenly there’s a kid in it.

<a id="v19-2"></a>

#### V19.2 · Bring in the answering adjective

**[H](#flow) from V19.1** · Place E19. A5a and B5. Match сопливый ↔ snotty ↔ nose drippy and счастливый ↔ happy ↔ happy. Keep both occurrences of kid.

> The kid comes round twice. Each time the word that describes him waits at the very end. Drippy. Happy.

<a id="v19-3"></a>

#### V19.3 · Settle on the shortest breath

**[P](#flow) from V19.2** · Place E20 without an arc. Beats on R20 and E20. Label the lightly counted И only on the Russian side. Give the reader a clear look at the whole line.

> And picking his nose.<br>
> How many beats did you give him?

**Source** · boy · joy · rhythm · [s5-run-in](#s5-run-in) · [s5-twins](#s5-twins) · [s5-fried-dry](#s5-fried-dry) · [s5-boy-twice](#s5-boy-twice) · [s5-happy-not-joy](#s5-happy-not-joy) · [s5-weak-and](#s5-weak-and) · [D5.5](#d5-5)

**Check** · E20 shows only the two marked beats, pick and nose. No rhyme is drawn from dry to nose. Earlier candidates stay in the appendix.

<a id="scene-20"></a>

### 20 · From the nose to the soul

Carry the gesture and the tenderness through a change of address.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V20.1](#v20-1) · **P** | Band · R20–24 / E20–21 | Band · R20–22 / E20–21 | Page · R20–22 / E20–21 |
| [V20.2](#v20-2) · **I** | Band · R21–22 / E21–22 | Band · R21–22 / E21–22 | Close · R21–22 / E21–22 |
| [V20.3](#v20-3) · **P** | Band · R21–24 / E21–24 | Band · R21–24 / E21–24 | Page · R21–24 / E21–24 |

<a id="v20-1"></a>

#### V20.1 · Move down around the stanza gap

**[P](#flow) from V19.3** · Place E21. Cue ковыряет ↔ picks ↔ picking, Ковыряй, ковыряй ↔ Pick, pick ↔ Pick away, pick away, then мой милый ↔ my dear one ↔ my dear.

> “Picking” becomes an invitation. Twice he gives the boy permission. Then, almost under his breath, “my dear”.

<a id="v20-2"></a>

#### V20.2 · Narrow to the second command

**[I](#flow) from V20.1** · Place E22. Show P22. Beats only on 22, at the first, fourth and sixth syllables in each verse line. Clear the thread colors.

> Shove. Finger. Whole.<br>
> Three hard beats. Feel how firmly he presses.

<a id="v20-3"></a>

#### V20.3 · Follow the finger to its other destination

**[P](#flow) from V20.2** · Place E23–24. Cue эфтой ↔ this-here ↔ don't you go, then силой ↔ force ↔ that hard. Keep a fine cue under свою and your own. Add A6 and B6.

> “Don’t you go.” He’s talking to the boy as if he knew him. Listen to what comes after “whole”. Soul.

**Source** · warning · village · [s6-pick-again](#s6-pick-again) · [s6-endearment](#s6-endearment) · [s6-shove-rhythm](#s6-shove-rhythm) · [s6-dialect](#s6-dialect) · [s6-force](#s6-force) · [s6-your-own](#s6-your-own) · [s6-rhyme-whole-soul](#s6-rhyme-whole-soul) · [D6.3](#d6-3)

**Check** · The phrase for эфтой is the turn of speech “don’t you go”. The display must preserve the actual straight apostrophe in the verse. The rhyme and translation correspondences are different.

<a id="scene-21"></a>

### 21 · Finish with the corks

Build the last four lines in three breaths. Make the last word a possessive.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V21.1](#v21-1) · **P** | Band · R24–28 / E24–25 | Band · R25–28 / E25 | Page · R25–28 / E25 |
| [V21.2](#v21-2) · **H** | Band · R24–28 / E24–27 | Band · R25–28 / E25–27 | Page · R25–28 / E25–27 |
| [V21.3](#v21-3) · **H** | Band · R24–28 / E24–28 | Band · R25–28 / E25–28 | Page · R25–28 / E25–28 |

<a id="v21-1"></a>

#### V21.1 · Pan onto the last stanza

**[P](#flow) from V20.3** · Place E25 in one piece. Cue the two Я and both I am phrases. No automatic delay inside the line.

> The boy gets a warning. The man says “I am gone” and has to begin again.

<a id="v21-2"></a>

#### V21.2 · Let the bottles and the hands appear

**[H](#flow) from V21.1** · Place E26–27. Cue бутылок ↔ bottles' ↔ bottles and пробки ↔ corks ↔ corks. Return to the third I am. Leave the space after corks untouched.

> He gets the third “I am” out. At last he can tell us what he’s doing.

<a id="v21-3"></a>

#### V21.3 · Complete the last line

**[H](#flow) from V21.2** · Reveal E28 whole. Match затыкать ↔ to plug ↔ To plug. Then cue мою ↔ My ↔ mine. A7 and B7 appear as the line settles. Leave the complete stanza in silence.

*No added copy.*

**Source** · bottles · endings · [s7-gone](#s7-gone) · [s7-timid](#s7-timid) · [s7-three-i](#s7-three-i) · [s7-host](#s7-host) · [s7-empties](#s7-empties) · [s7-plug](#s7-plug) · [s7-mine](#s7-mine) · [s7-rhyme-line-mine](#s7-rhyme-line-mine) · [D7.5](#d7-5)

**Check** · Place E28 only after E27. Keep ellipses in both versions and the source dash only on R27. No counts or verdicts precede the clean reading.

## Act V · Together

<a id="scene-22"></a>

### 22 · Two possessives

Use the very last word to bring the previous warning back. Keep the register intimate.

```text
D / L    В душу свою не лезь.         Digging in your own soul.
         Into your own soul do not climb.
                    [Lines 25–27]
         Душу мою затыкать.            To plug this soul of mine.
         My soul to plug.

M        [Literal]  Poetic        or     Literal  [Poetic]
         В душу свою не лезь.            В душу свою не лезь.
         Into your own soul ...          Digging in your own soul.
         [Lines 25–27]                   [Lines 25–27]
         Душу мою затыкать.              Душу мою затыкать.
         My soul to plug.                To plug this soul of mine.
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V22.1](#v22-1) · **Z** | Band · R21–28 / E21–28 | Band · R23–28 / E23–28 | Page · R23–28 / E23–28 |
| [V22.2](#v22-2) · **C** | Pair · R24 + R28 / E24 + E28 | Pair · R24 + R28 / E24 + E28 | Pair · R24 + R28 / E24 + E28 |

<a id="v22-1"></a>

#### V22.1 · Widen upward from the final word

**[Z](#flow) from V21.3** · Clear the arcs. Keep Body and soul only on 24 and 28. Cue the two possessives in all visible languages.

> Whose soul was he worrying about four lines ago?

<a id="v22-2"></a>

#### V22.2 · Set 24 above 28

**[C](#flow) from V22.1** · Label the break “Lines 25–27”. First hold свою ↔ your own ↔ your own, then мою ↔ My ↔ mine. No verdict. Let the note end here.

> Your own.<br>
> Mine.

**Source** · gesture · [s6-your-own](#s6-your-own) · [s7-mine](#s7-mine) · [s7-plug](#s7-plug)

**Check** · Only the possessives and the two soul phrases are in focus. Preserve the gap between the excerpts. Returning to V21.3 restores both closing rhymes.

<a id="scene-23"></a>

### 23 · Together

Let the reader see how the three systems intersect before the page falls quiet.

```text
D / L    Russian + literal English     Poetic English       Beats
         01  [four aligned rows]       [four lines]           Rhyme and echo
         02  [four aligned rows]       [four lines]           Meaning
         03  ====                      ====
         04  ====                      ====               [key or inset]
         05  ====                      ====
         06  ====                      ====
         07  ====                      ====
         [overview uses line positions when full-size text cannot fit]

M        [seven groups]    01  ====      ====
                           02  ====      ====
                           ...           ...
                           07  ====      ====
         [Literal / Poetic]
         [real selected stanza, one lower line per Russian line]
         [key follows in flow]
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V23.1](#v23-1) · **Z** | Band · R01–08 / E01–08 | Band · R01–06 / E01–06 | Page · R01–06 / E01–06 |
| [V23.2](#v23-2) · **H** | Band · R01–08 / E01–08 | Band · R01–06 / E01–06 | Page · R01–06 / E01–06 |
| [V23.3](#v23-3) · **H** | Band · R01–08 / E01–08 | Band · R01–06 / E01–06 | Page · R01–06 / E01–06 |
| [V23.4](#v23-4) · **Z** | Map · R01–28 / E01–28 | Map · R01–28 / E01–28 | Map · R01–28 / E01–28 |

<a id="v23-1"></a>

#### V23.1 · Restore all rows, pull back and return to the opening

**[Z](#flow) from V22.2** · Clear the fold. Pass through the seven-stanza map to 01 without traversing 28 magnified lines. Put beats on both poems across 01–28. Hold the first six lines at reading size. No verdict appears.

> Beats<br>
> Count them once in Russian, then in English.

<a id="v23-2"></a>

#### V23.2 · Hold, add the sound paths

**[H](#flow) from V23.1** · Keep beats. Add italics and arcs from both sound lists to the full composition. In the close window A1 and B1 are complete. Suppress any cut arc and use its pair key.

> Rhyme and echo<br>
> Listen for the moment sorrow turns into sorry.

<a id="v23-3"></a>

#### V23.3 · Hold, add meaning

**[H](#flow) from V23.2** · Keep beats and arcs. Add all six thread maps to R, G and E. Let the overlap on жаль and sorry carry the attention. Use the six printed thread names from the key.

> Meaning<br>
> One word can carry a beat, answer a sound and take back a thought.

<a id="v23-4"></a>

#### V23.4 · Pull back until the two poems share a frame

**[Z](#flow) from V23.3** · Keep all marks. Align the seven groups. If using the abstract map, retain a reading-size inset for 04–05 below or beside it. M shows both patterns as marks and the selected lower line in the inset. Leave a clean margin around the whole.

*No added copy.*

**Source** · original.marked.ru.md · translation.marked.en.md · annotations.sound, gloss · all six threads · [s1-rhyme-sorrow-pity](#s1-rhyme-sorrow-pity) · [s5-weak-and](#s5-weak-and)

**Check** · Check 04 for the triple overlap. At reading scale the gloss never receives beat marks. In the overview retain a readable selected stanza and a full-size key. Each language uses its own arcs.

## Act VI · The English poem

<a id="scene-24"></a>

### 24 · Let the English stand

Remove the guides in the order they can now be spared. Give the finished verse its own page immediately.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V24.1](#v24-1) · **H** | Map · R01–28 / E01–28 | Map · R01–28 / E01–28 | Map · R01–28 / E01–28 |
| [V24.2](#v24-2) · **B** | Solo · E01–12 | Solo · E01–08 | Solo · E01–06 |

<a id="v24-1"></a>

#### V24.1 · Hold the wide frame and clear the ink

**[H](#flow) from V23.4** · Remove notes and key first, then thread color, arcs and italics, then beats. Both poems remain in their original positions for one quiet interval.

*No added copy.*

<a id="v24-2"></a>

#### V24.2 · Pan right, recenter and come to reading size

**[B](#flow) from V24.1** · Withdraw Russian and gloss together. Close the interlinear space in a single re-layout before the first reading line settles. M replaces the comparison with a fresh clean English block. No new title art. V25.1 shares this same text.

> Joy is given to the rough<br>
> Sergei Yesenin · 1923<br>
> Translated by Victor Novikov

**Source** · translation.en.txt · poem.translation.translator · essay.title_break

**Check** · No appendix preview or evaluation interrupts this transition. An explicit Literal preference is remembered for a return to analysis. Final English never inherits color, weight, italic, arcs or a gloss.

<a id="scene-25"></a>

### 25 · Read it through

Let the new poem be read at the reader’s own speed. The English exists once from title to final period.

```text
D / L                         M
       Joy is given ...       Joy is given to the rough
       Sergei Yesenin ...     Sergei Yesenin · 1923
                              Translated by Victor Novikov
       Joy is given ...       Joy is given to the rough,
       Sorrow given ...       Sorrow given to the tender.
       There is ...           There is nothing I need,
       No one ...             No one I'm sorry for.

       Sorry for ...          Sorry for myself, a little,
                [six natural stanza gaps, no labels]
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V25.1](#v25-1) · **F** | Solo · E01–16 | Solo · E01–12 | Solo · E01–08 |
| [V25.2](#v25-2) · **F** | Solo · E05–20 | Solo · E05–16 | Solo · E05–12 |
| [V25.3](#v25-3) · **F** | Solo · E09–24 | Solo · E09–20 | Solo · E09–16 |
| [V25.4](#v25-4) · **F** | Solo · E13–28 | Solo · E13–24 | Solo · E13–20 |
| [V25.5](#v25-5) · **F** | Solo · E17–28 | Solo · E17–28 | Solo · E17–24 |
| [V25.6](#v25-6) · **F** | Solo · E21–28 | Solo · E21–28 | Solo · E21–28 |
| [V25.7](#v25-7) · **F** | Solo · E25–28 | Solo · E25–28 | Solo · E25–28 |

<a id="v25-1"></a>

#### V25.1 · Read stanza 1 from the first line

**[F](#flow) from V24.2** · Keep the title and opening together if space permits. Give 04 its white space.

*No added copy.*

<a id="v25-2"></a>

#### V25.2 · Read stanza 2 in flow

**[F](#flow) from V25.1** · 05 follows 04 without a note or heading. One “straight”.

*No added copy.*

<a id="v25-3"></a>

#### V25.3 · Read stanza 3 in flow

**[F](#flow) from V25.2** · Both questions keep their punctuation. No explanatory side column.

*No added copy.*

<a id="v25-4"></a>

#### V25.4 · Read stanza 4 in flow

**[F](#flow) from V25.3** · Keep the break between “sunlight,” and “In front”.

*No added copy.*

<a id="v25-5"></a>

#### V25.5 · Read stanza 5 in flow

**[F](#flow) from V25.4** · Hanging indent on 17 if needed. No highlight on either adjective.

*No added copy.*

<a id="v25-6"></a>

#### V25.6 · Read stanza 6 in flow

**[F](#flow) from V25.5** · Protect 23 and 24 as a unit when possible. The warning has room to land.

*No added copy.*

<a id="v25-7"></a>

#### V25.7 · Read stanza 7 in flow

**[F](#flow) from V25.6** · Let “mine.” finish the reading. After 28 leave two stanza gaps before anything new appears.

*No added copy.*

**Source** · E01–28 · translation.en.txt · [D1.4](#d1-4), [D2.6](#d2-6), [D3.3](#d3-3), [D4.2](#d4-2), [D5.5](#d5-5), [D6.3](#d6-3), [D7.5](#d7-5)

**Check** · Copying the whole English returns the seven quatrains in order. No compulsory action, annotation, verdict or control lies between E01 and E28. A roll back from E28 is still a clean reading.

## Act VII · Read it another way

<a id="scene-26"></a>

### 26 · Read it another way

Make exploration optional and attach its controls to the English the reader has just finished.

```text
D / L    Read it another way                      M   Read it another way
         [Beats] [Rhyme and echo] [Meaning]           [Beats] [Rhyme and echo]
         [Show Russian] [Clear marks]                 [Meaning] [Clear marks]
         [Start at line 1] [Appendix]                 [Show Russian]
                                                       [Start at line 1] [Appendix]
         [English above, current stanza retained]
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V26.1](#v26-1) · **F** | Solo · E25–28 and controls | Solo · E25–28 and controls | Solo · E27–28 then controls |
| [V26.2](#v26-2) · **F** | Body · below E28 | Body · below E28 | Body · below controls |

<a id="v26-1"></a>

#### V26.1 · Let the controls enter below the poem

**[F](#flow) from V25.7** · Use the existing poem. Everything starts off. The controls below are the only new ink. On the first selection pin a compact “Lenses” disclosure above the reading area and keep the selected line in view.

> Read it another way<br>
> Add a beat, a rhyme or a thread of meaning. Try them together.<br>
> Beats<br>
> Rhyme and echo<br>
> Meaning<br>
> Show Russian<br>
> Clear marks<br>
> Start at line 1

<a id="v26-2"></a>

#### V26.2 · Leave room to finish or continue

**[F](#flow) from V26.1** · No automatic reveal of assessment or drafts. End the default scroll with two real links. The first opens the appendix index. The second returns to the cover. The intervening line is the entire invitation.

> How did we get here?<br>
> Appendix<br>
> Back to the opening

**Source** · E01–28 · B1–B7 · thread register · [s5-weak-and](#s5-weak-and)

**Check** · A reader who scrolls on without tapping reaches the end in clean English. Choosing a lens preserves the nearby line. No hidden automatic second reading.

<a id="scene-27"></a>

### 27 · Lenses on the English

Describe every result a reader can call up. These are alternate views of the same line, outside the compulsory scroll.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V27.1](#v27-1) · **T** | Solo · E01–28 at anchor | Solo · E01–28 at anchor | Solo · E01–28 at anchor |
| [V27.2](#v27-2) · **T** | Solo · E01–28 at anchor | Solo · E01–28 at anchor | Solo · E01–28 at anchor |
| [V27.3](#v27-3) · **T** | Solo · E01–28 at anchor | Solo · E01–28 at anchor | Solo · E01–28 at anchor |
| [V27.4](#v27-4) · **T** | Solo · E01–28 at anchor | Solo · E01–28 at anchor | Solo · E01–28 at anchor |
| [V27.5](#v27-5) · **J** | Solo · target and stanza | Solo · target and stanza | Solo · target and stanza |

<a id="v27-1"></a>

#### V27.1 · From V26.1 or another lens, toggle Beats

**[T](#flow) on request** · Add or remove bold only. Keep other choices. If a line is focused, show the recorded beat syllables as a reading aid on request, in order. Off restores ordinary weight.

> Beats<br>
> Bold syllables carry our reading of the rhythm.

<a id="v27-2"></a>

#### V27.2 · Toggle Rhyme and echo

**[T](#flow) on request** · Italicize B1–B7. Arcs start on, can be hidden independently and remember that choice. Show the applicable pair key below the stanza on request. Leave E18 and E20 unpaired.

> Rhyme and echo<br>
> Follow the italic words. Solid arcs join rhymes. Dotted arcs join echoes.<br>
> Show arcs<br>
> Sound pairs

<a id="v27-3"></a>

#### V27.3 · Toggle Meaning or choose a thread

**[T](#flow) on request** · Apply the thread register to the entire English. Default “All threads”. The single-thread list remains open until chosen. Put the active phrase and its note below the stanza on M and in the free margin on D/L.

> Meaning<br>
> All threads<br>
> Pity<br>
> Joy<br>
> High word<br>
> Low landing<br>
> Heat<br>
> Body and soul<br>
> Previous occurrence<br>
> Next occurrence

<a id="v27-4"></a>

#### V27.4 · Add a second or third lens

**[T](#flow) on request** · Merge the selected channels. Keep the same text, word spacing, scroll anchor and language. Use labels for active channels. “Clear marks” clears all three and closes their keys. It leaves the language alone.

> Clear marks

<a id="v27-5"></a>

#### V27.5 · Choose Start at line 1 or an occurrence

**[J](#flow) on request** · Keep the current combination. Start jumps to the title and E01. Occurrence traverses phrases of the selected thread. Include separate hits within a stanza, in source order. Wrap with a spoken count. Named jumps push history. Return uses the saved passage.

> Occurrence {i} of {total}<br>
> Line {line}<br>
> Back to line {line}

**Source** · E01–28 · translation.marked.en.md · annotations.sound.en · threads and occurrences below

**Check** · Exercise all eight combinations, the arc subcontrol and each thread. Selecting a mark never forces the Russian open. The last line of stanza five keeps two marked beats.

<a id="scene-28"></a>

### 28 · Bring back the Russian

Allow a reader to check the finished English against its source and reach the record for the line they chose.

```text
D / L    [E24]                   [R24]           [selected note]
                                 [G24]
         [Show literal English]  [Hide Russian] [Stanza 6 notes]

M        [Hide Russian]   Literal  [Poetic]
         В душу свою не лезь.
         Digging in your own soul.
         [Stanza 6 notes]
```

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| [V28.1](#v28-1) · **T** | Band · E and R at anchor | Band · E and R at anchor | Page · R and E at anchor |
| [V28.2](#v28-2) · **T** | Band or Solo at anchor | Band or Solo at anchor | Page or Solo at anchor |
| [V28.3](#v28-3) · **J** | Body · margin by passage | Body · next to passage | Body · after stanza |

<a id="v28-1"></a>

#### V28.1 · Choose Show Russian

**[T](#flow) on request** · D/L keep the finished English prominent on the left and add the aligned Russian plus gloss on the right. The margin carries the applicable note. M restores the Russian over the chosen lower line, initially Poetic for this final comparison. Keep the active English marks, mirror their independent Russian maps.

> English translation<br>
> Russian with literal English<br>
> Hide Russian<br>
> Stanza {n} notes

<a id="v28-2"></a>

#### V28.2 · Switch the supporting text or hide Russian

**[T](#flow) on request** · D/L offer a gloss checkbox here only. M toggles the one lower line. “Hide Russian” removes both R and G, preserving the position, English and any enabled lenses. Keep an English-only escape via “English”.

> Show literal English<br>
> Literal<br>
> Poetic<br>
> Hide Russian

<a id="v28-3"></a>

#### V28.3 · Choose the stanza note

**[J](#flow) on request** · Open the matching entry in the stanza notes register below. Show the selected thread or pair if present, with reference links. Opening a record goes to AX06.2. Returning closes the note and restores precisely this view.

> Stanza {n} notes<br>
> See the evidence<br>
> Drafts of this stanza<br>
> Word choices<br>
> Return to the poem

**Source** · R01–28 · G01–28 · E01–28 · all path feature IDs · same line and stanza addresses as the appendix

**Check** · Open at E24, show Russian, switch lower text twice on M, open the dialect record and return. The line, marks and scroll offset must survive. A reader can still end in unmarked English.

<a id="appendix"></a>

## 06 · Appendix

This is a separate reading destination. In the default reading V26.2 is the last invitation on the page. Enter here by link. Leave via “Return to the poem”, Contents or Back. Use the saved view, lens choices, comparison language, line and offset. A direct visit without a saved place returns to the corresponding English stanza at V25, or V26.2 for a general page. Support copying a link to an individual record.

**Direction for all AX frames** · J opens at a named heading. F is ordinary vertical scrolling until the last line of its block clears the lower safe area. T changes a choice in place. Repeated records use the same framing for every ID in the corresponding register, in printed order. Use the Body, Page and Band sizes. No artificial pauses, zoom or pinning of prose. When a comparison exceeds the available width, fall back to labeled stacks. Supply “Appendix” and “Return to the poem” at both ends of each destination. “Previous” and “Next” refer to actual record names in accessible text. At the ends omit unavailable links. Details close by their own trigger or Back. No modal chain.

<a id="ax01"></a>

### AX01 · How did we get here?

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| <a id="ax01-1"></a>AX01.1 · J from V26.2 or Contents | Title, nine links at left, one sentence each at right | Title and links in a single measure | One title and description per row, flow to the ninth |
| <a id="ax01-2"></a>AX01.2 · J return | Restore previously visible passage | Restore same line below masthead | Restore lower-line setting and offset before focus |

> How did we get here?<br>
> Start with a single decision, or follow one stanza through all six drafts.

The nine links and their introductions follow. Each enters its first frame.

1. [What works and what slips away](#ax02) · Hear what happened to the first rhyme and the last grand word.
2. [Six drafts of stanza two](#ax03) · How do you get a man into a tavern?
3. [All 28 drafts](#ax04) · Read any stanza in order or follow one line through its revisions.
4. [22 word choices](#ax05) · Why “sorry for”? Why a shirt?
5. [What crossed into English](#ax06) · Look up any of the 63 things we heard or saw in the Russian.
6. [What English adds](#ax07) · A vowel runs from a home to a soul.
7. [How we worked](#ax08) · Seven rules we learned by breaking them.
8. [Sources and open questions](#ax09) · The date, the village word and a voice reading the poem.
9. [Colophon](#ax10) · Who made this and where to send a correction.

**Source** · Records in [path.yaml](../poems/yesenin-grubym-daetsya-radost/path.yaml), [source notes](../sources.md), V26–28.

**Check** · All nine destinations are independently readable. Opening AX06 from a stanza and coming back bypasses the index.

<a id="ax02"></a>

### AX02 · What works and what slips away

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| <a id="ax02-1"></a>AX02.1 · J | R/G and E02, 04–06 beside opening note | Same in two measures, note below | Two short quotations with their meanings, then the English extract |
| <a id="ax02-2"></a>AX02.2 · F | 09–12 in parallel, underline the traded items | 10 and 12 with line 11 retained | R/G10–12 then E10–12 |
| <a id="ax02-3"></a>AX02.3 · F | 17–20 with A5a, A5b and B5 | Both pairs with one key underneath | P17 and P19 beside their source lines, then E17–20 |
| <a id="ax02-4"></a>AX02.4 · F | 22–28 in parallel, 26 and 28 marked | 22, 24, gap, 26–28 | E22, E24 then R/G26–28 and E26–28 |
| <a id="ax02-5"></a>AX02.5 · F | Closing note and two links | Same | Same in flow |

**AX02.1**

> The strongest thing in the English happens in the white space. You finish “No one I’m sorry for.” You draw breath. You have to say “Sorry for myself.” The same little phrase has turned against you.
>
> There’s a price. In Russian, sorrow and pity rhyme right at the ends of the lines. Our “sorrow” and “sorry” catch each other from further away. And if you hear something like love in *жаль*, see how little of it survives in “sorry for”.

**AX02.2**

> Country and pants. For a second the grandeur of belonging to a country hangs on the trousers a man has pawned. We get a good sharp answer in “not” and “shot”. The shirt off his back makes sense at once in English. What a ridiculous thing to have to leave at the pawnbroker’s, though. Your pants.

**AX02.3**

> Try saying *soplívy* and *schastlívy*. Now try “drippy” and “happy”. The English lets the two words drift apart. On the other two lines even the slight catch between *sukh* and *nosú* is gone. But watch how quickly “picking” becomes “Pick away”.

**AX02.4**

> “Whole” makes a good, hard rhyme with “soul”. Then look at the bottles. In Russian a host of them faces this timid man. In English we’ve stood them in a line. We can hear “mine” coming. We’ve given up the scale of what he faces.

**AX02.5**

> The cork still fits. That is the test I keep coming back to. A finger, then a cork, and suddenly the soul is a place you can put something into.<br>
> Read the English again · Follow the six drafts

The first link opens V24.2. The second opens AX03.1. The first person here speaks as one reader. Present this assessment as a proposed reading, with no attributed quotation.

**Source** · [s1-rhyme-sorrow-pity](#s1-rhyme-sorrow-pity), [s1-love-overtone](#s1-love-overtone), [s2-hinge](#s2-hinge), [s3-pants](#s3-pants), [s3-bathos-rhyme](#s3-bathos-rhyme), [s5-twins](#s5-twins), [s5-loose-rhyme](#s5-loose-rhyme), [s6-pick-again](#s6-pick-again), [s6-rhyme-whole-soul](#s6-rhyme-whole-soul), [s7-host](#s7-host), [s7-plug](#s7-plug), [s7-rhyme-line-mine](#s7-rhyme-line-mine).

**Check** · An English-only reader has the words to test each judgment. Each paragraph can be contested against the adjacent evidence.

<a id="ax03"></a>

### AX03 · Six drafts of stanza two

> How do you get a man into a tavern?<br>
> He has just said “No one I'm sorry for.” The next line has to take it back. Four lines later he must be inside.

```text
D   No one I'm sorry for.           Stanza 2     5 of 6     Superseded
    Жаль мне себя немного,          Sorry for myself, a little,
    A-pity to-me myself a-little,
    Жалко бездомных собак.          Sorry for dogs with no home.
    A-pity the homeless dogs.
    Эта прямая дорога               This straight road has led me
    This straight road
    Меня привела в кабак.           Straight to a drinking hole.
    Me has-led into the tavern.     --------
                                    [note on the second straight]
L   [same two measures, note across the width of the pair]
M   5 of 6   Superseded           →  6 of 6   Kept
    [complete D2.5]                  [complete D2.6]
    Straight to a drinking hole.     Into a drinking hole.
    [note]                           [note and compare link]
```

The arrow in the sketch means down the page. Use the [six exact texts](#d2-1), including their original punctuation, and the following captions. D/L repeat R05–08 and G05–08 beside each full draft if it fits. On M print R04–08 with G once, then “Show the Russian” at each draft to expand the same lines locally. Repeat E04 above the first draft. Subsequent frames carry the selected draft, status and caption. Underline only the named change. A cue to a previous line is a labeled quotation. Do not introduce a red deletion into the actual poem.

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| <a id="ax03-1"></a>AX03.1 · J | R/G04–08 beside E04 and D2.1, both doors | E04 above the pair | E04 after the source, D2.1 then note |
| <a id="ax03-2"></a>AX03.2 · F | D2.2, “That” beside Эта прямая дорога | D2.2, repeat the old ending above | D2.2 and quoted E04, then note |
| <a id="ax03-3"></a>AX03.3 · F | D2.3, mark both qualifications | D2.3 with G05–06 | D2.3 with G05 and the two short phrases |
| <a id="ax03-4"></a>AX03.4 · F | D2.4, track dog and destination | Align lines 2 and 4 | D2.4, “home / barroom” |
| <a id="ax03-5"></a>AX03.5 · F | D2.5, both occurrences of “straight” | Same, echo home and hole below | D2.5, two underlines, caption |
| <a id="ax03-6"></a>AX03.6 · F | D2.6, compare final line of D2.5 below | D2.6 beside R/G05–08 | D2.6, previous final line, caption |
| <a id="ax03-7"></a>AX03.7 · F then J | E04–08 with the break, two links | Same | Same, in flow |

**AX03.1 · Draft 1 of 6 · Rejected**

> “Dogs with no door.” We’ve given the dogs a missing door just so the tavern can have one too. What they lack is a home.

**AX03.2 · Draft 2 of 6 · Rejected**

> Try the colder “I pity”. You can no longer hear the words he has just said coming back. Now read “That led me straight”. What led him? The pity? Yesenin lets the road do the leading. We don’t know why he drinks.

**AX03.3 · Draft 3 of 6 · Rejected**

> “A little” for himself. “Nothing more” for the dogs. We’ve given him two excuses. He allows himself one. We’ve also lost the second “Sorry”.

**AX03.4 · Draft 4 of 6 · Superseded**

> At last the dogs have what the line needs. “No home.” Both lines begin with “Sorry”. Say the last word aloud. The weight of “barroom” falls too soon.

**AX03.5 · Draft 5 of 6 · Superseded**

> “Home” and “hole.” Now he lands hard. So hard we’ve pointed him straight there twice. How many times does Yesenin say it?

**AX03.6 · Draft 6 of 6 · Kept**

> Once. “Into” gets him across the threshold. A perfectly straight road has taken him into a drinking hole.

**AX03.7**

> Go back one line. Read straight through the gap.<br>
> Why “sorry for”? · See all the drafts

The first link opens [W1.3](#w1-3) at AX05.2. The second opens AX04.1 at stanza two. AX03 is one continuous article. Use AX04 for a user-chosen comparison.

**Source** · E04, R/G05–08, [D2.1](#d2-1)–[D2.6](#d2-6), [W1.3](#w1-3), [W2.1](#w2-1)–[W2.2](#w2-2), [s2-hinge](#s2-hinge), [s2-a-little](#s2-a-little), [s2-homeless](#s2-homeless), [s2-led](#s2-led), [s2-tavern](#s2-tavern), [s2-into](#s2-into).

**Check** · The fourth version introduces “home”, the fifth “drinking hole”, the sixth “Into”. A reader can see all three stages without interacting with a slider.

<a id="ax04"></a>

### AX04 · All 28 drafts

> Seven stanzas, 28 drafts. A rejected line sometimes gave us a word worth saving. Choose a stanza to follow it.<br>
> Stanza 1 (4) · Stanza 2 (6) · Stanza 3 (3) · Stanza 4 (2) · Stanza 5 (5) · Stanza 6 (3) · Stanza 7 (5)<br>
> Whole stanza · Follow a line · Compare two drafts

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| <a id="ax04-1"></a>AX04.1 · J | Seven links, selected R/G quatrain and E next to it | Links above the two measures | Links wrap, R/G and E in sequence |
| <a id="ax04-2"></a>AX04.2 · F through each D record | Source on left at most one short stanza high, successive drafts and reasons on right | Full draft, meaning and record links below | Full draft, verdict in words, reason, then evidence links |
| <a id="ax04-3"></a>AX04.3 · T choose line 1–4 | Selected source and G above a list of every corresponding draft line | Same with the reasons beneath each | One chronological column including unchanged versions |
| <a id="ax04-4"></a>AX04.4 · T choose two | Two labeled quatrains, aligned line by line | Two measures or four pairs with labels | Four groups each containing earlier line, later line, then any reason |
| <a id="ax04-5"></a>AX04.5 · J open evidence or T reset | Evidence at AX06.2 or original list | Same | Same and restore selected draft heading |

Use the [draft register](#drafts) verbatim. Label each “Stanza {n} · Draft {i} of {count} · {verdict}”. The choices of line are local numbers within that stanza. Repeat “Unchanged” for identical selected lines. Put each reason under “Why this draft changed” or “Why we kept it”. Use “Preserves” and “Costs” only for links recorded in the respective lists. Name links from the feature register. Render omissions as absence of a link. No attribution tags per draft.

**Comparison labels**

> Earlier draft · Later draft · Show changes · Show complete lines · Back to all drafts

Initialize to the last two drafts. Offer every distinct pair in the stanza. For identical selections ask “Choose a different second draft.” Sort the selected pair by date order. When there is a reliable short edit, lightly underline a new word and strike its old counterpart in the labeled comparison only. Say “Earlier” and “Later” in text. For extensive rewording simply stack complete versions. Never interpolate a third phrasing. A line absent from the record would read “No line recorded”. Preserve the Russian adjective deliberately left in D5.2.

```text
D / L   Stanza 5                       Earlier 4      Later 5
        1   ... nose runny.             ... nose drippy.
        2   The air is fried dry.       The air is fried dry.
        3   The kid is so sunny,        The kid is so happy,
        4   And picking his nose.       And picking his nose.
M       Line 3
        Earlier    The kid is so sunny,
        Later      The kid is so happy,
        [reason, then line 4]
```

For the labeled D5.4 → D5.5 comparison, display this note using the two changed adjectives.

> Runny and sunny nearly give us the sound. But “sunny” brings the sun across from the previous stanza. The Russian leaves the boy’s happiness unexplained.

**Source** · Every stanza’s attempts, annotations.comparisons, essay.scenes.draft-4 through draft-6, the [draft](#drafts) and [feature](#ledger) registers.

**Check** · Seven final texts match E exactly. The line view contains four, six, three, two, five, three or five rows respectively. Any two versions can be studied without dragging or hovering.

<a id="ax05"></a>

### AX05 · 22 word choices

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| <a id="ax05-1"></a>AX05.1 · J | Stanza index left and a list of source words with their English choices | Index above list | Stanza headings and word links in flow |
| <a id="ax05-2"></a>AX05.2 · T from list or J by ID | R/G and E excerpt beside the open W record | Excerpt then alternatives and reason | Source line, gloss, chosen phrase, options on separate lines, reason |
| <a id="ax05-3"></a>AX05.3 · J or T | Open linked draft or evidence, or fold open record | Same | Same, focus the source word on fold |

> What would you have said here?<br>
> Chosen · Words we tried · Why · Read it in the stanza · See the drafts

Use the [word register](#choices). Show each option once. Reproduce recorded options even when they never became a whole draft. Link “Read it in the stanza” to V28.1 at that stanza. The default example when no word was requested is W1.3.

> “I pity” sounds like something he does to somebody. “I’m sorry for” sounds like something he finds himself feeling. Try “care for” and the loss changes again. Now he seems to be talking about affection. And which of the three lets you hear “sorrow” coming back?

Use that paragraph as the introduction to W1.3. Put E02, E04 and E05 with the boundary next to it. “Next choice” follows the register, including across a stanza break.

**Source** · All choices in path.yaml, particularly [W1.2](#w1-2)–[W1.3](#w1-3), [D1.2](#d1-2), [D2.2](#d2-2), [s1-love-overtone](#s1-love-overtone) and [s2-hinge](#s2-hinge).

**Check** · The 22 sets retain the recorded picks. An unchosen possibility never appears in the verse as a temporary substitution.

<a id="ax06"></a>

### AX06 · What crossed into English

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| <a id="ax06-1"></a>AX06.1 · J or T filter | Counts across the top, stanza groups below, separate additions link at right | Two wrapping rows of counts, stanza groups | Wrapping labeled links above the list, additions visible in the same group |
| <a id="ax06-2"></a>AX06.2 · J to any feature | Source and English beside one another, judgment and evidence below | Sentence above pair, evidence below | R/G quotation, E quotation or loss label, judgment, links in chronological order |
| <a id="ax06-3"></a>AX06.3 · J compare | Open focused AX04 or AX05 record | Same | Same with heading and focus |
| <a id="ax06-4"></a>AX06.4 · T reset or J return | Restore list and scroll position or return to line | Same | Same, preserve previous lower text and marks |

> We marked 63 things we hoped to hear or see again in English. Some were sounds. Some were as small as one pronoun. You may count them differently.<br>
> All 63 · Carried 38 · Moved 2 · Changed 15 · Lost 8 · Added in English 4<br>
> Carried — same work in the same place.<br>
> Moved — the work turns up elsewhere.<br>
> Changed — another device does some of the work.<br>
> Lost — we heard no equivalent.<br>
> Added in English — something the translation does on its own.

Use the [feature register](#ledger). Filters by outcome and stanza intersect. Retain the global totals and print “Showing {count} of 63”. “All stanzas” and “Clear filters” restore the wider view. For an empty intersection say “No examples in this stanza. Show all stanzas.” Additions open AX07 and stay outside the denominator. Use the outcome name beside a neutral hollow circle for a loss. A lost feature can have English words in its place. Label those “What stands here in English”. For an absent expression use “No corresponding words”.

```text
D / L    Lost   8                       Stanza 7    Line 26
         Глянь на бутылок рать!         Look at the bottles in a line!
         Look at the bottles' host!     [underline in a line]
         [judgment]
         Drafts that mention this choice      Word choices    Return to line 26
M        Lost    Stanza 7
         Глянь на бутылок рать!
         Look at the bottles' host!
         Look at the bottles in a line!
         [judgment, links, return]
```

At AX06.2, include the complete cited lines with any gap labeled. For abstract claims use the stanza or linked pair. For a selected feature, gather all D and W records that explicitly cite it, with each reason and its relation to the choice. Mention a documented comparison such as D7.2 and W7.3 for the host. Where no record cites it say “No separate decision was recorded for this feature.” Offer “Read the stanza drafts” regardless. Do not infer a deliberate sacrifice from a missing link. “Return to line {line}” brings up V28.1 at the cited line. “Return to the poem” goes back to the saved place.

**Source** · Feature states, serves and breaks in path.yaml. The four additions form their own list.

**Check** · 38 + 2 + 15 + 8 = 63. Filtering Moved returns only the retort and the village word. A loss remains discoverable without color or a selectable English span.

<a id="ax07"></a>

### AX07 · What English adds

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| <a id="ax07-1"></a>AX07.1 · J | E06, 08, 17, 20, 22, 24 in labeled extracts with note | Group into stanzas 2, 5, 6 | One short group per stanza, continuous scroll |
| <a id="ax07-2"></a>AX07.2 · F | E08 and E22–24, keep the gap labeled | Pair of extracts | “hole” and “whole” followed by the two contexts |
| <a id="ax07-3"></a>AX07.3 · F | E12 on one line | Same, allow wrap | Whole E12 with its own hanging indent |
| <a id="ax07-4"></a>AX07.4 · F | E13–16 with R/G13 beside it | Same, note below | G13 and E13–16, then links |

**AX07.1 · A vowel**

> Home. Hole. Nose. Whole. Soul. Say them slowly. In this English reading, a vowel has been running from the dogs to the boy and on into the man.

**AX07.2 · A hole**

> “Whole” tells us how far the finger goes. It also sounds exactly like “hole”. English has let an opening into the line before the soul arrives.

**AX07.3 · A hiss**

> The shirt and the shot begin with the same sound. You can hear what the man gave and what he got in exchange.

**AX07.4 · Haze**

> “Hazy” could be the man’s eyes. It could be the air shimmering between him and the street. English lets the heat in a little early.<br>
> What crossed into English · Read the English again

Link to AX06.1 and V24.2. Label the extracts “Stanza {n}”. None of these four imposes an extra meaning color on the poem.

**Source** · path.additions in record order, stanzas 2/5/6, 6, 3 and 4. E08 supplies the earlier homophone for the second note.

**Check** · Four distinct entries. The vowel chain and homophone have different explanations. No addition cancels a loss.

<a id="ax08"></a>

### AX08 · How we worked

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| <a id="ax08-1"></a>AX08.1 · J | Method in one measure beside R/G02, 04–05 and E02, 04–05 | Example after prose | Short prose then three paired lines |
| <a id="ax08-2"></a>AX08.2 · F | Seven rules, each next to its draft link | Rule, example, link in a row if it fits | Seven short, self-contained paragraphs |
| <a id="ax08-3"></a>AX08.3 · F | Two English examples and sources | Same | Two links in reading order |

**AX08.1**

> Before trying a line we wrote down what we wanted a reader to notice. A claim he takes back. A high word that comes to a low end. A soul that has become an opening in the body.
>
> We read [Anton Yakovlev’s translation](https://ruverses.com/sergey-esenin/rude-men-are-good-in-laughing/5342/). His repeated “I pity” carries the reversal. Could we do that and still let the reader hear the rhyme with sorrow?
>
> We started with three strong beats and an exact rhyme on the even lines. We put each draft beside the Russian, marked the beats, followed the recurring words and asked what we could still hear. Sometimes a later line made us open a finished stanza again. The dogs and the tavern ended up sharing a vowel in English. We let that be enough.

**AX08.2 · Rules the drafts taught us**

1. **Leave the cause open.** “That led me” made pity responsible for the drinking. [Read draft 2](#d2-2).
2. **Respect the gap between stanzas.** “Sunny” made the boy an answer to the weather. [Read draft 4](#d5-4).
3. **Make the statement directly.** The word “like” invented a comparison where the street simply moves. [Read draft 1](#d4-1).
4. **Give the low word the landing.** “Barroom” runs past the stress. “Hole” stops there. [Compare drafts 4 and 5](#d2-4).
5. **Try the first beat at once.** A row of weak openings softened the speaker’s rule. Save the light syllables for a turn that needs them. [Read draft 1](#d1-1).
6. **Give him one turn of local speech.** “That there” began to sound like an imitation. [Read draft 2](#d6-2).
7. **Let a short line stay short.** We could cut “to the bone” and “goes on” without losing anything the boy did. [Read draft 1](#d5-1).

**AX08.3 · Try it in English**

> In [“Sir Patrick Spens”](https://sites.williams.edu/sirpatrickspens/the-ballad/), listen for the shorter second and fourth lines coming together in rhyme. In the opening of [Auden’s “As I Walked Out One Evening”](https://poets.org/poem/i-walked-out-one-evening), try three taps to the line. Listen for “Street” and “wheat”. Then go back to “heat” and “street” here.

These are listening comparisons. Keep the linked poems at their publishers. Render internal draft links as AX04.2 at the actual record, and the paired comparison at AX04.4.

**Source** · reading.md, path.principles in order, essay.method, sources.md on English rhythm and Yakovlev.

**Check** · Every rule leads to an actual attempt. The English examples illustrate rhythm without claiming historical influence.

<a id="ax09"></a>

### AX09 · Sources and open questions

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| <a id="ax09-1"></a>AX09.1 · J | Text and date alongside 09–12 | Prose above the stanza | Date, source links and stanza in flow |
| <a id="ax09-2"></a>AX09.2 · F | Publication note, bibliography in margin | One measure with references | Links immediately after their claims |
| <a id="ax09-3"></a>AX09.3 · F | R/G23 and E23 beside dictionary note | The three lines above note | R23, G23, E23 and note in that order |
| <a id="ax09-4"></a>AX09.4 · F | Recording and pronunciation limits | Same | Listening link and limits, no player |
| <a id="ax09-5"></a>AX09.5 · F | Unresolved questions and research link | Same | Same in flow |

**AX09.1 · Why 1923?**

> The fair copy has no date. A draft of the four lines addressed to the men in the tavern does. We follow the collected edition in dating the poem to 1923. Volume IV prints the [poem on pages 186–187](https://predanie.ru/book/221931-tom-4-stihotvoreniya-ne-voshedshie-v-sobranie-sochineniy/full/#chapter-chapter_127), variants on page 307 and [the editors’ notes on pages 413–414](https://predanie.ru/book/221931-tom-4-stihotvoreniya-ne-voshedshie-v-sobranie-sochineniy/full/#chapter-chapter_306).

**AX09.2 · The tavern poems**

> The separate 1924 book *Москва кабацкая* (*Moscow of the Taverns*) left this poem out. In *Стихи (1920–24)*, published by Krug later that year, it appears on pages 39–40, fourth of the five poems in the section of that name. On 29 October 1924 Yesenin asked Galina Benislavskaya to include it in the cycle in a proposed collected edition. [Bibliography, volume VII, book 3, pages 377–379](https://biblio.imli.ru/images/abook/russliteratura/Esenin_PSS_7_t7-3_2001.pdf#page=378) · [Letter excerpt, page 98](https://biblio.imli.ru/images/abook/russliteratura/Esenin_PSS_7_t7-3_2001.pdf#page=99).

**AX09.3 · One local word**

> Yuri Libedinsky recalled questioning *эфтой*. Yesenin asked how else he would say it. [The editors](https://predanie.ru/book/221931-tom-4-stihotvoreniya-ne-voshedshie-v-sobranie-sochineniy/full/#chapter-chapter_306) also quote A. Lezhnev’s 1925 review on the tenderness of the first eight lines.
>
> [Dahl’s dictionary](https://www.culture.ru/lectures/dictionaries/57424/evtot) associates related forms with Ryazan and Tambov. [See the 1903 page](https://ru.wikisource.org/wiki/Страница:Толковый_словарь._Том_1_%28Даль_1903%29.djvu/657). How far this particular form traveled is still an open question. “Don’t you go” is our attempt to keep a trace of the speaker’s everyday voice.

**AX09.4 · Listen in Russian**

> [Rafael Kleiner reads the poem at Старое радио ↗](https://staroeradio.ru/audio/18186). The archive gives 1922. The collected edition and [this transcript](https://teatr.audio/esenin-sergey-grubym-daetsya-radost) give 1923. Our guide in Roman letters is provisional. Listen for which syllables the reader leans on.

**AX09.5 · Still listening**

> Does “my dear” sound too polished beside “don’t you go”? What else do you hear in *жаль*? We scanned these lines on the page. A read-aloud test of the translation and an independent review have yet to be documented. We welcome other ears.<br>
> [Reading notes](https://github.com/Victornovikov/yesenin/blob/main/poems/yesenin-grubym-daetsya-radost/reading.md) · [Sources and acknowledgments](https://github.com/Victornovikov/yesenin/blob/main/sources.md)

**Source** · [Project source notes](../sources.md), poem.to_verify, path.open and essay.performance. Keep bibliographic claims within the cited evidence. The 1924 collection is an attested appearance. Leave the question of first publication open.

**Check** · The two dates are distinguishable. The related dictionary forms and the exact written form are distinguished. All notes remain legible without the external sites.

<a id="ax10"></a>

### AX10 · Colophon

| Frame · arrival | Desktop | Laptop | Mobile |
|---|---|---|---|
| <a id="ax10-1"></a>AX10.1 · J | Credits and reading limits in one quiet measure | Same | Credits in flow |
| <a id="ax10-2"></a>AX10.2 · F then J | Links and return to saved reading | Same | Full-sized links in sequence, return last |

> Sergei Yesenin wrote *Грубым дается радость…* in 1923. Victor Novikov translated it into English on 4–5 December 2026, working with Claude, Anthropic’s AI assistant. Both proposed lines and challenged readings. Victor chose the final wording. The interpretation, scansion and judgments in this edition are our own.
>
> The opening uses a generated stage illustration. The typefaces are Oranienbaum, Spectral and Golos Text. Rafael Kleiner’s performance is linked at its archive.
>
> See something we missed? A line number and what you hear there would help.<br>
> [Drafts and decisions](https://github.com/Victornovikov/yesenin/blob/main/poems/yesenin-grubym-daetsya-radost/path.yaml) · [Suggest a correction ↗](https://github.com/Victornovikov/yesenin/issues) · Back to the opening · Return to the poem

Take “Back to the opening” to V01.1. External links retain the reader’s place. No form submission inside the reader.

**Source** · poem.translation, essay.method and artwork, [stage plate](../docs/images/theatrical-stage.jpg), [local type and licenses](../docs/fonts/), sources.md.

**Check** · Credit for the collaboration occurs here only. In the main reading the English bears the translator’s name. Back restores the original scene even after visiting several appendix destinations.

<a id="lines"></a>

## 07 · Full texts and marks

### The continuous reading at V02

Use the following order, preserving space between stanzas. Alternate Russian and literal English on the sheet. The last line of metadata is the date. Keep editorial codes out of the poem.

```text
Грубым дается радость,
To-the-coarse is-given joy,
Нежным дается печаль.
To-the-tender is-given sorrow.
Мне ничего не надо,
To-me nothing is needed,
Мне никого не жаль.
To-me no one is a pity.

Жаль мне себя немного,
A-pity to-me myself a-little,
Жалко бездомных собак.
A-pity the homeless dogs.
Эта прямая дорога
This straight road
Меня привела в кабак.
Me has-led into the tavern.

Что ж вы ругаетесь, дьяволы?
Why then are you cursing, devils?
Иль я не сын страны?
Or am I not a son of the country?
Каждый из нас закладывал
Each of us has-pawned (at some time)
За рюмку свои штаны.
For a small glass his own pants.

Мутно гляжу на окна,
Blearily I look at the windows,
В сердце тоска и зной.
In the heart, aching and heat.
Катится, в солнце измокнув,
Rolls, in the sun having-got-soaked,
Улица передо мной.
The street in front of me.

А на улице мальчик сопливый.
And in the street, a boy, snotty.
Воздух поджарен и сух.
The air is fried and dry.
Мальчик такой счастливый
The boy is such a happy one
И ковыряет в носу.
And picks in his nose.

Ковыряй, ковыряй, мой милый,
Pick, pick, my dear one,
Суй туда палец весь,
Shove in-there the finger whole,
Только вот с эфтой силой
Only, mind, with this-here force
В душу свою не лезь.
Into your own soul do not climb.

Я уж готов… Я робкий…
I am already done-for… I am timid…
Глянь на бутылок рать!
Look at the bottles' host!
Я собираю пробки —
I am collecting corks —
Душу мою затыкать.
My soul to plug.

1923
```

### The continuous reading at V24–25

Set the three title lines from V24.2 above this unbroken reading. The six internal gaps have equal depth. No stanza labels or marks interrupt the poem.

```text
Joy is given to the rough,
Sorrow given to the tender.
There is nothing I need,
No one I'm sorry for.

Sorry for myself, a little,
Sorry for dogs with no home.
This straight road has led me
Into a drinking hole.

What are you cursing for, bastards?
Am I my country's son or not?
Each of us here has pawned
The shirt off his back for a shot.

Hazy, I look through the window,
Heart full of longing and heat.
Rolling, sweating in sunlight,
In front of me is the street.

In the street there's a kid, nose drippy.
The air is fried dry.
The kid is so happy,
And picking his nose.

Pick away, pick away, my dear,
Shove in your finger whole,
Just don't you go that hard
Digging in your own soul.

I am gone… I am timid…
Look at the bottles in a line!
I am collecting the corks
To plug this soul of mine.
```

### Line register · R, G, E and P

Read across by number. P is the project’s provisional guide to pronunciation. Show it with “Say the Russian” on request and automatically on the specified sound cues. Label it “Pronunciation guide · approximate”. A printed accent in P helps an English reader. The bold rhythm of a verse reading is recorded separately.

<a id="stanza-1"></a>

#### Stanza 1 · 01–04

| Line | R · Russian | G · Literal | E · Poetic | P · Pronunciation |
|---|---|---|---|---|
| 01 | Грубым дается радость, | To-the-coarse is-given joy, | Joy is given to the rough, | Grúbym dayótsya rádost’, |
| 02 | Нежным дается печаль. | To-the-tender is-given sorrow. | Sorrow given to the tender. | Nézhnym dayótsya pechál’. |
| 03 | Мне ничего не надо, | To-me nothing is needed, | There is nothing I need, | Mne nichegó ne nádo, |
| 04 | Мне никого не жаль. | To-me no one is a pity. | No one I'm sorry for. | Mne nikogó ne zhál’. |

**Stanza 1 notes** · V28.3

> The last beat of line four denies pity. The very next beat takes it back. In English the echo of “sorrow” has moved inside the line.

<a id="stanza-2"></a>

#### Stanza 2 · 05–08

| Line | R · Russian | G · Literal | E · Poetic | P · Pronunciation |
|---|---|---|---|---|
| 05 | Жаль мне себя немного, | A-pity to-me myself a-little, | Sorry for myself, a little, | Zhál’ mne sebyá nemnógo, |
| 06 | Жалко бездомных собак. | A-pity the homeless dogs. | Sorry for dogs with no home. | Zhálko bezdómnykh sobák. |
| 07 | Эта прямая дорога | This straight road | This straight road has led me | Éta pryamáya doróga |
| 08 | Меня привела в кабак. | Me has-led into the tavern. | Into a drinking hole. | Menyá privelá v kabák. |

**Stanza 2 notes** · V28.3

> The dogs rhyme with the tavern. English gives the dogs a missing home and the drinker a hole. Listen for that vowel again in “whole”.

<a id="stanza-3"></a>

#### Stanza 3 · 09–12

| Line | R · Russian | G · Literal | E · Poetic | P · Pronunciation |
|---|---|---|---|---|
| 09 | Что ж вы ругаетесь, дьяволы? | Why then are you cursing, devils? | What are you cursing for, bastards? | Chto zh vy rugáyetes’, d’yávoly? |
| 10 | Иль я не сын страны? | Or am I not a son of the country? | Am I my country's son or not? | Il’ ya ne syn straný? |
| 11 | Каждый из нас закладывал | Each of us has-pawned (at some time) | Each of us here has pawned | Kázhdy iz nas zakládyval |
| 12 | За рюмку свои штаны. | For a small glass his own pants. | The shirt off his back for a shot. | Za ryúmku svoí shtaný. |

**Stanza 3 notes** · V28.3

> A son of his country rhymes with a pair of pants. The English “not / shot” keeps the snap of the answer. The clothes have moved.

<a id="stanza-4"></a>

#### Stanza 4 · 13–16

| Line | R · Russian | G · Literal | E · Poetic | P · Pronunciation |
|---|---|---|---|---|
| 13 | Мутно гляжу на окна, | Blearily I look at the windows, | Hazy, I look through the window, | Mútno glyazhú na ókna, |
| 14 | В сердце тоска и зной. | In the heart, aching and heat. | Heart full of longing and heat. | V sérdtse toská i znoy. |
| 15 | Катится, в солнце измокнув, | Rolls, in the sun having-got-soaked, | Rolling, sweating in sunlight, | Kátitsya, v sólntse izmóknuv, |
| 16 | Улица передо мной. | The street in front of me. | In front of me is the street. | Úlitsa péredo mnoy. |

**Stanza 4 notes** · V28.3

> “Heat” meets “street” in English. The Russian pairs the heat with “me”, just as the street rolls into view.

<a id="stanza-5"></a>

#### Stanza 5 · 17–20

| Line | R · Russian | G · Literal | E · Poetic | P · Pronunciation |
|---|---|---|---|---|
| 17 | А на улице мальчик сопливый. | And in the street, a boy, snotty. | In the street there's a kid, nose drippy. | A na úlitse mál’chik soplívy. |
| 18 | Воздух поджарен и сух. | The air is fried and dry. | The air is fried dry. | Vózdukh podzháren i sukh. |
| 19 | Мальчик такой счастливый | The boy is such a happy one | The kid is so happy, | Mál’chik takóy schastlívy |
| 20 | И ковыряет в носу. | And picks in his nose. | And picking his nose. | I kovyryáyet v nosú. |

**Stanza 5 notes** · V28.3

> Snotty and happy sound almost inseparable. “Drippy / happy” is a looser bond. “Dry / nose” loses even the shared vowel of the other pair.

<a id="stanza-6"></a>

#### Stanza 6 · 21–24

| Line | R · Russian | G · Literal | E · Poetic | P · Pronunciation |
|---|---|---|---|---|
| 21 | Ковыряй, ковыряй, мой милый, | Pick, pick, my dear one, | Pick away, pick away, my dear, | Kovyryáy, kovyryáy, moy míly, |
| 22 | Суй туда палец весь, | Shove in-there the finger whole, | Shove in your finger whole, | Suy tudá pálets ves’, |
| 23 | Только вот с эфтой силой | Only, mind, with this-here force | Just don't you go that hard | Tól’ko vot s éftoy síloy |
| 24 | В душу свою не лезь. | Into your own soul do not climb. | Digging in your own soul. | V dúshu svoyú ne lez’. |

**Stanza 6 notes** · V28.3

> “Whole” measures how far the finger goes. By the end of the stanza the same sound is inside “soul”.

<a id="stanza-7"></a>

#### Stanza 7 · 25–28

| Line | R · Russian | G · Literal | E · Poetic | P · Pronunciation |
|---|---|---|---|---|
| 25 | Я уж готов… Я робкий… | I am already done-for… I am timid… | I am gone… I am timid… | Ya uzh gotóv… Ya róbkiy… |
| 26 | Глянь на бутылок рать! | Look at the bottles' host! | Look at the bottles in a line! | Glyan’ na butýlok rat’! |
| 27 | Я собираю пробки — | I am collecting corks — | I am collecting the corks | Ya sobiráyu próbki — |
| 28 | Душу мою затыкать. | My soul to plug. | To plug this soul of mine. | Dúshu moyú zatykát’. |

**Stanza 7 notes** · V28.3

> A grand multitude of bottles rhymes with the act of plugging. English keeps a rhyme in “line / mine” at the expense of that grandeur.

### Engraving instructions for beats and meaning

Double stars surround only the syllable to be emboldened. Square brackets enclose the thread range, with its key in braces. Strip both kinds of marks for reading and copying. Italics arrive separately from the sound table. Source marks carry exactly as written. In line 20 the Russian reading gives the opening И a light beat. English marks two strong beats and leaves “And” unbolded. In E16 “In” is light and “front” takes the first beat. Do not regularize these lines automatically.

| Line | R · marked source | E · marked source |
|---|---|---|
| 01 | `**Гру**бым да**ет**ся [**ра**дость]{joy},` | `[**Joy**]{joy} is **giv**en to the **rough**,` |
| 02 | `**Неж**ным да**ет**ся [пе**чаль**]{pity}.` | `[**Sor**row]{pity} **giv**en to the **ten**der.` |
| 03 | `**Мне** ниче**го** не **на**до,` | `**There** is **noth**ing I **need**,` |
| 04 | `**Мне** нико**го** [не **жаль**]{pity}.` | `**No** one I'm [**sor**ry **for**]{pity}.` |
| 05 | `[**Жаль**]{pity} мне се**бя** не**мно**го,` | `[**Sor**ry]{pity} for my**self**, a **lit**tle,` |
| 06 | `[**Жал**ко]{pity} без**дом**ных со**бак**.` | `[**Sor**ry]{pity} for **dogs** with no **home**.` |
| 07 | `[**Э**та пря**ма**я до**ро**га]{high}` | `[This **straight** **road**]{high} has **led** me` |
| 08 | `Ме**ня** приве**ла** [в ка**бак**]{low}.` | `**In**to a [**drink**ing **hole**]{low}.` |
| 09 | `**Что** ж вы ру**га**етесь, **дья**волы?` | `**What** are you **curs**ing for, **bas**tards?` |
| 10 | `Иль **я** не [**сын** стра**ны**]{high}?` | `Am I my [**coun**try's **son**]{high} or **not**?` |
| 11 | `**Каж**дый из **нас** за**кла**дывал` | `**Each** of us **here** has **pawned**` |
| 12 | `За [**рюм**ку]{low} сво**и** [шта**ны**]{low}.` | `The [**shirt**]{low} off his **back** for [a **shot**]{low}.` |
| 13 | `**Мут**но гля**жу** на **ок**на,` | `**Ha**zy, I **look** through the **win**dow,` |
| 14 | `В **серд**це тос**ка** и [**зной**]{heat}.` | `**Heart** full of **long**ing and [**heat**]{heat}.` |
| 15 | `**Ка**тится, [в **солн**це из**мок**нув]{heat},` | `**Roll**ing, [**sweat**ing in **sun**light]{heat},` |
| 16 | `**У**лица **пе**редо **мной**.` | `In **front** of me **is** the **street**.` |
| 17 | `А на **у**лице **маль**чик [со**пли**вый]{soul}.` | `In the **street** there's a **kid**, [nose **drip**py]{soul}.` |
| 18 | `[**Воз**дух под**жа**рен и **сух**]{heat}.` | `[The **air** is **fried** **dry**]{heat}.` |
| 19 | `**Маль**чик та**кой** [счаст**ли**вый]{joy}` | `The **kid** is **so** [**hap**py]{joy},` |
| 20 | `**И** [ковы**ря**ет в но**су**]{soul}.` | `And [**pick**ing his **nose**]{soul}.` |
| 21 | `[Ковы**ряй**, ковы**ряй**]{soul}, мой **ми**лый,` | `[**Pick** away, **pick** away]{soul}, my **dear**,` |
| 22 | `[**Суй** туда **па**лец **весь**]{soul},` | `[**Shove** in your **fin**ger **whole**]{soul},` |
| 23 | `**Толь**ко вот с **эф**той **си**лой` | `Just **don't** you **go** that **hard**` |
| 24 | `[В **ду**шу сво**ю** не **лезь**]{soul}.` | `[**Dig**ging in your **own** **soul**]{soul}.` |
| 25 | `**Я** уж го**тов**… Я **роб**кий…` | `**I** am **gone**… I am **tim**id…` |
| 26 | `**Глянь** на [бу**ты**лок]{low} [**рать**]{high}!` | `**Look** at the [**bot**tles]{low} in a **line**!` |
| 27 | `**Я** соби**ра**ю [**проб**ки]{low} —` | `**I** am col**lect**ing the [**corks**]{low}` |
| 28 | `[**Ду**шу мо**ю** заты**кать**]{soul}.` | `[To **plug** this **soul** of **mine**]{soul}.` |

<a id="sound"></a>

### Sound pairs · italics and arcs

Use the exact words below as the italic ranges, even where a beat occupies just part of the word. The words in the two endpoint columns and the last column are the “Sound pairs” key. Speak the language, both line numbers and “rhyme” or “echo”. The sound belongs to the language making it. The correspondences in sense can fall at quite different points in the lines.

| Reference | Russian · lines and words | English · lines and words | Reader’s key |
|---|---|---|---|
| A1 / B1 | 02 печаль — 04 жаль · solid | 02 Sorrow — 04 sorry · dotted | Sorrow catches on pity. In English listen inside the line. |
| A2 / B2 | 06 собак — 08 кабак · solid | 06 home — 08 hole · dotted | Dogs and tavern. English holds the vowel in home and hole. |
| A3 / B3 | 10 страны — 12 штаны · solid | 10 not — 12 shot · solid | Country meets pants. The English question gets a one-syllable answer. |
| A4a | 13 окна — 15 измокнув · dotted | — | Windows and a soaking. A faint echo. |
| A4b / B4 | 14 зной — 16 мной · solid | 14 heat — 16 street · solid | Heat meets me. In English heat meets the street. |
| A5a / B5 | 17 сопливый — 19 счастливый · solid | 17 drippy — 19 happy · dotted | The boy’s two adjectives almost merge. Try the two English endings. |
| A5b | 18 сух — 20 носу · dotted | — | Dry air and a nose. A trace of the same vowel. |
| A6 / B6 | 22 весь — 24 лезь · solid | 22 whole — 24 soul · solid | First the whole finger, then a warning about the soul. |
| A7 / B7 | 26 рать — 28 затыкать · solid | 26 line — 28 mine · solid | A host of bottles meets the act of plugging. The English rhyme ends on mine. |

**Drawing** · Reserve a lane outside each verse measure before turning italics on. Use one fine curved stroke between the two endpoint baselines. No arrowhead. Set the nearest lane about 10 px outside the type, give it roughly 12–18 px of depth. For overlapping pairs in stanzas 4 and 5, offset the second lane and distinguish endpoints with small ticks and the numbered pair key. If the two paths cross awkwardly, put the odd pair on the opposite edge or replace the second arc with the key. On M keep R and E distinct with left and right lanes. Collapse lanes to the readable pair key when space runs out. Do not shrink the lines.

**Edges** · Use the actual word rectangles after wrapping. When either endpoint is beyond the window, suppress the clipped path and give the endpoint’s key “With line {line} · {word}”. Activating that key is a J move to the other line, with a return link. Arcs are decorative. With “Show arcs” off, leave italics and the written pair key. In Literal on M, show the Russian arc only. In Poetic show the applicable pair in each language. On the final English reading only B pairs exist. Do not invent B arcs on lines 13/15 or 18/20.

**Meaning under a sound cue** · Underline the relevant gloss words when a scene asks for a meaning link. The two Russian ends of A3 map to “country” and “pants”, whose English verse counterparts are “country's” and “shirt”. B3 instead marks “not” and “shot”. For A4a use “windows” and “having-got-soaked”, for A4b “heat” and “me”. For A5b keep the gloss plain. A proper sound relationship cannot be deduced by copying a Russian underline onto the English.

<a id="threads"></a>

### Meaning · all six threads

These are the exact links and the short occurrence notes for V27.3–5 and V28.3. The name and occurrence number stay available without color. Use the single stated palette on warm paper, with a label and keyed underline. Let a reader who chooses one thread see only its meaning marks. Beats and sound keep their independent switches.

| Label | Ink | R / G hits | E hits |
|---|---|---|---|
| Pity | #9D2B3F | 4 | 4 |
| Joy | #935800 | 2 | 2 |
| High word | #20567C | 3 | 2 |
| Low landing | #66488E | 5 | 5 |
| Heat | #A84109 | 3 | 3 |
| Body and soul | #086157 | 6 | 6 |

| Line | Thread · hit | R | G | E | Copy on selection |
|---|---|---|---|---|---|
| 01 | Joy 1 | радость | joy | Joy | The opening rule promises joy to the rough. |
| 02 | Pity 1 | печаль | sorrow | Sorrow | Sorrow is the tender person’s lot. Listen for its echo at the end of the stanza. |
| 04 | Pity 2 | не жаль | pity | sorry for | He denies feeling pity for anyone. |
| 05 | Pity 3 | Жаль | A-pity | Sorry | The denial has barely left his lips when he admits a little pity for himself. |
| 06 | Pity 4 | Жалко | A-pity | Sorry | Now the dogs. Even the word for pity softens, from zhal’ to zhálko. |
| 07 | High word 1 | Эта прямая дорога | This straight road | This straight road | A straight road sounds like a moral example. See where it takes him. |
| 08 | Low landing 1 | в кабак | into the tavern | drinking hole | The straight road ends at the tavern. |
| 10 | High word 2 | сын страны | son of the country | country's son | He claims his place as a son of the country. Two lines later, country rhymes with pants. |
| 12 | Low landing 2 | рюмку | a small glass | a shot | All it took was a small glass. |
| 12 | Low landing 3 | штаны | pants | shirt | The men have pawned their pants for it. |
| 14 | Heat 1 | зной | heat | heat | The heat begins inside his chest. |
| 15 | Heat 2 | в солнце измокнув | in the sun having-got-soaked | sweating in sunlight | The street is soaked in sunlight. |
| 17 | Body and soul 1 | сопливый | snotty | nose drippy | The boy has a runny nose. This is our first glimpse of him. |
| 18 | Heat 3 | Воздух поджарен и сух | The air is fried and dry | The air is fried dry | The air is fried dry. Look at the boy’s running nose. |
| 19 | Joy 2 | счастливый | happy | happy | The only person we see happy is a child. The two Russian words are linked by sense alone. |
| 20 | Body and soul 2 | ковыряет в носу | picks in his nose | picking his nose | Watch his finger. |
| 21 | Body and soul 3 | Ковыряй, ковыряй | Pick, pick | Pick away, pick away | Picking becomes an invitation. The speaker says it twice. |
| 22 | Body and soul 4 | Суй туда палец весь | Shove in-there the finger whole | Shove in your finger whole | He urges the boy to put his whole finger in. |
| 24 | Body and soul 5 | В душу свою не лезь | Into your own soul do not climb | Digging in your own soul | The gesture stays the same. Now it could hurt. |
| 26 | Low landing 4 | бутылок | bottles' | bottles | The speaker surveys the bottles as if reviewing a parade. |
| 26 | High word 3 | рать | host | — | A grand word for a multitude describes the empty bottles. |
| 27 | Low landing 5 | пробки | corks | corks | He has a use for the corks. |
| 28 | Body and soul 6 | Душу мою затыкать | My soul to plug | To plug this soul of mine | The soul has become an opening the man can plug. |

**Match by role.** On line 12 the order reverses. The small glass goes with the shot. The pants go with the shirt. Traverse E12 in English order, shirt first. Keep each note attached to its source idea. In English-only mode adapt the two low notes to “The shirt is what he parts with.” and “The shot is what he gets.” On line 26 the Russian host has no high-word counterpart. Leave “in a line” uncolored. In English only, the High word traversal contains two stops. In the bilingual view it has a third at R26 with an explanation available via the evidence link. Do not give the bottles two colors to make the totals match.

**Short-lived cues** · Where a shot needs more than the stored spans, use a temporary underline with the following alignments. Include all relevant parts when a Russian word has more than one English counterpart. Restore the original thread and beat marks when the cue clears. No new permanent feature is implied.

| Lines | R | G | E |
|---|---|---|---|
| 01–02 | Грубым, Нежным, both дается | To-the-coarse, To-the-tender, both is-given | rough, tender, is given / given |
| 03–04 | Мне twice, ничего / никого | To-me twice, nothing / no one | I / I'm, nothing / No one |
| 04–06 | не жаль, Жаль, Жалко | no one is a pity, A-pity, A-pity | No one I'm sorry for, Sorry for, Sorry for |
| 05–06 | себя немного, бездомных собак | myself a-little, the homeless dogs | myself, a little, dogs with no home |
| 07–08 | дорога, привела, в | road, has-led, into | road, has led, Into |
| 09–10 | вы, дьяволы, Иль | you, devils, Or | you, bastards, or not |
| 11–12 | Каждый из нас, закладывал | Each of us, has-pawned (at some time) | Each of us here, has pawned |
| 13–14 | Мутно, сердце, тоска | Blearily, heart, aching | Hazy, Heart, longing |
| 15–17 | Катится, Улица, улице | Rolls, The street, the street | Rolling, the street, the street |
| 17–20 | А на, мальчик, Мальчик, И | And in, a boy, The boy, And | In the, a kid, The kid, And |
| 21–22 | мой милый, палец весь | my dear one, the finger whole | my dear, your finger whole |
| 23–24 | Только, эфтой, силой, свою | Only, this-here, force, your own | Just, don't you go, that hard, your own |
| 25–27 | Я … Я … Я, готов, робкий, Глянь | I … I … I, done-for, timid, Look | I am … I am … I am, gone, timid, Look |
| 28 | Душу, мою, затыкать | soul, My, to plug | soul, mine, To plug |

**Source** · [Marked Russian](../poems/yesenin-grubym-daetsya-radost/original.marked.ru.md), [marked English](../poems/yesenin-grubym-daetsya-radost/translation.marked.en.md), [stanza annotations](../poems/yesenin-grubym-daetsya-radost/stanzas/) and [essay](../poems/yesenin-grubym-daetsya-radost/presentation/essay.yaml). Compact cues are directions for this script. The underlying texts govern spelling and offsets.

<a id="drafts"></a>

## 08 · Draft register

AX03 and AX04 draw from these exact four-line attempts in chronological order. Their punctuation varies. A line in two languages is intentional. Preserve every recorded version, even where a later draft restores earlier words. Reasons below are edited for reading. The links reproduce the recorded benefits and costs of each draft at that stage. A kept stanza can still leave something behind.

### Stanza 1 · 4 drafts · [Source lines](#stanza-1)

<a id="d1-1"></a>

#### D1.1 · Superseded

```text
The rough are given joy,
The tender are given sorrow.
There's nothing that I need,
There's no one I'm sorry for.
```

> The line has room for “given” and three beats. But all four lines start with a weak “The” or “There’s”. The man sounds slow to make his claim.

Preserves · [s1-given](#s1-given), [s1-three-beats](#s1-three-beats), [s1-rhyme-sorrow-pity](#s1-rhyme-sorrow-pity) · Costs · [s1-attack](#s1-attack)

<a id="d1-2"></a>

#### D1.2 · Rejected

```text
Joy is for the rough,
Sorrow for the tender
There is nothing I need
No one I care for
```

> Joy and sorrow strike at once. “Care for” makes the denial sound like a refusal of affection. How then will he feel sorry for himself?

Preserves · [s1-attack](#s1-attack) · Costs · [s1-rhyme-sorrow-pity](#s1-rhyme-sorrow-pity), [s1-given](#s1-given), [s1-three-beats](#s1-three-beats)

<a id="d1-3"></a>

#### D1.3 · Superseded

```text
Joy is for the rough,
Sorrow for the tender.
There is nothing I need,
No one I'm sorry for.
```

> “Sorry for” gives us the next stanza. The first two lines have lost a beat each, and we’ve lost the sense of something being handed out.

Preserves · [s1-attack](#s1-attack), [s1-rhyme-sorrow-pity](#s1-rhyme-sorrow-pity) · Costs · [s1-given](#s1-given), [s1-three-beats](#s1-three-beats)

<a id="d1-4"></a>

#### D1.4 · Kept

```text
Joy is given to the rough,
Sorrow given to the tender.
There is nothing I need,
No one I'm sorry for.
```

> Take the first word of each line from draft 3 and the act of giving from draft 1. Try all four openings aloud.

Preserves · [s1-given](#s1-given), [s1-three-beats](#s1-three-beats), [s1-attack](#s1-attack), [s1-rhyme-sorrow-pity](#s1-rhyme-sorrow-pity), [s1-rough-tender](#s1-rough-tender)

### Stanza 2 · 6 drafts · [Source lines](#stanza-2)

<a id="d2-1"></a>

#### D2.1 · Rejected

```text
Sorry for myself, a little,
Sorry for dogs with no door.
This straight road has led me
Straight to the tavern door.
```

> The dogs have been made to lack a door so that “door” can rhyme with itself.

Preserves · [s2-hinge](#s2-hinge), [s2-straight-road](#s2-straight-road) · Costs · [s2-homeless](#s2-homeless)

<a id="d2-2"></a>

#### D2.2 · Rejected

```text
I pity myself a little
Stray dogs I pity too.
That led me straight
To a bar door
```

> “Bar door” has two firm stresses. But “I pity” breaks the repetition, and “That” blames his pity for taking him to the bar.

Costs · [s2-hinge](#s2-hinge), [s2-led](#s2-led), [s2-straight-road](#s2-straight-road), [s2-rhyme-dogs-tavern](#s2-rhyme-dogs-tavern)

<a id="d2-3"></a>

#### D2.3 · Rejected

```text
Sorry for myself, a little,
For stray dogs, nothing more.
This straight road has led me
Straight to a bar door.
```

> “Nothing more” adds a second excuse. The stray dogs no longer get their own “Sorry”.

Costs · [s2-hinge](#s2-hinge)

<a id="d2-4"></a>

#### D2.4 · Superseded

```text
Sorry for myself, a little,
Sorry for dogs with no home.
This straight road has led me
Straight to a barroom.
```

> Both apologies are back. The dogs have no home. The last word, “barroom”, trails off after its first syllable.

Preserves · [s2-hinge](#s2-hinge), [s2-homeless](#s2-homeless), [s2-straight-road](#s2-straight-road)

<a id="d2-5"></a>

#### D2.5 · Superseded

```text
Sorry for myself, a little,
Sorry for dogs with no home.
This straight road has led me
Straight to a drinking hole.
```

> The dogs’ missing home answers the drinker’s hole. Two “straights” make the speaker press the joke.

Preserves · [s2-rhyme-dogs-tavern](#s2-rhyme-dogs-tavern), [s2-tavern](#s2-tavern)

<a id="d2-6"></a>

#### D2.6 · Kept

```text
Sorry for myself, a little,
Sorry for dogs with no home.
This straight road has led me
Into a drinking hole.
```

> Let the road be straight just once. “Into” puts him inside the tavern.

Preserves · [s2-hinge](#s2-hinge), [s2-a-little](#s2-a-little), [s2-homeless](#s2-homeless), [s2-straight-road](#s2-straight-road), [s2-led](#s2-led), [s2-into](#s2-into), [s2-rhyme-dogs-tavern](#s2-rhyme-dogs-tavern)

### Stanza 3 · 3 drafts · [Source lines](#stanza-3)

<a id="d3-1"></a>

#### D3.1 · Rejected

```text
What are you cursing for, devils?
Am I not my country's son?
There's none of us hasn't pawned
His trousers for just one.
```

> The men sound oddly mild as “devils”. The trousers are hard to believe in this English idiom, and we never learn what “just one” buys.

Preserves · [s3-we](#s3-we), [s3-habitual](#s3-habitual), [s3-bathos-rhyme](#s3-bathos-rhyme) · Costs · [s3-swear](#s3-swear), [s3-pants](#s3-pants), [s3-small-price](#s3-small-price), [s3-retort](#s3-retort)

<a id="d3-2"></a>

#### D3.2 · Superseded

```text
What are you cursing for, bastards?
Or am I not my country's son?
Each of us here has hocked
His pants for a shot. Just one.
```

> We can hear him swear and see the shot. The trousers still feel less natural than an English expression for parting with everything.

Preserves · [s3-swear](#s3-swear), [s3-retort](#s3-retort), [s3-small-price](#s3-small-price), [s3-we](#s3-we)

<a id="d3-3"></a>

#### D3.3 · Kept

```text
What are you cursing for, bastards?
Am I my country's son or not?
Each of us here has pawned
The shirt off his back for a shot.
```

> “The shirt off his back” says how much he gave. Turn the question round and it demands an answer. “Not” meets “shot”.

Preserves · [s3-address](#s3-address), [s3-swear](#s3-swear), [s3-retort](#s3-retort), [s3-we](#s3-we), [s3-habitual](#s3-habitual), [s3-small-price](#s3-small-price), [s3-pants](#s3-pants)

### Stanza 4 · 2 drafts · [Source lines](#stanza-4)

<a id="d4-1"></a>

#### D4.1 · Superseded

```text
Hazy through window I look
Longing and heat in my heart
Swinging like sweating sun
In front of me is the street
```

> Keep the sweat and the delayed street. “Like” makes a comparison, and “heart” has no answering sound in the last line.

Preserves · [s4-wet-word](#s4-wet-word), [s4-weak-beat](#s4-weak-beat) · Costs · [s4-rolls](#s4-rolls), [s4-rhyme-heat-street](#s4-rhyme-heat-street), [s4-heart-then-heat](#s4-heart-then-heat)

<a id="d4-2"></a>

#### D4.2 · Kept

```text
Hazy, I look through the window,
Heart full of longing and heat.
Rolling, sweating in sunlight,
In front of me is the street.
```

> The street itself rolls and sweats. Heat goes back to the end of its line, ready to rhyme with street.

Preserves · [s4-heart-then-heat](#s4-heart-then-heat), [s4-rhyme-heat-street](#s4-rhyme-heat-street), [s4-rolls](#s4-rolls), [s4-wet-word](#s4-wet-word), [s4-weak-beat](#s4-weak-beat)

### Stanza 5 · 5 drafts · [Source lines](#stanza-5)

<a id="d5-1"></a>

#### D5.1 · Rejected

```text
In the street there's a snot-nosed kid.
The air is fried dry to the bone.
The kid is full of joy
And goes on picking his nose.
```

> “To the bone” and “goes on” lengthen the lines. “Full of joy” too neatly repeats the word that opened the poem.

Preserves · [s5-run-in](#s5-run-in), [s5-boy-twice](#s5-boy-twice) · Costs · [s5-twins](#s5-twins), [s5-happy-not-joy](#s5-happy-not-joy), [s5-fried-dry](#s5-fried-dry)

<a id="d5-2"></a>

#### D5.2 · Superseded

```text
In the street there's a snot-nosed kid.
The air is fried dry
The boy is счастливый
And picking his nose
```

> The cuts help. We left the Russian word for happy in the line while we listened for its English partner.

Preserves · [s5-fried-dry](#s5-fried-dry), [s5-weak-and](#s5-weak-and), [s5-run-in](#s5-run-in)

<a id="d5-3"></a>

#### D5.3 · Rejected

```text
In the street there's a snot-nosed kid.
The air is fried dry.
Such a happy kid,
And picking his nose.
```

> Repeating “kid” gives a sound back to itself. In Russian it is two different adjectives that sound uncannily alike.

Preserves · [s5-boy-twice](#s5-boy-twice), [s5-happy-not-joy](#s5-happy-not-joy) · Costs · [s5-twins](#s5-twins)

<a id="d5-4"></a>

#### D5.4 · Rejected

```text
In the street there's a kid, nose runny.
The air is fried dry.
The kid is so sunny,
And picking his nose.
```

> “Runny” and “sunny” come wonderfully close. But “sunny” makes the boy part of the sunlight from the previous stanza.

Preserves · [s5-twins](#s5-twins) · Costs · [s5-snotty](#s5-snotty)

<a id="d5-5"></a>

#### D5.5 · Kept

```text
In the street there's a kid, nose drippy.
The air is fried dry.
The kid is so happy,
And picking his nose.
```

> Let the description trail the noun. “Drippy” keeps the nose wet and finds an imperfect answer in “happy”.

Preserves · [s5-twins](#s5-twins), [s5-adjective-after](#s5-adjective-after), [s5-run-in](#s5-run-in), [s5-fried-dry](#s5-fried-dry), [s5-boy-twice](#s5-boy-twice), [s5-happy-not-joy](#s5-happy-not-joy), [s5-weak-and](#s5-weak-and)

### Stanza 6 · 3 drafts · [Source lines](#stanza-6)

<a id="d6-1"></a>

#### D6.1 · Superseded

```text
Pick away, pick away, my dear,
Shove the finger up there whole,
Just don't, with that there muscle,
Go digging in your soul.
```

> The repeated invitation holds. The finger line runs long. “That there muscle” gets in the way of a tender warning.

Preserves · [s6-pick-again](#s6-pick-again), [s6-rhyme-whole-soul](#s6-rhyme-whole-soul), [s6-nose-to-soul](#s6-nose-to-soul) · Costs · [s6-shove-rhythm](#s6-shove-rhythm), [s6-your-own](#s6-your-own)

<a id="d6-2"></a>

#### D6.2 · Rejected

```text
Pick away, pick away, my dear,
Shove in your finger whole,
Just don't, with that there force,
Go digging in your soul.
```

> The finger now goes in on three beats. “That there force” sounds like an impression of a country speaker.

Preserves · [s6-shove-rhythm](#s6-shove-rhythm), [s6-force](#s6-force) · Costs · [s6-dialect](#s6-dialect)

<a id="d6-3"></a>

#### D6.3 · Kept

```text
Pick away, pick away, my dear,
Shove in your finger whole,
Just don't you go that hard
Digging in your own soul.
```

> The local turn goes into “don’t you go”. “Your own” brings the warning home, with two adjacent stresses on “own soul”.

Preserves · [s6-pick-again](#s6-pick-again), [s6-endearment](#s6-endearment), [s6-shove-rhythm](#s6-shove-rhythm), [s6-nose-to-soul](#s6-nose-to-soul), [s6-dialect](#s6-dialect), [s6-only](#s6-only), [s6-your-own](#s6-your-own), [s6-rhyme-whole-soul](#s6-rhyme-whole-soul)

### Stanza 7 · 5 drafts · [Source lines](#stanza-7)

<a id="d7-1"></a>

#### D7.1 · Superseded

```text
I'm ready... I'm shy...
Look bottles full row
I'm collecting the corks
Plugging the holes in my soul
```

> “Ready” sounds prepared. The invented holes make the soul a leaking vessel. Keep the act of gathering corks.

Costs · [s7-gone](#s7-gone), [s7-plug](#s7-plug)

<a id="d7-2"></a>

#### D7.2 · Rejected

```text
I'm already gone… I'm timid…
Look at the bottles on patrol!
I'm collecting the corks
To plug up my own soul.
```

> “Patrol” marches the bottles through the room. What matters here is how many of them the man sees.

Preserves · [s7-gone](#s7-gone), [s7-timid](#s7-timid), [s7-plug](#s7-plug) · Costs · [s7-host](#s7-host)

<a id="d7-3"></a>

#### D7.3 · Superseded

```text
I'm already gone… I'm timid…
Look at the bottles in rows!
I'm collecting the corks
To plug my own soul closed.
```

> The bottles stand in rows. Read “rows” and “closed” together. The rhyme is still a little short of the hard stop we want.

Preserves · [s7-gone](#s7-gone), [s7-timid](#s7-timid), [s7-plug](#s7-plug)

<a id="d7-4"></a>

#### D7.4 · Superseded

```text
I am gone... I am timid...
Look at the bottles in line
I am collecting the corks
To patch this soul of mine
```

> “I am” comes three times and “line” meets “mine”. But these bottles sound as though they’re queuing, and a patch would mend a tear.

Preserves · [s7-three-i](#s7-three-i), [s7-mine](#s7-mine), [s7-rhyme-line-mine](#s7-rhyme-line-mine) · Costs · [s7-plug](#s7-plug)

<a id="d7-5"></a>

#### D7.5 · Kept

```text
I am gone… I am timid…
Look at the bottles in a line!
I am collecting the corks
To plug this soul of mine.
```

> A single “a” puts the bottles in a line. “Plug” lets the man use the corks on the soul itself.

Preserves · [s7-gone](#s7-gone), [s7-timid](#s7-timid), [s7-three-i](#s7-three-i), [s7-empties](#s7-empties), [s7-plug](#s7-plug), [s7-mine](#s7-mine), [s7-rhyme-line-mine](#s7-rhyme-line-mine)

<a id="choices"></a>

## 09 · Word register

AX05 displays all options in the recorded order. In each entry the heading goes from the question to the chosen phrase. A slash inside an option joins two parts of one proposal. The middle dot separates proposals.

### Stanza 1 · 4 choices · [Source lines](#stanza-1)

<a id="w1-1"></a>

#### W1.1 · грубым → rough

“rough” · “rude” · “coarse”

> “Rough” answers “tender” through touch. “Rude” makes us think first of manners.

Preserves · [s1-rough-tender](#s1-rough-tender)

<a id="w1-2"></a>

#### W1.2 · печаль → sorrow

“sorrow” · “sadness” · “grief” · “pain” · “woe”

> The speaker needs a word for sorrow that can come back as part of “sorry”.

Preserves · [s1-rhyme-sorrow-pity](#s1-rhyme-sorrow-pity)

<a id="w1-3"></a>

#### W1.3 · жаль → sorry for

“sorry for” · “pity” · “care for”

> “Sorry for myself” is ready to hand in ordinary speech. It lets us take back the very phrase we have just used.

Preserves · [s1-rhyme-sorrow-pity](#s1-rhyme-sorrow-pity), [s2-hinge](#s2-hinge) · Costs · [s1-love-overtone](#s1-love-overtone)

<a id="w1-4"></a>

#### W1.4 · дается → is given

“is given” · “is for” · “are destined for”

> “Is for” can mean “suits”. “Is given” adds a beat and leaves the giver out of sight.

Preserves · [s1-given](#s1-given), [s1-three-beats](#s1-three-beats)

### Stanza 2 · 2 choices · [Source lines](#stanza-2)

<a id="w2-1"></a>

#### W2.1 · кабак → drinking hole

“drinking hole” · “barroom” · “bar door” · “dive” · “tavern” · “saloon”

> “Dive” has the right level of contempt. “Tavern” falls away at the end. “Saloon” suggests a Western. “Hole” lands on the stress and answers “home”.

Preserves · [s2-rhyme-dogs-tavern](#s2-rhyme-dogs-tavern), [s2-tavern](#s2-tavern)

<a id="w2-2"></a>

#### W2.2 · second "straight" in line 4 → Into

“Straight to” · “Into”

> The only straight thing Yesenin names is the road. “Into” gives us the direction of travel without insisting on the irony.

Preserves · [s2-straight-road](#s2-straight-road), [s2-into](#s2-into)

### Stanza 3 · 3 choices · [Source lines](#stanza-3)

<a id="w3-1"></a>

#### W3.1 · дьяволы → bastards

“bastards” · “devils” · “sons of bitches” · “animals” · “swine” · “dogs”

> “Bastards” sounds like a plausible challenge in this room. “Dogs” would strike the strays he has just pitied. “Swine” puts him above the men.

Preserves · [s3-swear](#s3-swear)

<a id="w3-2"></a>

#### W3.2 · штаны → the shirt off his back

“the shirt off his back” · “hocked his pants” · “pawned his trousers”

> The English expression conveys how little they have left to give. It costs us the comic specificity of the trousers.

Preserves · [s3-pants](#s3-pants)

<a id="w3-3"></a>

#### W3.3 · за рюмку → for a shot

“for a shot” · “to get a shot” · “for just one”

> A shot tells us exactly what he pawned the shirt for. “Just one” leaves us guessing.

Preserves · [s3-small-price](#s3-small-price)

### Stanza 4 · 2 choices · [Source lines](#stanza-4)

<a id="w4-1"></a>

#### W4.1 · тоска → longing

“longing” · “ache”

> “Ache” gets nearer to pain with no object. We took the sound of “longing and heat” and accepted the suggestion that he wants something.

Costs · [s4-ache](#s4-ache)

<a id="w4-2"></a>

#### W4.2 · катится → Rolling

“Rolling” · “Swinging”

> “Rolling” lets the street slide across his vision. “Swinging” would make it come back again.

Preserves · [s4-rolls](#s4-rolls)

### Stanza 5 · 3 choices · [Source lines](#stanza-5)

<a id="w5-1"></a>

#### W5.1 · мальчик → kid

“kid” · “boy” · “brat” · “urchin”

> An offhand, small word for a child glimpsed from across the street.

Preserves · [s5-boy-twice](#s5-boy-twice)

<a id="w5-2"></a>

#### W5.2 · сопливый / счастливый → drippy / happy

“drippy / happy” · “runny / sunny” · “snotty / sunny” · “sniffling / grinning” · “sniffly / smiley” · “mucky / lucky” · “snot-nosed … full of joy” · “snot-nosed kid … happy kid”

> The nose stays in the line. A grin would give the boy an expression the man never mentions. “Sunny” would bring back the sun. “Drippy” and “happy” let us keep two adjectives in answering positions.

Preserves · [s5-twins](#s5-twins), [s5-happy-not-joy](#s5-happy-not-joy) · Costs · [s5-snotty](#s5-snotty)

<a id="w5-3"></a>

#### W5.3 · opening "And" → In the street

“And there in the street” · “In the street”

> The stanza break already turns the eye toward the boy. “In the” supplies the two light syllables before “street”.

Preserves · [s5-run-in](#s5-run-in) · Costs · [s5-and](#s5-and)

### Stanza 6 · 3 choices · [Source lines](#stanza-6)

<a id="w6-1"></a>

#### W6.1 · Суй туда палец весь → Shove in your finger whole

“Shove in your finger whole” · “Shove up the finger whole” · “Shove the finger up there whole”

> The English line can land in precisely the same three places. “Your finger” keeps the address direct and avoids another gesture suggested by “the finger”.

Preserves · [s6-shove-rhythm](#s6-shove-rhythm)

<a id="w6-2"></a>

#### W6.2 · эфтой → don't you go

“don't you go” · “that there” · “a-digging” · “with all them muscles” · “Your soul, though, leave alone”

> The Russian pointing word sounds local. Let the English warning sound familiar without giving the speaker a specific American address.

Preserves · [s6-dialect](#s6-dialect)

<a id="w6-3"></a>

#### W6.3 · силой → that hard

“that hard” · “with that there force” · “with that there muscle”

> “That” still points to the finger. “Hard” measures how much force the boy is using.

Costs · [s6-force](#s6-force)

### Stanza 7 · 5 choices · [Source lines](#stanza-7)

<a id="w7-1"></a>

#### W7.1 · готов → gone

“gone” · “ready” · “toast” · “wasted” · “done”

> “Gone” can mean both very drunk and finished. “Ready” makes him sound prepared for something.

Preserves · [s7-gone](#s7-gone)

<a id="w7-2"></a>

#### W7.2 · робкий → timid

“timid” · “shy”

> Shyness would make him socially awkward. Timidity lets a little fear into his voice.

Preserves · [s7-timid](#s7-timid)

<a id="w7-3"></a>

#### W7.3 · рать → in a line

“in a line” · “in line” · “in rows” · “on patrol” · “a host” · “full row”

> “Host” has the grandeur. “Patrol” makes soldiers out of the bottles. Add the article to “in line” and we can see an arrangement, with a rhyme for “mine”.

Costs · [s7-host](#s7-host)

<a id="w7-4"></a>

#### W7.4 · затыкать → plug

“plug” · “patch”

> A cork can stop up an opening. A patch would make us look for a tear.

Preserves · [s7-plug](#s7-plug)

<a id="w7-5"></a>

#### W7.5 · бутылок → bottles

“bottles” · “empties”

> The corks let us infer that the bottles have been opened. Let the reader decide how empty they are.

Preserves · [s7-empties](#s7-empties)

<a id="ledger"></a>

## 10 · Feature register

These rows supply the complete AX06.2 entries. Use the listed line numbers to bring in R, G and E in full. The evidence columns are short handles from the record, sometimes a description or a phrase assembled from more than one place. Only a literal match in the verse may receive an underline. Use the linked verse for the display quotation. The last column is the reader’s explanation. Use “A possible shade of love” for the title of s1-love-overtone when displaying the record. Treat that reading as a possibility.

### Stanza 1 · 8 features · [Lines](#stanza-1)

| Feature | Lines | Outcome | Russian evidence | English evidence | What to notice |
|---|---|---|---|---|---|
| <a id="s1-given"></a>`s1-given` · Fate hands it out | 01–02 | carried | дается | is given / given | Nobody hands out joy or sorrow by name. Both languages leave the giver outside the picture. |
| <a id="s1-rough-tender"></a>`s1-rough-tender` · Rough against tender | 01–02 | carried | грубым / нежным | rough / tender | You could run a hand over these two words. The English keeps that contrast of textures. |
| <a id="s1-rhyme-sorrow-pity"></a>`s1-rhyme-sorrow-pity` · Sorrow rhymes with pity | 02, 04 | changed | печаль / жаль | Sorrow given to / sorry for | The end rhyme becomes an echo from the beginning of one line to the middle of another. |
| <a id="s1-three-beats"></a>`s1-three-beats` · Three beats a line | 01–04 | carried | three stresses per line | three stresses per line | Try three taps to each line in our reading of both openings. |
| <a id="s1-attack"></a>`s1-attack` · Lines open on a stress | 01–04 | carried | Грубым, Нежным, Мне, Мне | Joy, Sorrow, There, No | Each opening can take weight straight away, including the two declarations about himself. |
| <a id="s1-hard-close"></a>`s1-hard-close` · Hard final syllable | 04 | changed | жаль | for | We can put the weight on “for”, but an English preposition has a different finality from one blunt word for pity. |
| <a id="s1-emotion-last"></a>`s1-emotion-last` · Emotion ends the line | 01–02 | changed | радость, печаль at the line ends | rough, tender at the line ends | The English gives us the feelings first. In Russian we wait until the end of each line to learn the outcome. |
| <a id="s1-love-overtone"></a>`s1-love-overtone` · Pity that also means love | 04–05 | lost | жаль | sorry for | We hear a possibility of affection in the Russian denial. “Sorry for” gives us little room to hear love in it. |

### Stanza 2 · 8 features · [Lines](#stanza-2)

| Feature | Lines | Outcome | Russian evidence | English evidence | What to notice |
|---|---|---|---|---|---|
| <a id="s2-hinge"></a>`s2-hinge` · Opens on the denied word | 04–06 | carried | не жаль → Жаль, Жалко | sorry for → Sorry for, Sorry for | The phrase that closes the first stanza is the one that opens the second. It comes once more for the dogs. |
| <a id="s2-a-little"></a>`s2-a-little` · Understatement | 05 | carried | немного | a little | He admits just enough pity for himself to let the denial come undone. |
| <a id="s2-homeless"></a>`s2-homeless` · Homeless, literally | 06 | carried | бездомных | with no home | What the dogs lack is a home. English says so at the point of rhyme. |
| <a id="s2-rhyme-dogs-tavern"></a>`s2-rhyme-dogs-tavern` · Dogs rhyme with tavern | 06, 08 | changed | собак / кабак | home / hole | The Russian pair snaps shut. “Home” and “hole” share a vowel and part ways at the last consonant. |
| <a id="s2-straight-road"></a>`s2-straight-road` · The straight road | 07 | carried | прямая дорога | This straight road | A road that might promise rectitude still leads to a tavern. He calls it straight once. |
| <a id="s2-led"></a>`s2-led` · The road does the leading | 07–08 | carried | привела | has led me | The road is the subject. The man is led. Nothing explains why. |
| <a id="s2-tavern"></a>`s2-tavern` · A low word for the bar | 08 | changed | кабак | drinking hole | “Hole” keeps the place disreputable. There’s a hint of a joke in the English. |
| <a id="s2-into"></a>`s2-into` · Led into | 08 | carried | в кабак | Into | He ends up inside. The first word of the English line takes him through the door. |

### Stanza 3 · 9 features · [Lines](#stanza-3)

| Feature | Lines | Outcome | Russian evidence | English evidence | What to notice |
|---|---|---|---|---|---|
| <a id="s3-address"></a>`s3-address` · Speaks to the room | 09 | carried | вы | you | The voice turns outward. The men in the room can hear the question. |
| <a id="s3-swear"></a>`s3-swear` · The swear word | 09 | changed | дьяволы | bastards | A religious insult makes way for something we can imagine hearing across a bar. |
| <a id="s3-retort"></a>`s3-retort` · Answering a charge | 10 | moved | Иль | or not? | The small word of challenge at the start of the Russian waits until “or not?” to declare itself. |
| <a id="s3-we"></a>`s3-we` · The only "we" | 11 | carried | каждый из нас | Each of us here | “Each of us” lets him join the others on the strength of a shared disgrace. |
| <a id="s3-habitual"></a>`s3-habitual` · A shared record | 11 | carried | закладывал | has pawned | A past act stands on the record of every man here. They needn’t all have pawned their clothes tonight. |
| <a id="s3-small-price"></a>`s3-small-price` · One small glass | 12 | carried | за рюмку | for a shot | All that clothing goes for one small measure of drink. |
| <a id="s3-pants"></a>`s3-pants` · Pawned pants | 12 | changed | штаны | the shirt off his back | The familiar English phrase makes the sacrifice plain. It puts a different garment on the man. |
| <a id="s3-bathos-rhyme"></a>`s3-bathos-rhyme` · Country rhymes with pants | 10, 12 | changed | страны / штаны | not / shot | The precise sound of English “not” and “shot” keeps the snap. Country and pants no longer collide at the line ends. |
| <a id="s3-spill"></a>`s3-spill` · Lines that spill over | 09, 11 | lost | дьяволы / закладывал | bastards / pawned | Russian lets two light syllables trail the last beat of each odd line. English shortens the first tail and cuts off the second. |

### Stanza 4 · 9 features · [Lines](#stanza-4)

| Feature | Lines | Outcome | Russian evidence | English evidence | What to notice |
|---|---|---|---|---|---|
| <a id="s4-bleary"></a>`s4-bleary` · Bleary gaze | 13 | changed | мутно | Hazy | The man sees through a blur. “Hazy” allows the weather into his vision as well. |
| <a id="s4-ache"></a>`s4-ache` · Ache without an object | 14 | changed | тоска | longing | The speaker gives his ache no object. “Longing” makes it easier to imagine that he wants something. |
| <a id="s4-heart-then-heat"></a>`s4-heart-then-heat` · Heart first, heat last | 14 | carried | В сердце … зной | Heart … heat | The line begins inside the heart and ends in heat. |
| <a id="s4-rhyme-heat-street"></a>`s4-rhyme-heat-street` · Exact rhyme | 14, 16 | carried | зной / мной | heat / street | Both even lines still meet on a stressed rhyme. English brings the street into the rhyme where Russian has “me”. |
| <a id="s4-rolls"></a>`s4-rolls` · The street rolls | 15–16 | carried | катится | Rolling | The street rolls. In both languages we have to wait until the next line to learn what is moving. |
| <a id="s4-wet-word"></a>`s4-wet-word` · The one wet word | 15 | changed | в солнце измокнув | sweating in sunlight | English gives the sun-soaked street a body that sweats. The wetness remains strange in so much heat. |
| <a id="s4-weak-beat"></a>`s4-weak-beat` · A slack middle beat | 16 | carried | передо | is | The central beat can lean on a small grammatical word in each language. |
| <a id="s4-attack"></a>`s4-attack` · Lines open on a stress | 13–16 | changed | Мутно, В сердце, Катится, Улица | Hazy, Heart, Rolling, In front | “Hazy”, “Heart” and “Rolling” begin with a beat. On the last line we wait through “In” for “front”. |
| <a id="s4-odd-rhyme"></a>`s4-odd-rhyme` · Slant rhyme on odd lines | 13, 15 | lost | окна / измокнув | window / sunlight | The Russian odd endings brush against one another. Window and sunlight let that small echo go. |

### Stanza 5 · 11 features · [Lines](#stanza-5)

| Feature | Lines | Outcome | Russian evidence | English evidence | What to notice |
|---|---|---|---|---|---|
| <a id="s5-twins"></a>`s5-twins` · Twin adjectives | 17, 19 | changed | сопливый / счастливый | drippy / happy | Both English adjectives sit at line ends and share a sound. They come less close than the Russian pair. |
| <a id="s5-snotty"></a>`s5-snotty` · Snot-nosed | 17 | changed | сопливый | nose drippy | We still see the running nose. The roughness of saying “snot” is missing. |
| <a id="s5-adjective-after"></a>`s5-adjective-after` · Adjective after the noun | 17 | carried | мальчик сопливый | a kid, nose drippy | The boy comes into view first. The unflattering description follows him. |
| <a id="s5-run-in"></a>`s5-run-in` · Two light syllables first | 17 | carried | А на | In the | Two light syllables take us into the street before the first strong beat. |
| <a id="s5-and"></a>`s5-and` · The turning "and" | 17 | lost | А | (stanza break) | The break has to turn us toward the boy on its own. The opening conjunction disappears. |
| <a id="s5-fried-dry"></a>`s5-fried-dry` · Fried and dry | 18 | carried | поджарен и сух | fried dry | The frying air is left as dry as it could be, beside a running nose. |
| <a id="s5-boy-twice"></a>`s5-boy-twice` · The boy, twice | 17, 19 | carried | мальчик … Мальчик | kid … kid | He names the boy twice, once for each adjective. |
| <a id="s5-happy-not-joy"></a>`s5-happy-not-joy` · Happy, not joy | 01, 19 | carried | счастливый | happy | The first line and the boy belong together in thought. The boy gets a different word for happiness. |
| <a id="s5-lucky"></a>`s5-lucky` · Happy also means lucky | 19 | lost | счастливый | happy | A possible sense of good fortune slips away in the ordinary English word for happiness. |
| <a id="s5-weak-and"></a>`s5-weak-and` · A weak opening beat | 20 | carried | И | And | The light opening lets the gesture slip past. Our Russian marking gives И a slight beat. English shows two firm stresses. |
| <a id="s5-loose-rhyme"></a>`s5-loose-rhyme` · The loosest rhyme | 18, 20 | lost | сух / носу | dry / nose | The faint Russian sound between dry air and nose finds no echo in the English line endings. |

### Stanza 6 · 9 features · [Lines](#stanza-6)

| Feature | Lines | Outcome | Russian evidence | English evidence | What to notice |
|---|---|---|---|---|---|
| <a id="s6-pick-again"></a>`s6-pick-again` · Picks up the verb | 20–21 | carried | ковыряет → Ковыряй, ковыряй | picking → Pick away, pick away | He borrows the boy’s action, addresses him directly and repeats the invitation. |
| <a id="s6-endearment"></a>`s6-endearment` · The only endearment | 21 | carried | мой милый | my dear | A child outside receives the poem’s only endearment. “My dear” may sound a little polished. |
| <a id="s6-shove-rhythm"></a>`s6-shove-rhythm` · Six syllables, three beats | 22 | carried | Суй туда палец весь | Shove in your finger whole | Six syllables in each line. Try beating the first, fourth and sixth. |
| <a id="s6-nose-to-soul"></a>`s6-nose-to-soul` · From nose to soul | 20–24 | carried | с эфтой силой … в душу … не лезь | that hard … digging in your own soul | The warning keeps the same force and changes where the finger might go. The soul acquires an opening. |
| <a id="s6-dialect"></a>`s6-dialect` · A village word | 23 | moved | эфтой | don't you go | A local form of the pointing word becomes a familiar turn of English grammar. The warmth moves into the warning. |
| <a id="s6-only"></a>`s6-only` · "Only, mind you" | 23 | carried | Только вот | Just | One small qualification changes permission into a warning. |
| <a id="s6-force"></a>`s6-force` · Force | 23 | changed | силой | that hard | The noun becomes a way of describing how hard to press. You can still see the man pointing. |
| <a id="s6-your-own"></a>`s6-your-own` · Your own | 24, 28 | carried | свою | your own | The boy’s own soul comes first. Four lines later the man speaks of his. |
| <a id="s6-rhyme-whole-soul"></a>`s6-rhyme-whole-soul` · Exact rhyme | 22, 24 | carried | весь / лезь | whole / soul | The last syllables come down firmly together. The English rhyme puts the entire finger beside the soul. |

### Stanza 7 · 9 features · [Lines](#stanza-7)

| Feature | Lines | Outcome | Russian evidence | English evidence | What to notice |
|---|---|---|---|---|---|
| <a id="s7-gone"></a>`s7-gone` · Drunk and finished | 25 | carried | готов | gone | Drunk and finished can both be heard in “gone”. |
| <a id="s7-already"></a>`s7-already` · Already | 25 | lost | уж | (dropped) | The little word that puts him beyond the point already has dropped out. |
| <a id="s7-timid"></a>`s7-timid` · A flat confession | 25 | carried | робкий | timid | He admits to being timid as plainly as he said who gets joy. |
| <a id="s7-three-i"></a>`s7-three-i` · "I" three times | 25, 27 | carried | Я … Я … Я | I am … I am … I am | Three starts on the self. English repeats “I am” on either side of the interruption as well as within the broken line. |
| <a id="s7-host"></a>`s7-host` · A grand word for many | 26 | lost | рать | in a line | We see how the bottles stand. We lose the imposing multitude facing him and the grand sound of the word he gives it. |
| <a id="s7-empties"></a>`s7-empties` · Empty, unsaid | 26–27 | carried | бутылок | bottles | The corks are evidence enough. Neither version tells us exactly how much is left in the bottles. |
| <a id="s7-plug"></a>`s7-plug` · Plugging the soul itself | 27–28 | carried | Душу мою затыкать | To plug this soul of mine | He means to stop up his soul. The line needs no additional holes and no explanation of what has been getting in. |
| <a id="s7-mine"></a>`s7-mine` · Mine | 24, 28 | carried | мою | of mine | The final possessive brings the boy’s warning back to the man. The English makes it the last word. |
| <a id="s7-rhyme-line-mine"></a>`s7-rhyme-line-mine` · Exact closing rhyme | 26, 28 | carried | рать / затыкать | line / mine | The last sound still closes firmly. Arrangement and possession take the place of a multitude and the act of plugging. |

<a id="build"></a>

## 11 · Building the screenplay

### One sequence, three layouts

The editorial sequence stays identical across screens. Changing the width changes how much can stay in view, the position of the note and the distance before the next arrival. The basic unit of identity is the **line number and role of the words**. An absolute vertical pixel position is temporary.

```text
V02.1 ─────────────── V02.7       entire Russian reading
                         ↓        widen to return
V03.1 ─────────────── V14.4       read, listen, follow the gestures
                         ↓        a new measure beside the old
V15.1 ─────────────── V21.3       0 → 28 English lines
                         ↓
V22.1 ─────────────── V23.4       two souls, then both poems with all lenses
                         ↓
V24.1 ─ V24.2 ─────── V25.7       remove the marks, let English fill the page
                         ↓
                       V26        end of the unassisted reading
                    /       \
         V27 ↔ V28           AX01 → AX02 … AX10
              ↖───────────────┘     return to saved line and view
```

**Where a shot rests** · On D/L before Act IV keep the verse on one stable left margin, including when a word is enlarged. With English present, keep the two first baselines together. Center the evidence vertically in the safe band from 20% to 72% of H when possible. For a stanza break, put the middle of the gap around 45% of H. On M start the first complete focal pair roughly 12% down the usable area. When text is too tall, let its leading edge sit just below the controls and use the continuation rule. Keep the whole of a line and its support together before allowing a note to start. In Solo center the measure horizontally and return to ordinary vertical flow.

**How far to move** · Measure centers of the actual first and last focal rows with the current fonts and language. The difference between their midpoint and the resting target gives the signed pan distance. Clamp to the top and bottom of the sheet. For a P or I arrival between type presets, interpolate between their sizes while preserving the named line’s baseline, then settle into real, selectable type. At the resting state avoid scaled raster text. A call for the same preset on M is a reframe at constant size. A call for Word enlarges the one word separately. A map has a locator and a reading-size detail. Its change of scale can be shown by the outline of the current passage opening into the detail, with no illegible intermediate reading required.

**Which lines to show in a map** · Seven groups, four strokes each, in order. The upper-left group is stanza one. Each later group sits below the last. Use two aligned columns only when English has joined. The map is a location aid, never the sole presentation of a passage.

| Arrival | Reading-size detail if the whole sheet cannot fit | What the locator does |
|---|---|---|
| V01.3 | R/G01–02 and legend | Outline stanza one, then release into V02 |
| V03.1 | R/G01–04 | From group 7 to 1, then vanish |
| V08.3–4 | R/G01 and R/G19 | Mark groups 1 and 5, then open the labeled comparison |
| V11.3 → V12.1 | R/G04 and 28, then 01–02 | Return from the two ends to the first beats |
| V13.1 | R/G02–04 and the A1 key | Mark all pairs in their own groups, emphasize groups 4 and 5 before entering them |
| V14.1–2 | The phrases of R/G07–08, 10, 12, 26–27 | Mark groups 2, 3 and 7, release to full extracts |
| V14.3–4 | R/G04–06 | Show six threads, retain Pity, then indicate the space for English |
| V22.2 → V23.1 | 24 and 28 in both, then 01–06 | Reopen the two columns from the top |
| V23.4 | 04–05 especially, with the rest of the opening stanza as space allows | Keep all marks on the full two-column locator and on the live detail |
| V24.1–2 | 04–05 with no marks, then E01 onward | Remove R/G as one unit, open E at the title |

For all temporary maps within a Z, I or B transition, use the named move’s travel interval. They do not insert another required stop. With a local pair, keep the intervening lines when the table specifies a continuous range. For a remote pair, separated excerpts are labeled with the omitted line numbers. Use “Lines {a}–{b} omitted” in accessible text. Restore continuous order before the next ordinary pan.

### A passage that takes more than one screen

V11.1 is the clearest example. On a laptop the camera draws back far enough to recover the boy and the corks, with the intervening stanza intact. If the note needs the bottom of the page, native travel finishes this frame before V11.2 brings the extracts together. On a phone the reader may cross three screenfuls of the very same frame. The ranges in this diagram are an example with long lines and enlarged text. The measured line boxes determine the cuts.

```text
L · V11.1, 1280 × 720       first reading area
┌─────────────────────────────────────────────────────────────────┐
│  02 of 7 · A man in a tavern                         Contents   │
│  20  И ковыряет в носу.                 The boy has a finger.   │
│      And picks in his nose.             The man has a cork.     │
│                                                                 │
│  21  Ковыряй, ковыряй, мой милый,                               │
│      Pick, pick, my dear one,                                   │
│  22  Суй туда палец весь,                                       │
│      Shove in-there the finger whole,                           │
│  23  [Russian + gloss]                                          │
│  24  [Russian + gloss]                                          │
│                                                                 │
│  25  [Russian + gloss]                                          │
│  26  [Russian + gloss]                                          │
└─────────────────────────────────────────────────────────────────┘
       27–28 continue if they did not already fit.
       The note has appeared once. No new caption on continuation.

M · V11.1     arrival           further down             same frame ending
            ┌────────────────┐  ┌────────────────┐       ┌────────────────┐
            │ 20  R          │  │ 23  R          │       │ 26  R          │
            │     G          │  │     G          │       │     G          │
            │                │  │ 24  R          │       │ 27  R          │
            │ 21  R          │  │     G          │       │     G          │
            │     G          │  │                │       │ 28  R          │
            │ 22  R          │  │ 25  R          │       │     G          │
            │     G          │  │     G          │       │ The boy has …  │
            └────────────────┘  └────────────────┘       └────────────────┘
             ↓ ordinary travel   ↓ ordinary travel        ↓ enter V11.2
```

The note is printed after line 28 on the phone. If text is unusually large, let it take another screenful. When going up, reveal that same note and then retrace the lines. Do not replay a zoom for each screenful.

### Exact English reveal sequence

Numbers below mean **completed through this line**, including everything earlier. Silence and holds also have a state. Recompute from the destination even on a fast jump. Keep the prior values until the cue interval begins. Bring a two-line addition in together, then apply its highlights in the specified order. Use the last 20% of an arrival for fully settled text. At V21.3 give the full line to the reader before lighting the verb and possessive. On M with Literal explicitly selected the translation still advances in the record. It becomes visible on switching to Poetic. For an explicit Literal choice, give the reader the newly discussed English words in the note. Use the translation cue in that frame’s copy when it already names them. When it does not, take the newly built E line or lines from the register, label the quotation “In the translation” and place it just above that note. A frame scripted as silent stays silent. The next spoken note can refer back to the previous line. Keep these quotations out of the interlinear slots. If the reader has disabled camera movement, use the same quotations in the stacked essay.

| Scene | First frame | Second | Third | Fourth |
|---|---|---|---|---|
| 01–14 | 0 throughout | | | |
| 15 | 0 | 02 | 04 | 04 |
| 16 | 05 | 06 | 08 | |
| 17 | 10 | 10 | 12 | |
| 18 | 14 | 15 | 16 | |
| 19 | 18 | 19 | 20 | |
| 20 | 21 | 22 | 24 | |
| 21 | 25 | 27 | 28 | |
| 22–23 | 28 throughout | | | |
| 24 | 28 beside Russian | 28 alone | | |
| 25–28 | 28, optional comparison only on request after the reading | | | |

**Within a cue** · Divide the specified mark interval evenly among the verbs in the arrival direction unless an explicit percentage is given. Treat paired highlights as simultaneous across R, G and visible E. The line itself is whole at first appearance. Illustration of V16.1 on M at the automatic setting follows. The same line numbers apply if more context fits.

```text
local 0%                 15–60%                  60–80%                 80–100%
R02  E02                 R04  E04                R04  E04               R04  E04
R03  E03                   [gap]                  [gap]                  [gap]
R04  E04                 R05  G05                R05  E05               R05  E05
                         R06  G06                R06  G06               R06  G06
A1 and B1                remove the arcs         mark both phrases       no note
```

If G05 and E05 wrap to different heights, reserve the larger slot during the exchange. Settle unused space outside the anchored pair. “Literal” keeps G04–06. “Poetic” explicitly selected shows E04–06. The built count is still 05. Reverse the automatic exchange at the same location when moving up.

**When a hold changes the range** · A fixed camera keeps its anchor. For V15.2–3 and V17–21 the new text occupies the empty partner position. At V24.1 clear the note and key in 0–20%, color in 20–35%, arcs and italics in 35–50%, beat weight in 50–60%, then hold until 100%. At V24.2 retain 04 until the change of columns begins, bring the top of the English into view and return the title to ordinary flow. Scroll on across V25.1 without redrawing E01. The final invitation remains below the last two gaps, with no extra pinned wait.

### Additional views reached by controls

| Action and arrival | Desktop | Laptop | Mobile | Return |
|---|---|---|---|---|
| Contents · T | Index on unused paper, current act named | Panel beside active passage or on its own sheet | Full-height index with “Close” first | Close or Escape restores the caller. A link enters by J |
| Reading settings · T | Controls below the index | Same | Replace index body with settings and “Back to contents” | Recalculate around the same line, leave the act unchanged |
| Original or English · J | Uninterrupted poem at selected stanza | Same | Restore selected supporting language for comparison. Original shortcut opens Literal | “Resume at {scene name}” returns to the saved narrative |
| Sound pairs or thread key · T | Margin by the anchor | Below group when necessary | Below the selected pair in body flow | Same key folds back. Focus remains on its button |
| Record from stanza notes · J | AX06.2 by feature | AX06.2, note under pair | AX06.2 as a stacked reading | Back to V28.3 with its note open |
| Copy link · T | Near the selected heading | Same | In Contents under the saved place | “Link copied” or a selectable URL with “Copy this address”. No camera change |
| Back from an outside reading or performance | Same saved chapter and line | Same | Recalculate safe area on return | No audio starts in this document |

Reset reading settings returns to Regular, Warm and system motion preference. The clean English and first reading retain their own continuous text even if a reader arrived from the appendix. If the browser cannot restore a precise scroll offset, land at the same complete focal line with the nearest explanatory sentence.

### Data and rendering

Start from the existing [poem folder](../poems/yesenin-grubym-daetsya-radost/), [builder](../tools/build.py), [static renderer](../tools/render.py), [HTML template](../tools/page.html), [reader](../docs/app.js) and [stylesheet](../docs/style.css). Reuse their source texts, fonts and artwork. The current edition has its own navigation and embedded data. The sequence in this document is proposed work. Avoid editing generated HTML or the generated poem data by hand.

| Input | Reading responsibility |
|---|---|
| [poem.yaml](../poems/yesenin-grubym-daetsya-radost/poem.yaml), [reading.md](../poems/yesenin-grubym-daetsya-radost/reading.md) | Titles, dating, authorship, form, interpretations and open questions |
| [Original](../poems/yesenin-grubym-daetsya-radost/original.ru.txt), [gloss](../poems/yesenin-grubym-daetsya-radost/gloss.en.txt), [translation](../poems/yesenin-grubym-daetsya-radost/translation.en.txt) | Authoritative line breaks and clean text |
| The two marked files and stanzas/NN/data.yaml | Source spans for beats and threads, individual sound endpoints, gloss phrases, joint notes, optional short comparisons |
| presentation/essay.yaml | Source notes by scene name, provenance of the stage plate, existing presentation copy to compare with this revision |
| path.yaml (generated export) | Feature outcomes, attempt order, word decisions, costs, additions, open questions and principles |
| This screenplay | Viewport ranges and camera instructions, sequence of reveals, captions, pair strengths, explicit alignments, return behavior and the proposed appendix copy |

In each scene’s Source line, a short label such as “crowd” means the corresponding entry under essay.scenes. The ID beginning with s and a stanza number means a feature in path.yaml. D and W mean the numbered draft and choice in this file. The interpretations are editorial readings. The choice of arc strength, mobile framing, pace and most transitions are design proposals.

1. **Give every line an identity.** Keep 01–28 and stanza number stable. Derive stanza with `1 + floor((line - 1) / 4)`. Use separate DOM IDs for the complete Russian, full English, guided excerpts and appendix. The end date in the Russian source is metadata. A line that wraps remains one verse line.
2. **Resolve text spans once.** Preserve original characters, straight apostrophes, capitalization, commas and ellipses. Link by language, line number and occurrence or character range. Map a source span to zero, one or several partners as recorded. Split text runs only at real cue, beat, sound and thread boundaries. Repeat “I am” twice on E25 and once on E27. Test that “Sorry” and “sorry” retain their cases. Avoid a global search-and-replace. Missing anchors should lead to a contextual excerpt or an editorial check.
3. **Compose each frame from a full description.** Store ID, incoming move, reference ranges for D/L/M, anchor line or pair, size preset, built-through line, active highlights, note, source IDs and optional link targets. Separate the user’s lens choices from the guided marks at V23. Capture return place as frame, line, distance from its baseline to the safe edge, local progress, language preference, open note, lens set and filters. Never derive the current stanza by counting input events.
4. **Let document geometry drive progress.** Render the semantic article first. Add a sticky visual area only where it fits. Measure the start of each arrival and its continuation. Use an intersection observer to narrow the active region, then read the current document position at most once per animation frame for incoming progress. Use actual heights and the nearest eligible destination in scroll order. An observer can deliver several entries at once. An arrived frame must be complete even when the preceding one was skipped.
5. **Calculate and release.** Let the next arrival start after the current arrival distance, necessary note height and any uncovered continuation. Count overlapping evidence only once. For native reading sections measure actual stanza baselines. Place the next checkpoint when the next stanza reaches the top reading band, or when the bottom of that reading is visible if several final stanzas fit. Never manufacture scroll space to force every possible crop. Each range is an aim for a given display. Extra lines on a tall display are welcome.
6. **Adapt without displacing the reader.** After font loading, resize, orientation, text enlargement or a changed gloss, recompute widths, line boxes and arc positions around the saved line. Reserve stable row heights for changes in weight and italics. Paint curves in a noninteractive local SVG behind the type, clipped to their lanes. Disable any horizontal swipe-to-switch behavior in the scripted reader. Preserve native selection, find, pinch zoom, links and vertical scrolling.
7. **Keep the long text available.** A person selecting across stanzas should get verse in order. Keep R with its G in document reading order, the parallel English in its own coherent reading order, and the complete clean English separately selectable. A “Copy Russian”, “Copy literal English” or “Copy English” action, if exposed, uses just that source. Never include numbering, visual arcs, editorial marks or a hidden alternate language in a copied line.

**Suggested computation for one arrival** · H is the usable height. Additional note flow can exceed the nominal pause. For a P move on a phone with H = 690, the suggested arrival uses 262 px. If the measured block needs 1,650 px, the same ID then allows 960 px more reading travel. At a distance of 600 px into that interval the reader is already 338 px into the continuation. The next frame has yet to begin. The global ease of a wheel, trackpad or touch scroll remains the browser’s.

```text
find the last measured frame start at or above the reading edge
if in a continuous poem
    locate the visible stanza and preserve the native reading position
otherwise
    compute arrival progress = clamp(distance / arrival length, 0, 1)
    for a zero length arrival use the completed state
    choose the layout and build its entire resting composition
    resolve the incoming interpolation and cue thresholds
    after progress reaches 1, allow the remaining block to pass normally
on an explicit choice
    snapshot place, resolve the named target, restore its anchor, update focus
```

### Links, recovery and access

Use real target anchors. Proposed examples are `#v04-3`, `#v16-1`, `#english-s5`, `#ax03`, `#d2-6`, `#w1-3` and `#s6-dialect`. These are URL fragments for the eventual edition. Give every numbered AX frame its own anchor, including the record identifier when one is involved. Include chosen language, line, active layers, arc visibility, thread or filter in share state where needed. Reloading a frame link opens the settled state. Reopening a local history entry can restore its precise progress. A saved place is more useful than an opaque pixel offset.

| Existing destination | New destination |
|---|---|
| Opening, title and Contents | V01.1 or the open index |
| Original, plain, rus and legacy 1–2 | V02 plus the requested line, with G by default |
| Guide claim, rhyme, reversal, road, crowd, heat, boy, joy, warning, bottles, gesture | V03.2, V04.1, V04.3, V05.1, V06.1, V07.1, V08.1, V08.4, V09.1, V10.1, V11.2 respectively |
| Guide beats, rhythm, constraints, first-english, discovery | V12.1, V12.3, V14.3, V15.2, V23.3 |
| Sound, meaning, together, compare by stanza and legacy 3–4 | V28.1 with corresponding layers, line and thread restored. For example `#together/4` begins aligned at line 4 |
| English, read, unmarked and legacy 6 | V24.2 or V25 at the requested stanza. A parallel request opens V28.1 |
| Six, draft-1 through draft-6 and comparisons of those attempts | AX03 at the specific attempt or AX04.4 for an explicit comparison |
| Drafts, attempts, wordbook, choices and legacy 5 | AX04 or AX05 at the requested record. Route the guide’s sunny, village, endings, voice and host notes to W5.2, W6.2, AX02.4, AX09.5 and W7.3 |
| Assessment, record, feature, additions and legacy 7 | AX02, AX06 or AX07 with the requested record or filter |

Preserve existing parsing of numbered stanza fragments, per-line routes, query flags and feature links. For example `#guide/reversal` and `#v04-3` should agree. Invalid input opens its nearest complete parent with “That passage could not be found. Open contents.” Passive scrolling can replace the current share location at a settled scene. Keep Back free of a history entry for every scroll. Use an explicit history entry for an intentional jump. Replacing a lens toggle in place keeps Back useful. Avoid a cycle when closing a directly opened record.

- **Keyboard** · Use a skip link, real headings and controls, visible focus, an ordered article and labeled chapter navigation. Tab, Shift+Tab, Enter, Space and Escape work by convention. Leave arrows, Page Up and Page Down to browser reading. Changing a section by link focuses its heading. A passive pan never moves keyboard focus. Never leave a focusable element inside a hidden layer. Respect sticky offsets when navigating.
- **Screen readers** · Tag the document English and the Russian passages `lang="ru"`. Group a line and its literal meaning. Expose the selected English support once on mobile. Keep a text description of every emphasized relationship such as “Line 4 ends with the word for pity. Line 5 starts with it.” Hide duplicate camera drawings and SVG paths from the accessibility tree. Include an ordered, complete reading independent of the drawing. Limit polite announcements to explicit choices and navigation. Use “expanded”, “pressed” or a radio group according to the actual control.
- **Motion and focus** · Reduced motion removes interpolated pan, zoom, sticky movement, reveal fades and animated arcs. Keep the ordered passages, full notes and instant, stable emphasis. “Read without camera movement” uses a continuous printed layout. In either mode no line waits for a timer. A person selecting text should be able to finish before any visual copy is replaced.
- **Small displays and enlarged type** · Aim for controls at least 44 × 44 CSS px, wrapped labels, clear space around links and full contrast. Preserve Windows forced colors and browser text spacing. Keep inline words selectable and provide the same actions in a labeled key. A landscape phone or a 200% desktop window can use unpinned stacks throughout. Hide neither the gloss nor the controls to make a height budget.
- **No JavaScript, failed data or print** · Generate the complete R/G reading, numbered essay sections with cited excerpts and pronunciation, sequential comparison, whole English, text keys, all appendix headings and full records as ordinary HTML. A native contents link must still reach each. In place of an interactive exchange print the needed English after its source group. Use native disclosures or a contiguous appendix, expanded for print. Do not leave an empty picture box over the text. Keep the static article visible until enhancement succeeds. Stop with the intact article if validation fails. Use local fonts and assets. Reading must survive a blocked recording link or an unavailable font.

### How the design evidence changes the direction

The [local design review](../research/design/layered-scrolling/README.md) and [source audit](../research/design/layered-scrolling/sources.md) describe comparisons on other kinds of material. The editorial choice here is a vertical reading, with precise, reversible resting points and a linked index. The proposed seven acts are literary divisions. Earlier experiments with seven separate tools and four navigation stops remain useful comparisons. None establishes the best interface for a translated poem.

| Design decision | What informs it | What to test here |
|---|---|---|
| Let a reader progress by scrolling alone, with stable places to pause | [Zhi and colleagues](../research/design/layered-scrolling/papers/zhi-2019-linking-and-layout.pdf) found a comprehension advantage for a slideshow in their task. [McKenna and colleagues](../research/design/layered-scrolling/papers/mckenna-2017-visual-narrative-flow.pdf) studied several factors affecting engagement. | Can a reader remember how the denial turns and find the passage again? Compare the same copy in static order. |
| First and final readings need no taps | [Conlen and colleagues](../research/design/layered-scrolling/papers/conlen-2019-active-reading.pdf) and [Tse](../research/design/layered-scrolling/papers/tse-2016-fewer-interactives.pdf) motivate putting the essential reading in the open. | Can a first-time visitor finish both poems without finding a hidden control? |
| Limited pinning, native travel, no changing text mid-word | [Scrolljacking study](../research/design/layered-scrolling/papers/scrolljacking.pdf), [The Pudding](https://pudding.cool/process/responsive-scrollytelling/) and [Closeread](https://closeread.dev/guide/focus-effects.html). | Can someone stop midway through V11 and scroll backward without fighting the camera? |
| Link by meaning, permit missing and reordered partners | [Translation Alignment with Ugarit](../research/design/layered-scrolling/papers/ugarit.pdf). | Ask what translates pants and what rhymes with shot. They should be two different answers. |
| Introduce marks singly, then show them together and let the reader choose | [Poemage](../research/design/layered-scrolling/papers/poemage.pdf) is a precedent for exploring sonic relationships. | Can the reader disentangle the three things happening on “sorry” and turn one off? |
| Full drafts and short, editorially chosen changes | [Visualizing Mouvance](../research/design/layered-scrolling/papers/visualizing-mouvance.pdf). | Can the reader explain why “That” disappeared without deciphering a page of deletion marks? |

The synchronized overview, heights, viewport counts and note lengths are proposals for this poem. Validate them with people reading on their own devices. Preserve the option to read straight through with no movement.

<a id="audit"></a>

## 12 · Coverage and acceptance

### Seven stanzas, four passes

Each row has a continuous R/G reading, a close reading, a translation arrival and an uninterrupted E reading. The scenes on rhythm, sound and threads revisit passages within those passes. The fourth column names the first and last frames of each stanza’s arrival in English. English letters in a clean frame always refer to the final text.

| Stanza · lines | First read | What to see and hear | English arrives | Clean read | Drafts · choices · features |
|---|---|---|---|---|---|
| [1 · 01–04](#stanza-1) | [V02.1](#v02-1) | 03–04, 12.1–2, 23.1–3. The rule, the two denials, the gap. | [V15.2–3](#v15-2) | [V25.1](#v25-1) | [4](#d1-1) · [4](#w1-1) · [8](#s1-given) |
| [2 · 05–08](#stanza-2) | [V02.2](#v02-2) | 04–05, 14.1–2. Pity, dogs and the road. Six revisions at AX03. | [V16.1–3](#v16-1) | [V25.2](#v25-2) | [6](#d2-1) · [2](#w2-1) · [8](#s2-hinge) |
| [3 · 09–12](#stanza-3) | [V02.3](#v02-3) | 06, 12.3, 14.2. The question, the only “us”, the trailing syllables, the silence. | [V17.1–3](#v17-1) | [V25.3](#v25-3) | [3](#d3-1) · [3](#w3-1) · [9](#s3-address) |
| [4 · 13–16](#stanza-4) | [V02.4](#v02-4) | 07, 12.4, 13.2. The ache, the heat and the delayed street. | [V18.1–3](#v18-1) | [V25.4](#v25-4) | [2](#d4-1) · [2](#w4-1) · [9](#s4-bleary) |
| [5 · 17–20](#stanza-5) | [V02.5](#v02-5) | 08–09, 11, 12.4, 13.3. The child, the paired adjectives and the finger. | [V19.1–3](#v19-1) | [V25.5](#v25-5) | [5](#d5-1) · [3](#w5-1) · [11](#s5-twins) |
| [6 · 21–24](#stanza-6) | [V02.6](#v02-6) | 09, 11, 22. Permission, tenderness, warning and whose soul. | [V20.1–3](#v20-1) | [V25.6](#v25-6) | [3](#d6-1) · [3](#w6-1) · [9](#s6-pick-again) |
| [7 · 25–28](#stanza-7) | [V02.7](#v02-7) | 10–11, 12.5, 14.2, 22. Broken voice, host of bottles, corks and mine. | [V21.1–3](#v21-1) | [V25.7](#v25-7) | [5](#d7-1) · [5](#w7-1) · [9](#s7-gone) |

### Checks on the written script

- **28 scenes, 102 main and optional positions.** The seven acts contain 10, 33, 12, 22, 6, 9 and 10 positions. The last eight are optional. All 102 have a desktop, laptop and mobile direction. AX has ten destinations and 40 framing rows, some repeated for every record they describe.
- **One entry and 93 consecutive arrivals** before individual choices. The main path has 17 native reading or invitation checkpoints, 25 pans, 9 closer views, 11 wider views, 22 holds, 7 comparisons and 2 changes of column. Then six choice states and two named jumps. These counts describe view changes. The number of finger movements or turns of a mouse wheel is unrestricted.
- **Source fidelity.** Both continuous readings, all 28 sets of R/G/E/P, both marked versions, each draft including punctuation, the seven kept texts, all choice lists and selections, and all 63 feature IDs and outcomes can be checked against the local poem folder. The marked texts contain 84 beats in R and 83 in E, 23 thread spans in R/G and 22 in E, nine Russian sound pairs and seven English pairs.
- **Record.** Alongside the 28 drafts and 22 word choices, the record identifies 38 carried, 2 moved, 15 changed and 8 lost features. AX07 gives four additions. These are judgments in the translation record. They do not give the poem a score.

### Tests for the eventual implementation

Run the full path on all three reference sizes, then repeat the pressure points below on a small phone, in landscape and at enlarged type. The document checks above establish coverage. The following are acceptance tests for a prototype.

| Test | Perform | Pass condition |
|---|---|---|
| Cold visit | Scroll vertically from the cover with no other action. | Read every R and G in order. See every E placed, then read all 28 English lines together. No required taps, horizontal movement or appendix. |
| Ordinary laptop | Pause at 02.3, 06.4, 11.1 and 14.2. | The stanza remains at a legible size. Ordinary travel reveals overflowing lines and notes before a new claim. |
| Free reading | Scroll slowly through 04–05 and 20–21 in both unmarked poems. | The six gaps in each poem are ordinary white space. No line or note is duplicated. |
| Reversal | Enter V04.2, stop in V04.3 and reverse from V04.4. | The denial remains visible when the confession lights. The comment comes after the second word. Its removal restores the same gap. |
| Remote comparison | Go 08.3 → 08.4 → 09.1 and 11.1 → 11.3 → 12.1. | Omissions are labeled. No fabricated neighbor, repeated stanza, blur or animated flight across unreadable text. |
| Phone language | At 16.1 choose Literal, Poetic, then Follow the story. Turn the phone. | Single lower line throughout. Russian and its focus remain. Automatic mode returns to E05 and G06. |
| Word vs sound | Stop at V17.3, V18.3 and V21.2. | Pants links to shirt, shot to the drink. Street translates Улица. The host has no “high” English counterpart. |
| Timing of discovery | Check 18.2, 19.3, 20.2 and 21.2–3. | E16 waits. E20 has only two bold beats. E22 has three. E28 follows the corks. No early verdict. |
| All at once | Inspect R04 and E04 at 23.3 with and without color. | Stress, sound and meaning are distinguishable separately. Labels and written keys explain what color and arcs mean. No curve crosses a letter. |
| Release into English | Move slowly down and back from 23.4 through 25.1. | Marks withdraw in order, then source and gloss together. The English settles once. Returning restores the paired state. |
| User lenses | Try none, beats, rhyme, meaning, beats + rhyme, beats + meaning, rhyme + meaning, all. Toggle arcs and each of six threads. | All eight combinations preserve the line and language. Clear marks leaves the chosen comparison. No automatic change to the guided essay. |
| Missing partner | Traverse High word and Low landing on both layouts. | Two English high hits, three Russian. Both low hits on line 12 retain their meanings in reversed order. |
| Appendix and history | From the dialect note visit AX06.2, W6.2 and D6.3. Back up one step and then return to the poem. Load a copied deep link directly. | Local Back and return-to-reading have distinct destinations. Each restored highlight agrees with its line. No dead end on direct entry. |
| Boundaries | Open the first and last drafts, an empty filter, one rewritten comparison and one small edit. | No nonexistent neighbors or invented reasons. Both versions remain legible. A single tap can clear the filter. |
| Accessibility | Traverse with keyboard and a screen reader. Repeat with reduced motion, 200% zoom, forced colors and a 320 px width. | Language changes are voiced, the note follows its evidence, the complete article is in order. Focus and line ends stay visible. |
| Recovery | Disable scripts, interrupt enhancement, use browser find, print, block the font and recording, refresh at an old link. | Text, argument, English reading and evidence remain reachable. A missing asset never blanks the article. |

### First reader review

Give an English-only reader the opening without instructions. Let them scroll. Ask where the speaker first contradicts himself, what he might be trying to seal and how the English handles that first contradiction. Ask them to return to the dogs, compare “home” with the earlier line and then recover their place. Record which words they point to, where they lose the thread and whether they can distinguish a literal meaning from a line of verse. A different interpretation of the corks is welcome. An inability to find the line is a design problem.

[Return to the running order](#order) · [Opening](#v01-1) · [Final English](#v24-2) · [Appendix](#appendix)
