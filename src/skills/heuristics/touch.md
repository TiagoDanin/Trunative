# Touch

A finger is not a cursor, and every rule here follows from three differences.

It is blunt: the contact patch is an oval of 16 to 20mm for a fingertip and more for a thumb pad, so the input is a smudge and not a point. It has no hover: there is no state between not touching and committed, so anything a desktop design revealed on the way to a click has nowhere to live. And it is opaque: the finger covers the thing it presses along with a ring around it, so feedback drawn under the contact point did not happen.

Add the fourth condition that belongs to the device rather than the hand: the grip changes constantly, often within a single task, so nothing can assume the phone is being held the way it was a moment ago.

## <Rule id="touch-floor" severity="p1" evidence="device" description="The target is the hit area, never the drawing" />

44pt on iOS, 48dp on Android, for everything a user can activate. Both land under a centimetre of glass, which is already smaller than the finger arriving at it. That is why they are floors and not goals.

The drawn control and the target are two different objects. A 24dp icon centred in a 48dp target is right; growing the icon to fill the target and shrinking the target to hug the icon are both wrong. Reach for the mechanism the stack already has:

<If stack="swiftui">
A minimum frame plus `.contentShape()`, so the padding is tappable and not just the glyph.
</If>

<If stack="compose">
`Modifier.minimumInteractiveComponentSize()`, which Material components already apply.
</If>

<If stack="flutter">
`MaterialTapTargetSize.padded`, or a sized box around the gesture detector with an opaque hit test behaviour.
</If>

<If stack="react-native">
`hitSlop` on the pressable.
</If>

<If stack="web">
Padding on the control, never margin, since margin does not take taps.
</If>

<If stack="unity">
A `RectTransform` sized to the floor carrying the raycast target, with the drawn icon as a child whose `raycastTarget` is off, or negative values in `Graphic.raycastPadding` to grow the hit area past the drawing. Under a `CanvasScaler` set to Scale With Screen Size the reference units are not dp, so convert the floor from `Screen.dpi` and check it on the narrowest supported screen.
</If>

<If stack="other">
Whatever the framework offers to grow a hit area past the drawn control without growing the drawing.
</If>

Two consequences that get missed. A list row is a target: full width, at least 48dp tall, and the whole row responds rather than the label inside it. And a target that is marginal at the top of the screen is worse at the bottom, where the thumb arrives at a shallow angle and the contact oval stretches.

The web accessibility floor is lower than the platform one and does not replace it. WCAG 2.2 asks for 24 by 24 CSS pixels at AA, with exceptions, and 44 by 44 only at AAA. On a phone the platform number wins, every time.

## <Rule id="touch-spacing" description="Two correct targets can still produce a wrong tap" />

Leave at least 8dp of dead space between neighbouring targets. Adjacent controls that each meet the floor still collect mis-taps, because the contact oval straddles the boundary between them and the system awards the tap to whichever one owns the centre.

Watch the places it concentrates: a row of icon buttons in a toolbar, a line of chips, a close control sitting beside another control, and two swipe actions revealed on the same row. When a target has to be smaller than the floor, the distance to its neighbours has to grow to compensate, which is the same trade WCAG makes with its spacing exception.

## <Rule id="touch-nested" description="One point answers to one target, and a picture of a control is not a target" />

When two pressables overlap, the system hands the tap to the innermost one and the outer one never hears it. So a control placed inside a tappable card is a hole in the card: a tap there does the control's job, or nothing at all, and never the card's.

That is right when the inner control is a real second action, a favourite on a row or a menu on a card. Then it is its own target, it meets `touch-floor` and `touch-spacing` against the edge of the card, and its tap does not also fire the card underneath.

It is wrong when the inner control is only drawn. A theme previewed on a sample screen, a keyboard skin in a store, a widget in a gallery of widgets, a mockup of an app inside a portfolio tile: these are pictures of controls, and they are content. They are excluded from hit testing and from the accessibility tree, so the tap goes to the card and a screen reader reads the card rather than a button that does nothing.

<If stack="flutter">
Wrap the drawn subtree in `IgnorePointer` and `ExcludeSemantics`.
</If>

<If stack="swiftui">
Give the drawn view `.allowsHitTesting(false)` and `.accessibilityHidden(true)`.
</If>

<If stack="compose">
Put no `clickable` inside the drawing, and lay `Modifier.clearAndSetSemantics {}` over it.
</If>

<If stack="react-native">
Give the drawn view `pointerEvents="none"`, with `accessibilityElementsHidden` on iOS and `importantForAccessibility="no-hide-descendants"` on Android.
</If>

<If stack="web">
Put the `inert` attribute on the drawn subtree.
</If>

<If stack="unity">
Put a `CanvasGroup` on the drawn subtree with `blocksRaycasts` and `interactable` off, or turn `raycastTarget` off on every `Graphic` in it, and register no `AccessibilityNode` for it in the `AccessibilityHierarchy`.
</If>

<If stack="other">
Take the drawn subtree out of hit testing and out of the accessibility tree, with whatever the framework offers for each.
</If>

A drawn control that still takes a tap is found by pressing it: it ripples, and nothing happens.

## <Rule id="touch-reach" description="The bottom third is the only easy part of the screen" />

Roughly half of phone use is one-handed, and about two thirds of that is a right thumb. A layout that only works for one hand fails a large minority of users, so check the mirror before shipping.

Three regions, mirrored for a left hand:

- **Easy:** the bottom third, leaning toward the side opposite the thumb. The primary action, the primary navigation and whatever gets used most.
- **Stretch:** mid screen and across to the far side. Secondary actions.
- **Hard:** the top corners, worst at the diagonal from the holding thumb. Search, settings, anything used rarely.

Past about six inches of screen, the top is not reachable one-handed at all. Anything essential up there needs a second path: a bottom sheet, a pull-down, a duplicate control in reach. A bottom tab bar is not a stylistic preference, it is where the thumb is.

Since the grip changes mid-task, the design has to survive the change rather than assume a posture. A control that only works while the phone is cradled in two hands is a control that fails while walking.

## <Rule id="touch-destructive" description="Distance is the safety mechanism" />

Delete, unsubscribe, cancel the order and send the payment do not belong in the easy region, and never beside something used often. The whole point of the hard region is that reaching it takes a deliberate second movement.

Prefer undo over a confirmation dialog. Undo is faster for the person who meant it, recoverable for the person who did not, and it does not train users to dismiss dialogs without reading them. When a dialog is the right vehicle instead is `fb-confirm-test`.

## <Rule id="touch-feedback" severity="p1" description="If it happened under the finger, it did not happen" />

Every touch gets an acknowledgement inside about 100ms, before the work behind it finishes. Latency between contact and response is the loudest quality signal a phone app has.

- The pressed state is mandatory, and it has to be visible with a finger parked over the middle of the control. Change the whole surface, not a small area at the centre.
- Use the platform's own idiom: a ripple originating at the contact point on Android, a highlight or dim on iOS. Invented feedback that neither platform uses reads as a malfunction.
- Confirmation of a result belongs above the touch point or in another region entirely, never underneath it.
- Disable the control while its action runs, or a second tap fires the same request twice.
- Haptics are a vocabulary, not decoration. One meaning per pattern, distinct signals for success and failure, nothing on scroll. Constant haptic feedback is worse than none.

The touch state set is its own thing: rest, pressed, long press where the element has one, dragging where it moves, plus disabled, loading, error and empty. `hover` does not exist here, and `focus` belongs to a hardware keyboard or switch control rather than to a finger. Nothing may hide behind either.

## <Rule id="touch-affordance" description="What looks pressable presses, and nothing else looks it" />

A finger cannot hover to find out, so the look of an element is the only promise it makes before the tap. Both ways of breaking that promise cost the same: a tap on something that does nothing reads as a broken app, and a control nobody recognises as one is a feature nobody uses.

- Nothing that ignores a tap wears the marks of a control: a raised shadow, a button shape, a filled pill, a chevron at the end of a row, an underline, the accent colour reserved for interactive text. A decorative card styled like a tappable one, a status shown as a chip, a heading in link blue, all invite a tap with nothing behind it.
- Everything that takes a tap carries one of those marks, or sits where the platform has already taught that position to act: a list row, a tab, a bar item. A tappable line of plain body text, a card with no edge or chevron that opens a detail, or an image that is secretly the only way into a screen is found by accident.
- A row that opens something shows it, with a chevron on iOS or the full-width ripple on Android, and a row that only displays a value does not borrow the chevron.
- One element, one promise. Where a tap on part of a surface acts and the rest does not, the acting part is drawn as its own control, which is `touch-nested`.

## <Rule id="touch-gestures" description="The edges belong to the operating system" />

A gesture that starts at a screen edge is competing with the OS and will lose. On iOS that is back from the left edge, the shade from the top left, the control panel from the top right, and home from the bottom. On Android it is back from either side, home from the bottom, and the shade from the top. Where a drag genuinely has to begin at an edge, claim the strip explicitly through the system's gesture exclusion mechanism and keep it as small as possible.

- The back gesture is the system's, and what this rule owns of it is the gesture: on Android the modern callback rather than an override of the old back method, keeping the predictive animation the system draws while the finger is still down and interpolating any custom transition from its progress. Where back lands, and a handler that consumes it and leaves no way out, is `nav-back`, and it is scored there and not twice.
- Use the standard gesture for the standard meaning. Repurposing pull to refresh, long press or edge swipe costs the user the muscle memory built by every other app on the device.
- Every gesture needs a visible equivalent, because a swipe-only action does not exist for someone who has never been shown it. That is the sighted half. The route for a reader, a switch or a keyboard is a named action, and `a11y-gesture` owns it.
- A gesture nobody discovers is a feature nobody has. Leave a partial reveal at rest, a grabber, or a one-time hint.
- Give a swipe region real height, and keep two swipeable things from overlapping where their gestures begin.

Content runs underneath the system bars on current Android targets, so a control pinned to the bottom edge without inset handling ends up beneath the gesture strip: visible, and not tappable. The inset geometry itself is `layout-insets`.

## <Rule id="touch-release" evidence="device" description="Whatever the finger moved keeps the finger's speed when it lets go" />

A sheet pulled down, a card swiped aside, a panel dragged open, a thumb thrown along a track: the release is where the person hands the object back to the app, and the app either carries on the movement the hand started or replaces it with one of its own. The replacement is what reads as fake, and it reads that way in the first second of use.

- Where it goes is decided by where it would land. At the moment of release the object has a position and a velocity, and the resting point those two imply is what picks between the outcomes, open or shut, kept or dismissed, this page or the next. A rule that reads position alone gets wrong the gesture people move on to once they trust the app, the quick one that barely travelled.
- How it gets there continues the hand. The settle is a spring from the app's one named set (`motion-model`) that starts at the speed the finger had, so a hard throw arrives fast and a gentle push drifts in. A curve of fixed duration after the release starts every object from rest, and that restart is visible.
- Nothing in flight is out of reach. A finger landing on a moving object stops it under the finger, and the drag that follows begins from that spot, not from wherever the object was heading.
- During the drag, the grabbed point stays under the finger: the object neither snaps its centre to the touch nor lags behind it.
- At an edge it gives a little rather than nothing. Dragged past its range it moves less than the finger does and returns when released, which says "this is the end" without saying "this is broken".

The platform's own draggable components, sheets, scroll views, pagers and the back gesture, already behave this way. The rule is for the ones built by hand, and building one to replace a platform component owes the reason `motion-platform` asks for.

<If stack="swiftui">
`DragGesture` reports `velocity` and `predictedEndTranslation` on its value, and the decision reads the predicted end. The settle is `withAnimation(.interpolatingSpring(duration:bounce:initialVelocity:))` seeded from that velocity, or in UIKit a `UIViewPropertyAnimator` built on `UISpringTimingParameters(dampingRatio:initialVelocity:)`, which stays interruptible.
</If>

<If stack="compose">
`AnchoredDraggableState`, which picks the anchor from position and velocity together. A hand-built drag tracks velocity with `VelocityTracker` and settles through `Animatable.animateTo(target, animationSpec, initialVelocity = velocity)`, and a new drag calls `snapTo` from the current value.
</If>

<If stack="flutter">
`DragEndDetails.velocity.pixelsPerSecond` on release, and the settle is `AnimationController.animateWith(SpringSimulation(spring, controller.value, target, velocity))`, with the controller stopped where it stands on the next `onPanDown`.
</If>

<If stack="react-native">
A `Gesture.Pan()` from Gesture Handler with the release velocity read in `onEnd` (`e.velocityY`), passed to Reanimated as `withSpring(target, { velocity: e.velocityY })`, or `withDecay({ velocity })` where the object coasts, all inside the worklet so the release never waits on the JS thread.
</If>

<If stack="web">
The browser keeps no velocity for a pointer drag, so it is measured from the last few `pointermove` samples, and the settle is a spring written once and reused. Where the content scrolls rather than drags, CSS scroll snapping on the container hands the flick to the browser's own momentum instead.
</If>

<If stack="unity">
`ScrollRect` with `inertia` on and `MovementType.Elastic` covers scrolled content. A hand-built drag implements `IEndDragHandler` and takes the velocity from the last frames' `PointerEventData.delta` over `Time.unscaledDeltaTime`.
</If>

<If stack="other">
The framework's velocity reading on drag end, handed as the initial velocity of a spring, never a tween of fixed duration.
</If>

## <Rule id="touch-long-press" description="A long press opens the platform's menu, and nothing lives only there" />

Holding a finger on a message, a row or a photo is where both platforms put the occasional actions on the thing under it: reply, copy, share, react, move, delete. It suits actions that belong to one item and are wanted now and then, and it is the wrong home for anything someone needs, because nothing on the screen says it exists.

- The press answers with the platform's own menu, anchored to the item, with the item lifted or previewed so it is clear which one the menu is about. A popover drawn by hand over a dimmed screen loses the system haptic, the drag-to-choose gesture and the screen reader's actions at once.
- Items are ordered by how often they are used, with destructive actions last, set apart, in the destructive role and never the first item under the finger (`touch-destructive`).
- A quick row above the menu, reactions or the one verb used most, is part of the menu rather than a second gesture.
- Every action in the menu is reachable without the long press: an overflow control on the item or on its detail screen for the sighted, and the same set as named actions for the screen reader (`a11y-gesture`, `touch-gestures`).
- The press itself never does something irreversible, and it means the same thing on every row of one list.
- The menu leaves on a tap outside it and on back, and its scrim covers the whole screen (`layout-overlays`).

<If stack="swiftui">
`.contextMenu`, with a `preview:` where the item needs one, and the destructive actions as `Button(role: .destructive)` in a `Section` of their own.
</If>

<If stack="compose">
`Modifier.combinedClickable(onLongClick = ...)` opening a `DropdownMenu` anchored to the item, with `HapticFeedbackType.LongPress` performed as it opens.
</If>

<If stack="flutter">
`CupertinoContextMenu` on iOS, and on Android a `MenuAnchor` opened from `onLongPress` with `Feedback.forLongPress`.
</If>

<If stack="react-native">
A native menu module recorded in `STACK.md`, such as `@react-native-menu/menu` opened on long press, rather than a popover drawn in JavaScript.
</If>

<If stack="web">
A long press on mobile web opens the browser's own menu, so the page offers a visible overflow control instead of claiming the press.
</If>

<If stack="unity">
Unity UI has no context menu. Detect the hold with the Input System's `HoldInteraction`, or `IPointerDownHandler` and `IPointerUpHandler` with a timer, open a menu panel anchored to the item, and give every action in it a visible control as well.
</If>

<If stack="other">
The framework's context menu component bound to the long press, never a popover built from scratch.
</If>

## <Rule id="touch-hold" evidence="device" description="A control that has to be held says so, fills while it is held, and has another way in" />

Holding a button until it fills is used to make an act feel deliberate or to stop a stray tap from firing it. Both work only when the person knows to hold: a tap that does nothing reads as a broken button.

- The words on the control say to hold, before the first touch.
- Progress is drawn from the first frame of the hold, outside the area the finger covers, and reaching the end is felt and seen.
- Letting go early, or sliding off, cancels and empties the progress. A short tap answers by saying to hold, never with silence.
- Reserve it for an act that happens rarely or that the product wants felt. On something done many times a day it is a delay, and on a destructive act it replaces neither undo nor the choice `fb-confirm-test` makes.
- A screen reader, a switch and a keyboard complete it with one activation, or through a named action (`a11y-gesture`).

## <Rule id="touch-keyboard" description="Half the screen, arriving without warning" />

The keyboard is not an overlay that happens to the screen, it is part of the screen for as long as someone is typing, and it deserves the same design attention as anything else that takes up that much room.

- The focused field stays visible when it opens. Test the last field of a form, not the first: the first one always passes.
- Which keyboard opens, and what its return key does, is decided per field rather than globally. `form-input` covers that in full.
- In a form the return key moves to the next field, and on the last one it submits.
- A fixed bottom action either rises with the keyboard or is reachable above it. Leaving it underneath means the user types and then cannot submit.
- What moves for the keyboard moves with it, on the system's own timing, both arriving and leaving. A guessed delay or a fixed duration leaves a gap on the way up and a jump on the way down.

<Check>

<Verify rule="touch-floor">Every interactive element measures at least 44pt or 48dp in its hit area, and list rows are tappable across their full width.</Verify>
<Verify rule="touch-spacing">Adjacent targets are separated by at least 8dp of dead space.</Verify>
<Verify rule="touch-nested">No point on the screen belongs to two targets unless the inner one is a real second action that meets the floor and does not fire the outer one, and every control drawn as content is excluded from hit testing and from the accessibility tree.</Verify>
<Verify rule="touch-reach">Primary action and primary navigation sit in the bottom third, and the layout was checked mirrored for a left thumb.</Verify>
<Verify rule="touch-destructive">Destructive actions sit outside the easy region, and the vehicle carrying the confirmation is the one `fb-confirm-test` selects.</Verify>
<Verify rule="touch-feedback">Pressed state is visible under a covering finger, feedback lands within about 100ms outside the occluded area, and nothing depends on hover.</Verify>
<Verify rule="touch-affordance">Every element carrying a control's marks (shadow, button shape, chevron, underline, interactive colour) responds to a tap, and every element that responds carries one of them or sits in a position the platform already makes interactive.</Verify>
<Verify rule="touch-gestures">No custom gesture starts in a system edge zone without an explicit exclusion, the system's back gesture keeps its own predictive animation, standard gestures keep their standard meaning, and every gesture has a visible equivalent on screen.</Verify>
<Verify rule="touch-release">Every drag built by hand picks its outcome from the resting point that position and velocity imply, settles on a named spring that starts at the release speed, stops under a finger that lands on it mid flight, keeps the grabbed point under the finger, and gives at the ends of its range.</Verify>
<Verify rule="touch-long-press">A long press opens the platform's menu anchored to a lifted or previewed item, ordered by use with destructive actions last and apart, every action is reachable another way and as a named action, nothing irreversible fires on the press, and the menu leaves on a tap outside and on back.</Verify>
<Verify rule="touch-hold">Every held control says to hold before it is touched, draws progress outside the finger, cancels on release or slide off, answers a short tap with the instruction, and completes with one activation or a named action for assistive input.</Verify>
<Verify rule="touch-keyboard">With the keyboard open, the focused field is visible and the primary action is reachable, what moves for the keyboard moves with it in both directions, and in a form the return key advances and the last one submits.</Verify>

<Device>Hit areas are measured, not estimated: read the bounds in the inspector or the layout tree. A target that looks big enough next to a 24dp icon is exactly the one that is not. `touch-release` is answered with a short fast flick and with a long slow drag released backwards, on the device and then on the frames of a recording, because a threshold on distance alone passes every slow test anyone runs at a desk. `touch-hold` is answered with a finger on the control: one short tap, one hold released halfway, one hold slid off, one full hold, and then one activation with the screen reader on.</Device>

</Check>
