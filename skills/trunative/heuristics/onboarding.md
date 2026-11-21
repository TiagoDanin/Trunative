# Onboarding

The first run is the only session where the user has no reason to stay. The app was installed a minute ago, it is competing with everything else on that home screen, and deleting it costs one long press. Every screen between the icon and the first real action is a screen someone can quit on.

So the first run is designed as a sequence and measured as one: what the system draws before the app exists, what gets explained, what gets deferred, when identity is asked for, and what the user is finally standing on when it ends.

The shape of a permission request is `perm-rationale`. The screen a new account lands on is `state-empty`. The surface the system draws before any of this runs is `heuristics/splashscreen.md`.

Rules in this file, in order: `onboard-splash`, `onboard-screens`, `onboard-promise`, `onboard-step`, `onboard-branch`, `onboard-questions`, `onboard-reply`, `onboard-guide`, `onboard-play-first`, `onboard-commit`, `onboard-reward`, `onboard-forgive`, `onboard-tone`, `onboard-own`, `onboard-in-place`, `onboard-defer`, `onboard-ask-order`, `onboard-look-first`, `onboard-account`, `onboard-first-action`, `onboard-connect`, `onboard-resume`.

## `onboard-splash` A branded moment goes inside the app, never in front of it

If the product genuinely needs a branded frame, it belongs at the head of the first run, after launching has finished. This is a screen the app draws, so everything about it is the app's decision, and there is only one thing to decide well: how little of the user's time it takes.

- It is short enough that skipping it would not be a feature, and nothing the user came for is waiting behind it. A branded sequence played out before the content is reachable is the failure case in `motion-blocks`.
- It runs on the first run and not on later launches. A brand gate paid once is a decision; paid five times a day it is the slowest part of the product.

## `onboard-screens` Three to six screens before the product, ten at most, and no more than three of them explaining

Count every full-screen step between launching and the first real screen: the panels that explain, the questions, and the screen that closes the flow. Three to six is the range this file sets, ten is the most it allows, no platform states a number, and zero is a legitimate answer for an app whose home screen explains itself. Inside that count the panels that only explain stop at three, and the rest of the room belongs to questions that pass `onboard-questions` and to the product's first action. A purchase offer and a system permission dialog are not steps and are not counted (`sub-honest`, `onboard-ask-order`).

- Each panel shows the product doing the thing it is for. Real fragments of the interface count, a statement with its total, a lesson card with its first word, a map with the route drawn, and so does a character the product itself uses. Artwork and a slogan alone do not: if a panel would work unchanged in a competitor's app, it is not carrying anything. The artwork answers to `icon-art-set`.
- Cover the words and the picture still says what the product does: three photos feeding one film strip, a bill splitting into two shares, a route drawn across a map. A panel that needs its caption to be understood is describing a feature where it could be showing an outcome.
- Where a mechanic can be tried in one tap on sample content, the panel lets the person try it instead of describing it, and that step counts as the product's first action rather than as an explaining panel.
- A proof panel, a rating, quotes from users, a count of members, is one of the explaining panels, and every figure on it is read from its source (`copy-claims`). An award or a user count nobody can trace is the panel the reader trusts least.
- The frame holds still while the content changes. The headline starts at the same height on every step, the primary button keeps its place, size and style, and the progress keeps its place, so moving forward replaces one region instead of redrawing the screen. The button's label changes where the step commits to something ("Build my plan", "Start the first lesson"), not merely for variety.
- Skip is visible on every panel, meets `touch-floor`, and lands on the app rather than on a sign-in screen.
- Skipping is permanent. The flow does not come back on the next launch, and it stays reachable from settings or help for whoever wants it later.
- A first run of more than one step says where the user is in it, through a pager or a progress indicator that cannot be mistaken for decoration or for something to tap. Someone who can see two steps left finishes them; someone counting an unmarked sequence quits. Where the steps are fields, `form-steps` owns the rest.
- The panels are content, so they reflow at the largest text setting rather than clipping the button off the bottom: `type-scaling`.

**Default.** Three to six steps with no more than three of them explaining, or none at all where the first screen explains itself.
**Exception.** Seven to ten steps, where every step past the sixth is a question or the product's first action. Separately, a first run that is setup rather than explanation, pairing a device or importing an account, takes as many screens as the task has steps, under `form-steps` and `onboard-resume`, and those steps sit outside the count.
**Reason required.** For each step past the sixth, what its answer or its action changes in what the person gets. Past ten, no reason passes this rule.

## `onboard-promise` One promise opens the first run, and every step answers to it

A first run read as a row of unrelated screens has no reason to be finished. People keep going through a sequence when they can see where it leads, and what it leads to is the one thing they installed the app for.

- The first screen names that outcome in the person's terms, as a result rather than a feature list: "Hold a ten minute conversation by June", "Run your first 5 km", "Know where every euro went this month". A figure goes in where the product can stand behind it, under `copy-claims`.
- Every later step can be tied back to that sentence in one line. A question says what its answer changes for the outcome, the reply says what it changed, the plan names the answers it was built from, and the offer repeats the outcome with those answers in it ("Your 5 km on 14 June, three runs a week"). A step that cannot be tied back is the one to cut.
- Where the product's own action takes one tap or one gesture, logging a glass of water, playing a chord, answering one exercise, the first screen is that action and the promise is its headline ("Log your first glass"). The welcome arrives after it, as the reply to what the person just did, because a mechanic tried is believed in a way a mechanic described is not.
- The order follows the promise: what the person will get, what the app needs to know to get them there, what it built from that, and the first step of it. Explanation placed after the questions, or a question placed after the plan, breaks the line the person was following.
- One world carries the whole flow. The product's own object is the picture (the course path, the running route, the budget's envelopes), and where there is a character it is the only one and it speaks on every step. Props pulled from several metaphors at once, a vehicle on one screen, a key on the next, a tree and a trophy after that, read as a collage and make each screen look like a different app.

## `onboard-step` Each step is one picture, one sentence and one action

A first-run step is seen once, for a few seconds, by someone who has not decided to stay. It works when it can be taken in at a glance, and it fails by the same measure as a poster: too many things competing for the eye.

- One picture takes about half the screen, above the headline. It is the product's own object drawn large or composed, such as two or three fragments of the real interface with real values, overlapping and slightly turned, or the character in the pose for this step (`icon-art-set`). An icon centred in a circle, a diagram of boxes, or a card of text is not that picture (`icon-depicts`).
- The headline is the largest type on the screen, at most two lines and about eight words, and it says the outcome of this step rather than its topic. At most one supporting line sits under it (`copy-budget`).
- One action, in the same place on every step (`onboard-screens`). Everything else on the screen, a second card, a caption, a counter, carries a fact the person needs for this step or it is removed.
- A question step keeps the same anatomy: the character or a smaller picture on top, the question as the headline with its one line saying what the answer changes, the options below as large rows or tiles.
- Consecutive pictures differ in composition, not only in content. Each one is about its own step's answer: a week of seven days for a pace, a score bar for a pass mark, a fan of three cards for a level. The same card with one more row filled in is the same picture again, and four of them in a row read as one screen that did not move. The answers come together as one finished object once, on the step that shows the plan, where the assembly is the news.
- The ground is the same on every step: the product's lightest surface, or one brand colour used flat. One accent marks what can be pressed and what is selected. A dark or textured ground behind running text, chosen to set a mood, costs contrast on every line laid over it (`color-contrast`).

## `onboard-branch` A first run branches wherever people arrive needing different things

A first run is linear when every person needs the same next step, which is true of a camera app or a notes app. It is multi-linear when who arrives differs in ways the product can act on: what they already know, how soon they need the result, whether they already have an account, whether the product serves them at all. A single line through such a product is built for the average arrival, and the beginner, the expert and the person in a hurry each find a step that was not for them, which is the moment they decide the app is not for them either.

- Draw the flow as a map before building it: every step, every answer on it, and where each answer goes. A step with an answer whose arrow nobody drew is the step that dead-ends in production. The map goes in the brief's Navigation section as a list of edges.
- A wrong answer on a tried mechanic has its own path, never the right answer's path with a red line added. The person gets the explanation and a second, easier try, so they still leave the step with a win; a second miss sets the starting level for them and removes the level question.
- An answer that settles a later question removes that question. A person who failed the easy exercise is not then asked their level; someone who said they start next week is not asked how many weeks they have.
- The answers change where the flow ends, not only the text along the way. A beginner lands on lesson one, someone advanced lands on a placement test or the hardest unit, someone in a hurry lands on the shortest route to the deadline. Each ending says the person's case back in their words ("Exam this month, already past the basics: start with a full mock test"), which is what convinces them the app was built for their case.
- The way in for someone who already has an account sits on the first step, and it skips the flow entirely (`onboard-account`).
- A case the product does not serve is detected by a question and answered there with something useful, not discovered after the flow (`onboard-first-action`).
- Every path stays inside `onboard-screens`: the longest branch is the one counted, and the progress indicator shows the length of the branch the person is on rather than the longest one.

## `onboard-questions` A question in the first run earns its screen by changing what comes next

A first-run question is a step paid for with a decision, on a device where leaving is a home swipe. It is worth that only when the answer changes something the person will see. The mechanics of the choice, its limit and its running count, are `form-choice`, and back moving one step is `form-steps`. This rule owns whether the question is there at all.

- Every answer is used where the person can see it, before the flow ends or on the first real screen: the plan it shaped, the content it filtered, the name the next headline greets with. An answer kept only for analytics, or not kept at all, makes the question a test of patience, and the question goes. A question whose answer changes nothing visible is personalization in name only, and it is dropped.
- A question can be answered from the screen that asks it, with nothing hidden or remembered (`learn-answerable`).
- The answer comes back on the next screen. Showing the chosen goal on the plan, or the name in the heading, is what tells the person that answering did something.
- Each question carries one line under it saying what the answer changes ("So the plan fits the weeks you have", "So the lessons use your own currency"). A question with no such line to write is the one that only feeds analytics.
- Where an answer changes how something looks or sounds, a tone of voice, a text size, a theme, a pace, the question's own screen shows a sample that changes with it, so the choice is made by seeing the result rather than by guessing at a label.
- One question per screen. The options are large targets carrying a picture or icon, a title, and at most one line under it, so a choice is recognised at a glance rather than parsed.
- A question about the person's level shows a sample of the content at each level, a sentence to read, a sum to solve, a bar to play, and asks which one they could do. A label such as "Beginner" or "Advanced" asks people to grade themselves against a scale they have never seen, and most pick the middle.
- Every question can be passed: a skip, a "not sure" option, or a sensible answer already selected. Where an answer can be changed later, a line beside the button says so and names where.
- A question that needs the keyboard is the exception. Typing belongs in the first run where it is the product's own action, the first note or the first message, or where it is the name the next screen greets with.
- A sensitive answer, health, money, religion, sexuality, is asked under one line saying where it is kept and who can see it, on that question's own screen rather than on a privacy panel several steps earlier.
- Questions count toward `onboard-screens`, and the progress the flow shows covers them.

## `onboard-reply` Every answer gets a reply before the next question

A questionnaire that only ticks a box is a form, and a form is what people abandon. The first run is the one conversation the product has with someone it has not met yet, so each answer is met with something that shows it was heard, before the flow moves on.

- Where the answer is a quantity, a time, a frequency, a goal, the reply converts it into one large figure in the product's unit or in the person's life ("That's 30 lessons a month", "About 2 litres a day"), with how it was worked out in one line under it, under `copy-claims`.
- The reply uses the answer, in a line on the same screen or at the top of the next: "Saving for a trip, so your first goal gets a date", "Two runs a week puts your first 5 km about six weeks away". A generic "Great choice!" uses nothing, and after the second time it reads as a machine.
- Where the product has a character, the character delivers the reply, in the pose the brief gives it for that answer (`icon-art-set`): it speaks the question, reacts to the choice and holds still until the next one. Its motion is the acknowledgement `motion-job` names, and the reaction is one beat, not a loop.
- A reply may tell the person how many others gave the same answer, and only from the product's own counts, under `copy-claims`. A share of people that nobody measured is the fabricated proof `flow/dark-ux.md` refuses to build.
- The reply never delays the next step. It arrives with the selection, and the button is live while it plays (`motion-blocks`).

## `onboard-guide` A game or a learning product opens with a named guide who speaks

A row of slides explains a product, and a someone talking to the person makes it a place. For a game or a learning product, where the person is going to be taught or entertained for weeks, the first run is the first meeting with whoever does that.

- The guide has a name, a face and a voice from the first screen, and it is the one the product uses afterwards (`icon-character`, `onboard-promise`).
- It speaks in short lines, one idea each (`copy-plain`), in the first person only inside its own bubble (`copy-voice`).
- It reacts to what the person does: a tap, a right answer, a miss, a pause. A guide that says the same line whatever happened is a caption with a face.
- It is not required where the product is a utility. There the plainest voice and the fewest steps are the character (`onboard-tone`).

## `onboard-play-first` The product plays before anything is asked, and the first win comes in seconds

A person who has been asked six things and shown three panels has done work for a product they have not tried. Playing is the strongest explanation a product has.

- The first thing on the first screen is the product doing its job, playable or usable, and the questions come after, once the person has something to answer about (`onboard-promise`).
- The first win arrives in seconds, not after a setup: one correct answer, one finished item, one thing made (`onboard-first-action`). The first step is easy enough that a win is the likely outcome.
- Nothing the product asks stands in front of that first win, no account, no level, no commitment, no permission (`onboard-defer`, `onboard-look-first`).

## `onboard-commit` A commitment step exists only if the product can honour it

A daily goal, a reminder time, a streak target, a schedule: each is a promise the person makes to the product, and the product makes one back.

- The step appears only when the product acts on it: the reminder is sent at that time, the goal drives what is shown each day, the schedule changes what is offered (`onboard-questions`).
- What the product will do with the answer is said on the step, in one line, in the person's terms.
- The reminder time is the one first-run moment where the system prompt for notifications follows directly (`onboard-ask-order`).
- A commitment the product cannot keep, or keeps only silently, is dropped. A person who set a goal and sees nothing happen about it learns that the app does not listen.

## `onboard-reward` A reward in the first run is real, granted once, and carried into the product

A first-run reward is the first thing the product gives, and everything after it is judged by whether it was true.

- It is real: it exists in the product afterwards, as a balance, an item, a level, with the same value shown there (`copy-claims`).
- It is granted once. Repeating the flow, signing in again or reinstalling does not grant it again.
- It is carried into the product: the first screen after the flow shows it, in its place, and the person can use it (`onboard-first-action`).
- Skipping the flow grants nothing, and says nothing about what was missed. A reward that is lost by skipping is a toll and not a gift, and one that is granted anyway makes the flow's questions meaningless.
- Before an account exists, it is marked as not yet kept (`onboard-look-first`).

## `onboard-forgive` The first mistake is forgiven, and the product says so

A person who fails in the first minute and is made to feel it will not come back to fail a second time.

- The first wrong answer, missed target or refused input in a first run costs nothing real: no life, no streak, no score, no lock (`learn-stakes`).
- The product says it costs nothing, in the same line that says what happened and what to do next (`learn-both-ends`).
- The second attempt is easier than the first (`onboard-branch`).
- After the first run, what a mistake costs is what the product's rules say, and that is said before it starts (`learn-stakes`).

## `onboard-tone` The first run is the product's promise in miniature, at the product's own pace

The first run is the only part of the app every user sees, so it is read as a sample of the rest. A first run whose pace, voice and motion contradict what the product is for teaches the wrong thing about it before the product has said a word.

- Read the pace off `PRODUCT.md`. A habit, a game, a companion or a calm product carries its character, its motion and its celebrations into the first run, because delight is part of what it sells; a utility a person opens to get one job done keeps to the fewest steps and the plainest voice, because speed is.
- What the product will do on day ten appears in the first run in miniature: the streak it keeps appears as day one of a streak, the character that will cheer later cheers now, the sound that will mark a lesson marks the first one.
- A first run stripped to clean panels for a product whose whole appeal is its character has removed the thing being sold. That is a departure from the product, recorded as one, never a simplification.

## `onboard-own` A first run only this product could have

The category's first run is easy to copy, which is exactly why copying it says nothing about this product. A flow that welcomes, asks, loads, projects, proves and sells works unchanged for a language course, a calorie counter and a budgeting app, and a person who has installed three of them has already seen it three times.

- The swap test: replace this product's nouns with a neighbouring product's. If every step still works, the flow is the category's, not the product's. At least the first action, and the way the questions are asked, come from what `PRODUCT.md` says the product does.
- Ask through the product's own medium where it has one. A music product asks by playing and lets a skip or a replay answer; a camera product asks by framing; a game asks with a first round; a messaging product asks inside a conversation. A form is the fallback for a product with no medium of its own, not the starting point.
- Whatever the flow borrows from the category, a proof screen, a projection, a pledge, is made of the product's own material: the proof is something the product made for somebody, the projection is in the product's unit, the pledge is the product's own gesture.
- Recorded in the explore record of `flow/explore.md`: the category sequence as the default line, and the steps of the chosen flow that pass the swap test.

## `onboard-in-place` A tour is what gets built when the interface does not explain itself

Nobody remembers a slideshow about an interface they have not used yet, and a phone has no hover to hang a hint on. Teach at the control, at the moment it first matters.

- One tip at a time, one or two sentences, pointing at something visible on the screen the user is already on.
- A feature that needs more than three actions explained is not a tip. It is a screen that needs redesigning.
- A tip is dismissible and never blocks the thing it describes. Coach marks that have to be tapped through in order are a tour with a spotlight on it.
- Do not teach the phone. Scrolling, tabs, back and the share sheet were understood before the app was installed.

## `onboard-defer` Only what the first use needs happens before the first use

Sort the setup into two lists: what the app cannot start without, and what can be defaulted now or answered later. The second list is longer than it first looks, and everything on it that stays in the flow is a screen paying rent it does not earn. These screens are read one at a time on a device where the exit is a home swipe, and anything the first run downloads arrives on whatever data the user is standing in.

- Ship a working default instead of asking, which is `set-default-first`.
- No rating prompt and no purchase ask before the user has seen the product work. Where a purchase ask is placed in the flow anyway, it is not one of the steps a progress bar counts, and closing it lands in the product (`sub-honest`).
- The first run does not wait on a download. Content packs, models and offline data arrive in the background while the app is already usable.
- Terms and licensing are not a step of the flow. Where consent is legally required it is one line with a link at the point it applies, not a wall to scroll to the bottom of.

## `onboard-ask-order` A permission dialog during the first run is the exception, and it costs a screen

Both platforms want the ask attached to the feature, and the system gives the app roughly one chance per permission. What the explanation says is `perm-rationale` and `perm-purpose-string`. What this rule owns is when it happens, and what the one screen allowed in front of a first-run dialog is shaped like.

- Count the system dialogs raised between the app icon and the first real screen. The answer is zero, unless the resource is required for the app to function, in which case it is one, with its explanation in front of it.
- The notification prompt is not that dialog. It attaches to the moment the user makes something worth being told about (`perm-notify-ask`), which is usually after the first real screen. The one first-run moment that qualifies is a step where the person sets a reminder themselves, choosing its time or its days: the system prompt follows that choice directly, and no other step of the flow asks for notifications.
- The one explanation screen this rule puts in front of a first-run dialog has a single button, worded under `copy-rationale`, and no exit that skips the alert. A decline control sitting there is a rehearsal for dismissing the system alert behind it.
- A refusal reaches the reduced app that `state-permission` defines, not a wall and not a retry: `perm-no-coercion`.

## `onboard-look-first` Let them look before they sign up

The account screen is the most expensive screen in the app: it arrives before anything has been earned, it needs a keyboard on a device that is bad at typing, and uninstalling is one tap away.

- An account is required only where the core job needs an identity: syncing, paying, posting, or anything involving another person. Reading, browsing, searching and trying are not on that list, and a store requires access without a login where they are the app.
- The ask attaches to the moment: sign in at the save, at the checkout, at the post. In a shop the account comes after the purchase, not before the catalogue.
- Whatever was made before signing in is still there afterwards. Losing the first note to the sign-up is the last thing that app ever gets to do.
- Something earned before the account, a credit, a reward, a first result, is marked as not yet kept, and the account step names it as what the account keeps: "Create an account to keep your 20 credits." It is there, unchanged, once the account exists.
- The sign-in screen says in one sentence why the account exists and what it gets them. "Sign in to continue" is not that sentence. A field is asked for by what it delivers: an email requested as where to send the notes, an account as the way to keep the plan just built.
- Where the first screen offers sign-in, the way in without an account sits beside it, as visible and as easy to reach.
- Verifying an email address never stands between the person and the first use. It is asked at the action that needs a verified address.

## `onboard-account` Offering account creation signs the app up for the rest of it

- Deleting the account happens inside the app, and the route to it is findable rather than buried in a policy page. Where a social or federated login is offered, disconnecting it is in the app too, and deleting the account revokes the tokens that login issued. This is a store requirement, not a courtesy.
- The App Store requires that a third-party or social login not be the only option: an equivalent has to sit beside it that takes only a name and an email address, lets that address stay private, and does not collect in-app behaviour for advertising. That requirement lifts for an app whose users sign in with an existing enterprise or education account, for a government or industry-backed citizen ID, and for a client whose whole job is one named third-party service the user signs into to reach their own content.
- Get there through the platform's own credential UI rather than a hand-built form: Sign in with Apple and passkeys on iOS, Credential Manager on Android, which puts passkeys, saved passwords and federated accounts behind one entry point. What appears first on that screen is `form-autofill`. Neither platform wants an invented authentication scheme, and password-only is below the floor on both.
- The two platforms want different arrangements and both are satisfiable: on iOS the Sign in with Apple button is no smaller than any other sign-in button on the screen and is visible without scrolling to it; on Android one button opens the system sheet and the providers live inside it.
- Collect the minimum at creation. Anything else is asked later, marked optional, and refusing it locks no feature.
- Recovery is on the screen, not behind a support address. A password or a device is going to be lost.
- Someone who already has an account and is setting up a new phone arrives signed in and past the first run: Restore Credentials through Credential Manager on Android, the platform credential store on iOS. Making an existing user re-authenticate by hand on a new device is the same defect as showing them the first run twice on the old one.

## `onboard-first-action` The first run ends on the product's own action

Run it on a device from a clean install and count the taps between the icon and something real. That count is a design decision somebody makes on purpose or inherits by accident, and every screen this file argues about is one line of it.

- Real means the product's action, not the app's: a note written, a track played, a receipt scanned. Finishing the tour is not an action.
- The first action can be a step of the flow itself. Asking for the first note, the first photo or the first answered exercise as the last step, before any account or offer, is the strongest ending a first run has, because the person leaves it having already used the product.
- When the action needs something the person may not have to hand, a document, a photo, a ticket, a sample sits beside the real input, so having nothing yet does not end the flow.
- The person leaves owning something marked as theirs: chosen, named or dated by them, such as the pet they named, the plan titled with their own goal and date, or the first entry under their name. What is theirs is what they come back to.
- The closing screen shows what now exists: the thing they made, the plan their answers built, the first mark on the record. Where questions came before it, each part of what it shows names the answer it came from. A screen that only announces readiness, a heading and a button over artwork, has nothing to close on, and it counts as one of the panels that explain.
- Where the product may not serve this person at all, an address outside coverage, an unsupported device or region, that is checked first, and a no lands on something useful, a waitlist with what happens next, rather than at the end of a flow they finished for nothing.
- Where the law puts a gate in front of that, identity or age verification, the gate is named as one and designed as one: it says how long it takes and that it can be finished later from the same step. It is not onboarding to be trimmed, and it is the one thing `onboard-defer` cannot defer.
- The flow ends on the product itself: the home screen, with the next action pointed at. Never on a "done" screen between the last step and the product.
- A first run that completes into a blank home screen has failed with a perfect completion rate. That landing screen is the first-use empty from `state-empty`.
- Something created during setup, an account pot, a project, a group, opens on its own page when it is made, with its next setup steps listed there, rather than leaving the person on a home screen to find it.

## `onboard-connect` Connecting, pairing and importing each show the physical step, the progress on the object, and what now works

A step that links an account, pairs a device or brings in the person's data depends on something outside the app: a ring on a charger, a sign-in in another app, a library on the phone. It has states of its own, in the first run or whenever the person adds one later, and a spinner over a button covers none of them.

- Before: the instruction shows the physical action itself, the device on its charger, the button to hold, the screen of the other app. Where the hardware comes in versions that look different, each version is shown, or the step asks which one the person has before showing any.
- An exit for the person who does not have it yet sits on the same screen, "No device yet?", and leads somewhere useful: buying it, a sample, or continuing without (`onboard-first-action`).
- During: the progress sits on the object being connected, its icon or picture, rather than on a generic loader. An import shows the person's own items or their count arriving as they arrive, at any duration, since watching their data come in is the proof it is the right data (`state-loading`).
- Success names what the connection now makes possible, in one sentence, with the action that uses it: "Your calendar is connected. Plan this week." A screen that only says connected leaves the person to guess what changed (`fb-completion`).
- Failure names the specific fix in the place the person has to make it: the toggle in the other app, the device to bring closer, the permission to grant (`state-error`). A retry that repeats the same failure is not a fix.

## `onboard-resume` A killed process resumes the step, never the flow

The system reclaims backgrounded apps without asking, and a setup flow is exactly where a user leaves to fetch a code from another app.

- Persist the step as it completes, not a single flag at the end. Coming back to panel one after finishing panel three is how a half finished setup turns into an uninstall.
- The done flag is written the moment the flow is completed or skipped, and it is read before anything is drawn, so nobody sees the first run twice.
- Where the user lands is `nav-restore`, what they typed is `form-persist`, and the save points are `state-interrupt`. What this rule owns is the step index and the flag.
- A notification or a link can arrive before the first run has ever happened. That path opens its destination without replaying the flow: `nav-deeplink`.

## Check

Review answers each of these against the code, pointing at the line:

- Any branded frame sits after launching, is brief, blocks nothing, and does not run on later launches. `onboard-splash`
- Six steps or fewer, or up to ten where every step past the sixth is a question or the first action with its reason written; no more than three panels that only explain; each panel showing the real product, readable with its words covered, a mechanic that can be tried offered as a try rather than a description, and any proof panel sourced; headline, button and progress in the same place on every step; skip on every one, skip permanent, progress shown wherever there is more than one step, and the flow findable afterwards. `onboard-screens`
- The first screen names the outcome the person installed for, every later step ties back to it in one line (questions by what they change, the plan by the answers it used, the offer by repeating the outcome with them), the order runs promise, questions, plan, first step, a one-tap product action opens the flow as its first screen, and one world and at most one character carry the whole flow. `onboard-promise`
- Every step has one picture taking about half the screen that is the product's object or the character rather than an icon in a shape or a text card, a headline of two lines at most as the largest type, at most one supporting line, one action in the same place, consecutive pictures that differ in composition and each show their own step's answer, the assembled object appearing once on the plan step, the same ground on every step, and nothing else that does not carry a fact for that step. `onboard-step`
- The brief maps every first-run answer to its destination; a wrong answer on a tried mechanic has its own path with a second, easier try; answers that settle a later question remove it; the ending differs by answers and says the person's case back; an account path sits on the first step; an unserved case is answered where it is detected; and the longest branch stays inside `onboard-screens` with progress measured on the branch taken. `onboard-branch`
- Every first-run question has an answer used visibly before the flow ends or on the first real screen, a line under it saying what the answer changes, a level asked through samples of the content rather than labels, a question answerable from its own screen, no question whose answer changes nothing visible, one question per screen, each one passable, a live sample wherever the answer changes how something looks or sounds, sensitive answers asked under a line on where they are kept, and the keyboard used only for the product's own action or the name. `onboard-questions`
- Every first-run answer is met by a reply that uses it, a quantity answered is converted into one large figure with its working in a line, delivered by the character where there is one in a single reaction beat, any count of others who answered alike comes from the product's own data, and the next step is never held for the reply. `onboard-reply`
- A game or learning product opens with a named guide with a face and a voice, speaking in short single-idea lines and reacting to what the person does, and a utility needs none. `onboard-guide`
- The first screen is the product doing its job before anything is asked, the first win arrives in seconds, and no account, level, commitment or permission stands in front of it. `onboard-play-first`
- A goal, reminder or schedule step exists only where the product acts on the answer, says what it will do with it in one line, and is absent where it cannot. `onboard-commit`
- A first-run reward exists in the product with the same value, is granted once, is shown on the first screen after the flow, is not granted or announced as missed by skipping, and is marked not yet kept before an account. `onboard-reward`
- The first mistake in a first run costs nothing real and says so, with what happened and what to do next, and the second attempt is easier. `onboard-forgive`
- The first run's pace, voice and motion match what `PRODUCT.md` says the product is: a habit, game, companion or calm product carries its character and its first celebration into the flow, a utility keeps to the fewest steps, and anything the product does daily appears in it as day one. `onboard-tone`
- Swapping the product's nouns for a neighbouring product's breaks at least the first action and the way questions are asked, which come from the product's own medium where it has one, any borrowed proof, projection or pledge is made of the product's material, and the explore record names the category sequence as the default. `onboard-own`
- Teaching happens at the control it applies to, one tip at a time, dismissible, never blocking, and nothing explains the phone. `onboard-in-place`
- Every setup step left in the flow is one the app cannot start without; the rest have defaults, and no rating, purchase, download or licensing wall sits in the path. `onboard-defer`
- Zero system permission dialogs before the first real screen, or exactly one for a resource the app cannot function without, behind a single-button explanation screen, with a refusal reaching the reduced app; a notification prompt appears in the first run only directly after the person chose a reminder's time or days. `onboard-ask-order`
- The app can be used before an account exists, the sign-in attaches to the feature that needs it, work made beforehand survives it, anything earned beforehand is marked as not yet kept and named as what the account keeps, the screen says why and asks for each field by what it delivers, a first screen offering sign-in also offers the way in without an account at equal reach, and no email verification sits before the first use. `onboard-look-first`
- Account deletion and social disconnection are both reachable in the app, any social login has an equivalent beside it or falls under a named exemption, credentials go through the platform's own UI, a new device restores the session, and only required data is collected at creation. `onboard-account`
- The first run ends on the product's own action, on the home screen with the next action pointed at and never on a done screen, rather than a blank screen, the person leaves with something chosen, named or dated by them, the closing screen shows what now exists rather than only announcing readiness and ties each part to the answer it came from, a sample sits beside any input the person may not have, eligibility is checked first with a useful answer to no, any legal gate is named as one, and an item created during setup opens on its own page with its next steps. `onboard-first-action`
- A connect, pair or import step shows the physical action and every hardware variant or asks which one first, offers an exit for someone without it, shows progress on the object and the person's own items arriving, names on success what now works with the action that uses it, and names the specific fix on failure. `onboard-connect`
- The step is persisted as it completes and the done flag is read before the first draw, so a process kill resumes the step and a second launch shows nothing. `onboard-resume`

`onboard-step` is answered from the rendered steps side by side, at the size of a phone, because density and weight do not show in code. `onboard-splash`, `onboard-first-action` and `onboard-resume` are answered from a clean install on a device, in both appearances, with the process killed mid flow the way the system would kill it. `onboard-connect` is answered by running the connection three ways on the device: succeeding, failing with the other side switched off, and without the hardware at all. None of them can be settled by reading the router, because a flow that is correct in the file is exactly the one that starts over from panel one.

## Reaches

The rules this file cites and the files that hold them. Open one when a citation above decides something this file does not.

- `heuristics/colors.md`: `color-contrast`
- `heuristics/copy.md`: `copy-claims`, `copy-budget`, `copy-plain`, `copy-voice`, `copy-rationale`
- `heuristics/feedback.md`: `fb-completion`
- `heuristics/forms.md`: `form-steps`, `form-choice`, `form-autofill`, `form-persist`
- `heuristics/icons-and-imagery.md`: `icon-art-set`, `icon-depicts`, `icon-character`
- `heuristics/learning.md`: `learn-answerable`, `learn-stakes`, `learn-both-ends`
- `heuristics/motion.md`: `motion-blocks`, `motion-job`
- `heuristics/navigation.md`: `nav-restore`, `nav-deeplink`
- `heuristics/permissions.md`: `perm-rationale`, `perm-purpose-string`, `perm-notify-ask`, `perm-no-coercion`
- `heuristics/settings.md`: `set-default-first`
- `heuristics/states.md`: `state-empty`, `state-permission`, `state-loading`, `state-error`, `state-interrupt`
- `heuristics/subscriptions.md`: `sub-honest`
- `heuristics/touch.md`: `touch-floor`
- `heuristics/typography.md`: `type-scaling`
