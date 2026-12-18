# Buttons and controls

Everything a user taps to act or to choose: buttons, the floating action button, chips, tabs and segmented controls. Navigation structure is a separate question; this file is about the controls themselves and about which one wins.

A phone shows one screen at a time to someone who is usually doing something else. The whole point of a control vocabulary here is that the answer to "what do I do now" arrives before any reading happens.

Rules in this file, in order: `button-one-primary`, `button-choices`, `button-ladder`, `button-target`, `button-size`, `button-label`, `button-state`, `button-fab`, `button-chips`, `button-native`, `button-tabs`.

## `button-one-primary` One primary action per screen, and a second one owes a reason

This is the rule the rest of the file exists to protect, and it is the one generated screens break most often.

Emphasis is relative and nothing else. A filled button reads as *the* action only because the controls around it are not filled. Put two filled buttons side by side and neither one is primary any more: the visual system says both are the answer, so the user has to stop and decide which, and that decision is one you were supposed to make for them.

**Count them.** Look at the screen as the user sees it and count the filled, prominent or otherwise heaviest controls visible at once. The answer is one, or zero on a screen that only reads or browses. Two with no reason recorded is a defect, not a preference.

What counts in that number:

- the button pinned to the bottom, the one in the top bar, and the one inside the content, all at the same time;
- the FAB, which is a primary action and not an exception to the count;
- controls that live in different files or different components but land on the same glass. The count is per screen, not per widget.

A sheet, a dialog or a full-screen modal is its own decision point, so it gets its own single primary, and while it is open it owns the count.

When two actions feel equal, the first reading is that the screen has two jobs. Split it, or pick the one the product wants and demote the other. Save and "save and add another" are not two primaries: one is the primary and the other is a secondary, a menu item, or a checkbox next to the first.

**Default.** One primary, or none.
**Exception.** A screen whose whole job is a choice between two outcomes the product has no preference between, where ranking them would be the product putting its thumb on the scale: answer or decline a call, approve or reject a request, keep mine or keep theirs in a conflict, pick one of two plans being compared. There the pair is the primary. Both carry the same weight, sit side by side at the same height, and nothing else on the screen competes with them. The pair takes the rung the platform gives two equal choices, tonal or outlined for both, never filled for both, since two filled buttons read as the product recommending each, and the destructive answer of the two keeps its colour only on its label or icon. Where side by side does not fit, the longest label at the person's text size or a hand that needs the full width, they stack, same height, same treatment, with space between them rather than extra height (`button-size`), and the order is the one the platform uses for that pair.
**Reason required.** The brief's `primary_action` names both labels and says in one line why neither is preferred. "Both seemed important" is not that line: if the product would rather the person chose one, that one is the primary.

Cancel, Back, Skip and Dismiss are never the emphasized control. They are the exit, and the exit does not need to be sold. A destructive action is not the top of the ladder either: it is a role of its own, it keeps its distance from the frequent controls, and it is never the primary of a screen the user opened to do something else.

## `button-choices` A decision offers as many options as can be compared, and says which one to start from

Every option added to a decision is read before any is taken. Options that stand side by side, plans, amounts, the answers in a sheet, are few enough to be compared in one look: two or three where each carries a price or a sentence.

Past that, the set changes shape instead of growing: the common ones up front with the rest one step away, a list grouped under headings, or a search field. A likely answer arrives preselected where one is honest, so the person confirms instead of choosing (`set-default-first`). This is about choosing one answer. A catalogue being browsed is a list, not a decision.

## `button-ladder` Use the ladder the platform already defines

Below the primary there are two useful rungs, no more: a secondary for the alternative, and a quiet tertiary for the optional. Reach for them by name instead of inventing a parallel set of styles.

- **Material:** filled, then filled tonal, then elevated, then outlined, then text, in that order of weight, with the FAB sitting above all of them for the one action a screen exists for.
- **iOS:** prominent, then bordered, then plain. On recent versions the same ladder is expressed through the system glass styles, which is where translucency comes from; a hand-built blur behind a button is not the same control.

The iOS convention worth knowing: the primary action there is frequently a navigation bar item or a plain tinted row of text, not a large filled block in the middle of the content. A full-width filled button dropped into an iOS settings screen is an Android accent, and it reads as one.

Buttons offered together, a footer pair, a primary with its alternative, the choices in a sheet, share one shape, one height and one width rule, and emphasis is the only difference between them: a filled pill beside a square outlined block reads as two components that happened to land side by side.

Three different button styles at the same rank on one screen is the composite look of a screen assembled from parts. Pick a style per rank and hold it, then style it once in the theme rather than at each call site, because twenty locally styled buttons are twenty future inconsistencies. The same action wears the same control everywhere in the app: if Save is filled on one screen and a text button on the next, one of them is wrong.

Button labels sit at the label role of the type scale, which on Material is 14sp at weight 500. Not 400, and not bold.

## `button-target` The drawn height is not the touch target

Material's default button is 36dp tall, with a size range that runs from 32dp to 56dp, and the framework component quietly extends its own touch area to reach the 48dp floor. Draw that button by hand at 36dp with no extended area and it is a target that fails, while looking identical to the one that passes.

The whole control is tappable, not the text inside it. A full-width primary at the bottom of the screen is a good fit for a thumb, and it is also a large accidental target, so nothing destructive belongs beside it.

## `button-size` A button is sized for the finger and the label, not for the emphasis

Emphasis comes from the ladder (`button-ladder`), never from size. The target floor is `touch-floor`, and a primary sits at the platform's button height: about 48 to 56 tall, as wide as its label needs or the full width of the column when it is the screen's one action. Past that, extra height buys nothing a finger can use and costs the fold.

- Who is holding the phone does not change the height. Older hands, low vision, a tremor, a glove: the answer is the platform height, the label at the label role of a ramp already moved up for them (`type-roles`), more space between controls (`touch-spacing`) and the person's own text size setting (`type-scaling`), which grows the button by itself. A button drawn taller than the platform's, at 64, 80 or 96, with title-size type inside, is not easier to hit, it is a panel that pushes the content off the screen and reads as broken or as an alarm. Testers rate it "surreal".
- Two stacked full-width buttons are the same defect twice. Where both answers matter equally they sit side by side at the platform height, and they stack only when the person's text size makes the labels not fit side by side; stacked, they stay at the platform height and gain space between them, never height.
- A tool that acts on one point of the content, a split at the playhead, a pin on a map, a handle on a crop, is an icon button attached to that point, with its name for the screen reader and a tooltip or a short label beside it. A wide pill riding the playhead covers what it is meant to cut.
- The exception is a surface used without looking, a tap-anywhere alarm, a full-screen shutter, an eyes-free player, where the whole region is the target and is drawn as a region, not as a giant button.

## `button-label` The label says what will happen

Write the verb of the action and the object it acts on: Send, Pay 42, Delete photo. OK, Submit and Yes describe nothing, and Yes in particular forces the user back up to reread the question.

- No trailing period, and never "click" on a device with no cursor.
- Keep it short enough to survive translation and a 200% text size, and decide now what a long label does: wrap onto a second line and let the control grow taller, never scale the text down to fit (`type-scaling`), never quietly truncate the verb.
- An icon-only button carries an accessibility label saying the action, not the picture. On Android, navigation destinations always carry a visible text label as well.

## `button-state` A button has four states, and two of them are usually missing

Rest and pressed are covered by the touch rules. The two that get skipped:

**Disabled.** A primary that starts disabled at the top of an empty form gives the user nothing to act on and no reason why. Prefer leaving it enabled and answering on tap with what is still missing, pointed at the field that is missing it. Where disabled is genuinely right, the reason has to be visible next to it, not inferred. A send control beside an empty composer is the case where disabled is right and the empty field is the visible reason; how a composer handles it is `chat-composer`.

Disabled also promises that something the person can do will enable it. A control nothing on this screen can ever enable, in the configuration the person is in, is not disabled, it is absent: a pager over a single page, a sort control over one item, a next and previous pair with nowhere to go, a range the data source does not keep. Offering an option the system cannot answer is the same defect one step later, when the person picks it and gets an empty result that looks like no data.

**In flight.** The moment it is tapped, the control stops accepting taps and says that work is happening, in place, at the same width, so the layout does not jump under the finger that is still there. A button that looks identical during a three second request gets pressed again, and the second press is a duplicate order.

## `button-fab` One FAB, for the action the screen exists for

The FAB is Material. It does not belong in an iOS build, where the same action goes in the navigation bar or the toolbar.

Where it is right, it *is* the primary action of that screen, which means there is no second filled button underneath it competing for the same job. One per screen. Stacked FABs, a FAB spent on something secondary, and a speed dial that unfolds into four more FABs are all the same mistake: a menu wearing the costume of a primary action.

Use the extended form when the action needs a word to be understandable, since an icon alone rarely carries a verb. And remember it floats over content: the scrolling list underneath needs bottom padding equal to the FAB plus its margin, or the last row spends its life beneath it.

## `button-chips` Chips are not small buttons

Four kinds, four jobs. Assist chips offer an action in context. Filter chips narrow a set and can be multi-selected. Input chips represent something the user already entered and can remove. Suggestion chips offer content the system is proposing.

- Selection has to be legible without color: a check mark, a filled container, a shape change. A chip that only changes tint when selected disappears for a good share of users.
- A row of chips scrolls horizontally. Letting them wrap turns a filter row into a growing wall that pushes the content it filters off the screen.
- Chips do not carry the primary action, and they are not a navigation control. A chip that changes screen is a tab wearing the wrong clothes.

## `button-native` The platform's control is used, and a rebuilt one keeps everything it did

A switch, a slider, a segmented control, a date or time picker, a menu and a share sheet come with the platform, with their timing, their haptic, their states and their place in the accessibility tree already right. A person has used the real one thousands of times, so every difference in a copy is noticed by the hand, whether or not it could be named.

One is rebuilt only where the design needs something the platform control cannot be styled into. The rebuild then owes what was replaced: the same role, name and state to assistive technology, the same haptic on the same moment (`touch-feedback`), a pressed state, the disabled state, the gesture as well as the tap, and timing matched against the real one side by side on a device. A custom filled control with no platform pressed idiom shows the press by dimming or shrinking very slightly, and returns on release.

## `button-tabs` Tabs are navigation, not action

Three to five destinations, and they are the top level of the app rather than a place for actions. They belong at the bottom, where the thumb is.

- Every destination is labelled. Icon-only navigation asks the user to guess, and the guess is wrong often enough to matter.
- The selected destination is obvious without relying on color alone: an indicator, a filled icon variant, a weight change. Selection changes how an item is drawn and never where it sits: the selected icon, label and indicator occupy the same box as the resting ones, so nothing in the bar moves when the selection does.
- The order is the one the person already knows from other apps: where the product has them, the home destination first, the person's own account or settings last, and the product's main destination between. A bar read in a new order is a bar read by guessing, and the product's identity belongs in what its destinations hold.
- The set does not change from screen to screen, and it stays on screens pushed inside a tab. Tabs that come and go stop being a map. The one exception is a pushed screen that owns the bottom edge itself: a conversation with its composer, a checkout with its pay bar or any pinned action bar, full-screen media, a camera. There the bar steps aside for that screen and comes back on the way out, because stacking a composer over a tab bar is the third bar `layout-chrome` forbids. A camera that is itself a destination keeps the bar, which then continues the camera's dark surface under the capture controls as one block (`layout-system-bars`).
- An action in the middle of the bar, a raised plus, a record button, a send or a scan, is the most common way this breaks. It is a primary action standing in a destination's place: it counts under `button-one-primary` on every screen the bar appears over, it has no stack to return to, and on the one screen where it is not wanted it is still the loudest control. It belongs on the screens it acts for. Where the job is big enough to be a place, it becomes a destination whose screen opens on that action.
- A search button set apart at the trailing end of the bar is the system's own presentation of a search destination on current iOS, not an action, and it is one of the destinations (`search-placement`).
- Top tabs and bottom tabs on the same screen is two navigation systems arguing. Pick one. Two or three views of the same destination switched at the top, Following and For you over a feed, is a segmented switch inside that destination rather than a second tab bar, and it follows the segmented control line below.
- A segmented control is not a tab bar. It filters or switches the view in front of the user, it holds about three options, and past that it becomes a menu or a filter screen.

## Check

Review answers each of these against the code, pointing at the line:

- At most one primary action is visible on the screen, counting the bottom bar, the top bar, the content and the FAB together, any sheet or dialog carries its own single primary, and a pair of equal primaries exists only where the brief names both and says why neither is preferred. `button-one-primary`
- Options shown side by side for one decision can be compared in one look, a longer set is grouped, searched or cut to the common ones with the rest one step away, and an honest likely answer is preselected. `button-choices`
- Emphasis comes from the platform's ladder, one style per rank, styled in the theme rather than per call site, and the same action looks the same across screens. `button-ladder`
- Every button's touch area reaches the platform floor even where the drawn height is smaller. `button-target`
- Every button sits at the platform height, about 48 to 56, whoever the person is, with its label at the label role, emphasis comes from the ladder rather than from size, an equal pair sits side by side unless the text size forces a stack, and a tool acting on one point of the content is an icon button attached to that point. `button-size`
- Labels name the action and its object, are capitalised as `copy-case` requires, and survive the longest translation at the largest text size. `button-label`
- Disabled states explain themselves, no control is shown that nothing on the screen can enable, no option is offered that the data source cannot answer, and every button that starts work becomes unpressable and shows it, without resizing. `button-state`
- At most one FAB, holding the screen's defining action, absent on iOS, with the list underneath padded to clear it. `button-fab`
- Chip selection is visible without color, chip rows scroll instead of wrapping, and no chip is doing a tab's job. `button-chips`
- Switches, sliders, segmented controls, pickers, menus and share sheets are the platform's, and each rebuilt one has a stated reason and keeps the role, state, haptic, pressed and disabled looks and gestures of what it replaced. `button-native`
- Three to five labelled destinations, home first and the person's own account last, a selected state that is not color alone and moves nothing, no action standing in the bar in a destination's place, one navigation system per screen, and the bar present on every pushed screen except one that owns the bottom edge with a composer, a pay bar, full-screen media or a camera. `button-tabs`

`button-native` is answered on a device, a rebuilt control beside the platform's own: the timing, the haptic and what the screen reader announces do not show in the source.

## Reaches

The rules this file cites and the files that hold them. Open one when a citation above decides something this file does not.

- `heuristics/chat.md`: `chat-composer`
- `heuristics/copy.md`: `copy-case`
- `heuristics/layout.md`: `layout-chrome`, `layout-system-bars`
- `heuristics/search.md`: `search-placement`
- `heuristics/settings.md`: `set-default-first`
- `heuristics/touch.md`: `touch-floor`, `touch-spacing`, `touch-feedback`
- `heuristics/typography.md`: `type-roles`, `type-scaling`
