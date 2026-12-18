# Trunative

**Mobile screens that people keep, and pay for.**

A design skill for AI coding agents that turns "technically correct" mobile screens into ones that look like the apps on your first home screen page.

[![skills.sh](https://skills.sh/b/TiagoDanin/Trunative)](https://www.skills.sh/tiagodanin/trunative)

Trunative is a [skill](https://www.skills.sh/docs) that makes coding agents treat mobile as its own platform rather than a narrow browser window. A phone is not a small desktop: input is imprecise and one-handed, the session gets interrupted by calls and notifications, the network drops mid-request, the OS owns gestures and insets and permissions, text scales to whatever the user set, the battery and the thermal budget are finite, and the whole thing is often used outdoors while walking. Those constraints, not the viewport width, are what a mobile design has to answer for.

It is stack-agnostic: the rules apply to React Native, Expo, Flutter, SwiftUI, Jetpack Compose, mobile web, or Unity, and the agent detects the framework and translates.

## Why

Coding agents are trained mostly on desktop web. Left alone, they produce mobile screens that are technically correct and physically unusable:

- A tap target that measures 32 points because that is what the icon measures, and misses under a thumb that is not looking at it (`touch-floor`).
- The primary action parked at the top of the screen, in the part of it a hand cannot reach without regripping the phone (`touch-reach`).
- Insets taken from a constant instead of from the framework, so the last row of the list sits under the home indicator on the one device nobody opened (`layout-insets`).
- One design for the case where the data arrived: no shape to load into, no sentence for the empty list, and a failure that does not say what failed (`state-set`).
- A layout that holds at the default text size and falls apart two steps up the accessibility scale, which is where a lot of people already are (`type-scaling`).
- A dark theme that is the light one with its colours inverted, so what was a shadow is now a glow (`color-dark-composed`).
- A palette pulled toward grey until it offends nobody, sage and sand and graphite on a cream ground, next to apps people actually keep on their first page, which are vivid (`color-vivid`).
- Seed data chosen to flatter the layout: three short names, no zero, no null, no long string, no empty list (`copy-sample-data`).
- A hero image filling a third of the screen and depicting nothing anybody chose (`icon-depicts`).

None of this shows up in a code review or a passing test suite. It shows up when someone holds the phone.

Trunative encodes the constraints that mobile actually imposes, such as reach, touch precision, interruption, latency, sunlight and one hand, as rules the agent applies before writing the first component, and as a checklist it verifies against afterwards. Desktop is explicitly out of scope: there is no responsive breakpoint to hide behind, so no decision gets deferred to "it'll be fine on a big screen".

## How it works

1. **Init.** The agent asks a few questions and writes `PRODUCT.md`, `DESIGN.md` and `STACK.md`.
2. **Spec.** For a screen that changes hierarchy, actions, states or navigation, it writes a brief with the person's goal and the moment they are in.
3. **Explore.** It reads three reference cards of the category, names the default layout, writes three candidates that differ in structure, measures the distance between them and only then judges.
4. **Colour preview.** For a first run, a paywall, a home, store images and the app icon, a colour preview with two visual directions is required before build, because colour, type and imagery are what a greyscale frame hides.
5. **Build.** It writes the screen from a brief of the base rules, which is a fraction of the size of the rule files, and opens the files the screen touches in full.
6. **Review.** Every rule in scope is scored 1 to 5, or pass or fail, and a violation on a P0 or P1 rule blocks the screen. Then the premium pass: the render is set beside three cards of the same kind and scored on four axes.
7. **Loop.** Back to build while a rule is violated or an axis is under 4.

## The premium pass

Passing the rules is the floor. The premium pass scores four things anybody can point at in a render, each from 1 to 5:

- **First look.** At thumbnail size, a stranger says what the screen is and which control is the action.
- **Finish.** Type, spacing, imagery and depth hold up beside real products of the same kind.
- **Identity.** With the logo covered, the screen could only be this product.
- **Desire.** It shows the result the person wants, or the person in it, and not only what the product can do.

An axis under 4 becomes a list of concrete changes and the loop goes back to build. `heuristics/premium-patterns.md` (prefix `prem-`) turns what well made screens do into yes or no questions, such as plans in equal cards with one tagged, the amount due today beside the button, a trial timeline, one large figure, tiles that draw their own data, one accent on a neutral ground.

`evals/premium/` keeps five test screens (paywall, onboarding, home, list, settings) and `scores.json`, the history of their premium scores across versions of the skill.

## Reference cards

`references/premium-paywall.md`, `premium-onboarding.md`, `premium-home.md`, `premium-store-screenshots.md` and `premium-app-icon.md` hold twenty cards each: the app, the idea, the concepts, what to take from it and when it fits. They are read for the mechanism and never copied for the layout. They were written from notes and memory and carry no screenshots, so open a capture of the product before borrowing from one.

## Installation

```sh
npx trunative install
```

This copies the skill into every agent directory the project already has (`.claude`, `.agents`, `.antigravity`, `.codex`, `.opencode`), and writes `.trunative/skill.lock` so the agent can tell when its copy is out of date.

Then, before the agent starts:

```sh
npx trunative doctor
```

It checks that the project has its three briefs, in `.trunative/` or at the root, and that the installed skill matches the current version:

- `PRODUCT.md`, who uses the app and what it is for.
- `DESIGN.md`, the visual identity, in the [design.md format](https://github.com/google-labs-code/design.md) from Google Labs.
- `STACK.md`, the codebase itself: UI primitives, navigation, components, accepted exceptions.

The doctor reports and exits 1, it never writes the briefs. Writing them is the agent's job in the init step.

A fourth brief is per screen instead of per project. The agent writes one to `.trunative/screens/<name>.md` whenever a task changes hierarchy, actions, states or navigation, and this checks it:

```sh
npx trunative spec
```

The agent also has a generator for the review checklist:

```sh
npx trunative rubric --only touch --only forms
```

It prints one row per rule id, with that rule's own checklist line as the criterion, so the checklist comes out of the heuristics instead of being written by hand. A rule added today shows up in the next review with no second edit.

The skills.sh CLI works too, without the lockfile and the version check:

```sh
npx skills add TiagoDanin/Trunative --skill trunative
```

The repository carries nine copies. `trunative` covers every stack, and `trunative-flutter`, `trunative-expo`, `trunative-react-native`, `trunative-swiftui`, `trunative-compose`, `trunative-web` and `trunative-unity` are the same skill with the other frameworks' instructions removed. `trunative-full` is the whole skill in a single file, every rule and procedure inlined, for a context that gets pasted into once rather than read from disk. Pick one with `--skill`, or list them with `-l`. `npx trunative install` needs none of this: it reads the stack from `STACK.md` and resolves the copy itself.

To install manually, copy one of those folders into your agent's skills directory:

```sh
git clone https://github.com/TiagoDanin/Trunative.git
cp -r Trunative/skills/trunative .claude/skills/trunative
```

## Usage

The skill loads on its own when the task is mobile UI work. Building a screen, a component, a navigation flow, a form, or reviewing an existing one. No command needed:

```
Build the checkout screen for the app.
Add a filter sheet to the product list.
Review this screen does it work one-handed?
```

To force it, name it:

```
Use the trunative skill on src/screens/Checkout.tsx
```

### Your first screen

The first run is the longest one, and it is meant to be. In order:

1. The agent says what it is about to do and asks a handful of questions, each with a line on what the answer changes. These write `PRODUCT.md`, `DESIGN.md` and `STACK.md`. For a single screen or one flow, such as onboarding, they stay short, and what it did not ask is listed at the end.
2. For the screen itself it writes a brief in `.trunative/screens/`, shows three structurally different layouts and a grey wireframe of the one it picked, and asks you to approve the structure.
3. Only after that does it write code, then it audits the result and reports a score.

The installed folder holds every rule file, which is why it looks large in a diff. An agent opens the always-on files and the ones the screen touches, and leaves the rest closed, so a small task reads a small part of it. The briefs and the wireframe are the files worth opening.

The agent then:

1. **Detects the stack** and maps the rules to that framework's primitives (`SafeAreaView`, `SafeArea`, `WindowInsets`, `env(safe-area-inset-*)`, …).
2. **Settles the structure first**, when the task moves hierarchy, actions, states or navigation. It writes a screen brief to `.trunative/screens/`, with what the person is trying to get done and the situation they are in, not only what the screen shows. A cosmetic change skips this entirely.
3. **Explores before it chooses.** The first layout that comes to mind is the most familiar one, not necessarily the best one. So the agent names the layout the screen would get by default, writes three candidates that differ in structure (where things sit and how they are operated, never spacing or colour), checks they are far enough apart to be worth comparing, and only then judges them against the rules. The winner is drawn as a greyscale wireframe that settles composition and nothing else, and you are asked when the structure is a real decision. Approving a picture costs a fraction of rewriting a screen.
4. **Applies the design principles** below while writing the code.
5. **Audits the result** against the checklist and reports what it could not satisfy, instead of silently shipping it.

That audit scores every rule that applies from 1 to 5, each level with a test the agent has to be able to point at, or pass or fail where a rule is not a matter of degree. A 1, a 2 or a fail sends the agent back to fix it before the work is handed over. Rules carry a severity from P0 to P3, and a failure on a P0 or P1 rule blocks the screen whatever the overall percentage is: 92% with a control nobody can name is not a 92% screen. The percentage itself weighs each rule by its severity, a P0 four times a P3, so a pile of polished details cannot carry the number past a rule about exclusion.

The same review runs heavier on a screen that already exists, asked for by name:

```
Review the checkout screen
```

It drives the app instead of reading the diff, separates what was read in the source from what was seen on a device, writes the result into `.trunative/review/`, and prints the score against the last run's.

## Design Principles

The rules the skill enforces. Most are defaults: what is right unless the job or the person argues otherwise, with the exception and the reason it owes written into the rule. A few are requirements with no exception, the ones that decide whether a person can use the screen at all. Each carries a stable id the agent reports against. `src/skills/heuristics/` and `src/skills/platform/` are the source of truth; this is the summary.

Ten files open on every screen, because every screen has colour, text, targets, a layout, states, at least one action, words, something that moves and something drawn.

**Colour** is reached through a role, never as a hex at a call site (`color-roles`). The palette is vivid, one saturated brand hue in real areas on a clean ground, never pastel or greyed (`color-vivid`). One accent means touchable and nothing else (`color-one-accent`). Dark is a second design rather than an inverted switch (`color-dark-composed`), contrast is calculated rather than eyeballed (`color-contrast`), and nothing is said by colour alone (`color-not-alone`).

**Type** comes from the platform ramp, so no component carries a literal size (`type-scale`), and the screen is rendered at the largest accessibility step before anyone calls it done (`type-scaling`). Body copy stays at a readable measure (`type-measure`) and the longest translation still fits (`type-strings`).

**Touch** is the one every desktop habit breaks. The target is the hit area and not the drawing, at 44pt or 48dp (`touch-floor`), with 8dp of dead space between neighbours (`touch-spacing`). The bottom third is the only easy part of the screen (`touch-reach`), destructive actions sit away from it (`touch-destructive`), every press answers within about 100ms outside the area the finger covers (`touch-feedback`), and the screen edges belong to the operating system (`touch-gestures`).

**Buttons** allow exactly one primary action per screen (`button-one-primary`), with emphasis taken from the platform's own ladder (`button-ladder`) and labels that name what will happen (`button-label`).

**Layout** takes its insets from the framework at runtime rather than from a constant (`layout-insets`), decides each system bar as solid or transparent in the colour of the surface beside it (`layout-system-bars`), keeps one column and one scrolling axis (`layout-column`), and survives the narrow device (`layout-width`). The first screenful answers what the screen is and what to do (`layout-fold`).

**States** are named before the happy path is written, all six of them (`state-set`). Loading is a placeholder shaped like the content (`state-loading`), the three empties get three different sentences (`state-empty`), errors say what failed without inventing why (`state-error`), offline is four states rather than a boolean (`state-offline`), and work in progress survives the system killing the process (`state-interrupt`).

**Motion** earns its place by answering continuity, latency or acknowledgement (`motion-job`), leaves the platform's own transitions alone (`motion-platform`), never holds the user still (`motion-blocks`), and reads the reduced-motion setting on every platform it ships to (`motion-reduced`).

**Accessibility** gives every control a name, a role and a value (`a11y-name`), hides decoration rather than describing it (`a11y-hidden`), and never makes a gesture the only route to anything (`a11y-gesture`). One whole flow is driven with the screen reader on before it ships (`a11y-test`).

**Copy** decides its word budget before the sentence is written (`copy-budget`), spends the first two words on meaning (`copy-first-word`), names the failure and ends on the fix (`copy-error`), and uses one term per thing throughout (`copy-terms`). Sample content is chosen to break the layout rather than to flatter it (`copy-sample-data`).

**Icons and imagery** come from one set, at one weight, and an emoji is not a substitute for a missing icon (`icon-one-set`, `icon-no-emoji`). Artwork depicts something somebody chose, and decoration that means nothing loses its space to content (`icon-depicts`). The space an image will occupy is reserved before it lands, so nothing jumps under a thumb already moving (`icon-reserve`), and anything drawn light on dark needs its own variant rather than a filter (`icon-dark`).

The rest of the rules open when the screen touches them: navigation and back (`nav-`), lists (`list-`), forms (`form-`), chat (`chat-`), generated answers (`ai-`), permissions (`perm-`), onboarding (`onboard-`), localization (`l10n-`), notifications (`notify-`), widgets and live surfaces (`widget-`), device capabilities (`sense-`), camera (`cam-`), network (`net-`), offline (`off-`), the launch surface (`splash-`), performance (`perf-`), feedback (`fb-`), search (`search-`), auth (`auth-`), settings (`set-`), media (`media-`), background work (`bg-`), privacy (`priv-`), sharing (`share-`), updates and migrations (`upd-`), scrolling (`scroll-`), data and charts (`data-`), sound (`sound-`), payments (`pay-`), paywalls and subscriptions (`sub-`), catalogues and carts (`shop-`), orders, rides and transfers in progress (`track-`), ads (`ads-`), maps (`map-`) and web views (`webview-`).

## Dark UX

Some apps grow on patterns that trade the person's convenience for a number: a paywall at peak intent, streaks, loss-framed reminders, ad prompts. Trunative builds them only when the product says so.

- `PRODUCT.md` holds one line, `Dark UX: allowed` or `Dark UX: not-allowed`. Missing means not allowed.
- **Not allowed:** the patterns run only when a request names them, and review flags any growth pattern nobody asked for.
- **Allowed, with one metric named:** the agent builds the two or three patterns that pull that metric on the screens it lives on.
- Every pattern ships with what keeps the app in the stores and out of a regulator's file, an analytics event that measures it and a remote switch that turns it off.
- Each rule it departs from is written as an exception in `STACK.md`. P0 rules and the nine always in scope admit none.

## Correctness still counts

Touch floor and reach, insets from the framework, the six states, text scaling, contrast and accessibility names stay, and still block a release. They are the floor, and the premium pass is what gets the screen above it.

## License

[MIT](LICENSE) © Tiago Danin