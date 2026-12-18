# Navigation

There is one surface and nothing around it. No window title, no breadcrumb trail, no second pane still holding the place the user came from: the current screen is the entire map, and whatever it says about where it sits is all the user gets.

Then the session breaks. Someone walks away mid task, the system reclaims the process to free memory, a notification drops them into the middle of the app without passing the front door. Structure is the part of the design that has to survive all three, and it is decided in the router long before anyone looks at a screen.

`STACK.md` records which navigator this codebase uses and what its destinations are. This file is about the structure those choices produce. The tab bar as a control is `button-tabs`; the back gesture, the predictive animation and the system edge zones are `touch-gestures`. Container and restoration APIs per stack sit in `references/navigation-containers.md`, for one lookup rather than a read through.

Rules in this file, in order: `nav-depth`, `nav-container`, `nav-modal`, `nav-sheet`, `nav-back`, `nav-one-way`, `nav-back-control`, `nav-location`, `nav-scope`, `nav-deeplink`, `nav-tab-stack`, `nav-cross-tab`, `nav-drawer`, `nav-search`, `nav-restore`.

## `nav-depth` Three levels, and the job within two taps

Destination, list, detail. Three is what someone holds in their head without a map, and a fourth needs a reason written into `STACK.md`. Count it from a top-level destination to the deepest screen reachable under it.

The other half is distance: the job this app exists for, the one named in `PRODUCT.md`, is at most two taps from a top-level destination. Depth is cheap to add in a router and expensive in a hand, because every level is another screen to re-recognise after an interruption.

A fourth level is usually a filter wearing a screen. If the new screen is the previous list narrowed, narrow the list instead.

## `nav-container` The container comes from the relationship, not from convenience

Six containers, six different relationships to what is underneath them:

| Container | What it means | How it ends |
|---|---|---|
| Pushed screen | more about the thing that was tapped | back |
| Top-level destination | another section of the app, always available | selecting another one |
| Bottom sheet | a short task or a set of options belonging to the screen under it | swipe down, scrim, back |
| Persistent sheet | a second layer of the same screen, resized by the person, with the layer under it still live | it does not end: it collapses to its smallest height, which is `nav-sheet` |
| Full screen cover | a self-contained task that needs the whole screen | an explicit Cancel and a named commit |
| Alert or dialog | one decision that genuinely cannot wait | choosing an answer, and on Android a back dismiss unless that was turned off on purpose |

The reflex to watch is presenting everything modally. A modal is presented rather than routed, so unless the stack gives it a route of its own it has no address and no history, and someone who leaves it cannot get back to where they were. So a **place** in the app is pushed or is a destination; only a **task**, one the user starts, finishes and returns from, gets a sheet or a cover. Settings presented as a sheet is the usual tell.

The sheet, cover or dialog carries its own primary action: `button-one-primary`.

## `nav-modal` A modal is a task, and its exit is one you drew

On a phone the modal covers its parent, so there is no visible background to click away to and no window edge to close. The only way out is the one on the screen.

- Name both exits. Cancel abandons, and the commit is the verb of the task. A lone X leaves the user guessing whether the work was kept.
- Interactive dismissal is already on, so the line to look for is the one that turns it off: `interactiveDismissDisabled`, a sheet state that refuses to hide. It belongs only where dismissing loses work, and where it appears the question appears with it, which is not the same as trapping.
- Never open a modal over a modal. The second one is a pushed screen inside the first.
- A modal whose action leads somewhere else closes itself first, then navigates. A dialog left open while its button pushes a new destination outlives the flow that opened it: back lands on the stale dialog, its action can fire twice, and on some stacks it sits over the new screen. The modal ends the task, and the parent does the navigation.

## `nav-sheet` A sheet that stays is part of the screen, and the layer under it stays live

Results over a map, a queue over a player, the steps of a route over the route: the lower layer is the subject, and the sheet is a second layer of the same screen that the person resizes. It is not a task stacked on top, and the exits `nav-modal` asks for do not apply to it. Built from the modal sheet component it gets a scrim, a swipe down that dismisses and a background that ignores taps, which are three wrong answers here.

- The layer under it keeps taking touches at every height where it is visible: the map pans, a marker opens. A scrim appears, if ever, only at the tallest height, where the sheet has become the screen.
- A height has a reason: it shows a whole piece of what is inside, or it is one the platform already names. A fraction of the screen chosen by taste cuts a row in half on the next device.
- It rests at two or three heights, and the smallest still shows something useful, a title and a count of what is inside, rather than a handle on an empty strip. Swiping down at the smallest height does nothing, because there is nothing to leave.
- The height is state. It survives rotation and process death (`nav-restore`), and it does not snap back to a default each time the content under it changes.
- The layer under it frames its content inside the part the sheet leaves uncovered: a map recentres with padding equal to the sheet's current height (`map-camera`), and a list underneath ends above it (`layout-chrome`).
- Resizing the sheet and scrolling inside it are one gesture with a handoff. A drag grows the sheet until its tallest height, then scrolls the content, and at the content's top a downward drag shrinks the sheet again (`scroll-nest`).
- Back on Android collapses an expanded sheet to its resting height before it leaves the screen, which is back unwinding what is on top (`nav-back`). Every height can also be reached without the drag (`a11y-gesture`).

**SwiftUI**

A `.sheet` with `.presentationDetents`, `.presentationBackgroundInteraction(.enabled(upThrough:))` naming the largest height at which the layer under it stays live, and `.interactiveDismissDisabled()` so the smallest height is a floor rather than an exit.

**Jetpack Compose**

`BottomSheetScaffold` with a `sheetPeekHeight`. `ModalBottomSheet` is the modal one.

**Flutter**

A `DraggableScrollableSheet` in a `Stack` over the content, with `snap` and `snapSizes`. `showModalBottomSheet` is the modal one.

**React Native**

The non-modal sheet of the sheet library `STACK.md` records, such as `BottomSheet` rather than `BottomSheetModal` in `@gorhom/bottom-sheet`, with snap points and no backdrop at the lower ones.

**Mobile web**

An element fixed to the bottom edge with snap heights, inside the page. A `<dialog>` is modal.

**Unity**

Unity UI has no sheet. A panel anchored to the bottom edge, resized through `IDragHandler` to the resting heights it snaps to, with the layer underneath still taking raycasts wherever the panel does not cover it.

**Any other stack**

The framework's non-modal sheet, or a panel in the screen's own layout with resting heights, never its modal sheet.

## `nav-back` Back unwinds the stack and nothing else [P0]

On Android back is a system event that reaches every screen, sheet, cover and dialog, and the components dismiss the top surface with it already. That it exists and must not be swallowed is `touch-gestures`. iOS sends no such event: a full screen cover and an alert there end only through a control the app drew, which is what `nav-container` and `nav-modal` ask for. What is left here is what back means against the stack.

- Back pops the surface on top. It is not bound to a control that moves the user sideways to another destination, forward through a wizard, or backward through an edit.
- Intercepting it is allowed; ending in nothing is not. An interception resolves into a dismissal or a question, never into a screen that consumes the event and stays where it is.
- From a top-level destination that is not the start destination, back unwinds to the start destination first, and only leaves the app from there. Dropping someone out of the app from the third tab ends the session by accident. That unwinding is the stack emptying, not back being repurposed.
- Where an interception guards work that was typed and not saved, what happens to that work is `form-persist`.
- Whatever the screen laid over itself counts as the top: a reorder mode with its handles showing, a filter row the person pulled open, a multi-select bar replacing the title. The first back returns the screen to the way it was entered, and only a back from that plain state leaves it, the same order `nav-sheet` gives an expanded sheet.

## `nav-one-way` A door that closed stays closed behind the person [P1]

The stack is a record of places. A few events end the world some of those places described: an account now exists, an order went through, a subscription is active, the introduction was dismissed by either of its buttons, the person signed out. Write down the stack as it stands right after each of these. Anything on it that only made sense before the event is a screen back can reach and should not.

- What comes after the event is installed as the new base of the stack rather than added on top of the old one. From there back follows `nav-back` as it would from the start destination, so on Android the next back closes the app instead of reopening a form whose answer is already recorded.
- A gate raised in the middle of a task is the other case, and the place is what has to survive it. Someone who tapped a heart and was asked to create an account wanted the heart: once the account exists the gate leaves, the item is saved, and they are where they tapped. A locked tool that raised an offer reopens as the tool once the purchase clears. Sending either person to the home screen afterwards keeps the stack clean by throwing away the reason they came.
- Which side a cold open shows is read from stored state before anything draws (`splash-hold`, `splash-entry`). A launch that paints the account form and then swaps it for the home screen has told a signed in person, for one frame, that they were signed out.
- After signing out, nothing that showed the account's data is reachable by back.

**SwiftUI**

The door is a state the root view switches on, `if session == nil { SignInView() } else { MainView() }`, never a destination appended to a `NavigationStack` path. Past it, the path is emptied with `path = NavigationPath()` rather than popped one level.

**Jetpack Compose**

`navController.navigate(Home) { popUpTo(Auth) { inclusive = true } }`, naming the start of the finished flow so the whole of it leaves the back stack, not only its last screen.

**Flutter**

With go_router, `context.go` rather than `context.push`, and a `redirect` that reads the session so no route on the far side of the door can be reached. With `Navigator`, `pushAndRemoveUntil(route, (_) => false)`.

**React Native**

In Expo Router, `router.replace` past the door, `Stack.Protected` with a `guard` read from the session for the screens that only exist on one side, and `router.dismissTo` to finish a modal flow onto a named screen. In React Navigation, the screens on each side rendered conditionally from the session, or `navigation.reset` to the new stack.

**Mobile web**

`location.replace` or the router's `replace` option, so the history entry for the screen before the door is overwritten rather than kept one step back.

**Unity**

`SceneManager.LoadScene` with `LoadSceneMode.Single` past the door, and the Android back handler reading the current state rather than a list of scenes the app has visited.

**Any other stack**

The router's replace or reset past the door, never a push.

## `nav-back-control` A custom back control keeps the gesture it replaced

On iOS the edge swipe that pops a screen is wired to the system's own back button. Hide that button or swap it out and the gesture leaves with it, silently: `navigationBarBackButtonHidden`, a custom `leftBarButtonItem`, `setNavigationBarHidden`. The screen still shows something that looks like back, so nothing is visible in a screenshot, while everyone who navigates by thumb has lost the fastest way out.

Keep the system control. Where a custom one has to replace it, restore the interactive pop on that screen in the same place, and make sure the replacement still reads as back rather than as a new action.

## `nav-location` Every screen says where it is

There is no window title and no breadcrumb, so a screen that names nothing leaves its position to be inferred from the content. That inference fails fastest where it costs most: three levels down, on the screen a notification just opened, in an app that was closed a second ago.

Every pushed destination carries a title naming what it is, and every top-level destination carries its own. Where more than one screen leads to this one, the back control names the destination it returns to instead of showing a bare arrow. Which top-level destination is selected stays visible throughout, which is `button-tabs`.

## `nav-scope` What scopes the whole screen is on it, and changing it changes everything [P1]

Some values decide the meaning of every row on a screen without being any one of them: the address things are delivered to, the branch whose stock is shown, delivery against collection, the day a plan is for, the currency prices are in. Every price, time and availability below is true only for that value, and a person who cannot see it cannot tell the screen is answering a question other than theirs.

- The scope sits at the top of every screen it governs, as text showing its current value, and that text is the control that changes it. A setting two levels deep is not that.
- Changing it re-scopes everything at once: lists, prices, availability, counts and anything already chosen. What cannot carry over, a basket from the previous branch, items not offered at the new address, is named before the change goes through rather than discovered after it, and `fb-confirm-test` decides whether that takes a question.
- A value the app picked, the last address, a detected position, the first account, says it was picked and stays visible until the person confirms or changes it. A position from a stale fix carries its accuracy (`sense-accuracy`) and is never presented as where the person is.
- Where the scope is a date, today is one tap away from any other day, and the screen says which day it shows in words, not only through a highlighted number in a strip.
- The identity acting is the same shape, and `auth-active-account` owns it.
- The value survives the process like the rest of the place (`nav-restore`).

## `nav-deeplink` Arriving in the middle still needs everything above it

Phone apps are entered from outside constantly, and usually cold: notification, widget, share sheet, a link in a message, with the process dead and nothing in memory.

- Build the stack the user would have walked: start destination at the bottom, the linked screen on top, the ancestors in between. Android synthesises it from `navDeepLink` on the destination and React Navigation from the `linking` config, so there the answer is that the route is declared; on SwiftUI the path is rebuilt by hand, which is where this is real work. A linked screen whose back leaves the app is a dead end.
- Test from a killed process. The warm path passes by itself and hides the cold one, which is where this fails in production.
- A link that needs auth remembers where it was going and lands there after sign in, not on the home screen.
- A target that no longer exists lands on the nearest real screen and says what happened; what that screen says is `state-error`.
- The toolbar arrow on a screen entered from outside climbs this app's hierarchy. Wiring it to the same dismiss the device back calls hands the user back to the app they came from while pointing at this one.

## `nav-tab-stack` Each top-level destination keeps its own stack

Switching away and coming back returns to the screen that was left, not the root of that section. This is how people check one thing mid task and resume, and losing it costs them the work in progress on that branch.

The frameworks disagree on the default here, so it is a decision to make rather than a behaviour to inherit. Selecting the destination that is already selected is the way back to its root, and pops to it.

The stability of the destination set itself belongs to `button-tabs`.

## `nav-cross-tab` An item reached from another section opens where the person already is

Data does not respect the sections of an app. An order lists the product, a thread names the contact, a project holds its members, and each of those has a home under another top-level destination. Tapping one from here pushes its detail onto the current stack: the selected destination does not change, and back returns to the screen that was left, with its scroll and its filters intact.

Switching the tab to show the item in its home section is the tempting version, because the route already exists there. It costs the person twice. Back now lands on that section's list, which they never visited, and the screen they came from is one tab away in a state they have to rebuild. It also rewrites the other section's stack under the person who had left it somewhere on purpose, which is what `nav-tab-stack` protects.

A jump to another section is right only when the action is itself navigation to that section, "Show all in Library", and the control says so in its label.

## `nav-drawer` A drawer is not primary navigation on a phone

Navigation behind a hamburger costs a tap before it can even be read, and what people cannot see they do not use. The trigger also lives in the top corner, which is the hardest point on the screen to reach one-handed: `touch-reach`. iOS has no drawer convention at all, so a drawer there reads as a port.

Material allows the modal drawer at a phone's width, and this skill overrules that, with the cost stated: a map nobody sees, behind a control in the hard region, paid on every session. Primary destinations are visible without a tap. Where the app has more sections than the bar holds, the overflow is a destination of its own: a screen with a title and a back path, not a panel sliding over the app. A drawer that survives is a secondary surface for account switching, rare settings or a long secondary list, and every job `PRODUCT.md` names is reachable without opening it.

## `nav-search` Search becomes structure once a collection outgrows the thumb

There is no sidebar to park a filter tree in, and scanning by thumb gives out long before a list does. The trigger is what the collection is for: once people arrive at it to find one specific item rather than to browse, it needs search. Roughly 50 items is this skill's working number for where that flips, and an app whose content makes it lower or higher sets its own in `STACK.md`.

- Search that spans the app is a top-level destination with its own stack, not a screen pushed onto whatever happened to be open. Which surface it becomes, and everything inside it, is `search-surface`.

## `nav-restore` The process will be killed, and nobody asked for that

Backgrounded apps get reclaimed, on both platforms, without warning. Coming back to a different screen than the one that was left is a bug even when the process died in between.

What comes back is the place: the selected destination, its stack, the selection on the screen that was left, the filters that were applied, and the sheet that was open. Where in a collection the screen resumes is `scroll-restore`. The values in an unfinished form are `form-persist`. Saving at the moment the system says to save, and admitting anything that did not survive, is `state-interrupt`.

The cutoff is a decision rather than a default. Restore the exact place when the app was left within about the last day, and open at the root of its top-level destination beyond that, so nobody resumes into week-old content they have to work out. Record the number in `STACK.md`. Content refreshes on the way in; only the place is restored.

## Check

Review answers each of these against the code, pointing at the line:

- Hierarchy runs at most three levels below a top-level destination, or the fourth is recorded in `STACK.md` with its reason, and the app's main job is within two taps of one. `nav-depth`
- Nothing that is a place in the app is presented modally: a surface a deep link resolves to, or one that appears in the destination list, belongs in a pushed screen or a destination. `nav-container`
- Every modal names both exits, turns interactive dismissal off only where work would be lost and asks there, no modal opens over another, and a modal whose action navigates closes before the navigation runs. `nav-modal`
- A sheet that stays over a live layer is the non-modal component, the layer under it takes touches below the tallest height, it rests at a few heights with a useful smallest one that is a floor rather than an exit, its height survives restoration, the layer under it frames content in the uncovered part, the drag hands off between resizing and scrolling, and back collapses it before leaving. `nav-sheet`
- Back pops the surface on top, is not bound to a sideways or forward move, resolves every interception, leaves a mode the screen entered before it leaves the screen, and does not exit the app from a destination that is not the start destination. `nav-back`
- After each event that ends a state (account created, purchase cleared, introduction dismissed, sign out), the stack holds no screen that only made sense before it, a gate raised mid task returns the person to that task completed, and a cold open draws the correct side first with no frame of the other. `nav-one-way`
- No screen hides or replaces the system back control without restoring the interactive pop gesture alongside it. `nav-back-control`
- Every route builder sets a title, and a back control with more than one origin names where it returns to. `nav-location`
- Every value that scopes the screen is shown at its top as the control that changes it, a change re-scopes everything and names what cannot carry over before it happens, a value the app picked says so, a date scope reaches today in one tap and names the day in words, and the value survives the process. `nav-scope`
- Every deep link target opens from a killed process with a full stack above it, survives a sign in, and fails onto a real screen. `nav-deeplink`
- Each top-level destination keeps its own stack across a switch, and re-selecting the current one pops it to its root. `nav-tab-stack`
- An item whose home is another top-level destination opens on the current stack, the selected destination does not change, and back returns to the screen it was opened from, unless the control is labelled as a move to that section. `nav-cross-tab`
- Primary destinations are visible without a tap, and every job named in `PRODUCT.md` is reachable without opening a drawer. `nav-drawer`
- A collection people come to search rather than browse either carries a search field on its own screen or is covered by an app-wide search destination that keeps its query. `nav-search`
- The destination, its stack, scroll, selection, filters and the open sheet come back after the process is killed, and the restore cutoff is a set number rather than forever. `nav-restore`

`nav-deeplink` and `nav-restore` are answered by killing the process and launching from a link, not by reading the router. A graph that looks correct in the file is exactly the one that loses the stack on a cold link. `nav-sheet` is answered by touching the layer under the sheet at each resting height and by dragging from inside the sheet's own scroll, because a modal sheet styled to look persistent passes every static check. `nav-one-way` is answered by pressing back, the gesture and the system button both, straight after each door, and by opening the app cold while signed in: a router file that replaces correctly can still be undone by a redirect or a deep link that pushes.

## Reaches

The rules this file cites and the files that hold them. Open one when a citation above decides something this file does not.

- `heuristics/accessibility.md`: `a11y-gesture`
- `heuristics/auth.md`: `auth-active-account`
- `heuristics/buttons.md`: `button-tabs`, `button-one-primary`
- `heuristics/feedback.md`: `fb-confirm-test`
- `heuristics/forms.md`: `form-persist`
- `heuristics/layout.md`: `layout-chrome`
- `heuristics/maps.md`: `map-camera`
- `heuristics/scrolling.md`: `scroll-nest`, `scroll-restore`
- `heuristics/search.md`: `search-surface`
- `heuristics/sense.md`: `sense-accuracy`
- `heuristics/splashscreen.md`: `splash-hold`, `splash-entry`
- `heuristics/states.md`: `state-error`, `state-interrupt`
- `heuristics/touch.md`: `touch-gestures`, `touch-reach`
