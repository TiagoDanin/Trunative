# Spec

Settles what is on the screen before anything draws it. Runs between init and build, whenever the task establishes or changes structure.

Structure is four things: hierarchy, actions, states, navigation. A new screen, a new component with state of its own, or a new flow settles all four at once, so it always comes through here: nothing is being changed because everything is being decided, and that is the maximum case rather than an exemption. An existing screen comes through when the task moves any of the four.

The step ends with a composition chosen between alternatives, a wireframe rendered and looked at, and the gate in section 4 either asked or skipped on one of the grounds written there. A spec step that wrote a brief and went on to code did not run.

```text
"Build the login screen."             spec, new screen
"Add a settings screen to the app."   spec, new screen
"Move People above Recently Viewed."  spec
"Add Google sign-in."                 spec
"This screen has no empty state."     spec
"Send the row to a detail screen."    spec
"Show a rewarded ad after a loss."    spec
"Ask for a rating after a while."     spec

"Make the button blue."               build
"Four more points of padding."        build
"The transition is too slow."         build
"Rename the view model."              build
```

A task does not have to sound like design to move structure. Wiring an ads SDK, an analytics event that triggers a rating prompt, a notification, a permission request, a paywall variant or a consent form each puts something in front of the person: a new action, a new state, a modal over the flow, a new way in. Judge it by what the person will see, never by which layer of the code the task lives in.

Write the verdict in one line before anything else, naming which of the four the task touches or naming that it touches none. A verdict nobody wrote is a step nobody ran, and it fails in one direction only: writing code is the attractor, so the unwritten answer is always "straight to build".

The distinction is the whole economy of this step. A brief demanded for every cosmetic edit is ceremony people route around, and a brief skipped on a structural edit is a decision that dies with the session.

## 1. The screen brief

One file per screen, at `.trunative/screens/<name>.md`. It is the fourth brief: `PRODUCT.md` is the product, `DESIGN.md` is the identity, `STACK.md` is the codebase, and this is one screen.

A reference the person points at while the task runs, a link to another app, a board, a screenshot, is opened and read before the brief is written, and the hand-off says what was taken from each and what was left. Drawing from what such apps usually do is a different act from reading the two the person named, and the person can tell which one happened.

### Frontmatter

```yaml
---
target: lib/screens/memories_screen.dart
user_goal: find the trip from last spring again without remembering what it was called
context:
  environment: at home, often beside someone they are showing it to
  posture: seated
  hands: one, the other holds nothing in particular
  attention: full
  session_length: a few minutes
  frequency: a few times a month
  interruption: rare
  urgency: none
primary_action: "Explore Memories"
states:
  loading: skeleton cards in the rail, same row height as the real ones
  empty: no memories yet, offers creating the first
  error: retry without losing the active filter
  offline: cached memories, carrying their age
  partial: n/a, the rail loads whole or fails
  permission: n/a, nothing here is behind a grant
scope:
  open: [lists, navigation, media, scrolling, offline]
  closed:
    forms: there is no input field, the filter is a chip
    search: filtering by person is not a text query
  auto_excluded: [chat, maps, camera, payments, ads]
---
```

Six fields. Nothing joins them without a consumer already reading it.

**`target`** is the file that implements the screen, relative to the project root. It is what links the brief to everything else: `flow/review.md` computes its archive slug from that path, and `npx trunative detect` reads it. There is no `id` field, because the target is the identity and the filename is a convenience. Before the code exists it is the path build will write, and build points it at the real file when that turns out different.

A screen that ships in variants, for a test between arrangements or per audience, gets one brief per variant, each with its own target and its own wireframe. One brief holding three hierarchies has no single structure to compare the code against.

**`user_goal`** is what the person is trying to get done, in their terms and not the screen's. "Show today's departures" is what the screen does. "Know whether to run for this train or wait for the next" is the goal, and it produces a different screen: the first is a list and the second is one figure and a verdict. Write it as the person would say it, including the constraint they are under, because the constraint is usually what decides the layout.

**`context`** is the moment of use, in eight fixed keys: `environment`, `posture`, `hands`, `attention`, `session_length`, `frequency`, `interruption`, `urgency`. Plain words, no numbers with units. Take it from `PRODUCT.md` where that file says it and from the task where it does not, and write `unknown` for a key nobody knows, which is an honest answer and a different one from leaving it out. `flow/explore.md` reads this block before it writes a candidate, and `comp-context` grades the screen against it. The keys are fixed for the same reason the state keys are: a free list leaves out the one that would have argued with the layout already in mind.

**`primary_action`** is the label the user reads, in quotes, not an identifier. `button-label`, `copy-first-word` and `copy-case` all judge the visible string, and the comparison against the code only works on the string. One by default, which is what `button-one-primary` protects. The other forms, and nothing else:

- a choice between two outcomes of equal weight names both labels, each in its own quotes, joined by `or`, and owes the reason that rule asks for;
- a primary that changes with the state of the thing, one label while it runs and another while it is stopped, takes the form `"Start" then "Stop"`, and the States section of the body says which state shows which;
- a label that carries a live value writes the value as a named slot in braces, `"Pay {total} with Pix"`, `"Delete {count}"`, so the brief names the words and the code supplies the number;
- a primary that only exists under a condition, a selection, a state, a value the person picked, a measurement crossing a threshold, writes the label followed by `when` and the condition, `"Split" when a clip is selected`, `"Try again" when offline`, `"Save point" when accuracy is under 10 m`. The rest of the time it is `none`, or what the slot shows instead, a countdown, a disabled send, which the body says;
- a screen whose job is done by a gesture rather than a control, a feed advanced by a swipe, a map moved by a drag, writes `gesture:` and the gesture with its result, `gesture: swipe up for the next video`, and owes the visible route to the same result that `a11y-gesture` asks for;
- a screen with no primary action, one that is read, or whose rows each lead somewhere, writes `none` followed by the reason, the way a state writes `n/a`.

The forms combine with `otherwise`: `"Join the live" when a followed live is ending, otherwise gesture: swipe up for the next video`.

`or`, `then`, `when`, `otherwise`, `gesture:` and `none` are keywords and stay in English whatever language the brief is written in, the way the frontmatter keys do; the labels and the conditions are in the product's language.

A label is the words on the control, a few of them. A sentence in quotes explaining where the action lives is a note about the screen, and it belongs in the body under Primary action.

**`states`** carries the six keys `state-set` names, always all six: `loading`, `empty`, `error`, `offline`, `partial`, `permission`. Each value is one line saying what the screen shows, or `n/a` followed by the reason. A missing key, an empty value, or an `n/a` with no reason is a defect in the brief.

The keys are fixed because a free list is a loophole. A screen that picks its own five states declares five, ships five and reads as complete, while the rule asks for six. Fixed keys make the absence something somebody had to write down and sign.

A screen driving a camera, a microphone, location, a motion sensor or a radio owes the five further states in `sense-states` on top of these, in the body.

**`scope`** names files from the Extra table in `SKILL.md`, by the stem or by the rule prefix beside it, whichever the row put in front of you: `localization` and `l10n` are the same row. Never a rule id, and never a file from the Base table, such as `states` or `layout`: base files are opened on every screen, so declaring one says nothing. `open` is what build reads and what `npx trunative rubric --only` takes. `closed` carries the rows a reader would expect to be open, each with the sentence `SKILL.md` requires. Not the whole table: the near misses, which are the only ones anybody argues about later. `auto_excluded` is optional and carries stems alone, for the rows the screen plainly has nothing of. It owes no sentence, and it is there for the reviewer who wants to see that a row was looked at and not forgotten. A row in neither list is simply excluded. When in doubt whether a row is a near miss, it is one, and it goes under `closed` with its sentence.

Scope is a fact about the screen as it is now, not as it was on the day of the brief. A change that adds a capability the brief excluded reopens that row in the same change: an ads SDK reached from the screen reopens `ads`, a scheduled or pushed message reopens `notifications`, a rating prompt reopens `feedback`, a purchase reopens `payments`, a camera, a map or a second shipped locale reopens its own row. The row moves to `open`, the change is reviewed against it, and a row left in `closed` or `auto_excluded` while its capability sits in the target is a brief that lies. `npx trunative spec` reports a target that imports a capability its brief excluded.

### Body

In this order, and nothing else:

1. **Purpose.** One sentence, the job the screen does for the goal in `user_goal`, from `PRODUCT.md`. Then the screen that does this job today, or `none`: a job that already has a screen makes this brief a state of that screen, a change to it or its replacement, and says which, because two screens left with one job is a structure nobody chose. Then one line on what this product does here that its neighbours in the category do not, which is where `comp-distinct` starts.
2. **Hierarchy.** What wins the screen, in one line, before anything is listed: the one thing a reader lands on, and what every other region is subordinate to. Then the order, numbered, top to bottom. Written without that line it comes out as an inventory of the request's own clauses, which is what this step produces whenever nobody composes anything: each clause becomes a region, the regions stack in the order the clauses were written, and the screen is a transcript of what was asked for rather than an answer to it.
3. **Components.** What is on the screen, named as the thing it is.
4. **Primary action.** The action and where the thumb reaches it.
5. **Interactions.** One line per gesture, as target then result. When the colour preview of section 3 runs, the motion beats the wireframe cannot show follow as a list, one per line, each naming what moves and what the movement says: what flips, flies, pulses or vibrates, and what action of the product it answers. Words only, no durations.
6. **Navigation.** Where this screen leads and how it is reached, when either changed. When the person gives a sequence of screens, every one is named in the Navigation line of its neighbours the turn the order is given, the ones not drawn yet included, so a screen that was listed and not reached is still on disk after the context that held the list is gone.
7. **States.** A subsection per state that needs more than its frontmatter line.

### The ceiling

Two tests, and the brief fails on either:

- If every line of this screen's code were deleted, could the intent and the structure be rebuilt from this file?
- Does the file contain a number with a unit? Padding, radius, font size, width, a hex colour and a shadow belong in `DESIGN.md`. A brief that starts carrying them is a layout format wearing a brief's name.

### A rule about a kind of screen

What the person says about a kind of screen, "a timed screen has no controls", "a form never scrolls", "a confirmation never offers a second action", holds for every screen of that kind and not for the one on the table. It is written into `PRODUCT.md` the turn it is said, and each brief of that kind reads it, with the line it constrains (`primary_action: none` and the reason, a state, an interaction) written to match. A rule kept only in the conversation is a rule the person says again for each screen, and a screen that breaks it a second time shows the first was never recorded.

## 2. A screen that already exists

Nobody reconstructs a codebase by hand. When a screen has no brief and a structural change arrives, derive the brief from the implementation first, the same way init derives the project briefs from the code, then make the change against it.

Derive what the code shows and nothing more. A state the code does not implement is not written as implemented: it is the `n/a` that has no reason, which is exactly the finding that sends the screen back to build.

This section is for code that existed before the task. A screen written in this session gets its brief before its code, and a brief written afterwards to complete the record is not a spec step: it recorded what was built, and nobody chose it.

A redesign of an existing screen starts with an inventory of what it does today, read from the code and, where it runs, from the screen: every action, every figure shown, every state, every way in and every way out. The inventory goes into the brief (Components, Interactions, Navigation and States), so each candidate is written against it. An item the new composition moves stays listed where it now lives. An item it drops is a removal, named to the person with its reason and asked at the gate. A feature that disappears because the new drawing had no room for it was never decided by anyone, and the person who used it finds out after the release.

`npx trunative spec --coverage` lists the screen files in the project that no brief targets, so a screen without one is found before a structural change lands on it rather than after.

A brief also goes stale from the other side, when a fix lands on its screen and moves hierarchy, actions, states or navigation without touching the brief. The fix updates the brief in the same change. `npx trunative spec` reports a target that changed after its brief did, which is a question to answer, not a defect by itself: a change that moved none of the four leaves the brief as it was, and says so.

## 3. The wireframe

The brief preserves the decision. It does not let anyone see it. A hierarchy list reads in thirty seconds and hides what an image gives away at once: the primary action stranded in an empty frame, the last row of content under the pinned bar, a hero eating a third of the height, a density that does not fit. `flow/review.md` says the same thing when it refuses to close a screen on source evidence alone.

So the brief gets rendered before it gets approved, and the rendering is a page the agent writes.

Before it is a page, it needs a shape. Handed a hierarchy and a primary action and nothing else, an agent reaches for the same shape every time: a bar over a stack of equal-height cards, because that shape is the most common answer to almost every screen it has ever read. Landing there is not wrong by itself; landing there because it was the only shape considered is what the rest of this section stops.

Run `flow/explore.md` now. For a category many products have solved (a first run, a paywall, an empty state, a checkout, settings, a permission ask, a review prompt) it starts by researching on the web how the leading products do it and writing a `Research` line: what was found, which source is primary and which is a vendor blog or a teardown, what was borrowed and what was left. A figure without a named source is not used, and when no web tool exists the line says so. It then names the default, writes three candidates through three lenses with each one written from the brief alone, measures how far apart they are, and only then opens the rules and picks one. It hands back a composition and the reason it won. Only then draw it.

The shapes in `references/wireframe-frame.md` and the relations in `references/design-grammars.md` are prompts for that step, never templates: when neither holds the composition this screen needs, the candidate is invented and named.

Write `.trunative/screens/<name>.wireframe.html` from the brief. The frame, the greyscale palette, the placeholder conventions and the shape vocabulary are in `references/wireframe-frame.md`, which holds the canvas and the drawing conventions to copy, so two screens come out in the same drawing. The canvas is copied. The composition inside it is never copied, from that file or from another screen. A component that two screens both show is the other case: it is drawn once, from the first screen's drawing, and reused unchanged apart from scale, because a second drawing of the same thing reads as a different thing.

- A wireframe keeps open what has not been decided. It says what dominates, what sits beside what, where the action is and what scrolls, and it stops there: no component styling, no final radius, no production height on a button. The question it answers is "what is the composition", never "what will the component look like". A frame that reads as the finished app with the colour removed has settled a dozen things nobody was asked about, and it draws an approval of all of them.
- Proportions are approximate and are allowed to be uneven. A block can be much larger than its neighbours, sit off the column, overlap a ground, or take a form no stock component has. Drawing only what a component library already contains is how every screen becomes the same one.
- Greyscale, outlines, placeholders, a cross for an image, one system typeface, hierarchy by size.
- Never a brand colour, a gradient, a shadow, a real photograph, an icon set, or any token from `DESIGN.md`. The wireframe settles structure, and a wireframe carrying identity collects an approval nobody asked for.
- HTML even when the project ships Flutter, Compose or SwiftUI. Writing the wireframe in the project's stack is writing the screen twice, which is the cost this step exists to avoid.
- A wireframe draws one screen. Where it leads is the brief's Navigation line and, at most, a label beside the frame. The next screen drawn inside it is a second screen riding on the first one's approval, unless the task asked for the hand-over itself.
- The default state always. One more frame per state whose composition is genuinely different, which in practice is the empty one. Never all six: six frames cost more than the screen.
- An interaction that can end two ways, right or wrong, accepted or refused, gets one frame per ending, drawn beside the default. The wrong ending says why it was wrong and what happens next, and in a first run it costs nothing real (`learn-both-ends`, `onboard-forgive`). A wireframe with only the happy ending has left the other half of the interaction to be invented in code. These frames are outcomes of one interaction and do not count against the six states.
- A screen that rotates, or whose job is watched from a distance on a phone set down sideways, gets a landscape frame beside the portrait one. Its composition is its own decision, not the portrait one stretched, and a screen that only ever got a portrait frame has a landscape layout nobody chose.
- The file opens with the explore record, the lines `flow/explore.md` hands back, inside an `<!-- explore ... -->` comment. It is what lets anyone, and `npx trunative spec`, see that the composition was chosen between candidates.

Then render it and look at it yourself, before anyone else does:

```sh
chrome --headless --window-size=393,852 --screenshot=wireframe.png .trunative/screens/<name>.wireframe.html
```

<If agent="claude">
Open the PNG with the Read tool and read it as a picture. That pass is the cheap half of this step: the collisions `flow/review.md` can only catch on a device show up here for the price of one HTML file.
</If>

<If agent="codex,antigravity,opencode,other">
Open the PNG however this harness shows an image, and read it as a picture. That pass is the cheap half of this step: the collisions `flow/review.md` can only catch on a device show up here for the price of one HTML file. When the harness cannot show you an image at all, say so in the hand-off and leave the judgement to the user rather than claiming the frame was checked.
</If>

What the wireframe settles: the first screenful (`layout-fold`), content colliding with fixed chrome (`layout-chrome`), grouping and density (`layout-grouping`), reach for the primary action (`touch-reach`), whether the real words fit (`copy-budget`), and whether they are words the person would say (`copy-jargon`).

What it does not settle, and does not try: contrast, the dark appearance, text at the accessibility steps, measured hit areas, the screen reader, motion. Those are the nine always in scope, they are answered on a device in `flow/review.md`, and they are why the gate below approves structure rather than a finished screen.

The wireframe is scaffolding, not a second contract. After approval nothing reads its drawing: review does not open it, drift does not consult it, and no check compares it with the code. The one part read later is the explore record at its top, which `npx trunative spec` checks and whose `Gate` line `flow/build.md` reads. It stays in the repository as the record of what was approved, and a later structural change rewrites it from the brief instead of patching it. One contract, brief against code, and no second surface to diverge.

### The colour preview

Required for a first run, a paywall, a home, the store images and the app icon, because colour, type, imagery and motion are what make those feel premium and a greyscale frame hides all four. For anything else it is optional, and used when the character of the flow is the risk: the screens of a game, anything where "could this belong to any app" is the question. The explore record carries a `Preview` line for the required kinds, naming the file that was rendered and the two directions it compared. A greyscale frame settles structure and hides identity on purpose, so an owner who is deciding whether the thing feels like their product has nothing to decide on. The owner approves or rejects what they can see.

After the structural wireframe is drawn and looked at:

1. Render a colour preview of the same composition from what the project owns: the tokens in `DESIGN.md`, its real typefaces, and any art it has or generates (a character, an illustration, an object from the product). Write it as a scratch file outside `.trunative/screens/` and do not keep it. It is the same composition as the wireframe, never a new one.
2. Write the motion beats into the Interactions section of the brief, as the list described there.
3. Put the wireframe and the preview in front of the owner. Open the files on their screen when the harness can, and send the images to wherever they read when it cannot or when they are away from the machine. A preview nobody looked at is not a preview.
4. Wait for the approval before build. The gate in section 4 is asked, not skipped, whenever a preview was made.

The greyscale wireframe stays the record. The preview is scratch, and nothing reads it after the approval, for the reason the wireframe is not a second contract either: a second surface to diverge from the code. What the owner approved in it goes into `DESIGN.md` when it is an identity decision, and into the brief when it is a beat.

## 4. The gate

Run the checker first:

```sh
npx trunative spec .trunative/screens/<name>.md
```

It reads the six fields, the context and state keys, the scope, the ceiling, the wireframe's greyscale and the explore record. A finding is fixed before the gate, the same way a pair under the floor stops explore: a brief that fails its own checker is not a structure anyone should approve.

Then show the frame and five lines, per screen:

```text
Memories

Goal           find the trip from last spring again without its name
Hierarchy      title, filters, recent memories, people, navigation
Primary        "Explore Memories", bottom third
States         loading, empty, error, offline; partial and permission n/a
Scope          lists, navigation, media, scrolling, offline

Approve?
```

The approval is about hierarchy, actions, states and navigation. It is not about colour, typeface, spacing or polish, and an answer about those goes to `DESIGN.md` rather than into the brief.

- One screen per question. Several screens approved in one answer are approved as a batch, and the one that needed a second look went through with the rest.
- Rejecting is always an option, beside approving, and so is asking for a different candidate. A question whose only answers are two kinds of yes is not a gate.
- The question is about the structure. A question about an implementation cost, a data source or a library, asked in its place, leaves the structure unapproved however it is answered.
- When the user supplied a reference, the frame is shown beside it and every place the structure departs from it is listed, each with the reason. A departure described in a sentence under a greyscale frame is one the user cannot see, and it comes back after the build.

Never grant it yourself. Writing the brief, drawing the frame and deciding it looks right is this step doing its own homework, not the gate: the gate is the one part of the step the user sees, and a step reporting "approved" with no question asked has claimed something that did not happen.

Ask when the structure is a real decision, meaning any of these holds:

- the winner of `flow/explore.md` is not the arrangement the request described or an ordinary reader of it would expect;
- the screen changes what the product does: a new destination, a changed navigation model, a job moved from one screen to another;
- an interaction is irreversible or costs money, and the structure decides how easy it is to reach;
- the new structure contradicts one the user already approved;
- a redesign removes something the screen does today, shown as before beside after with each removal listed;
- the structure departs from a reference the user supplied and `PRODUCT.md` or `DESIGN.md` records, in any of the things that reference was recorded as deciding;
- the change replaces something the person already knows the product by: the launcher icon, the launch surface, the display name under the icon, or anything `DESIGN.md` names as signature;
- a colour preview was made, since it exists to put the structure and its character in front of the owner;
- it is the first structural task of the session, so the user sees once how this step draws.

A removal, a departure from a reference and a replaced identity element are never skipped on the ground that the request implied them. A departure from a reference is shown as the frame beside the reference, and a replaced icon, launch surface, name or signature element as the current one beside the proposed one. Neither ships on an approval the agent gave itself, and a request that only said "improve" or "polish" did not approve a new icon.

Proceed without asking when none of them holds: the request already fixed the hierarchy, the actions and the navigation, and the chosen composition is what it asked for. The brief is still written, the candidates still compared and the frame still drawn and looked at. Say in the hand-off that the gate was skipped and on what ground, show the frame and the five lines anyway, and carry on to build. That is a report and not an approval, and the user can stop it there. A loop of build, ask, wait on every component is a gate people learn to click through, which protects nothing.

When the harness cannot show the user a picture, say so and put the five lines in front of them anyway. A gate answered on the text alone is weaker than one answered on the frame, and it is still the user answering.

Write the outcome into the explore record at the top of the wireframe, as one more line under the ones `flow/explore.md` wrote:

```text
Gate         approved by the user, 2026-10-18
Gate         skipped, the request fixed hierarchy, actions and navigation
```

The turn a candidate is chosen, the choice goes into the brief and the explore record, before the next screen starts. A wireframe edited to the winner while the brief still describes the candidates that lost leaves the decision in the scaffolding, which nothing reads later.

An `approved` line is what makes a structure approved on disk rather than in a session nobody can read back: `flow/build.md` reads it before changing the screen, and the gate trigger above about contradicting an approved structure applies to every screen that carries one. A `skipped` line approves nothing, and only the user writes, or asks for, an `approved` one.

## 5. Hand off

Say what the brief settled, which extra files its scope opened and which near misses it closed, which rows a new capability reopened, the lines `flow/explore.md` handed back (the research included, with its sources), what the wireframe pass caught, whether a colour preview was made and shown, that `npx trunative spec` passed, and whether the gate was asked or skipped and on what ground. Then run `flow/build.md`.
