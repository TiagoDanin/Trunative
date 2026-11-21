# Copy

Most of what an app says, it says in fewer than ten words, to someone reading at a glance with the other hand busy. Count the parts of the surfaces the words land on and the reason is obvious: two answers under a title on an alert, roughly two words on a settings row, one line on a locked screen that decides whether the app is opened at all. Add a keyboard covering the lower half and there is no room left for a sentence that has to be read twice. There is no hover, no tooltip and no second window either, so a word the reader does not know is where the reader stops.

This file owns wording. Whether a message exists at all belongs to the file that owns the surface it lands on. Everything here is a string in the catalogue rather than a literal in a component (`l10n-strings`), which is also what makes most of these rules searchable.

Rules in this file, in order: `copy-budget`, `copy-first-word`, `copy-voice`, `copy-tells`, `copy-error`, `copy-jargon`, `copy-term-first`, `copy-plain`, `copy-on-screen`, `copy-homonym`, `copy-terms`, `copy-case`, `copy-absence`, `copy-sample-data`, `copy-numbers`, `copy-claims`, `copy-rationale`.

## `copy-budget` Decide the count before writing the sentence

Length is a decision taken before the wording, and it is a count.

- A title holds 1 line and never wraps past 2.
- Body text is 1 sentence. A second one has to carry a fact the first did not.
- An answer on an alert or a dialog is 1 or 2 words. `button-label` owns the rest of the buttons.
- A notification is finished at its first line (`notify-lockscreen`).

Each fact appears once across the group. A title that names the situation and a body that restates it costs two reads and delivers one.

Count the source string, because that is the shortest form it will ever take: translation lengthens it (`l10n-expansion`) and the reader's text size stretches it again (`type-scaling`). Going under the meaning is a different defect, not a stricter version of this one. The test is whether the reader can still act after the cut.

## `copy-first-word` The first two words decide whether the rest is read

A list row, a settings label, a section header and a notification line are all read inside a column of neighbours that begin the same way. Scanning stops at the first two words.

- Lead with the word that separates this string from its siblings, and delete the leading noun they all share.
- Nothing repeats the header above it. `nav-location` owns saying where the screen is, `set-shape` owns which rows exist and in what order.
- A row that is a destination never opens with a generic verb: Set, Change, Edit, Modify, Manage, Use, Select, Choose. The row leads somewhere, so the verb spends both scanned words saying nothing. A menu or action sheet row is the opposite case, since there the verb is the whole content, and `button-label` governs it.
- Neutral beats negated. Block, not Don't allow.

## `copy-voice` Second person, present tense, active, and nobody is 'the user'

- The reader is you. Not the user, not I or my. A possessive is usually dead weight, since Favourites says what Your favourites says in one word instead of two.
- One speaker may say I: a character the art brief gives a voice, inside its own bubble (`icon-character`). Everything else on the screen is still the app speaking to you.
- A control that names a thing is a noun: Notifications, not Notify me. Keep sentences for where the app is genuinely speaking to the reader.
- Active voice, present tense, and the subject of a failure is the thing that failed. "Messages did not load" beats "We had trouble loading your messages". We and our stand for the company or they come out, and in an error they stand for nobody.
- Cut please, sorry, oops, uh-oh and the exclamation mark. An alert about money, access or data owns the whole screen while it stands there, so the reader has nothing else to look at and the performance is all that is on offer.
- No idioms and no colloquialisms. An idiom is the first thing to break in translation and the last thing to land for anyone reading a second language, and slang from the product's own field is one for everybody who has not used the field (`copy-plain`).
- Humour is weighed rather than banned, and it costs more than it looks: it travels badly between cultures and lands on a stranger reading one line off a locked screen. Keep it out of errors, permission asks, money and destructive confirmations entirely.
- No gendered reference the sentence does not need. Write the plural or the role, because a language that inflects for gender has to resolve one the source string invented for no reason. A disability never stands in for a fault or a weakness.

## `copy-tells` The string nobody decided the wording of

A string whose wording was filled in rather than chosen has a shape, and it is the same shape across every app that shipped one. All of it is searchable in the catalogue, which is what makes it a rule instead of a taste.

- **No dash.** The em and en dash are what gets reached for instead of choosing between a full stop, a comma, a colon and a pair of brackets, and a four word title has no clause to join in the first place. Neither character is on the phone keyboard, both widen a line in a column with nothing to spare, and screen readers disagree on whether to announce them at all. Rewrite the sentence rather than substituting a shorter dash: split it in two, or use the punctuation it actually wanted. The hyphen inside a compound word is a different character and stays.
- **Vocabulary that sells instead of saying**: seamless, effortless, unlock, elevate, supercharge, robust, powerful, leverage, empower, journey, delve, revolutionary. It clusters in empty states, paywalls and onboarding, which are precisely the screens where the reader is deciding whether to continue.
- **Significance the screen has not earned.** A settings row is not a milestone and a first upload is not a journey. Say what happened.
- **Chat leftovers**: Great question, I hope this helps, Let me know if, Here is what you need to know. They arrive in apps whose strings were drafted in a chat window, and again in any feature that renders model output as interface.
- **Labels and captions that carry nothing.** A small upper-case label above a headline that restates it in other words, and a line under a button that repeats the mood of the screen. Each earns its place only by carrying a fact the reader lacks: the step it names, the time it takes, that the choice can be changed, that no card is needed.
- **Not X but Y**, where the negative half names something nobody claimed. "Not just a list, but a workspace" spends a line of a narrow screen arguing with a reader who was not arguing.

## `copy-error` Name the failure, rule on the retry, end on the fix

Three answers in at most two sentences, and they are owed wherever an operation the app ran has failed: a request, a write, a sync. A field rejecting what was just typed is a single instruction instead, and `form-error` owns it. `state-error` sorts the failure classes and forbids naming a cause the app did not verify, and `fb-place` decides where the message lands. This rule is the sentence itself.

- Name the thing the reader owns, not the operation that ran on it. "Your reply was not posted" leaves the reader somewhere to go; "Request failed" names machinery they never agreed to learn.
- One string covering every failure is the shape an app falls into by default, and it is why "Something went wrong" is still shipping. It fits everywhere and helps nowhere. Count the distinct failure sentences against the distinct moves `state-error` sorts by, not against its four classes: two classes leaving the reader the same move may share one sentence.
- Say whether trying again is the move, and where it is not, say what is instead. `state-retry` owns the control.
- End on the next step, in the same verb as the control that performs it.
- Instruct, never scold. "Names take letters only" beats "Don't use numbers", and both beat "Invalid name".
- No code inside the sentence. An identifier that support will ask for is a secondary line the reader can copy.
- Never spell out a settings path. Name the one thing to turn on and let the control beside it open the page (`state-permission`). A written path is wrong the moment the OS renames a screen, and its segments are the system's strings rather than the app's, so nothing translates them.

## `copy-jargon` The codebase does not get to speak

All of this is greppable in the string catalogue, which is why it is a rule rather than an opinion.

- Mechanism words: null, undefined, NaN, exception and class names, HTTP status numbers and the phrases that go with them, token, payload, endpoint, entity, instance, config. Also sync, cache and queue anywhere the reader would say sent, saved or waiting.
- Vocabulary carried in from the code that nobody wants on a screen: blacklist, whitelist, kill, sanity check, master and slave, dummy. Every one has a plain replacement that is also shorter.
- An acronym stays only where the audience in `PRODUCT.md` already uses it. Anything else is spelled out at its first appearance on that surface, because the phone offers nowhere to look it up.

## `copy-term-first` A word from the product's field is explained in the message that first uses it

`copy-jargon` removes the codebase's words and `learn-define` covers the vocabulary of a lesson. This rule covers the third group: the words of the field the product works in (a lens's aperture, a loan's principal, a recipe's fold), which the people who built the app stopped hearing as specialist long ago and a newcomer has never heard at all.

- Read each message as someone who has never used the field. A domain word in it needs its meaning in the same message, in a clause or a few words after it, and not on another screen, behind a tap or in a glossary.
- The explanation comes first or in the same breath. A message that uses the word and explains it two messages later has lost the reader at the word.
- Once explained, the word is used the same way everywhere (`copy-terms`). A first run is the place most owed, since everything in it is read by someone who has not yet learned anything.
- Where the audience in `PRODUCT.md` is the field's own practitioners, the word needs no explanation, and the brief or `STACK.md` says so.

## `copy-plain` One idea per message, two short sentences at most, and the verb first when it asks

Under `copy-budget` a string is short. This rule is about what fits in it: a message that carries two ideas is read for one and the other is lost.

- One idea per message. A second idea is a second message, shown after the reader has acted on the first.
- At most two short sentences, and the second one carries a fact the first did not.
- A message that asks the reader to do something starts with the verb: "Pick two topics", not "Now it is time for you to pick two topics". What happens after the action goes after it.
- No idiom, pun or joke that needs the field or the language to be understood (`copy-voice`). A line that works only if the reader already knows the field's slang is a line for the people who did not need it.

## `copy-on-screen` A line about what is on the screen names what is on the screen

A message that refers to something shown ("Tap the highlighted card", "Your plan is below") is a pointer, and a pointer that does not match what is drawn sends the reader looking for something that is not there.

- Name the object the way the screen shows it: its label, its shape, its place. "The round button at the bottom" is read against a screen with a round button at the bottom.
- The line describes the state the screen is in at that moment. Text written for the screen before it, or for the one after, reads as a mistake.
- Where a line points at an element, the element exists, is visible without scrolling and is not covered by the message itself.
- Review reads each such line next to the frame it appears on, never from the string catalogue alone.

## `copy-homonym` A word with an everyday meaning and a field meaning is never used for the everyday one

Some words mean one thing in the field and another everywhere else. A photo editor's highlights are the bright areas of a picture, and "Your highlights from May" is a different thing under the same word. A newcomer reads the everyday sense first, an experienced reader the field's, and a screen that uses both makes the word wrong for one of them.

- List the product's field words that also have an everyday meaning, in `STACK.md` beside the one-name list of `copy-terms`.
- Each one is used only for the field meaning. The everyday meaning gets another word.
- A word that has to be used for both gets explained at its first use in each sense (`copy-term-first`).

## `copy-terms` One name per thing, and it is the reader's name for it

The same object gets named in a tab, a screen title, a notification and a confirmation, and no two of those are ever on screen together. The drift is invisible to whoever writes it and obvious to whoever uses the app.

- One term per concept, written into `STACK.md` with the words it replaces listed beside it so review can search for them. What is archived on one screen is not hidden on the next.
- The term is what the reader calls the thing, not the column it is stored in.
- A second word for the same thing, chosen for variety, is a second thing to the reader. The same word names the same thing in every message of the product, the first run included.
- Gesture verbs come from the device: tap, touch and hold, swipe, drag. Never click, and never tap on.
- A confirmation repeats the verb of the control that raised it, so the reader is not matching two words to one action.
- The accessible name agrees with the visible label (`a11y-alt-input`).

## `copy-case` Case is picked per element type, once, and the platform overrules it in four places

iOS fixes four of them, and they are not the app's to choose: a button title is title case with no ending punctuation; an alert message is a complete sentence in sentence case with a full stop; a usage description is the same; an alert title takes sentence case and a full stop when it is a sentence, title case and no punctuation when it is a fragment.

Everything the platform has not fixed is the app's own decision, taken once per element type and then held everywhere: one case for titles, one for section headers, one for the lines standing in for missing content. Two screens disagreeing is the defect, not the case that was picked.

Material's own convention is sentence case for titles, headings, labels and menu items. It does not bind the way the four iOS cases do, so the app still picks one case per element type on top of it and holds it everywhere. `button-label` owns what the button says; the case it says it in is here, and the button is where the two platforms part.

Material leaves a trap underneath that. The legacy Material 2 button text appearance sets `android:textAllCaps` to true and uppercases whatever string was authored, while every Material 3 typescale sets it to false. Resolve whether the theme uppercases the label before concluding that it renders as written. Capitals are for a short label at most (`type-strings`), and a theme that uppercases is applying them to translations nobody has looked at.

## `copy-absence` Text standing where content is not

Three strings do a different job from the sentences around them, and each has a shape of its own.

- **A hint inside a field shows the format by example**, such as `name@example.com`. The field's name there is a label that vanishes at the moment it is needed (`form-label`), and the validation rules there arrive too late to prevent anything (`form-error`). A search field is the exception, and it names the collection instead (`search-scope`).
- **A line where content is missing names its cause and ends on a verb.** `state-empty` separates the three empties; the two that have a next move end on the verb of the control that takes it (`search-zero`, `list-end`).
- **A waiting line says which operation is running**, and moves a determinate bar only where the app holds a real figure to move it with. `state-loading` owns when that line appears and what a long wait owes on top of it.

## `copy-sample-data` The screen shows the product's own content

`you@example.com` in the field, `Enter your password` under it, three rows called Item one, Item two and Item three. Nothing on the screen came from the product, so nothing on it can be judged, and a reader learns only that somebody laid out boxes.

- Every string and figure belongs to this domain and arrives in the shape the app will really receive: a merchant with a plausible name, a price with the locale's currency and separator, a timestamp the day would produce, a distance the sport actually covers.
- The screen carries at least one concrete value a reader recognises. A price, a time, a name, an address, a measurement. A screen of headings and buttons with no data on it has not been designed against its content.
- The figures reconcile. A yearly price and a monthly price produce the saving that is printed, timestamps in a list run one way, a total is the sum of its rows, a percentage matches the bar drawn beside it. One figure contradicting the one next to it tells the reader that none of them is real.
- The sample covers what the layout has to survive rather than what flatters it: the long name, the zero, the negative, the empty list, the year-old record. `type-strings` owns the length side of this, `data-empty-null-zero` the difference between nothing and zero.
- A hint inside a field is a format example and never the content, which is `copy-absence` and `form-label`.
- Sample imagery is sample content as much as the strings are, and it is held to the same standard: a screen whose text is the product's own and whose every picture is a filled rectangle was designed down to the text and no further. What stands in for a picture, and what is never allowed to stand in for one, is `icon-stand-in`.

## `copy-numbers` The figure, not the word

A digit is scanned and a spelled-out number is read, and scanning is all a phone gets.

- So the figure is written as a numeral: 3 photos, not three photos.
- Anything destructive states the exact count and the object it acts on, so the reader can check it against what they selected. `touch-destructive` places the control and `fb-confirm-test` decides whether a confirmation exists at all.
- The locale formats it and pluralises it (`l10n-format`, `l10n-plurals`), and `data-precision` rules how many digits a figure carries and where the rounding lives.
- The unit travels with the figure and is not dropped to save width. Figures stacked in a column line up on tabular figures instead (`type-strings`); this rule is the figure inside a sentence.

## `copy-claims` A number that describes the product is derived, not typed

Copy that states how much the product gives (how many items, how much storage, how many devices, how long the trial runs, what the limit is) is a promise, and it is checkable against the code. Typed into the view as part of the sentence, it is correct exactly once: on the day it was written.

The failure is quiet and it compounds. The constant changes, the string does not, and now the screen advertises a figure the app no longer delivers. Worse, the same figure was copied into the store listing, the marketing site and the onboarding, and none of those is read again when the constant moves.

What it looks like in a real codebase: the same quantity living as a literal inside the screen's text, as a constant in the view model, and as a different constant in the layer that actually computes it. Three values, all reachable, none agreeing, and the one the user reads is the one nobody owns.

- The figure comes from the same constant the behaviour uses, interpolated into the string, so a change moves both together. Pluralisation still goes through `l10n-plurals`.
- Every number shown comes from the product's own rules, never from a string. That includes the numbers in instructions and in first-run lines: how many items to pick, how many steps are left, how much a reward is worth.
- Where it genuinely cannot be derived, it lives in one named place that the domain code also reads, never inline in a component.
- A cap the product enforces is stated as the cap, not as the theoretical maximum. Advertising a ceiling that a limit elsewhere prevents anyone from reaching is a false claim, and it is the version that reaches a store reviewer.
- Store listing text, screenshots and onboarding repeat these figures. When one changes, they are part of the change.
- Figures about the product's popularity are claims too: a star rating, a count of users or reviews, "N people joined today", a ranking. The rating is the store's current one, read rather than typed; a count is a query over the system that knows it; a ranking names who ranked it and when. A daily count written as a constant reads the same on every day anyone opens the screen, which is how it gets disproved.
- A quoted review or testimonial is a real one: from a real person, with where it was left and permission to show it. A quote written to fill the layout, with a first name, an initial and five stars, is sample content under `copy-sample-data` and ships nowhere. A wreath or a seal that reads as an award names the award and the year, or is not drawn.

Grep the view layer for digits inside display strings. Each hit is a claim, and each claim has an owner in the code or it is a defect.

## `copy-rationale` The permission sentence has a punctuation rule, and one place where longer wins

`perm-rationale` owns the screen and `perm-purpose-string` owns what the sentence claims. Three things sit on top of those.

- The iOS usage description is one complete sentence in sentence case, active, ending in a full stop. App review reads it before any user does.
- On the app's own screen in front of the system dialog, the control that opens that dialog reads Continue or Next. What else stands on that screen is `perm-rationale`'s call. A word resembling the dialog's own accept trains the finger to answer before the eye has read the alert, which lands one second later on the same piece of glass.
- A disclosure about data being collected is the one string where clarity outranks the budget: why it is wanted, what is taken and how it is used, on the app's screen before the dialog rather than behind a link to a policy. It stands on its own, with nothing unrelated to that collection folded in beside it, and a thirteen year old is the reading level it aims at.

## Check

Review answers each of these against the code, pointing at the string:

- No title wraps past 2 lines, no body runs past 1 sentence without a new fact in it, and no alert answer exceeds 2 words. `copy-budget`
- 0 destination rows open with a generic verb, and 0 strings in a scannable column repeat their header or lead with a negated term. `copy-first-word`
- 0 occurrences of "the user", "please", "sorry", "oops" and "!" in user-facing strings, "I" and "my" only inside a declared character's bubble, "we" only where the sentence is about the company, and 0 gendered references the sentence does not need. `copy-voice`
- 0 em dashes and 0 en dashes in the string catalogue, 0 sales vocabulary anywhere in the interface, 0 chat leftovers, and no label above a headline or caption under a button that carries no fact. `copy-tells`
- Every string reporting a failed operation carries all 3 answers, the distinct failure sentences match the distinct moves rather than the 4 classes, and 0 of them lead with a code, blame the reader or spell out a settings path. `copy-error`
- 0 mechanism words, exception names or HTTP numbers in the string catalogue, sync, cache and queue only where the reader uses the word too, and every acronym either known to the audience or spelled out once. `copy-jargon`
- 0 field words reach a reader without their meaning in the same message, unless `PRODUCT.md` says the audience already uses them. `copy-term-first`
- 0 messages carry two ideas or more than 2 sentences, every message that asks for an action opens with its verb, and 0 idioms, puns or field slang appear. `copy-plain`
- Every line that points at something on the screen names it as drawn, describes the state shown at that moment, and points at an element that is visible and uncovered. `copy-on-screen`
- 0 field words that also have an everyday meaning are used for the everyday one, and those that must carry both are listed in `STACK.md` and explained in each sense. `copy-homonym`
- 1 term per concept across the catalogue, listed in `STACK.md`, with 0 second words used for variety, 0 uses of "click" and 0 confirmations whose verb differs from the control that raised them. `copy-terms`
- 1 case style per element type across every screen, the 4 iOS-fixed cases correct, whether the theme uppercases the label answered before the authored string is trusted (on Android Views that is `android:textAllCaps`), and 0 strings longer than a short label authored in capitals. `copy-case`
- Field hints show a format, each line standing in for missing content names its cause and the 2 empties with a next move end on the verb of the control that takes it, and 0 waiting lines claim unmeasured progress. `copy-absence`
- Every string and figure belongs to the product's domain, the screen shows at least one concrete value a reader would recognise, and the figures on it reconcile with each other. `copy-sample-data`
- Numbers are numerals, destructive strings state the exact count and object, and formatting and plurals come from the locale. `copy-numbers`
- Every figure shown, instructions and first-run lines included, comes from the product's own rules and never from a typed string, and every figure that describes what the product delivers is interpolated from the constant the behaviour uses, or lives in one named place the domain also reads, and no advertised ceiling is unreachable because of a limit elsewhere; every rating, count and ranking about the product is read from its source, with the ranker named; every quoted review is a real one with its source, and an award wreath names the award and the year. `copy-claims`
- Every usage description is 1 sentence-case sentence ending in a full stop, the control that opens the system dialog reads Continue or Next, and any data disclosure says why, what and how before the dialog with nothing unrelated bundled into it. `copy-rationale`

Read the strings in the running app, not in the catalogue. Terminology drift only shows up when the screens are walked in the order the user walks them, and a string that is correct in the file can still be the wrong length once the device's text size is applied to it.

## Reaches

The rules this file cites and the files that hold them. Open one when a citation above decides something this file does not.

- `heuristics/accessibility.md`: `a11y-alt-input`
- `heuristics/buttons.md`: `button-label`
- `heuristics/data-display.md`: `data-empty-null-zero`, `data-precision`
- `heuristics/feedback.md`: `fb-place`, `fb-confirm-test`
- `heuristics/forms.md`: `form-error`, `form-label`
- `heuristics/icons-and-imagery.md`: `icon-character`, `icon-stand-in`
- `heuristics/learning.md`: `learn-define`
- `heuristics/lists.md`: `list-end`
- `heuristics/localization.md`: `l10n-strings`, `l10n-expansion`, `l10n-format`, `l10n-plurals`
- `heuristics/navigation.md`: `nav-location`
- `heuristics/notifications.md`: `notify-lockscreen`
- `heuristics/permissions.md`: `perm-rationale`, `perm-purpose-string`
- `heuristics/search.md`: `search-scope`, `search-zero`
- `heuristics/settings.md`: `set-shape`
- `heuristics/states.md`: `state-error`, `state-retry`, `state-permission`, `state-empty`, `state-loading`
- `heuristics/touch.md`: `touch-destructive`
- `heuristics/typography.md`: `type-scaling`, `type-strings`
