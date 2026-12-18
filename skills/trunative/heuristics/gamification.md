# Gamification

Counts, runs and goals the app keeps about the person's own use: a run of days, points, a level, a badge, a weekly ranking, a goal with a deadline. Each one is a promise the app makes back to the person: do the thing and the number grows. Every rule below is about keeping that promise legible, from the moment an act counts to the day a run breaks. The run of days, the streak, comes first because it is the mechanic most apps add first and the one that goes wrong in the most visible way.

The motion of a milestone, its order, its skip and its reduced form, is `motion-milestone`, and the screen that closes a task is `fb-completion`. Pressure patterns built on these mechanics (loss framed reminders, paid repair, friend streaks, leagues tuned to churn, expiring offers) are catalogued in `flow/dark-ux.md` and depart from the rules here on purpose, with an exception recorded. Currency, lives and anything bought is `heuristics/economy.md`.

Rules in this file, in order: `gamify-earned`, `gamify-day`, `gamify-today`, `gamify-before`, `gamify-strip`, `gamify-next`, `gamify-scale`, `gamify-protect`, `gamify-record`, `gamify-points`, `gamify-level`, `gamify-in-task`, `gamify-rank`, `gamify-quest`, `gamify-badge`, `gamify-chance`, `gamify-voice`.

## `gamify-earned` A day counts for the act the product exists for, and its screen follows that act [P1]

A run that grows when the app is opened measures the reminder, not the habit, and people learn the cheapest act that keeps the number alive.

- The day counts when the person completes the core act: a lesson finished, a workout logged, a page read, a plant watered. Opening the app, tapping a notification or watching an ad never counts.
- The celebration plays immediately after the act that earned it, on the first completion of the day. Later completions that day update the counter without the screen.
- What counts and by when is stated once, at the start of the first run, in one line: "One lesson a day, before midnight, keeps it going."
- A count is celebrated only where growing it is good for the person. Where the tracked quantity is one they want less of, drinks, spending, screen time, the run and the celebration count the days of less.

## `gamify-day` The day is the person's day, and the count survives every device [P1]

A run is progress the person built over weeks. Losing it to a time zone, a reinstall or a phone left offline is the P0 case `state-interrupt` names for progress, with the person watching it happen.

- A day ends at midnight in the time zone where the act happened, and a trip across zones never breaks a run. Calendar day or rolling twenty four hours is decided once and held everywhere (`data-time-relative`).
- The count lives on the account, so a reinstall, a second device or a restored backup shows the same run.
- An act completed offline counts for the day it was done, even when it syncs after midnight (`state-queued`). The screen counts it at once and never waits for the server to celebrate.

## `gamify-today` The counter says whether today is done

The counter on the home screen answers one question before any other: does the person still owe something today?

- The mark has distinct states: done today, not yet today, protected today. They differ in shape or fill as well as colour (`color-not-alone`), for example a filled flame and an outlined one.
- The counter's accessible name reads the state as words: "12 day streak, today not done yet" (`a11y-name`).
- The counter is a control that opens the record (`gamify-record`), never decoration.

## `gamify-before` The celebration starts from the state before the act

A number that is already 5 when the screen appears reports a fact. A number that is 4, unlit, and then becomes 5 shows the person that they changed it.

- The first frame shows yesterday's count and today's mark unlit. The mark lights, then the figure moves to the new value, following the order in `motion-milestone`.
- A protected day being used shows the protection first, then the run continuing past it, so a frozen mark thawing into today's mark tells the person what happened without a sentence.
- The figure is set in tabular figures with room for the next width, so 99 becoming 100 does not shift the line under it, and only the digits that change move.
- One success haptic fires when the figure changes (`touch-feedback`), and the new count is announced once as a sentence (`a11y-announce`).

**SwiftUI**

`.contentTransition(.numericText(value:))` on the text, the change inside `withAnimation`, and `.monospacedDigit()` on the font.

**Jetpack Compose**

`AnimatedContent` keyed on each digit with a vertical slide, and `fontFeatureSettings = "tnum"` on the style.

**Flutter**

One `AnimatedSwitcher` per digit, keyed by the digit, with a `SlideTransition`, and `FontFeature.tabularFigures()` on the style.

**React Native**

One clipped column per digit moved with Reanimated on `translateY`, and `fontVariant: ['tabular-nums']` on the text.

**Mobile web**

One clipped column per digit moved with `transform`, and `font-variant-numeric: tabular-nums`.

**Unity**

One TextMeshPro text per digit moved on its own, inside an `<mspace>` tag so every digit keeps the same width.

**Any other stack**

Each digit animated on its own, on tabular figures, so unchanged digits hold still.

## `gamify-strip` The run is shown as days, with today among them

A figure alone says how long. The days around it say what it is made of and what comes next.

- Beside the figure, a strip of the current week: days done, today, and the days still ahead, which stay visible and empty so the next one is a place the person can see.
- Today's mark arrives in sequence after the earlier ones, and the figure rises with it (`motion-milestone`).
- Consecutive done days are joined into one band, so a run reads as a run. A gap breaks the band where it happened.
- A protected day has its own mark, distinct from done and from missed, and is never drawn as a day done.
- The strip is one accessible element with a summary, "Monday to Thursday done, today done, two days ahead", rather than seven unlabelled marks (`a11y-collection`).

## `gamify-next` The next goal is in reach, counted in days, and taking it on is a choice

The screen after the count is where the person decides about tomorrow. A goal months away gives them nothing to decide.

- One line after the count names the nearest target in days: "3 more days to a full week."
- Targets sit close together early and spread out later: three days, a week, two weeks, a month, then round numbers.
- A commitment the person makes is offered as a choice among near goals, and declining it costs nothing. Reaching it is said on the day it is reached.
- The action that follows is one: continue, or the next act. A second offer on the same screen is `game-result`.

## `gamify-scale` The size of the celebration follows the size of what was reached

A run of 150 days and a run of 3 days played with the same screen teaches the person that neither one matters. The same holds for every count in this file: the hundredth lesson and the third one do not share a celebration.

- An ordinary day, an ordinary lesson, an ordinary level of points gets the short sequence, or no screen at all where the counter on the next screen already shows the change. The first time, a full week, a goal met, a new level and round numbers get the long one: the ground changes colour, a character takes a pose kept for milestones, the figure gets the whole screen.
- A milestone may offer sharing, an ordinary day does not. What is shared is a picture of the milestone in the app's art with the figure on it (`share-payload`), and never personal data the person did not see on screen.
- The long sequence keeps every obligation of `motion-milestone`: the action takes a tap from the first frame, and a tap elsewhere ends it.

## `gamify-protect` A protected day is said as protected, and a broken run keeps what was earned

A run ends sooner or later for everyone who keeps one. What the app shows that day decides whether the person starts a new one.

- When a protection is used, the screen says so on the next open: the day it covered and how many protections remain.
- When a run breaks, it is said once, plainly, with the length it reached. The count starts again from the next act, never from a scolding screen.
- The longest run and the total of days done stay on the record, so a break never erases everything (`gamify-record`).
- An offer to restore a broken run states its cost and its deadline, and declining it leaves the record untouched (`econ-cost-shown`).

## `gamify-record` The counter opens a record of every day counted

The run is the person's own history, and the counter is the door to it.

- The record shows the current run, the longest run and the total of days done, then a month calendar with each counted day marked, today outlined, protected days in their own mark, and earlier months a swipe away.
- A run in the calendar is drawn as the same joined band the strip uses (`gamify-strip`), so the two screens read as one object.
- When the celebration hands over to the record, the strip's marks travel into their days on the calendar (`motion-milestone`).

## `gamify-points` Points come from the act, and the total shows where they came from

A points figure that grows by rules the person cannot see is a number the app made up. They stop reading it, and then it moves nothing.

- Points are earned by the core act and by how it went, never by opening, watching or sharing (`gamify-earned`).
- The summary after a task splits the total by source, each with its own figure: the act, accuracy, speed, a bonus. A multiplier or a bonus arrives as its own visible beat that changes the figure in front of the person, never as a total that is larger than its parts.
- A figure too large to picture is given one comparison in a unit the person already knows, with the working in one line: "9,000 flights of stairs, about three times the height of Everest at three metres a flight."

## `gamify-level` A level shows where it started, both ends, and the distance in the act's own unit

A bar with no ends is decoration, and a distance in points the person cannot convert is a distance they cannot plan.

- The bar fills from the value before the act to the value after it (`gamify-before`), with the current level at one end and the next at the other, labelled.
- The distance to the next level is said in the core act's unit, three lessons, two workouts, as well as in points where points exist.
- Crossing a level is a milestone (`gamify-scale`), and what the new level changes, if anything, is said on it. A level that unlocks nothing is a number and is not presented as a reward.

## `gamify-in-task` Inside a task, the reward rides on what is already on screen

A run of right answers, a set finished, a combo reached: the person is in the middle of something, and the next item is what they want.

- Feedback during a task lives in the element that persists through it, the progress bar, the counter, the score, which changes, flashes once or carries a short label, and the next item arrives on time.
- Nothing clears the screen, holds the next item or asks for a tap in the middle of a task. The full-screen beat is kept for the end of the segment, where `fb-completion` and `motion-milestone` take it.
- An award earned in the middle of a task arrives as a non-blocking notice that names the condition met, "ten workouts before 8 am", and leaves without a tap (`fb-ladder`), and the completion screen lists it again.

## `gamify-rank` A ranking keeps the person's own row in view and names its cut-offs

A league or a leaderboard is read for one row, the person's, and for one question, which side of the line they are on.

- The person's own row is always visible, pinned where the list would scroll it away.
- A promotion or relegation line is labelled with its rank number and the time left in the period, beside the line.
- A change of position is shown as rows moving to their new places, the person's row last, so the change reads as a change.
- Another person's gain is never an alert, a flash or a notification aimed at this person. A ranking among strangers is something the person joins, and leaving it keeps every other count intact.

## `gamify-quest` A goal with a deadline states what remains and when, and saying no is as easy as yes

A weekly quest, a weekend challenge, a monthly target: the deadline is the mechanic, so it is stated, and the person decides.

- The goal states what remains in the core act's unit and the deadline as a day and time in the person's zone: "3 lessons left, ends Sunday at midnight."
- Accepting and declining sit side by side with the same weight. A single button whose label is the acceptance ("I'm in") is a choice with one answer.
- A goal missed is said once, plainly, and nothing earned toward it is taken away.

## `gamify-badge` A badge names what was done, sits in a record, and says what it does

A badge is a sentence about the person. A badge that cannot be read back later, or does not say what earned it, is a sticker.

- Each badge states the condition met, in the act's terms, on the screen that awards it and in the record where it stays.
- Badges live in a record the person can open, earned ones dated, unearned ones with their condition visible, and a collection shows collected out of total.
- A badge that comes in tiers shows its tiers in one row: the one just earned marked new, the ones before it kept, the next locked with what it takes.
- A badge that unlocks something, a theme, a tool, says what and offers it in one tap. One that unlocks nothing is not presented as if it did.
- A share or rarity figure on a badge ("held by 4% of players") is read from the data at display time (`copy-claims`).
- Anything else an act unlocks (a theme, a skin, an accessory for a character) is listed the same way: locked ones keep their place with the condition and what is left in the act's unit, and a tap answers with both.

## `gamify-chance` A random reward shows what it could be before it resolves

A chest, a box, a spin: the reveal is the fun, and hiding the possible outcomes turns it into a slot machine.

- The possible outcomes, tiers or contents are visible before the reveal, with their odds where they differ, and the reveal says which one came.
- A free random reward is never followed by a paid re-roll, a paid upgrade of the tier, or an offer to open another. Anything paid with a random outcome is `econ-contents`.
- A draw or raffle shows the number of entries or the odds, and the draw date, beside the control that enters it.

## `gamify-voice` The count praises the act and never threatens the person

The person did something. The copy around the number says what, in their terms.

- The line under the figure describes the act: "5 days of practice", "You watered it every day this week."
- No copy warns of loss, guilts, or uses a sad character, on the celebration, the home counter or a confirmation to stop. A reminder about an unfinished day is one the person turned on (`notify-earns-it`).
- Before the first counted day there is no "0 day streak" (`learn-no-score-yet`). Zero exists only as the first frame of day one's sequence.

## Check

Review answers each of these against the code, pointing at the line:

- The run counts only the core act, never an open, a notification tap or an ad; the celebration plays straight after the first completion of the day and not on later ones; and the rule of the day is stated once in one line. `gamify-earned`
- Days end at local midnight of where the act happened, the run is stored on the account, and an act done offline before midnight counts for that day after a late sync. `gamify-day`
- The home counter distinguishes done, not yet and protected by shape as well as colour, says the state in its accessible name, and opens the record. `gamify-today`
- The sequence opens on yesterday's count and an unlit mark, a used protection shows before the run continues, the figure is tabular and only changed digits move, one haptic fires, and the new count is announced once. `gamify-before`
- A week strip shows done, today and the days ahead, joins consecutive days into one band, marks protected days apart from done ones, and reads as one element with a summary. `gamify-strip`
- One line names the nearest target in days, early targets sit close, a commitment is optional, and one action follows. `gamify-next`
- Ordinary days get the short sequence, milestones the long one, and sharing appears only on milestones with the art and the figure as the payload. `gamify-scale`
- A used protection is reported with the day and what remains, a break is said once with the length reached, the longest run and the total survive, and a restore offer shows cost and deadline. `gamify-protect`
- The counter opens a record with current run, longest run, total, and a month calendar using the strip's band and marks. `gamify-record`
- Points come only from the act and how it went, the summary splits the total by source with bonuses as their own visible beat, and a figure too large to picture has one comparison with its working. `gamify-points`
- The level bar fills from the previous value, both ends are labelled, the distance is said in the act's unit, and a new level says what it changes or is not presented as a reward. `gamify-level`
- During a task, rewards change the persistent element only, nothing clears the screen, delays the next item or asks for a tap, and a mid-task award is a non-blocking notice repeated on the completion screen. `gamify-in-task`
- The person's row is always visible, cut-off lines carry their rank and the time left, position changes move the rows, no other person's gain alerts this person, and leaving the ranking keeps the other counts. `gamify-rank`
- A deadline goal states what remains in the act's unit and the deadline in the person's zone, offers decline beside accept at equal weight, and a miss takes nothing earned away. `gamify-quest`
- Every badge states its condition where it is awarded and in a record, the record shows unearned conditions and collected out of total, a tiered badge shows every tier with the next one locked, a badge that unlocks something offers it, rarity figures are read at display time, and every other locked unlockable keeps its place with its condition and what is left. `gamify-badge`
- The possible outcomes and their odds show before a reveal, a free random reward is never followed by a paid re-roll, upgrade or another box, and a draw shows entries or odds and the draw date beside its entry control. `gamify-chance`
- The copy around the figure describes the act, nothing on the run's screens warns, guilts or saddens, and no zero count is shown before the first day. `gamify-voice`

Four of these are settled only on a device. `gamify-in-task`: reach a combo or a mid-task award and confirm the next item arrives with no pause and no tap. The other three: `gamify-day`: complete the act offline at 23:55, reconnect after midnight, and confirm the day counted; then move the device clock across a time zone and confirm the run holds. `gamify-before` and `gamify-strip`: play the sequence frame by frame in a screen recording and confirm it opens on the previous count with today unlit, that the figure rises with each mark rather than beside it, and that a screen reader reads the strip as one summary.

## Reaches

The rules this file cites and the files that hold them. Open one when a citation above decides something this file does not.

- `heuristics/accessibility.md`: `a11y-name`, `a11y-announce`, `a11y-collection`
- `heuristics/colors.md`: `color-not-alone`
- `heuristics/copy.md`: `copy-claims`
- `heuristics/data-display.md`: `data-time-relative`
- `heuristics/economy.md`: `econ-cost-shown`, `econ-contents`
- `heuristics/feedback.md`: `fb-completion`, `fb-ladder`
- `heuristics/game.md`: `game-result`
- `heuristics/learning.md`: `learn-no-score-yet`
- `heuristics/motion.md`: `motion-milestone`
- `heuristics/notifications.md`: `notify-earns-it`
- `heuristics/sharing.md`: `share-payload`
- `heuristics/states.md`: `state-interrupt`, `state-queued`
- `heuristics/touch.md`: `touch-feedback`
