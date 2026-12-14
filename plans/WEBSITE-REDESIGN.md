# Yesenin in English

*Website redesign plan · 13 December 2026*

**A guided literary essay for someone who knows no Russian.** In Sergei Yesenin’s 1923 poem «Грубым дается радость…», a man claims he pities no one. How long can he keep that up? The answer comes just across the first stanza break. That turn gives us a way to introduce the speaker, the sound of the Russian and the decisions behind Victor Novikov’s English translation, *Joy is given to the rough*. [Reading notes](../poems/yesenin-grubym-daetsya-radost/reading.md) · [Close reading on screen](../sources.md#ways-of-reading-a-poem-on-screen)

The essay gives readers a chance to notice each turn before offering an interpretation. The drafts, scholarly sources and detailed judgments serve as footnotes. If an interaction gets in the way of reading the poem, the poem takes precedence.

## The reading order

| Section | Reader’s question | Editorial purpose |
| --- | --- | --- |
| [Original and literal English](#1-original-and-literal-english) | What’s happening here? | Set the tavern scene, pair every line with its gloss and offer a reading after the last stanza. |
| [How the poem works](#2-how-the-poem-works) | What can I hear or notice for myself? | Follow a rhyme, a repeated word and the movement from the boy’s nose to the speaker’s soul. |
| [The English translation](#3-the-english-translation) | How does it read as a poem? | Give the finished English room to be read straight through, with the Russian nearby. |
| [What works and what doesn’t](#4-what-works-and-what-doesnt) | What was each choice worth? | Make a judgment, show the lines that support it and let the reader inspect the alternatives. |

The four sections below pair draft copy with proposed changes to the [current seven-layer site](../research/design/layered-scrolling/README.md#what-the-current-site-already-does). Each table gives the reason for a change and its expected impact. Each check describes how to test that expectation. [Technical foundation](#a-durable-reading-experience) · [Suggested order of work](#suggested-order-of-work)

## 1. Original and literal English

### Suggested introduction

> A man in a tavern tells us who gets to be happy in this world. The rough get joy. The tender get sorrow. He seems sure he can stand outside that bargain. Listen to how long he manages to keep it up.

### How the lines sit together

| Russian | Literal English |
| --- | --- |
| Грубым дается радость, | To-the-coarse is-given joy, |
| Нежным дается печаль. | To-the-tender is-given sorrow. |
| Мне ничего не надо, | To-me nothing is needed, |
| Мне никого не жаль. | To-me no one is a pity. |

On wider screens each Russian line sits beside its gloss. On phones the gloss goes directly below it. Explain once that the gloss follows Russian word order and the hyphens group the English words used to render a single Russian word. [All seven stanzas in Russian](../poems/yesenin-grubym-daetsya-radost/original.ru.txt) · [Literal gloss](../poems/yesenin-grubym-daetsya-radost/gloss.en.txt)

### Suggested reading after the last stanza

> His claim lasts exactly one stanza. He says he pities no one. Across the stanza break, the very word he used to deny it comes back. He pities himself a little, and then the homeless dogs.
>
> For a moment he tries to belong to the rough crowd. This is the only time he says “us.” What makes them brothers? They’ve all pawned their pants for a drink. Nobody answers. He turns to the window.
>
> Outside, a happy boy is picking his nose. The man calls him “my dear” and offers the only advice he gives anyone in the poem. Go ahead, dig as hard as you like. Just be careful where you dig. By the last line, the man has found a use for the corks from all those bottles.
>
> One way to read the poem is as the story of a man who feels too much and wants to stop. What hurt him? Yesenin leaves that open.

### A reading pace the reader controls

The studies compare ways of reading explainers and journalism. They leave open how best to guide someone through a poem. A continuous page is the first design to try because this poem asks readers to look back across stanza breaks. [Navigation studies and their limits](../research/design/layered-scrolling/sources.md#navigation-and-comprehension) · [How readers used optional controls](../research/design/layered-scrolling/sources.md#what-readers-actually-used)

| What changes | Why | Expected impact |
| --- | --- | --- |
| **Opening.** Replace the instructions for seven layers with the English title, Russian first line, poet, year and a short invitation into the tavern scene. Save the fuller reading for the end of the original. | Readers need a way into the speaker’s predicament. Giving away the reversal up front would spoil a discovery. | The reader has a question to carry into stanza one. The editor needs to distinguish the historical setting from our interpretation of the speaker. |
| **Reading order.** Put all four sections on one page. Use ordinary scrolling. Bring back selected passages in the commentary and reserve full readings for the opening and the translation. | Requiring a click for each layer can make the English easy to miss. Repeating all seven stanzas in every section would make rereading cumbersome. | A reader can reach the closing argument without operating a control. Short excerpts keep the page manageable, with links back to the full context. |
| **Navigation.** Keep navigation available throughout the essay. Replace the seven numbered buttons with named section links. On phones, show the current section, Previous and Next, with a compact list for jumping. | A reader returning to the English should be able to recognize the destination immediately. | Fewer controls compete for space. A jump to a distant section on a phone may take one extra tap. |

**Check.** Ask an English-only reader to reach the translation by scrolling, then return to the opening denial using the section links. Watch where they lose their place. [Opening context](../sources.md#the-russian-poem) · [Reading tests](../research/design/layered-scrolling/README.md#what-to-test-first)

## 2. How the poem works

Return to the Russian with the gloss alongside it. The essay should make the central observation clear even if the reader leaves the passage in Plain. Sound and Meaning let readers follow the same words more closely.

### Sound

Mark the beats and pair the rhyme words. Introduce the three-beat *dolnik* by showing how the number of light syllables between beats can vary. Point out how often the odd lines trail off after the last stress and the even lines land on it. Let readers hear the exceptions, too.

In stanza one, the second and fourth lines end in **печа́ль** (*pechál’*, sorrow) and **жа́ль** (*zhál’*, pity). The rhyme has already tied the speaker’s sorrow to the feeling he denies. The next stanza opens with **Жаль**. That single word gives readers a way into both Sound and Meaning.

### What might an English reader hear?

Offer two short comparisons within Sound. Give the reader something specific to listen for in each.

- **The traditional Scottish ballad “Sir Patrick Spens.”** Listen for the rhyme on lines two and four. The longer first and third lines have four beats, the shorter lines three. Now return to Yesenin and hear how the stanza moves when all four lines have three beats. [Williams College ballad exhibit](https://sites.williams.edu/sirpatrickspens/the-ballad/)
- **W. H. Auden’s “As I Walked Out One Evening.”** Try tapping three beats through each line of the opening stanza. Listen to how firmly “Street” and “wheat” close the second and fourth lines. That gives an English ear a close parallel for the landing of *pechál’* and *zhál’*. [Poem at the Academy of American Poets](https://poets.org/poem/i-walked-out-one-evening) · [Discussion of the meter](https://www.litcharts.com/poetry/w-h-auden/as-i-walked-out-one-evening)

English verse has room for this rhythm and rhyme. The harder question is whether the translator can put the **same ideas** on those beats and make them rhyme while the speaker still sounds like himself. Return to that question in the assessment.

### Meaning

Use the existing threads to explain how the poem develops. Let readers follow a thread across stanzas, with a short note at each turn. The table pairs the high and low registers to show the drop between them. Each remains a separate thread in the poem.

| Thread | What to follow |
| --- | --- |
| Pity | The speaker denies it, then admits it for himself and the dogs. |
| Joy | The opening rule promises joy to the rough. The one person we see happy is a child. |
| High and low language | A son of the country becomes a man who pawned his pants. The grand word for a multitude describes bottles. |
| Heat and thirst | The street is soaked in sunlight. The air is fried dry. The boy’s nose is running. |
| Body and soul | The boy’s finger gives the speaker a way to talk about digging into the soul. By the end, the soul is an opening he can plug. |

### Sound and meaning meet in the same passage

Keep the last line of stanza one and the first line of stanza two together when changing the emphasis. A reader should be able to see *не жаль* turn into *Жаль* without scrolling. [Poemage](../research/design/layered-scrolling/papers/poemage.pdf) · [Opening stanza](../poems/yesenin-grubym-daetsya-radost/stanzas/01/stanza.md)

| What changes | Why | Expected impact |
| --- | --- | --- |
| **One passage, three views.** Combine Sound and Threads in How the poem works. Offer Plain, Sound and Meaning on the same passage. Keep the gloss, stanza and reading position when switching. | The best example of a sound carrying meaning spans two stanzas. A new page or a pinned quatrain can separate the two halves. | Readers can compare readings of the same words. The opening example needs the end of stanza one and start of stanza two together. |
| **Sound.** Mark beat syllables and the selected rhyme pair. Give the stressed Russian words a pronunciation cue and English sense in the note. Keep the underlying verse copyable. | A stress mark alone tells a newcomer little about what to listen for. | Readers can connect *pechál’* and *zhál’* to sorrow and pity. The editor needs to check pronunciation cues and explain departures from the three-beat pattern. |
| **Meaning.** Start with Pity. Offer the other five threads by name, one at a time. Link each occurrence to the next, including those outside the excerpts. Pair color with a label or underline. | Six simultaneous colors make it hard to see one idea develop. | Readers can follow pity from denial to self-pity to the dogs. Seeing another thread takes a deliberate switch. Plain clears all marks. |

**Check.** Switch from Sound to Meaning at *жаль*, then back to Plain. The reader should be able to point to the word that changes the speaker’s claim, even without color. [Marked Russian](../poems/yesenin-grubym-daetsya-radost/original.marked.ru.md) · [Thread definitions](../poems/yesenin-grubym-daetsya-radost/translation.yaml#L11)

### Hearing the poem

The English comparisons can appear in the essay immediately. A recording is a later possibility. [English literary parallels](../sources.md#hearing-the-rhythm-in-english) · [Performance in The Waste Land](https://apps.apple.com/us/app/the-waste-land/id427434046)

| What changes | Why | Expected impact |
| --- | --- | --- |
| **English points of comparison.** Add a listening cue for the alternating beats of “Sir Patrick Spens” and another for the three beats and “Street / wheat” rhyme in Auden. Link both from Sound. | Readers who cannot pronounce Russian can try the rhythms in a language they know. | Readers get a reference for the line endings. The essay can then explain why finding the right words for those beats is difficult. |
| **The English read aloud.** Read the finished translation through at speaking pace and note where the voice departs from the marked beats. | Scansion leaves room for disagreement. “And picking his nose” has only two marked English beats. | The editor can describe how that line lands in performance and flag any stress markings worth revisiting. |
| **Russian audio.** Offer a native speaker’s reading with play, pause and replay. Try synchronized line highlighting only if listeners have trouble following the recording. | A reader who cannot sound out Cyrillic can still hear the repeated word, the pause and the change of tone. | Readers can replay the turn across the stanza break. A recording needs a speaker and editing time. Line tracking adds timing work whenever the performance changes. |

**Check.** Ask a listener to locate the return of *жаль* without watching a moving highlight. Compare the spoken English stress in stanza five with the [marked translation](../poems/yesenin-grubym-daetsya-radost/translation.marked.en.md) and [notes on the weak opening beat](../poems/yesenin-grubym-daetsya-radost/stanzas/05/data.yaml#L166).

## 3. The English translation

### Joy is given to the rough

*Sergei Yesenin · Translated by Victor Novikov*

> Joy is given to the rough,\
> Sorrow given to the tender.\
> There is nothing I need,\
> No one I'm sorry for.

This is the opening stanza of the [finished translation](../poems/yesenin-grubym-daetsya-radost/translation.en.txt). On the site, all seven stanzas run uninterrupted. The invitation to consider what works and what doesn’t comes after the last line.

### The verse leads the eye

The balance between languages changes with the reader’s purpose. The opening helps someone decipher the Russian. The translation should be enjoyable as English verse in its own right. [Sidenotes and mobile examples](../research/design/layered-scrolling/sources.md#examples-to-open-during-design)

| What changes | Why | Expected impact |
| --- | --- | --- |
| **Literal English.** Merge Original and Word for word. Pair all 28 Russian lines with their glosses, side by side on wide screens and Russian first with English immediately below on phones. Explain the hyphens once. | The literal word order reveals how the Russian works, but phrases such as “To-the-coarse” can look like awkward finished verse. | Readers can follow every line from the start and distinguish the gloss from the translation. Long lines need enough space to wrap within their pair. |
| **Finished English.** Put the translator’s credit with the English title. Give English the larger type and leading column. Align the quieter Russian by stanza. On phones, let readers reveal the Russian beneath each complete English stanza. | Alternating languages line by line breaks the English rhythm. Equal columns give little guidance about where to start. | All seven English stanzas can be read straight through. Phone readers comparing the languages can open just the stanza they need. |
| **Commentary.** Give verse the strongest type and spacing. Move the rows of feature buttons into optional notes. Place one open note beside its passage when space permits and below it on narrow screens. | A long list of labels interrupts the poem and pushes the next line away from its context. | The page becomes quieter. A visible, descriptive note link must still tell readers what they can explore. |

**Check.** At a phone width of 360 CSS pixels and with enlarged text, follow the longest gloss into the next line, then read the English through the last stanza. Check for separated pairs, clipped words and controls covering the verse. [Literal text](../poems/yesenin-grubym-daetsya-radost/gloss.en.txt) · [Finished translation](../poems/yesenin-grubym-daetsya-radost/translation.en.txt)

## 4. What works and what doesn’t

Begin with a judgment the reader can test against the verse. The English keeps the speaker’s abrupt reversal especially well. It struggles most where two Russian words need to sound alike for their meanings to come together.

### Stanza one into stanza two

> No one I'm sorry for.
>
> Sorry for myself, a little,\
> Sorry for dogs with no home.

“Sorry” carries the denial straight into the confession. “Sorrow” and “sorry” also echo each other, but the English line ends are “tender” and “for.” The reader hears the connection without the snap of the Russian rhyme.

### Stanza five

The boy is *сопли́вый* (*soplívy*, snotty) and *счастли́вый* (*schastlívy*, happy). The two descriptions sound almost like one. “Drippy” and “happy” keep a little of that likeness. The vowel changes, and “dry” and “nose” give up even the loose rhyme of the Russian second and fourth lines.

Here an earlier draft earns its place. **“Runny” and “sunny”** rhyme beautifully. But “sunny” pulls the child into the heat and sunlight of the previous stanza. The final choice gives up the closer rhyme to let the boy be happy on his own terms.

### The closing image

“Plug” keeps the physical absurdity of using a cork on the soul. The English also makes a sound of its own. Listen back to “home,” “hole,” “nose,” “whole,” and “soul.” The echo of “hole” in “whole” prepares the ear for the ending.

### An ending with a point of view

The detailed record follows the examples. It tracks 63 features of the Russian and four additions in English. [English additions](../poems/yesenin-grubym-daetsya-radost/translation.yaml#L56) · [Feature counts and examples](../research/design/layered-scrolling/README.md#how-to-tell-whether-a-design-helps)

| What changes | Why | Expected impact |
| --- | --- | --- |
| **Editorial assessment.** Replace the opening filters of What survived with a short argument under What works and what doesn’t. Give a success, a loss and an English invention equal attention, quoting the relevant lines. | The count of preserved features cannot say how much the opening rhyme mattered. | Readers who open no notes still encounter the translator’s hardest tradeoffs and can form their own judgment. |
| **Detailed ledger.** Follow the argument with the existing filters and a separate list of English additions. Show the Russian evidence, the English result and the reason for each verdict. Derive totals from the poem record. | A word match and a poetic effect answer different questions. The equivalents “dry” and “nose” lose the rhyme of *сух* and *носу*. | A reader can inspect 38 carried, 2 moved, 15 changed and 8 lost features, plus 4 additions. Keeping the additions separate prevents double counting. |

**Check.** Read the conclusion with every note closed. Then filter for losses and find the stanza five rhyme even though both English words have matches. [Rhyme entry](../poems/yesenin-grubym-daetsya-radost/stanzas/05/data.yaml#L174)

### A way to follow words between languages

Why do a man’s pants become “the shirt off his back”? That pairing gives an English-speaking reader a reason to ask what someone would actually say in a bar. [Ugarit alignment study](../research/design/layered-scrolling/papers/ugarit.pdf) · [The choice in stanza three](../poems/yesenin-grubym-daetsya-radost/stanzas/03/data.yaml#L173)

| What changes | Why | Expected impact |
| --- | --- | --- |
| **Paired selection.** In the final assessment, let readers select either side of a comparison by tap or keyboard. Highlight both phrases and open the same note. Offer a jump link if the other phrase is out of view. | The current feature cards can relate two passages, but a reader needs to see exactly which words correspond. | Someone starting from “the shirt off his back” can find *штаны*, its literal meaning and the joke that became less pointed. The English reading stays free of marks. |
| **Precise links.** Reuse existing feature IDs. Where matching by quotation is ambiguous, record the exact occurrences, allowing several words on either side, movement and missing counterparts. Keep a stanza note for features with no word anchor. | Searching for a repeated word can select the wrong occurrence. A rhythm can belong to an entire stanza. | More accurate highlighting requires editorial review of exceptions and a check for stale links when a line changes. Existing poem files still work with the current matching rules. |

**Check.** Try *штаны* in both directions, *Иль* moving to “or not?” and the omitted *уж*. Verify that the missing word gets an explanation and that the display never invents a match. [Current matching logic](../tools/build.py#L125) · [Alignment findings](../research/design/layered-scrolling/README.md#what-the-current-site-already-does)

### How we translated it

This optional note sits after the translation, within the assessment. Explain how the collaborators read the poem, compared a published translation against its features, set priorities for each stanza and tested drafts against them. After each decision they compared both texts side by side, marking beats and following threads. A later stanza could reopen an earlier decision. In stanza two they removed a second “straight” because the Russian says it only once.

Describe the limits of the work alongside the method. The collaborators scanned the rhythm on the page. A reading aloud and an independent reader’s assessment are still outstanding. The dialect evidence for *эфтой* rests on one dictionary entry, and its wider use remains an open question. [Poem history, commentary and dialect sources](../sources.md#the-russian-poem)

### Drafts as evidence

Open the comparison with a question the reader can answer by ear. Why did we give up “runny” and “sunny” for “drippy” and “happy”? [Stanza five drafts](../poems/yesenin-grubym-daetsya-radost/stanzas/05/data.yaml#L215) · [Translatory and other literary precedents](../research/design/layered-scrolling/sources.md#literary-and-editorial-precedents) · [Visualizing Mouvance](../research/design/layered-scrolling/papers/visualizing-mouvance.pdf)

| What changes | Why | Expected impact |
| --- | --- | --- |
| **A choice beside its explanation.** Move Attempts after the translation. In the assessment, show attempts 4 and 5 for the boy’s stanza together with their verdicts. Mark small changes word by word and show extensive rewrites as whole stanzas. | Readers can judge a rejected version once they know what the finished stanza is trying to do. | A reader can hear the stronger rhyme and see why it was rejected without reconstructing the revision history. The editor chooses which drafts make each tradeoff clearest. |
| **The complete record.** Add “See all five attempts” for this stanza and equivalent links for the others. Reuse the chronological drafts, word options, reasons and links to the features each choice served or broke. | Selecting illustrative examples gives the editor considerable influence over the reader’s judgment. | Readers can challenge the selection against all 28 drafts and 22 choices. Generating examples from the record keeps quotations and verdicts in sync. |
| **How we translated it.** Put an optional method note after the finished poem. Explain the collaborators’ roles, how they tested each stanza, why they reopened earlier decisions and which judgments still need an outside ear. | A list of rejected drafts alone leaves the criteria unclear. | Readers can understand how a rule emerged from a particular failure, such as repeating “straight” in stanza two. |

**Check.** From the boy’s stanza, find the rejected rhyme, explain what it added, open the full history and return to the same comparison. [Method and attribution](../sources.md#the-english-translation) · [Stanza two](../poems/yesenin-grubym-daetsya-radost/stanzas/02/stanza.md)

## A durable reading experience

Someone following a link to stanza five should land on a readable passage, even if a script fails. The same principle applies to someone returning by keyboard after consulting a note. [Current site review](../research/design/layered-scrolling/README.md#what-the-current-site-already-does) · [Accessibility and implementation research](../research/design/layered-scrolling/sources.md#technical-checks-on-the-proposed-example)

| What changes | Why | Expected impact |
| --- | --- | --- |
| **Readable HTML.** Extend the Python builder to emit the four sections and native expandable notes from the poem files and edited essay copy. Add highlighting with JavaScript after the page loads. | The current page depends on the data script and JavaScript to display any verse. | The essay works with scripts disabled. Changes to text or commentary require regenerating both the HTML and interactive data from the same sources. |
| **Stable links.** Give sections, stanzas and drafts distinct anchors. Keep the old numeric links working. Record deliberate jumps in browser history and let ordinary scrolling update only the progress display. | The current step changes replace the history entry. A stanza can appear several times in the essay. | Readers can share an exact comparison and use Back to resume reading. Old links need an explicit mapping to the four sections. |
| **Focus and accessibility.** Update the selected passage in place. Keep language tags, visible focus and reduced motion. Give controls accessible names, expose open or closed state and return focus on close. | Rebuilding the page for each selection can strand a keyboard user. A fixed bar can cover the focused line. | Readers can inspect and dismiss a note by touch, keyboard or screen reader. Every interaction needs a check with enlarged text and the navigation bar visible. |
| **Local typography.** Serve Cyrillic and Latin fonts locally with readable fallbacks. | A remote font failure can change line lengths and disrupt parallel verse. | Layout is more predictable offline. The project takes on font files, license notices and coverage checks. |
| **A page per poem.** Share the template, styles and scripts. When a second poem arrives, give it a stable address and an index entry. Read stanza counts and form from the poem’s data. | The current page names one poem and the checker assumes seven stanzas and a three-beat pattern. | The next poem can have a different form. The checker needs to catch missing lines against each poem’s own structure. |

**Check.** Open an old link to Attempts and a new link to a draft. Repeat with JavaScript disabled, block remote fonts and try the keyboard at 200% zoom. Verify the verse, gloss, essay and notes remain readable. [Proposed link mapping](../research/design/layered-scrolling/README.md#navigation-and-preservation) · [Builder](../tools/build.py) · [Checker](../tools/check.py)

## Suggested order of work

1. **Read the essay straight through.** Draft the opening, close reading and assessment around the existing texts. Generate a plain four-section page with the gloss, English-first translation, stable links and basic navigation. Check whether the argument holds with every note closed.
2. **Try three passages with readers.** Use the opening reversal for Sound and Meaning, the pants and shirt for alignment, and the boy for draft comparison. Try them on a phone and by keyboard before extending the interactions to the rest of the poem.
3. **Connect the complete record.** Bring in the remaining features, drafts, choices, additions and method note. Check every example against the source files and repeat the reading with scripts disabled.
4. **Revisit the optional work when its inputs exist.** A recording makes it possible to judge whether synchronized highlighting helps. A second poem gives us a real case for adapting the template and checker. Consider pinned passages only if readers regularly lose sight of the lines under discussion.

## Editorial sources

Use the [reading notes](../poems/yesenin-grubym-daetsya-radost/reading.md) for interpretation, the [poem metadata](../poems/yesenin-grubym-daetsya-radost/poem.yaml) for attribution and form, and the [translation record](../poems/yesenin-grubym-daetsya-radost/path.yaml) for examples, verdicts and drafts. Check historical wording against the [publication and cycle references](../sources.md#the-russian-poem) before expanding the introduction.

## The question that should guide the next discussion

If a reader opens no footnotes, can they still explain why the first stanza break matters and hear what the translator did with it? That is the standard for deciding what belongs in the essay. [Design research](../research/design/layered-scrolling/README.md) · [Original report](../research/design/layered-scrolling/original.md) · [Sources and acknowledgments](../sources.md)
