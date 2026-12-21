# Explore

Searches for a composition before one gets chosen. Runs inside `flow/spec.md`, after the screen brief is written and before the wireframe is drawn, on every task that reached spec.

The first layout that comes to mind is the most familiar one, which is a fact about what has been seen most often and says nothing about this screen. A step that draws it and then checks it against the rules has reviewed one answer, however carefully. This step exists so that the choice is made between answers.

Two jobs happen here and they are kept apart on purpose. Generating wants room: a candidate written with the whole checklist open is filtered before it is finished, and what survives that is the layout every rule was written while looking at. Judging wants rigour: once the candidates exist, they are held to everything. So the rules stay closed while candidates are written and open once all of them exist.

Variation is not exploration. Spacing, radius, type size, wording, colour and the size of a component can all change while the screen stays the same screen. A new candidate changes where things sit relative to each other, or how the person operates them.

## 1. Name the default

Before any candidate, write one line describing the layout this screen would get if nobody thought about it: the regions, top to bottom, and where the action lands. Be literal about it.

When the task is a flow rather than one screen, a first run above all, the default is the sequence its category ships, and it gets the same line. For a consumer subscription that sequence is well worn: a character welcomes, questions arrive one per screen, a loading screen names the plan being built, a projection and some proof follow, the paywall carries a trial timeline, a streak closes. The flow's candidates then differ in the relations of the flow, not of a screen: the medium the questions are asked through (a form, a conversation, a round of play, the camera, the product's own surface), where the first action happens and what the person makes in it, where the offer sits, and how the end is marked. Two flows that only reorder the same steps, or reskin them, are one candidate.

```text
Default: top bar, a row of filter chips, equal cards in one column, a full-width button pinned low.
```

When the user supplied an arrangement, a mockup, a sketch, a screen from another app they want this one to follow, that arrangement is the conventional candidate, written off the reference and not from memory. The other two lenses still run, since the user may not have seen the alternatives, but the supplied one is what they asked for: a different winner is a departure `flow/spec.md` puts in front of them beside the reference, and `comp-distinct` is never the reason to leave it.

A reference that is a whole flow, or an app the user names without attaching it ("the way Duolingo does it"), is inventoried before any candidate is written: every step in order, and on each step the character and what it says, the motion, the sound, the proof shown, the offer, the permission asked and the question asked. A named app is looked up, through its store screenshots, a screen recording or a published teardown; where none can be reached, say so to the user rather than writing the flow from memory, because the remembered version is the cleaned-up one, and what gets cleaned up is precisely what made it work. The conventional candidate keeps every item on that inventory. Dropping one is a departure like any other, listed for the user with its reason, whether the item is a celebration, a proof panel, a mascot's line or an offer.

That line is not a candidate yet. It is the thing the other candidates are measured against, and writing it down is what stops it from arriving later under a different name. It may still win in step 5, as the conventional candidate, with a reason. What it may not do is win because nothing else was on the table, or be the first thing written: when the candidates are written one after another, the spatial and the contextual ones come first and the conventional one last, so that the familiar layout is never the text the other two are written under.

## 2. Read the context

Take the `context` block and the `user_goal` from the brief, and say in one line what they demand of the layout. A person standing, one hand busy, glancing for a few seconds, wants one large thing and an action under the thumb. A person seated, both hands free, working through a long session, can take density and a second level. A screen opened forty times a day wants its answer visible before any touch, and a screen opened once a year wants to explain itself.

This line is input to every candidate. A candidate that ignores it is not unusual, it is unfinished.

## Research, before any candidate

Runs between steps 2 and 3 for a screen or a flow whose category is well known: a first run, a paywall, an empty state, a checkout, a settings screen, a permission ask, a review prompt. A category that many products have solved in public has an answer on the web that is better than the one remembered, and what is remembered is the cleaned-up version. A screen with no such category (the one odd screen of a product) skips this section and says so in one line.

The cards in `references/premium-paywall.md`, `references/premium-onboarding.md`, `references/premium-home.md`, `references/premium-store-screenshots.md` and `references/premium-app-icon.md` come first, the one file that matches the screen. Read three cards, name the mechanism each one uses, and let those three be what the conventional candidate starts from. A card is read for its mechanism and never copied for its layout, so the conventional candidate that is a card redrawn has not used the card. The rules in `heuristics/premium-patterns.md` are read here too, as what a conventional candidate of this kind can do to be wanted, and they are not applied to the spatial and contextual candidates before those are written.

Where a library of real app screens is connected as a tool, start there: open the screens and flows of several leading products for this job, the images and not only their listings. It shows what they do and not why, and a product's revenue is no proof that one of its screens works.

Search the web for how the leading products in the category do it, and for what the teardowns, case studies and published data say about what works. Read the pages and not only the result snippets.

<If agent="claude">
Search with WebSearch and read each page with WebFetch, loading them first when they are deferred. Screenshots a page shows are opened with Read once saved, so the arrangement is seen rather than described.
</If>

<If agent="codex">
Search with the web search tool, then generate reference images with the built-in image generation: a few screens for this job drawn from the brief and from what the search found, different enough in arrangement to compare. Save them outside `.trunative/screens/`. A generated image is a picture of an idea and never a source: the `Research` line cites none of them as evidence, and no part of one ships. It informs the conventional candidate, the way the findings do.
</If>

Then sort what was found by who wrote it:

- **Primary**: the company's own writing or data about its own product, an engineering post, a conference talk, a published experiment, the platform's documentation.
- **Secondary**: a vendor's blog, a teardown by someone who sells to the category, a roundup, a newsletter. These describe what a product does and are weaker on why it works.

A figure is used only with its source named beside it. A percentage or a lift that arrives without one is dropped, however often it has been repeated. The figures inside `heuristics/premium-patterns.md` say how common or how effective a pattern is, and they never go in the `Research` line.

Write the `Research` line of step 6: what was found, which source is primary and which is secondary, what was borrowed and what was deliberately left. Borrowed means a relation, a step or a mechanism, never a sentence or a drawing. The findings go to the conventional candidate first, since they describe what the category already does, and the spatial and contextual candidates are still written from the brief alone, with the findings as what they have to depart from or improve on.

When no web tool exists, the line says `none` and why, and the candidates are written from the category's own patterns in `references/` (`references/paywall-anatomy.md`, `references/design-grammars.md`, `references/wireframe-frame.md`). Never write a Research line that claims a search that did not run.

## 3. Generate three candidates, each from the brief alone

Each candidate is written through one lens. The lenses are what makes the three differ in kind instead of in degree:

- **Conventional.** The strongest established mobile pattern for this job, done properly. This is where the default from step 1 belongs when it deserves to compete.
- **Spatial.** The screen solved through position, proportion and proximity instead of through containers. What would normally sit in a card gets its grouping from space, and what would normally stack gets a different relation: beside, over, anchored, pulled out of the scroll.
- **Contextual.** The screen built around the moment in step 2, even when the result is unusual. Start from what the person is doing with their body and attention, and let the components follow.

The three are allowed different amounts of distance from the default, and the amounts are the point. The conventional candidate may be the default done well. The spatial candidate has to change the structure: what dominates, how things are grouped, what contains them. The contextual candidate has to change the interaction model, meaning what the hand does to get the job done: a tap where there was a form, a glance where there was a tap, a hold, a drag, a single control that replaces a screen of them. A third candidate operated exactly like the first has not used its lens.

`references/design-grammars.md` holds the spatial relations a candidate can be built from, the shape list in `references/wireframe-frame.md` holds compositions that already have names, and `references/paywall-anatomy.md` holds the named compositions of a screen that sells. All three are prompts. A candidate that fits none of them is drawn anyway and given a name of its own, in two words, the way `hero-split` or `canvas-overlay` were: a name is what lets the next screen refer to it.

A candidate is five lines and no drawing:

```text
Candidate B, spatial: "departure board"
Dominant     the next departure, as a single large figure
Order        figure, the platform beside it, later departures as a quiet strip below
Action       "Set alert", attached to the figure it acts on
Grouping     by proximity, no cards
Operates     one tap on the figure, horizontal swipe through later departures
```

Write each one from the brief, not from the previous candidate. A candidate written with another one in view comes out as a revision of it.

<If agent="claude">
When the task is one screen or one flow and the Agent tool is available, spawn three sub-agents in one message, one per lens. Each receives the brief, the context line from step 2, the lens, and the reference files named above that fit the screen, and nothing else: not the default line, not the other lenses, not the heuristics. The conventional one also gets the Research line and the three cards chosen in the research step. Each returns its five lines.

Write them yourself, one at a time, when no Agent tool is available (you are already a sub-agent, or the harness has none), or when the work is a batch of screens where three sub-agents per screen would cost more than the screens themselves. Re-read the brief before each candidate and never quote, compare against or refer to a candidate already written. Either path is legitimate; the one taken goes in the `Path` line of step 6.
</If>

<If agent="codex,antigravity,opencode,other">
When the task is one screen or one flow and this harness can spawn sub-agents, spawn one per lens. Each gets the brief, the context line, the lens and the reference files named above that fit the screen, and nothing else. The conventional one also gets the Research line and the three cards chosen in the research step. When it cannot, or when the work is a batch of screens where three sub-agents per screen would cost more than the screens themselves, write the candidates one at a time, re-reading the brief before each and never quoting, comparing against or referring to a candidate already written. The comparison happens in step 4, and doing it earlier is how three candidates become one. The path taken goes in the `Path` line of step 6.
</If>

Heuristics stay closed during this step. The one constraint a candidate carries while it is being written is the brief: the hierarchy line, the primary action, the six states and the context.

## 4. Measure the distance

Two candidates are different when the relations inside them differ, and these are the nine relations:

1. the dominant element
2. the reading direction
3. how content is grouped
4. where the primary action sits
5. how the screen relates to navigation
6. the container strategy: cards, plain rows, full-bleed, none
7. the scroll strategy: one axis, a pinned region, paged, none
8. information density
9. the interaction model: what the person does with their hand to get the job done

Compare every pair and count the relations that differ. Write the three counts.

```text
Candidates         3
Default named      yes
A against B        5   dominant, grouping, action, containers, interaction
A against C        4   dominant, action, scroll, density
B against C        3   reading direction, scroll, interaction
Action placement   A pinned low, B attached to its object, C the whole figure
Context fit        A medium, B high, C high
Project so far     two approved screens are stacks, none is built on a figure
```

This is a gate and it is mechanical. Until the table shows three candidates and every pair at three or more, the step does not move on to judging.

A pair under three is one hypothesis written twice. Drop the weaker of the two and generate a replacement through the same lens, from the brief. Do not repair a candidate by nudging it until the count passes: a candidate edited toward a number differs on paper and not on the screen.

The count is a floor and nothing more. It says the candidates are far enough apart to be worth comparing. It does not say any of them is good.

## 5. Judge, then choose

Now open the rules. Every base file, and the extra files in the brief's `scope`. Each candidate is read against them, and against these questions, in this order:

1. Which one makes the job in `user_goal` obvious soonest?
2. Which one costs the fewest touches and the least reach for the primary action?
3. Which one fits the context line from step 2?
4. Which one carries the hierarchy line from the brief without flattening it?
5. On which one does every region say what is behind it before it is touched? A person follows a label, a shape or a preview toward what they want, and a region that gives none of those gets skipped or opened by mistake.
6. Which one has the least structure doing no work?
7. Which one could only belong to this product? That is `comp-distinct`.

Then look at what the project already has: `.trunative/screens/*.wireframe.html`. A composition that has already won twice in this project needs a reason to win a third time, which is `comp-repeat`. Screens of one product should be recognisably related and should not be the same screen with different content.

Compare them as pictures when the screen is being decided on its own. Draw the candidates as rough frames side by side in one page, using the canvas in `references/wireframe-frame.md`, one `.shot` per candidate labelled A, B and C, and render it the way `flow/spec.md` renders a wireframe. Rough means blocks and real words, a few minutes each: what is being compared is where the weight sits on the first screenful, and five lines of text hide that as well as code does. The page is scratch, so write it outside `.trunative/screens/` and do not keep it.

Judge on the lines instead when the harness cannot show an image, or when the work is a batch of screens, several screens or several one-screen apps decided in one pass, and the rendered wireframe of the winner will be looked at anyway. Lines are enough to compare structure as long as each candidate's `Dominant` and `Action` are concrete; what they cannot show is weight, so the winner's wireframe is where weight gets checked, and a winner whose render contradicts its lines goes back to this step. Say which was used in the `Path` line.

A candidate that breaks a rule is not dropped for that alone. Ask whether the break is in the composition or in a detail: a primary action out of reach is the composition, and a row that would need a taller hit area is a detail build settles.

For a first run, a paywall, a home, the store images or the app icon, the chosen candidate also gets two visual directions: colour, type and imagery, a line or two each, different enough that the owner can tell them apart. Both are drawn in the colour preview of `flow/spec.md`, and compared as images beside captures of three products from the cards of the matching file under `references/`, found the way the premium pass of `flow/review.md` finds them. The direction that goes forward is written in the `Chosen` line.

Novelty is never the criterion. The candidates were pushed apart so that the choice would be real, and the one that wins is the one that serves the person best, which is sometimes the conventional one. When it is, write why the other two lost. Convergence on the familiar is what owes the explanation, because it is the outcome that happens by itself.

## 6. Hand back

Write it into the response, and at the top of the wireframe inside an `<!-- explore ... -->` comment, one key per line with the value after two spaces or more, never into the brief. The comment is what `npx trunative spec` reads: without it, a skipped explore step looks exactly like one that ran.

```text
Default      top bar, filter chips, equal cards, pinned button
Context      standing on a platform, one hand, a glance every minute or so
Research     transit apps lead with the next departure; primary: the operator's own app-redesign post; secondary: two teardown pages; borrowed the single large figure, left the map
Candidates   A "timetable" (conventional), B "departure board" (spatial), C "countdown" (contextual)
Distance     A/B 5, A/C 4, B/C 3
Default used no, it competed as A and lost
Chosen       B, because the next departure is the whole job and A buries it in a list
Lost         A reads as a schedule to study, C hides later departures behind a gesture
Path         sub-agents, compared as pictures
```

`Default`, `Context`, `Candidates`, `Distance`, `Chosen` and `Lost` are required, and `Distance` counts all three pairs as `A/B`, `A/C` and `B/C`. `Research` is required in practice for a well known category and optional in the record, so a record without it still passes; when it is there it names at least one source after `primary:` or `secondary:`, or starts with `none` and gives the reason (`none, no web tool`, `none, no category`). `Preview` is required for a first run, a paywall, a home, the store images and the app icon, and names the colour preview that was rendered and the two visual directions compared in it (`Preview     preview-a.png against preview-b.png, warm and illustrated against dark and photographic`); `npx trunative spec` fails a brief of that kind whose record has none. `Path` says how the candidates were written, by sub-agents or sequentially, and how they were compared, as pictures or as lines, with the reason when it is not the first of each: a batch, no sub-agent tool, no image. The gate in `flow/spec.md` adds a `Gate` line under them once it has been asked or skipped.

Then return to `flow/spec.md` and draw the chosen candidate. The hierarchy in the brief is updated when the winner reordered it, since the brief is the contract and this step is allowed to change its mind.
