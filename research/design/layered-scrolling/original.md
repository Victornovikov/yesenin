# Layered Scrolling and Interactive Text: What the Research Says, and What It Means for the Yesenin Translation Site

**Bottom line: keep the click-through stepper as the main way through the seven layers, make every layer a real, linkable, stacked section of plain HTML that works without JavaScript, and add a scroll-led "read with notes" walk-through only later, as a second way into the same state model rather than a replacement.** The best controlled study found that a stepper-like slideshow beat a vertical scroll for comprehension. The newsroom field data found that most readers never press optional buttons. Both point the same way: put the important things on the path, keep the bare poem one tap away, and put the depth (drafts, reasons, alignments) behind taps that open in place.

## TL;DR

- **Navigation:** keep the stepper as the spine. In a crowdsourced study of 180 people, a slideshow layout gave significantly better comprehension than a vertical layout (Zhi et al. 2019). Scroll-versus-click control made no measurable difference to engagement (McKenna et al. 2017). The real risks are hidden content and hijacked scrolling, not steppers as such. Add a pinned-stanza, scroll-led walk-through later, built on `position: sticky` and IntersectionObserver, driving the same layer state. Never scrolljack.
- **Text techniques that transfer:** on a phone, interleave the parallel text (Russian line, English line beneath). Link words across the two languages by tapping, which lights both sides in one colour, using a many-to-many alignment model like Ugarit's. Show drafts as an aligned list with a light word-level diff, one line at a time, not as a scroll-driven morph. Show one "lens" at a time (sound, or one thread), with emphasis made by dimming everything else. Present "lost" as a two-sided ledger that also counts what the English adds.
- **Evidence and engineering:** the evidence is mostly moderate to weak: small, desktop-heavy, crowdsourced or lab studies, several of them 5–9 years old. CSS scroll-driven animations became Baseline only on 27 October 2026 (Firefox 159). CSS scroll-*triggered* animations are still Chromium-only. So for this site, plain HTML with `position: sticky`, IntersectionObserver, `svh`/`dvh` units and `prefers-reduced-motion` is the durable, no-build stack. Hash-addressable layers and a pre-rendered text fallback are what will keep it readable in ten years.

---

## 1. Prioritized recommendations for yesenin.victornovikov.com

*Limitation first:* neither the live site nor the GitHub repository could be opened during this research. One was blocked by the site's robots handling, the other by fetch permissions. These recommendations rest on the v0.1 description in the brief, not on an inspection of the code.

### Priority 0: do before adding anything

1. **Make the bare poem the default and keep it always one tap away.** Layer 1 should show no underlines, chips or marks. Add a persistent "Plain" control, for example tapping the poem title, that strips all apparatus from whichever layer is active and toggles back. *Why:* the main critique of annotated-literature interfaces is that apparatus displaces the poem (see §7). The Waste Land app's most praised design move was that its notes "can be brought up when wanted, then brushed away if you want the text plain."

2. **Make every layer a real section in the HTML, addressable by URL, that renders stacked without JavaScript.** The page should contain seven `<section id="layer-3-sound">`-style sections. CSS and JS turn them into a stepper. With no JS, or a failed script, the reader sees them stacked in order. Use the hash for state (`#sound`, `#attempts/s2`), so the back button works, a stanza or layer can be shared, and analytics can see layer visits. *Why:* this is Russell Goldenberg's (now Russell Samora's) "scroll or stack" principle from The Pudding, turned into a fallback. It is also the single most effective longevity practice (§6).

3. **Fix the stepper's legibility and touch ergonomics on phones.** Nine targets in one bottom bar (previous, next and seven numbers) on a 360 CSS-px-wide phone leaves about 40 px each. That is under the common 44–48 px guidance, roughly 0.9–1 cm of finger contact. Recommended:
   - Show "3 / 7 · Sound" as a text label with previous and next.
   - Move the seven-number jump list into a tappable progress strip or a small menu.
   - Pad the bar with `env(safe-area-inset-bottom)` so it clears the iOS home indicator.
   - Give each layer a one-line plain-language caption at the top ("Stressed syllables are marked; everything else is dimmed").
   
   *Why:* McKenna et al. identify "navigation progress" as one of seven factors that shape the reading flow. Bare numbers do not say what the next layer is.

4. **Accessibility basics now, not later:**
   - `lang="ru"` on every Russian span, so screen readers switch voice.
   - The stepper as a `<nav>` with `aria-current="step"`.
   - Move focus to the new layer's heading on change.
   - Tap-cards as disclosure buttons with `aria-expanded` and `aria-controls`.
   - Colour plus a second channel for threads (pattern, underline style or label).
   - A `prefers-reduced-motion` branch that replaces all transitions with instant swaps.
   
   *Inference to test:* combining-acute stress marks (U+0301) inserted into the text can disrupt screen-reader pronunciation, search and copy-paste. Keep the underlying text clean and render stress as a separate styled element, or give an `aria-label` with the unmarked word.

### Priority 1: the design questions (a–h)

**(a) Scroll-led or stepper? Both, but only one state model.** Keep the stepper as "Explore layers." Later, add "Read with notes," a guided path in which the current stanza (four lines, not the whole poem) is pinned with `position: sticky` at the top of the phone screen. Short notes scroll past beneath it. Each note declares `{layer, stanza, highlight: [feature ids]}` and, as it crosses the middle of the viewport (IntersectionObserver), sets exactly the same state the stepper would. Rules:
- discrete triggers, not scrubbed animation;
- native scroll speed;
- no snap that fights the finger;
- an always-visible "exit to layers" control.

*Evidence:* McKenna et al. found visuals and animated transitions affect engagement, but discrete versus continuous control "may not." NN/g's 2023 test found scrolljacking disoriented most participants and was worse on mobile. Zhi et al. found a stepper-like slideshow better for comprehension. The NYT Close Read is the genre model for the guided mode, not a reason to replace the stepper.

**(b) Showing a line change through its drafts: use a line-focus version list with a light diff.**
- Tap any English line in layer 5 (Attempts) or layer 6, and a card lists every version of that line in order, newest last.
- Each version shows its verdict badge (kept, superseded, rejected) and the one-line reason.
- Words inserted relative to the previous version are underlined; words removed are shown struck-through and greyed.
- At stanza level, keep the current chronological list.
- Skip the diff marks when two versions share less than about half their words, and just stack them. Jänicke and colleagues found Juxta Commons' automatic output "nearly illegible" for heavily rewritten traditions.
- Avoid a scroll-tied morph. It hides the comparison, it is reading inside an animation, and NN/g's worst-usability case was "altered scrolling + changing text."
- A slider (draft 1 → draft 6) is acceptable as an optional enhancement inside the card, never as the only view.

**(c) Linking a Russian word to its English counterpart on a phone.** Use interleaved line pairs (Russian, then English beneath, then a gap). Tapping a word lights both ends in the same colour and opens the card. Store the alignment as many-to-many links, following Ugarit's 1-1, 1-N, N-1 and N-N model, plus explicit "no counterpart" links. Those null links are what feed the "lost" and "added" ledger. If the counterpart is off-screen (moved features), add a "go to it" link in the card rather than auto-scrolling. On wide screens, keep side by side and also draw the highlight on both sides. The Versioning Machine uses the same hover-highlight across witnesses; on touch it must be tap.

**(d) Sound and threads on the same text without clutter: one lens at a time, each in a different visual channel.**
- Sound uses typography: accent marks plus dimming of unstressed text.
- Threads use colour: a coloured underline or a faint background tint, never both.
- In layer 7, add a lens selector ("Sound / Pity / Joy / …") so only one channel is active at a time. "All threads" is an explicit choice, not the default.
- Six colours is near the ceiling for reliable distinction. Pair each with its name in the chip, so meaning never depends on hue alone.
- *Model:* Poemage (IEEE InfoVis 2015) treats sonic patterns as sets the reader toggles and inspects one by one, rather than painting every rhyme at once.

**(e) Where explanations appear:**
- *Phone:* keep expand-in-place under the stanza (what v0.1 does). It keeps the poem and the gloss in one view and avoids the occlusion of a bottom sheet. Keep the tapped word visible and scroll only enough to show the card's first lines.
- *Wide screens:* move the same card into the right margin next to the stanza, as a sidenote. This is the Tufte CSS and Gwern pattern, with an inline fallback on narrow screens.
- *Bottom sheet:* use it only for global controls (filters, legend), not for word notes.
- *Hover:* never rely on it. Gwern's "Design Graveyard" records tooltips' fatal flaw: "No mobile support!"

**(f) How much commentary a poem can carry:**
- Hold the guided path to about one short note per line on average, roughly 1,000–1,500 words for a 20-line poem. That is in the range of A. O. Scott's own budget ("I have about 1,000 words").
- Everything else (all 63 features, 28 attempts, 22 choices) lives behind taps and in layers 5 and 7.
- Apply Archie Tse's rule in reverse. Whatever every reader must see (the original, the final English, the main losses) is visible without interaction. Whatever is optional can be a tap, accepting that most readers will not open it.
- Keep the "Plain" control from P0 on every screen.

**(g) Presenting "what was lost" honestly:**
- Lay layer 7 out as a two-column ledger: "carried / moved / changed / lost" for the 63 features, plus "added in English" as a peer category, not a footnote.
- Open with counts ("63 features: n carried, n moved, n changed, n lost; m additions"). Each count is a filter.
- For each lost feature, show the Russian excerpt, what it did, the attempts that tried to keep it, and why they were rejected. The verdict reasons already in the data are the evidence that the loss was a choice, not an oversight.
- In the poem itself, mark lost features with a neutral marker on the Russian side (a small hollow dot), not red.
- *Inference:* showing gains alongside losses is what keeps the ledger from reading as a confession of failure, or as special pleading.

**(h) A second and third poem without a framework:**
- `index.html`: a hand-maintained static list.
- One folder per poem (`/p/gruby/index.html`) containing the original and final English pre-rendered as plain HTML, so it reads with no JS and is indexable.
- One shared ES module (`/js/layers.js`) that `fetch()`es `/poems/<slug>.json` and builds layers 2–7 as enhancement.
- A `schemaVersion` field in each JSON file.
- All assets local: no CDN fonts or scripts.
- A tiny "previous / next poem" footer and the index link are enough navigation until there are about ten poems.
- No build step is needed. Copying a poem folder and editing its JSON is the workflow.

### Priority 2: later

- **Measure before adding.** Count layer visits, card opens and Plain toggles with a privacy-respecting counter, or a self-hosted endpoint. Conlen and colleagues' field logs showed that what readers actually do differs from what lab studies predict.
- **Audio.** A recording of the Russian, with line highlight synced to it, is the best-reviewed feature of the Waste Land app. It is also the most direct way to make "Sound" audible rather than only visible.
- **Attribution.** Showing "who proposed which draft" (deliberately left out of v0.1) has strong precedent in genetic editions that distinguish hands. The Shelley-Godwin Archive separates Mary and Percy Shelley's hands in the Frankenstein notebooks. If added, make it a toggle, not a default colour layer.

---

## 2. Taxonomy of techniques

The table names each pattern, gives strong examples, and says where it works and where it fails. Example URLs marked † come from prior knowledge and were not reopened during this research; open them to confirm.

| Pattern | What it is | Examples to look at | Works when | Fails when |
|---|---|---|---|---|
| **Sticky element + scrolling steps** (classic scrollytelling) | One element pins (`position: sticky`); text steps scroll past and trigger discrete state changes | NYT poetry Close Reads by A. O. Scott, e.g. Frank O'Hara: https://www.nytimes.com/interactive/2024/04/11/books/frank-ohara-having-a-coke-poem.html (paywalled); Closeread docs: https://closeread.dev/guide/ | One stable object is examined from many angles; short notes | The pinned object is taller than about half a phone screen; notes are long; triggers fire while the reader is mid-sentence |
| **Scrubbed / continuous scroll-linked** ("moviescroller") | Animation progress equals scroll position | R2D3 "A Visual Introduction to Machine Learning" † http://www.r2d3.us/visual-intro-to-machine-learning-part-1/ ; Apple product pages | Motion is the content (change over time, spatial movement) | Text changes while scrolling; on mobile; for readers who skim fast |
| **Stack / graphic sequence** | Each state is a separate static figure in the flow | Pudding mobile fallbacks: https://pudding.cool/process/responsive-scrollytelling/ | Phones; each step stands alone | Continuity between states matters |
| **Stepper / slideshow** | Buttons or taps move between discrete states | Many NYT and Bloomberg explainers before 2016; the Yesenin v0.1 stepper | Deliberate readers; comprehension tasks (Zhi et al.) | Casual readers abandon partway (NYT experience per Tse) |
| **Animated transition** | Data-preserving motion between states | R2D3; Ciechanowski's explainers † https://ciechanow.ski/ | Tracking the same objects across states | Decorative motion; NN/g found scroll-triggered text animations "delay users" |
| **Pan-and-zoom / focus effects** | Zoom or pan into part of a pinned object | Closeread `scale-by`, `pan-to` attributes | Images, facsimiles, long lines | Text becomes too large to show context |
| **Focus by dimming** | Everything except the subject is lowered in contrast | NYT Close Reads; Yesenin layer 3 | Emphasis without adding marks | Dimmed text fails contrast for low-vision readers |
| **Highlight and zoom on text** | Specific lines or spans marked as notes arrive | Closeread `highlight="1"` and span IDs on a poem | Close reading of short poems | Many simultaneous highlights; colour-only meaning |
| **Details on demand** (tooltip, popover, tap) | Hidden detail revealed by interaction | Genius annotations † https://genius.com ; Gwern popups https://gwern.net/design | Optional depth | Important content hidden; hover-only on phones |
| **Expand in place / StretchText / telescopic** | Text grows where it stands | Nicky Case's Nutshell † https://ncase.me/nutshell/ ; Telescopic Text † https://www.telescopictext.org/ | Optional definitions inside running prose | Deep nesting; the reader loses their place |
| **Margin notes / sidenotes** | Notes beside the text on wide screens, inline or toggled on narrow | Tufte CSS † https://edwardtufte.github.io/tufte-css/ ; Gwern survey: https://gwern.net/sidenote | Desktop and tablet reading of commentary | Narrow screens without a fallback; notes drift away from anchors |
| **Linked views / bidirectional linking** | Selecting text highlights the related element and vice versa | Zhi et al. study interface: https://visualdata.wustl.edu/files/linking.pdf | Text plus figure; source plus translation | The linked partner is off-screen |
| **Tap gloss** | Tap a word for its dictionary sense and morphology | Alpheios reading tools † https://alpheios.net/ ; Perseus/Scaife † https://scaife.perseus.org/ | Language learners; inflected languages | Glosses replace reading; reflowing popovers |
| **Interlinear / interleaved parallel text** | Translation line under each source line | Loeb-style readers; Yesenin layer 2 and phone layer 6 | Phones; line-level comparison | Long prose lines; word-level links |
| **Side-by-side parallel text** | Two columns | Facing-page editions; Princeton Dante Project † https://dante.princeton.edu/ | Wide screens | Phones (columns too narrow for verse) |
| **Word alignment visualization** | Lines or colour links between aligned words | Ugarit (alignment editor; see https://wiki.digitalclassicist.org/Ugarit) | Teaching how a translation maps | Free verse translation with many-to-many links: becomes spaghetti |
| **Version list / apparatus** | All versions listed in order with notes | Variorum apparatus; Juxta "edition starter" https://www.juxtasoftware.org/ | Few versions; clear reasons | Dozens of versions with no summary |
| **Diff / heat map** | Insertions and deletions marked; density shown | Juxta heat map and side-by-side; Versioning Machine hover-highlight | Versions that are mostly similar | Heavy rewriting: "nearly illegible" (Jänicke) |
| **Version slider / morph** | Drag or scroll through versions | Genetic-edition prototypes; scroll-morph demos | One line, few versions, playful exploration | As the only view; tied to page scroll |
| **Facsimile + transcription** | Manuscript image beside diplomatic transcription | Shelley-Godwin Archive † https://shelleygodwinarchive.org/ ; Beckett Digital Manuscript Project † https://www.beckettarchive.org/ ; Woolf Online † http://www.woolfonline.com/ | Showing a real process and its hands | Phones (images unreadable); scholarly UI density |
| **Synced performance** | Audio or video with line-by-line highlight | The Waste Land app (Touch Press / Faber, 2011) | Poems whose sound carries meaning | Audio autoplay; no transcript control |
| **Sound visualization** | Rhyme and sound sets drawn as paths or colours | Poemage: https://www.sci.utah.edu/~nmccurdy/Poemage/ | Exploratory analysis | Painted onto the reading text all at once |
| **Lenses / filters** | Reader chooses which layer of marks is visible | Yesenin step 7 filters; Poemage set toggles | Many overlapping feature types | Default "all on" |

---

## 3. Design methods and approaches

### What goes on the path versus behind a tap

- **Archie Tse (NYT, Malofiej 24, March 2016)**, as reported consistently by several secondary sources (the slide PDF on GitHub was not accessible to this research):
  1. "If you make the reader click or do anything other than scroll, something spectacular has to happen."
  2. "If you make a tooltip or rollover, assume no one will ever see it. If content is important for readers to see, don't hide it."
  3. Making interaction work on all platforms is expensive.
  
  He also said readers "just want to scroll," and that "You need to redesign your graphic at least 2 or 3 times to make it work on both desktop and mobile."
- **Gregor Aisch's rebuttal ("In Defense of Interactive Graphics," vis4.net, 31 March 2017)** supplied the source of the famous number. It came from him "measuring the percent of readers who clicked on a prominent button in a couple of graphics we published in 2015." His point was that "the 85% of readers didn't ignore the graphic, they just didn't click the button." His conclusion: "you should not *hide* *important* *content* behind interactions… But not everything is crucial and 15% of readers aren't nobody." He argued interaction is worth it where it brings transparency and trust, for example tooltips that let readers fact-check.
- **Who the evidence favours:** both. They agree on the operative rule (never hide what is essential). They differ on whether optional depth is worth building. For a translation site whose whole point is optional depth for the curious minority, Aisch's position applies. The essential path must still work for the majority who never tap.

### Pacing, sequence, hierarchy and restraint

- **NYT Close Read team practice** (A. O. Scott interview, Slate, April 2025):
  - The first piece (O'Hara) "took four months to do, because the technology is so elaborate, and there were tons of permissions to clear."
  - The team then shifted to pieces readable in "two or three minutes"; Scott says the Seuss piece takes "like 2 minutes and 15 seconds."
  - He has "about 1,000 words."
  - Candidates are kept in "a huge Google Doc."
  - The designers contribute readings. One saw the em dashes around "child" in Oppen as "the child holding out its arms." Another timed the arrival of the photograph in "From a Photograph" so it lands after the reader has imagined it.
  - Scott's stated aim goes beyond explanation: "we're trying to make something that is beautiful."
  - Credits on the series list producers Aliza Aufrichtig, Alicia DeSantis, Nick Donofrio and Emily Eakin.
- **The Pudding (Goldenberg/Samora, "Responsive scrollytelling best practices," 2017):**
  - Plan mobile from the start, because it "forces you to pare down your experience to the nuts and bolts."
  - On mobile, choose to "keep it scrolly" only if transitions carry meaning; otherwise stack.
  - Avoid click-through steppers in journalism, because "the whole trend towards scrollytelling is to get away from forcing the user to click to reveal content."
  - Don't use `vh` for step heights, because mobile toolbars change the viewport.
  - A later Pudding process post warns that readers "often scroll through multiple sections quickly," so each step must set its full state explicitly rather than rely on earlier animations having run.
- **McKenna et al. (EuroVis 2017)** give a planning checklist of seven "flow factors":
  - navigation input
  - level of control
  - navigation progress
  - story layout
  - role of visualization
  - story progression
  - navigation feedback
  
  Their corpus of 80 stories shows that steppers and scrollers are poles of a continuum; hybrids are common.
- **Gwern's hierarchy of detail** is a typographic-structural method: title → margin note (1–3 word summary) → paragraph → sidenote/footnote → collapsed section → popup. Each level is reachable without disturbing the level above. Sidenotes become floating footnotes on narrow screens.
- **Hohman, Conlen, Heer and Chau ("Communicating with Interactive Articles," Distill, 2020)** connect interactive-article practice with research from education, HCI, visualization and journalism. They note that limited evaluation exists because "large publishers are unwilling to share internal metrics, and laboratory studies may not generalize."

### Typographic method: emphasis without clutter

Practitioner consensus, visible in the Close Reads and Closeread's focus effects:

- **Subtract rather than add.** Dim the rest, enlarge or zoom the line. Don't stack bold, colour, underline and badges on one word.
- **One channel per layer.** Stress gets weight or accent marks; meaning-threads get colour; status (carried, lost) gets a small glyph.
- **Notes in a different voice.** Use a different face or size and a narrower measure than the poem, so the two never read as one text.

Poemage's designers made a parallel point from the research side. Their poet collaborators "were not interested in exploring individual sonic relationships, but instead … how different sonic patterns interact." That argues for views that show one pattern set at a time and let readers compare them, not a single painted overlay.

### Prototyping and testing

- **Build a variant switcher.** McKenna's team built a demo that toggled flow factors (discrete versus continuous triggers, trigger position and duration) on one story, and adapted R2D3's scroller into a stepper for side-by-side testing. This is a cheap method the Yesenin site can copy: a debug toggle between stepper and scroll-led modes.
- **Instrument real readers.** Conlen, Kale and Heer instrumented live articles. Their tools capture scroll and interaction traces across 50,000+ sessions and compare desktop and mobile.
- **Test with task-oriented users.** NN/g's usability testing found task-oriented users "highly annoyed" by scrolljacking.

---

## 4. What the evidence says, graded

| Evidence | What it found | Grade | Limits |
|---|---|---|---|
| Zhi, Ottley, Metoyer, "Linking and Layout," *Computer Graphics Forum* 2019 | 180 MTurk participants. Slideshow layout gave significantly better comprehension than vertical; recall better with slideshow plus linking; linking significantly increased engagement; linking and slideshow preferred | **Moderate** | Crowdsourced and paid; single story; desktop browsers; comprehension measured immediately |
| McKenna, Henry Riche, Lee, Boy, Meyer, "Visual Narrative Flow," EuroVis 2017 | Pilot (n=8): 5 preferred scroller, 3 stepper; usability scores 62 vs 60 of 100. Crowdsourced (n=240): visuals and navigation feedback (e.g. animated transitions) affect engagement; discrete vs continuous control "may not" | **Moderate** (crowd study); **weak** (pilot) | Self-reported engagement; one simple story; desktop; no comprehension measure |
| Conlen, Kale, Heer, "Capture & Analysis of Active Reading Behaviors," EuroVis 2019 | Field logs from three articles, 50,000+ sessions; 30–50% of readers on mobile despite desktop-first design (as summarised by Hoffswell et al. 2020). A secondary summary reports desktop median visits of 78–116 s versus 20–41 s on phones, 85% use of a widget central to one story, and a median of zero uses of an optional details button. **Those three figures could not be verified against the paper** | **Moderate** (field, large n) | Three articles, all Idyll-built and desktop-first; audiences from social media |
| Tse (NYT), Malofiej 2016 | Readers mostly scroll; tooltips go unseen; cross-platform interaction is expensive | **Anecdotal / practitioner** | Internal metrics never published |
| Aisch, vis4.net 2017 | About 15% clicked "a prominent button in a couple of graphics" in 2015 | **Anecdotal** (honest single-number disclosure) | Two graphics; one year; one outlet |
| NN/g, "Scrolljacking 101" (Sara Paul, Aug 2023) | Most participants "at least mildly disoriented"; worse on mobile; "Altered Scrolling Rate and Direction + Changing Text = Worst Usability"; advice to keep important content out of scrolljacked sections and avoid it on mobile | **Moderate** (qualitative usability) | Participant count not reported; commercial sites, not editorial |
| NN/g, "Scroll-Triggered Text Animations Delay Users" (Aurora Harley, 2017) | Animations slow consumption; users don't distinguish effect delays from system delays; use for secondary content only, once | **Moderate / qualitative** | 2017; qualitative |
| NN/g, "Scrolling and Attention" (Therese Fessenden, 15 April 2018) | 120 participants, 130,000+ fixations, desktop eyetracking: "users spent about 57% of their page-viewing time above the fold. 74% of the viewing time was spent in the first two screenfuls, up to 2160px" | **Moderate** | Desktop 1920×1080; not phones |
| Springer LNCS chapter, "A Usability and Universal Design Investigation into Scrolljacking" (2025/26) | Scrolljacked prototype gave significantly lower accuracy and satisfaction | **Weak–moderate** | Lab prototypes; sample size not visible in the abstract |
| ACM study, "The Impact of Scrollytelling on the Reading Experience of Long-Form Journalism" (Swedish, 2022 data) | Significant engagement gain for scrollytelling over static; 58% preferred it; some described it as "Distracting" and "Busy" | **Weak** | Small sample; one article; self-report |
| Mayer et al., *CGF* 2023 (spatio-temporal stories corpus) | Stories have become "easier to consume," with less controlled exploration and fewer coordinated views since 2016 | **Moderate** (descriptive corpus) | Describes what publishers do, not what works |
| Schwab et al., CHI 2019 (pan and zoom timelines) | On phones, vertical timelines were 8–14% faster at low difficulty; phones in portrait about 90% of the time at page load | **Moderate** | Timeline tasks, not reading |

**What is established, what is opinion, what is inference:**
- *Established (moderate evidence, consistent across sources):*
  - Hijacked scrolling hurts usability, more so on phones.
  - Optional interactions are used by a minority.
  - Linking text to its referent helps engagement.
  - Mobile is a large share of readers even for desktop-designed pieces.
- *Contested:* scroll versus step. Zhi favours a stepper-like slideshow for comprehension. NYT practice favours scroll for reach. These are reconcilable: in the lab, participants are paid to finish, so comprehension per finished reading dominates; in the field, readers who abandon a stepper never comprehend anything. A site visited deliberately by readers of poetry in translation sits closer to the lab case. That is why the stepper stays as the spine.
- *Practitioner opinion:* Tse's rules, the Pudding's scroll-or-stack rule, Gwern's detail hierarchy, the Close Read team's restraint.
- *My inference:* the specific budgets above (about one note per line, about 1,000–1,500 words, one lens at a time).

**No study found here tests interactive presentation of poetry in translation specifically.** All transfer from data journalism and explanation is by analogy.

---

## 5. Mobile: what changes on a narrow touch screen

- **Layout:**
  - Side-by-side columns fail for verse on phones; interleave.
  - Margin notes must collapse to inline or toggled blocks. Tufte CSS uses a checkbox toggle; Gwern uses floating footnotes or popups.
- **Pinning:**
  - A pinned element must leave room to read. On a phone, pin only the current stanza (four lines), not the whole poem.
  - Keep notes short enough that each fits below the pin.
- **Viewport height:**
  - The Pudding's 2017 warning against `vh` was about mobile toolbars resizing the viewport. Since 2022–23 all engines support `svh`/`lvh`/`dvh` (prior knowledge, not re-verified here).
  - Use `svh` for pinned sizes so the layout fits the smallest viewport and doesn't jump as toolbars show and hide.
- **Tap targets:** WCAG 2.2's minimum is 24×24 CSS px. Platform guidance is 44–48 px (about 0.9–1 cm). Underlined words in verse are often smaller than this, so:
  - add vertical padding with `padding-block` on the tap spans;
  - use generous line-height in layers with tappable words.
- **Hover replacements:**
  - Tap to open, tap again or tap elsewhere to close.
  - Never long-press, which collides with text selection and the system dictionary.
  - No hover-only meaning (Gwern: tooltips have "No mobile support!").
- **Pacing:** phone sessions are much shorter (secondary report of Conlen et al.: phone medians 23–52% of desktop). Put the payoff early.
  - *Inference:* layer 7 ("What survived") is the payoff. Give it a one-line teaser on layer 1, such as "63 features of the original; see which survived."
- **Performance:**
  - Animate only `transform` and `opacity`.
  - Use IntersectionObserver rather than scroll listeners.
  - Subset web fonts to Cyrillic plus Latin.
  - Reserve space when cards open, to avoid layout shift that moves the word under the finger.
- **Scrolljacking:** NN/g says skip it on mobile; "in most cases" the benefits are not worth it.

---

## 6. Implementation in late 2026

| Feature | Status (December 2026) | Use on this site |
|---|---|---|
| `position: sticky` | Universal | Pinned stanza in guided mode; sticky layer caption |
| IntersectionObserver | Universal | Discrete step triggers; analytics of what's seen |
| CSS scroll-driven animations (`animation-timeline`, `scroll()`, `view()`, `animation-range`) | **Baseline Newly available since 27 Oct 2026** with Firefox 159; Chrome/Edge 115, Safari 26 (web.dev, October 2026) | Optional polish only (e.g. a reading-progress bar), inside `@supports (animation-timeline: view())` |
| CSS scroll-*triggered* animations (`timeline-trigger`, `animation-trigger`, `trigger-scope`) | **Chromium only.** Shipped in Chrome/Edge 146 per several 2026 sources; Chrome's December 2025 announcement had expected 145. Chrome 147 added the `scroll` named range | Don't depend on it; IntersectionObserver does the same job everywhere |
| View Transitions (same-document) | **Baseline Newly available since Firefox 144** (web.dev, Rachel Andrew, 30 October 2025), joining Chrome/Edge and Safari 18. Cross-document view transitions are a separate feature; secondary sources say Firefox enables them in version 162 (due 8 December 2026), not confirmed against Mozilla | Cross-fade between layers, wrapped in a reduced-motion check |
| Scrollama (Russell Samora) | Mature IntersectionObserver wrapper; Closeread builds on Scrollama v3 | Unnecessary here; about 30 lines of IntersectionObserver suffice |
| GSAP ScrollTrigger | Mature, feature-rich | Overkill and a dependency; avoid for a no-build, long-lived site |

**Gotchas recorded by 2026 write-ups:**
- The `animation` shorthand resets `animation-timeline`, so declare the timeline after the shorthand.
- Firefox needs a non-zero `animation-duration` on scroll timelines.
- A Hacker News thread on scroll-driven demos called heavy use "nauseating," a reminder to keep motion small and to honour `prefers-reduced-motion`.

**Minimal no-framework pattern for the guided mode:**

```html
<section class="guided" aria-label="Read with notes">
  <div class="pin" lang="ru"><!-- current stanza, re-rendered from state --></div>
  <ol class="notes">
    <li data-layer="sound" data-stanza="2" data-hl="f12 f13">Short note…</li>
  </ol>
</section>
```

```js
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) setState(e.target.dataset); // same function the stepper calls
}), { rootMargin: "-45% 0px -45% 0px" });
document.querySelectorAll(".notes li").forEach(li => io.observe(li));
```

```css
.pin { position: sticky; top: 0; max-height: 40svh; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
```

**Without JavaScript**, the `<ol>` of notes and the stacked layers read as an ordinary annotated text.

**Keyboard and screen readers:**
- Each note is a list item in reading order.
- The stepper is buttons in a `<nav>`.
- A layer change moves focus to the layer heading.
- Highlighted words carry a visually hidden "(highlighted)" or use `<mark>`.

---

## 7. Longevity: what broke and what lasts

- **Flash.** When Flash died, whole interactive stories became empty pages telling readers to install a plugin. The Guardian's 2008 earthquakes interactive is one example cited by Heravi, Cassidy, Davis and Harrower in "Preserving Data Journalism: A Systematic Literature Review" (*Journalism Practice*, 31 March 2021), which says Flash's deprecation "resulted in empty pages, with the now-useless suggestions to download or update Flash Player."
- **News apps.** In Boss and Broussard's survey of 76 news apps from 41 outlets (2008–2017), 19 apps were no longer maintained. Only two outlets (5%) had any system for archiving news apps. They argue that dynamic pieces need emulation-based preservation, because web archivers capture pages, not software.
- **App-store dependence.** The Waste Land app (2011) was bound to iOS and a commercial publisher's update cycle. *Not verified here:* whether it remains purchasable and runnable on current iPadOS. Treat it as a cautionary case of platform-locked literary software.
- **Research prototypes.** Tharsen ("From form to sound," *International Journal of Digital Humanities*, 2022) refers to "the now discontinued Poemage project." Desktop Juxta required Java 1.5.
- **What keeps a piece readable (inference from the failures above):**
  - plain HTML text as the base layer;
  - no third-party runtime dependencies (vendor everything);
  - data in documented, plain formats (JSON plus a plain-text export of each poem and each draft);
  - stable, hash-addressable URLs;
  - an archived snapshot (Internet Archive) of each release;
  - a DOI'd release of the repository (GitHub–Zenodo integration).
  
  A stacked no-JS fallback is also the preservation copy.

---

## 8. Critiques and failure modes

- **The apparatus smothers the poem.**
  - Jonathan Farmer, interviewing Scott for Slate, pushed back on readings that make sound and sense "mesh together like a single, efficient machine": "sound and sensation are more slippery than that. They don't line up comfortably."
  - A layered site that colour-codes every strand risks exactly this. One-lens-at-a-time and the Plain toggle are the defence.
- **Unclear scroll interactions.** A Hacker News commenter on a 2025 Scott Close Read: "the scroll interaction wasn't clear and it broke the reading flow. felt more like a bug than a feature." (Anecdotal, but it matches NN/g's "interpreted as a bug.")
- **Delay.** NN/g: animations "slow down content consumption and get in the user's way." Users quoted: "Sometimes I just want to see information there without having to see a cool little movement."
- **Hidden content.** Tse and Aisch agree that whatever is hidden behind interaction is unseen by most readers.
- **Annotated-literature apps:**
  - Mark McDayter, reviewing the Waste Land app on the Click Here for Digital Humanities blog (25 February 2012), wrote: "It is not, it must be said, a 'scholarly' edition of The Waste Land." He wished textual details had been "assembled in a conventional form in one place."
  - A teacher noted readers cannot add their own annotations.
  - Praise centred on the performance and the switchable notes, not on the apparatus.
- **Diff tools on real drafts.** For heavily revised texts, Juxta Commons output was "nearly illegible."
- **Margin-note systems on phones.** Several implementations simply drop notes on mobile, which silently deletes content.
- **What not to do on this site:**
  1. Don't replace the stepper with scroll-scrubbed animation, or snap the scroll.
  2. Don't animate text while the reader is scrolling.
  3. Don't put any essential information only behind a tap, hover or filter.
  4. Don't show all six threads plus sound plus chips by default.
  5. Don't use colour as the only carrier of meaning, or red for "lost."
  6. Don't use a bottom sheet for word notes (it covers the line being discussed).
  7. Don't make long-press or hover the trigger.
  8. Don't load fonts or scripts from CDNs.
  9. Don't make layer state invisible to the URL.
  10. Don't show a diff on drafts that are mostly rewritten.
  11. Don't add a framework or build step to get multi-poem navigation.

---

## 9. Best ten to study

1. **NYT Close Read, Frank O'Hara "Having a Coke With You"** (https://www.nytimes.com/interactive/2024/04/11/books/frank-ohara-having-a-coke-poem.html, paywalled; gift links circulate). Pinned poem, notes, zoom and highlight; study how few marks are on screen at once.
2. **Closeread** (https://closeread.dev/). An open, documented version of the Close Read pattern, with line and span highlight syntax for poems.
3. **The Pudding, "Responsive scrollytelling best practices"** (https://pudding.cool/process/responsive-scrollytelling/). The scroll-or-stack decision and mobile viewport pitfalls.
4. **R2D3, "A Visual Introduction to Machine Learning"** † (http://www.r2d3.us/visual-intro-to-machine-learning-part-1/). The canonical continuous scroller that McKenna et al. turned into a stepper for testing.
5. **Distill, "Communicating with Interactive Articles"** (https://distill.pub/2020/communicating-with-interactive-articles/). Theory and evidence map, written as an interactive article.
6. **Gwern, "Sidenotes in Web Design"** (https://gwern.net/sidenote) and "Design Graveyard" (https://gwern.net/design-graveyard). Every margin-note implementation and its mobile fallback; what failed and why.
7. **The Waste Land app** (Touch Press / Faber, 2011; App Store availability not verified). Switchable margin notes, line-synced readings, and the manuscript with Pound's edits as a "drafts" layer.
8. **Versioning Machine and Juxta** (https://www.juxtasoftware.org/). Hover-linked witnesses, heat maps, and their limits on heavily revised texts.
9. **Ugarit** (overview: https://wiki.digitalclassicist.org/Ugarit). The 1-1, 1-N, N-1 and N-N alignment model and how readers inspect aligned pairs.
10. **Poemage** (https://www.sci.utah.edu/~nmccurdy/Poemage/). Sound as toggleable sets beside the poem rather than painted on it.

Also worth opening on a phone:
- Nicky Case's **Nutshell** † (https://ncase.me/nutshell/), for expand-in-place.
- The **Shelley-Godwin Archive** † (https://shelleygodwinarchive.org/), for showing whose hand made which change.

---

## 10. Caveats about this research

- **Not inspected:** the live site and repository could not be fetched; recommendations assume the v0.1 description is accurate.
- **Secondhand sources:**
  - Tse's slides are quoted from consistent secondary reports.
  - The Conlen et al. medians and widget-use figures come from a secondary blog and are flagged as unverified.
  - The NN/g 2018 attention figures were checked against the primary article (Therese Fessenden, 15 April 2018).
- **Paywalled:** NYT pieces could not be opened.
- **URLs marked †** are from prior knowledge and were not reopened in this pass.
- **Not reviewed in depth:** museum exhibits, Bloomberg/FT/SCMP/Zeit examples, Folger, Chicago Homer, Digital Dante, Dickinson and Whitman archives, Telescopic Text, and language-learning readers were not individually examined in this research cycle. Their treatment here is by pattern, not by inspection.
- **Freshness:** browser-support statements reflect sources dated October–December 2026; check MDN before relying on them.
- **Grounds for the core recommendation:** the evidence base is small, desktop-heavy and not about poetry. The recommendation to keep the stepper rests on one moderate study plus reasoning about this site's audience, and should be checked against the site's own usage data.
