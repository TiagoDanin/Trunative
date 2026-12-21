# Premium patterns

What well made screens do that a merely correct one does not. The rest of the rules say what a screen must not get wrong. These say what a screen can do to be wanted, and the premium pass in `flow/review.md` asks each one that applies as a yes or no question.

The file is opened for screens that sell (a paywall, an upgrade sheet), screens that start a relationship (a first run), the home a person returns to, a store listing and the app icon. A rule about a screen kind the screen is not is `n/a`. None of them outranks a rule that protects the person: `sub-terms`, `sub-billed-first` and `sub-trial-end` hold over every paywall rule here, and `a11y-name`, `color-contrast` and `motion-reduced` hold over every identity and motion rule.

## Paywall

## <Rule id="prem-result" severity="p3" description="The top of an offer shows what the person ends up with, not what the product contains" />

A before and after, a line plotting the person's trajectory with and without the product, or a promise with a figure in it. Features go lower or nowhere. Only 17% of paywall headlines sell an outcome, against 18% that sell access and 18% a free trial. Whatever is promised is delivered by the entitlement (`copy-claims`).

## <Rule id="prem-three-plans" severity="p3" description="Plans sit side by side in cards of one size, and the one the product recommends is set apart by an outline and a tag" />

Two or three plans, equal in size, so the comparison is made by reading and not by hunting. The recommended card is the one that wins the person most often, and none of the others is dimmed or hidden (`sub-plan-choice`). Among 100 top iOS paywalls, 62% show two plans, 73% use cards and 67% preselect the annual plan, and the plan that is preselected is the one most people keep.

## <Rule id="prem-per-period" severity="p3" description="Plans are priced against one short period so they compare at a glance" />

A yearly plan also shows its monthly or weekly equivalent, while the amount that will be billed stays the most prominent figure (`sub-billed-first`). A plan whose only job is to make the others look cheap is left out when the product can do without it. Only 4% of paywalls express the annual price per week, so doing it is rare and cheap to try.

## <Rule id="prem-today-zero" severity="p3" description="With a trial, the amount due today and the date of the first charge are written beside the button" />

The same facts `sub-trial-end` requires, placed where the eye is when the person decides: the zero due now, in the storefront's currency, and the calendar date billing starts.

## <Rule id="prem-trial-timeline" severity="p3" description="A trial is drawn as dated stops before the price is asked for" />

Access begins, a reminder arrives, billing starts, each with its day. The timeline answers what happens before it asks for money, and the reminder it shows is one the app really sends (`sub-trial-end`). Trials of 17 to 32 days convert from trial to paid at a median of 42.5%, against 25.5% for trials of four days or fewer, so a timeline is drawn to the length the product actually uses.

## <Rule id="prem-proof-at-button" severity="p3" description="Evidence that others use it sits against the action" />

The store's current rating, a count of people, or one real review, between the plans and the button or directly under the title. Numbers the product cannot show are `sub-honest`. Only 27% of top paywalls carry social proof, and tests that added it report lifts of 10% to 30% where it won.

## <Rule id="prem-name-title" severity="p3" description="The title speaks with something the person entered earlier" />

Their name, or the goal they chose, shown as they gave it. When the value is missing the title is complete without it, never a placeholder.

## <Rule id="prem-result-verb" severity="p3" description="The button names what happens for the person, and the way out is stated under it" />

The outcome in the person's words, with the trial or the charge it starts still named on the button (`sub-plan-choice`). Under it, in small text, the person is told they can stop at any time and where (`sub-cancel`).

## <Rule id="prem-situation-plans" severity="p3" description="Plans are named for the person who picks them, and the dearest leads" />

A name says who the plan is for or what it holds, where tier words say nothing. Leading with the dearest makes the next one read as a saving, only when the saving is real (`sub-discount`).

## <Rule id="prem-hero" severity="p3" description="The top third of an offer is one hero: an object, a character or the product at work" />

Rendered on a dark or graded ground, with the exit control still reachable and still contrasting against it (`sub-exit`). 54% of paywalls carry no image at all, so a hero is a difference the person can see.

## First run

## <Rule id="prem-ask-first" severity="p3" description="A first run asks about the person before it offers anything, one question to a screen" />

Progress at the top, the action fixed at the bottom of every screen, and an editable summary of the answers at the end. How many questions earn their screen is `onboard-questions`. The median first run has 5 screens, and a paywall inside the first run converts install to paid at 1.35% with a trial against 0.89% for one met later in the app. Multi-page paywalls inside the first run converted 12.41% against 9.07% for a single page in one vendor's data.

## <Rule id="prem-use-answer" severity="p3" description="A later screen speaks with an earlier answer" />

The person's name, a name they gave to someone close to them, the goal they picked. Replying to an answer in place is `onboard-reply`.

## <Rule id="prem-crunch" severity="p3" description="Before the offer, a named wait and one data-backed reason for the plan" />

A short processing screen that says what it is building, then a single fact with a chart that explains why the plan fits. The wait is as long as the work and no longer (`state-loading`), and the fact is one the product can stand behind.

## <Rule id="prem-core-in-onboarding" severity="p3" description="The person performs the product's central action once before the first run ends" />

They choose a first item, open the first free reward, make the first mark, and the screen says how many steps remain. Buttons name that action. It is `onboard-play-first` as it looks when done well.

## <Rule id="prem-trust-badge" severity="p3" description="The first screen carries a store badge or a rating directly under the title" />

Only one the store has given and shows now (`sub-honest`).

## Home and screens in use

## <Rule id="prem-one-number" severity="p3" description="One figure on a screen is large and everything else is quiet" />

The figure sits inside a ring, an arc or a counter, with its unit and its target small beside it. A counter whose digits flip suits a value that changes while the person watches.

## <Rule id="prem-bento" severity="p3" description="A dashboard is tiles, and each tile draws its own data" />

A level that rises, bars over time, a ring of percentage. A tile holding a number and a label is a row dressed as a tile (`comp-distinct`).

## <Rule id="prem-path" severity="p3" description="Progress is drawn as a route or a place the person is at, not as a list" />

A winding track with named stages, something that grows with the days, a map whose later stops are locked. A lock says what opens it (`gamify-next`).

## <Rule id="prem-streak" severity="p3" description="A streak shows its number at the top and the milestones ahead with what each earns" />

A fixed ladder of run lengths, a reward on each rung, and a way to share the one just reached. How a day is counted and how a run is protected belong to `gamify-day` and `gamify-protect`.

## <Rule id="prem-completion" severity="p3" description="Finishing a task is a reward screen with three figures and the next step already offered" />

A mark of achievement, the person addressed by name, three numbers describing the session, and the next item ready under the thumb. The size of the celebration follows `gamify-scale`.

## <Rule id="prem-status-timeline" severity="p3" description="A submitted thing shows its status as a timeline, and the main button's label follows the state" />

Stages in order with the current one marked. The button reads what pressing it does now and changes as the state does (`track-` rules own the stages).

## <Rule id="prem-receipt" severity="p3" description="A settled payment looks like the paper it replaces" />

Cut edges and a code, with the amount and the parties as the proof. The code is a real one (`data-` owns codes shown to be scanned), and the screen still reads at the largest text step.

## Identity

## <Rule id="prem-one-image" severity="p3" description="Each screen has one strong image taking a third to a half of its height" />

A cut-out photograph of the person doing the thing, a rendered character, a rendered object the person picked. It depicts the product's job (`icon-depicts`) and its space is reserved before it loads (`icon-reserve`).

## <Rule id="prem-mascot" severity="p3" description="A mascot changes role with the context and is one drawing everywhere" />

The same character, posed or dressed for what the screen does, in the app, in the store and on the web. Poses from one hand are `icon-character`.

## <Rule id="prem-one-accent" severity="p3" description="A neutral ground and one accent colour, spent only on what matters on that screen" />

The accent marks the action or the thing being tracked and nothing decorative. Roles and limits are `color-` rules.

## <Rule id="prem-dark-pill" severity="p3" description="The primary button is a filled pill and the heaviest element on the screen" />

On a dark theme it is the lightest filled element. `button-one-primary` still decides that there is exactly one.

## <Rule id="prem-illustrated-icons" severity="p3" description="Lists of choices use small illustrations where each option can be drawn" />

One picture per option, in place of line icons. Where an option has nothing to draw, `icon-one-set` governs.

## <Rule id="prem-one-icon-style" severity="p3" description="One icon style runs through the product: a stroke width and a palette" />

`icon-one-set` and `icon-weight`, extended to illustrated icons.

## <Rule id="prem-game-kit" severity="p3" description="A game or a children's app fixes five colours and three key screens before it is built" />

The palette and three screens (title, play surface, result, for example) are written down first as a short design file, and the other screens are derived from them.

## Motion

## <Rule id="prem-result-motion" severity="p3" description="Every important action has a motion that shows its result" />

A level rises when the amount is added, a ring fills, a finished item slides to its new day, a full-screen countdown precedes an effort, digits flip. The motion answers the action, and it is still when the system asks for less (`motion-answered`, `motion-reduced`).

## <Rule id="prem-pull-drawer" severity="p3" description="Extra options live in a drawer pulled up from below, with the main screen still visible above it" />

Its handle says what is inside. Choosing between a drawer, a sheet and a screen is `nav-` territory.

## Store listing

## <Rule id="prem-shot-promise" severity="p3" description="The first store image is one large promise in two or three lines, with proof beside it" />

A rating or a count the store and the product can both show (`sub-honest`). Vendors who publish screenshot tests report 20% to 30% conversion lifts from redesigned screenshots, and since only their wins are published, read it as a direction and not a promise.

## <Rule id="prem-shot-highlight" severity="p3" description="Each store image carries one benefit, with one word of its title highlighted" />

A colour or a marker stroke on that word. The title sits outside the phone frame, so it reads at thumbnail size.

## <Rule id="prem-shot-breakout" severity="p3" description="Objects cross the phone frame, and an app that improves something shows before and after" />

Pieces of the product's world (coins, stickers, the mascot) overlap the frame. A before and after uses the same input on both sides.

## <Rule id="prem-shot-reviews" severity="p3" description="The last store image is reviews: stars and a line from a real user" />

Shortened from a real review and never rewritten.

## App icon

## <Rule id="prem-icon-character" severity="p3" description="The icon is one large soft character cut by the edge, warm on a light ground, with no text" />

It is looked at on a dark home screen beside other apps before it is chosen. The icon rules are `icon-app`. Vendors report 10% to 25% conversion lifts from a better icon, with the same selection bias, so the icon is tested in the store's own product page experiments and not assumed.

<Check>

<Verify rule="prem-result">The first screenful of an offer shows what the person gets, as a picture or a figure, and the feature list is below it.</Verify>
<Verify rule="prem-three-plans">Plans are cards of one size in a row, the recommended one is outlined and tagged, and none is hidden.</Verify>
<Verify rule="prem-per-period">Every plan shows a price for the same period, and the billed amount is still the most prominent figure.</Verify>
<Verify rule="prem-today-zero">With a trial, the amount due today and the date of the first charge are written directly above the button.</Verify>
<Verify rule="prem-trial-timeline">With a trial, a dated timeline of at least three stops comes before the price.</Verify>
<Verify rule="prem-proof-at-button">A real rating, count or review sits next to the plans or the button.</Verify>
<Verify rule="prem-name-title">The title uses an answer the person gave, and is complete without it.</Verify>
<Verify rule="prem-result-verb">The button names an outcome and the trial or charge it starts, and the way to cancel is stated under it.</Verify>
<Verify rule="prem-situation-plans">Plan names say who they are for, and a saving shown against the first plan is true.</Verify>
<Verify rule="prem-hero">The top third is one hero image, and the exit control contrasts against it.</Verify>
<Verify rule="prem-ask-first">A first run asks one question per screen before any offer, shows progress and ends with a summary.</Verify>
<Verify rule="prem-use-answer">At least one later screen uses an earlier answer.</Verify>
<Verify rule="prem-crunch">A named wait and a data-backed explanation come before the offer.</Verify>
<Verify rule="prem-core-in-onboarding">The person does the central action once before the first run ends.</Verify>
<Verify rule="prem-trust-badge">The first screen shows a current store badge or rating directly under the title.</Verify>
<Verify rule="prem-one-number">One figure on the screen is visibly larger than all others.</Verify>
<Verify rule="prem-bento">Each dashboard tile draws its data and is not only a number.</Verify>
<Verify rule="prem-path">Progress is a route or a place where the person's position is marked.</Verify>
<Verify rule="prem-streak">A streak shows its number, the milestones ahead and the reward for each.</Verify>
<Verify rule="prem-completion">A finished task shows a reward screen with three figures and the next step.</Verify>
<Verify rule="prem-status-timeline">A submitted item shows a status timeline, and the main button's label follows the state.</Verify>
<Verify rule="prem-receipt">A settled payment is drawn as a receipt with a real code.</Verify>
<Verify rule="prem-one-image">One image takes between a third and a half of the height, depicts the job and has reserved space.</Verify>
<Verify rule="prem-mascot">A mascot, where there is one, changes role by context and is the same drawing everywhere.</Verify>
<Verify rule="prem-one-accent">The ground is neutral and one accent colour marks what matters.</Verify>
<Verify rule="prem-dark-pill">The primary button is a filled pill and the heaviest element on the screen.</Verify>
<Verify rule="prem-illustrated-icons">Choice lists whose options can be drawn use illustrations.</Verify>
<Verify rule="prem-one-icon-style">Every icon and illustration shares one stroke width and one palette.</Verify>
<Verify rule="prem-game-kit">A game or children's app has a five colour palette and three key screens written down before the build.</Verify>
<Verify rule="prem-result-motion">Each important action has a motion that shows its result, and it is still under reduced motion.</Verify>
<Verify rule="prem-pull-drawer">Extra options sit in a drawer pulled from below, with a handle that says what is inside.</Verify>
<Verify rule="prem-shot-promise">The first store image carries a two or three line promise and proof.</Verify>
<Verify rule="prem-shot-highlight">Each store image has one benefit and one highlighted word, and the title is outside the frame.</Verify>
<Verify rule="prem-shot-breakout">At least one store image has an object crossing the frame, or a before and after.</Verify>
<Verify rule="prem-shot-reviews">The last store image shows stars and a real line from a user.</Verify>
<Verify rule="prem-icon-character">The icon is one cropped character with no text, and was looked at on a dark home screen.</Verify>

</Check>
