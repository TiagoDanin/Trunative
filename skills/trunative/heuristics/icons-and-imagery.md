# Icons and imagery

On a phone the icon is frequently the whole control. A glyph in a tab bar or a toolbar, beside a label that had to be shortened or was never written, is what the user aims a thumb at. And a picture reaches the screen late, over a cellular link, into a column exactly one image wide, so the space it will occupy has to exist before it does.

Both fail the same way: the set was assembled rather than chosen, and the box was sized by the bytes rather than by the layout.

Sizes, axis ranges, density buckets and asset paths are in `references/icon-and-image-assets.md`. This file is the rules.

Rules in this file, in order: `icon-one-set`, `icon-weight`, `icon-no-emoji`, `icon-vector`, `icon-reserve`, `icon-crop`, `icon-depicts`, `icon-art-set`, `icon-character`, `icon-stand-in`, `icon-alt`, `icon-lettered`, `icon-dark`, `icon-avatar`, `icon-app`.

## `icon-one-set` An icon set is a set, not a collection [pass or fail]

One set for the whole app, at one weight and one style. Two sets on one screen is the defect that reads from across the room: it takes no interaction to find and no expertise to name, and it is what a screen assembled out of search results looks like.

- Take the platform's set unless something rules it out. It arrives already matched to the system font, ready to scale with the text setting once it is configured to, and already carrying the variants the platform's own bars expect.
- A custom set is a decision rather than a leftover: one grid, one stroke width, one corner treatment, one perspective, and enough detail removed that the glyph survives at the size it is actually drawn. A custom symbol on iOS has to match the system ones in detail, optical weight, alignment and perspective, or it reads as borrowed.
- The selected state comes from the set's own fill, the `FILL` axis or the filled variant, not from a second file drawn by hand. On iOS the system updates that appearance itself inside standard bars and buttons. On Android and in Flutter the bar takes the state from you, so the selected destination is handed the filled variant explicitly. That the selection then reads without depending on colour is `button-tabs`.
- Directional glyphs turn around in a right-to-left language and a few of them must not. Which is which is `l10n-no-mirror`.
- Icons live in the theme, reached by name, so the whole set can be swapped at once. Twenty asset paths typed at twenty call sites is twenty places the next set will not reach.
- Count the icon dependencies. The answer is one, or one plus a stated reason.

## `icon-weight` The icon is sized against the label, not against the box

An icon next to text is part of that line, and every property it has is borrowed from the text.

- Match the weight. An icon heavier than its label turns the picture into the heading, and the platform sets exist to make this exact: the symbol weights map one to one onto the font weights.
- On iOS, align on the text baseline rather than on the centre of the line box: every system symbol carries baseline information and `firstTextBaseline` uses it. Centre alignment is what makes an icon look like it is floating a pixel high. A Compose or Flutter `Icon` publishes no baseline for a parent to align to, so there the icon is centred against the line box and the residue is corrected by eye.
- Where the set is a variable font with an optical size axis, set that axis alongside the size, because the two do not track: Flutter pairs a default size of 24 with a default optical size of 48, so a project that has brought in Material Symbols draws a 24dp glyph at the stroke meant for a 48dp one until it sets `opticalSize`. SF Symbols answers the same need with scale, and a Compose `Icon` drawing a vector has no such axis at all.
- An icon that labels text grows with the user's text setting. Flutter's `applyTextScaling` is off until it is turned on, in the widget or the `IconTheme`.
- Asymmetric glyphs need optical centring, and the offset belongs inside the asset as padding, so that centring the box centres the picture. The correction is small and it is the difference between a toolbar that looks drawn and one that looks placed.
- Light artwork on a dark ground blooms. Where the set has a grade axis, take it down rather than dropping a weight.

An icon rarely carries a verb on its own, so what is written next to it is `button-label` and what is spoken instead of it is `a11y-name`. Meaningful icons owe the same contrast as any other non-text mark: `color-contrast`. And the glyph is only the drawing: the target around it is a separate object with its own floor, which is `touch-floor`.

## `icon-no-emoji` An emoji is content, never an icon [pass or fail]

Emoji inside a message, a reaction, or a name somebody typed is content and stays. Emoji standing in for an icon is the most reliable tell of a generated screen, and it is not a shortcut, because none of the four things an icon does survives it.

- It is drawn by the system emoji font, which is a different picture on each platform and each release. The glyph that shipped is not the glyph that appears.
- It ignores tint, weight and text style, so it can neither match the label beside it nor follow the theme, and it stays in colour inside a monochrome bar.
- Its reading is cultural and its variants carry skin tone and gender, so it does not translate and it cannot be reviewed by the person translating it.
- A screen reader speaks its catalogue name, so a control announces a picture instead of an action.

The same applies to a glyph pulled out of a typeface drawn for prose. A check mark, an arrow or a bullet borrowed from the body face is the emoji defect in a quieter coat. An icon font that ships as an icon set is the opposite case and is exactly what to use.

## `icon-vector` Vector where the artwork allows, densities where it does not

- Flat artwork, meaning icons, marks, line illustrations and anything built from paths, ships as vector. One file covers every density and every size, and nothing has to be regenerated when a size changes.
- A tintable vector is authored in one solid colour so the theme's tint lands on it cleanly. An icon with its colours baked in cannot follow a role and cannot follow dark.
- Photographs stay raster. A raster used as an interface asset is authored at every density the platform asks for, which is not the same as carrying all of them in the binary: what each device downloads is `perf-size`. Authored at one density only, it is soft on a 3x screen or lands more decoded pixels in the box than the box has, which is `perf-decode`.
- Vector is not free at every size: a large or heavily pathed drawable costs more to draw than the bitmap it replaced, which is why Android recommends keeping an in-app vector drawable at 200 by 200 dp or under. iOS publishes no equivalent limit. The launch surface icon is outside that ceiling: it is a vector at the size the platform fixes for it, which is `splash-contents`.

## `icon-reserve` The box exists before the bytes do

Every image whose source is a URL gets its dimensions from the layout, decided before the request is made, and those dimensions are also what it decodes to: `perf-decode`. Row images are `list-images`; this is everything else, the header, the hero, the card, the article body, the avatar.

- The box is the row rule applied off the list: `list-images`. What stands in it while the bytes are in flight is `state-loading`.
- Nothing below the image moves when it lands. In one column that reflow is the rest of the screen, under a thumb already on its way down.
- Some stacks give a bundled image its size and give a remote one nothing. In React Native a `uri` source has no intrinsic dimensions, so it needs an explicit width and height, and the fast link on the development machine hides what a slow one does.
- The image that never arrives is a designed state at the same dimensions, not a gap: `state-error`.

## `icon-crop` The surface decides the ratio, the photo does not

Fix one aspect ratio per surface, once, then crop everything entering it to fill. A surface may instead offer a short fixed list of ratios and let each item pick from it, which is how a feed of user photographs works. What it may not do is take an arbitrary ratio out of the bytes, because in one column the shape of the image is the shape of the screen, and that hands the layout to whatever the last user uploaded.

- Fill and clip. Letterboxing puts bars inside the content, and stretching to fit is a defect users see and cannot name.
- Decide what a portrait photo loses inside a landscape frame before one arrives. A centre crop keeps the middle, and faces, text and the subject of the shot are frequently not in the middle.
- Fit-inside is right where the whole image is the point: a logo, a scanned document, a diagram. There the frame keeps its own background instead of leaving transparent bars.
- Where a crop is destructive to the user's own content, the frame is a preview and the full image is one tap away.

## `icon-depicts` Artwork that depicts nothing is spending the screen

The blurred oval behind the form, the glow under the logo tile, the three gradient bands standing where a feed's photographs go. Each one takes the area a person looks at first and reports nothing back, and that is the shape a generated screen has: the only decision behind the biggest element was to fill it.

- Anything larger than a touch target that is not text, a control or data depicts something this product can name. The item being bought, the route being taken, the record being read, the state being waited on.
- A container is not the artwork. An icon centred in a rounded tile is a hero that decided nothing, and on a first screen it is the most common form of this defect.
- Where the real image does not exist yet, draw the subject, hold the frame it will occupy (`icon-reserve`), or leave the space. A placeholder that depicts nothing is worse than an honest gap, because it looks finished.
- Texture is not subject. A pattern, a grain pass or a wash over artwork that already shows something is treatment. The same wash on its own is the defect.
- Abstract is allowed where the product is abstract, and the test does not care about style: somebody who has not seen the app can say what the picture shows.
- A drawing has to be good enough to be the thing. A trolley that reads as a tangle of lines, grass that reads as a smear, a jar that reads as a battery: each one is worse than the plain symbol from the icon set or a held photo frame, because it is the largest element on the screen and it looks broken. When the subject cannot be drawn well at that size, draw less of it, a silhouette or the one recognisable part, or use the photograph slot.

## `icon-art-set` Illustrations come from one hand

The glyphs are one set under `icon-one-set`. The larger artwork owes the same, the empty state, the onboarding panel, the success moment, the hero, and it is where generated assets come apart first: each was produced on its own, so each carries its own light, its own line weight and its own idea of the palette, and side by side they read as stock bought from four shops.

- A set exists when a short written brief exists that every piece answers to, and it exists before the first piece does. It says how things are rendered (line, flat fill, dimensional, photographic), which colour roles from `DESIGN.md` may appear and on which background they land, where the light falls, and what is allowed to appear at all, people, objects, a mascot or none of them. It lives in `DESIGN.md` next to the palette, in the sections that file already has.
- A character gets its own line in that brief: the poses it takes, at least one for each state the screens put it in, resting, pleased, thinking, tired, celebrating, all drawn by the same hand. A character that reacts to an answer or a result does it by changing pose, and a pose invented for one screen is a piece from another set.
- A new piece is judged next to the pieces already in the app, at the size it will be drawn. Checked only against its own description it can match every word and still not belong.
- Edges are where a generated piece gives itself away: a pale rim left by the ground it was made on, a dark fringe from a matte, blocks from compression. Look for them on both surfaces (`icon-dark`). Letters and signature-like marks are `icon-lettered`.
- A piece is made for its slot. Its subject sits in the part of the frame the slot leaves free, clear of the text and the action sharing that frame and inside the insets, and a picture that needs cropping to fit was made for some other slot.

How to produce a coherent set with an image model is in `references/icon-and-image-assets.md`.

## `icon-character` A character reacts to what already happened, speaks in live text, and never works on a decision

A mascot is the one picture on the screen with a face, so it is read before the headline and believed before the figure. That is the reason to have one, and the reason it is held to more than the rest of the art set.

- Its emotion follows the outcome of an act already done. A good result gets a pleased pose. A poor result gets a neutral or encouraging pose, never distress: no tears, no injury, no character hugging its knees over a low score. Practice is where a poor result is the material working (`learn-stakes`).
- No emotion is aimed at a decision the person has not made yet: buying, staying, coming back, leaving. A character that looks sad beside a cancel button or excited beside a price is selling, which is `sub-honest` and, for children, `sub-children`.
- Its words are live text in a bubble anchored to it, one sentence at a time, never lettered into the art (`icon-lettered`). The screen reader reads the line together with who is speaking. The character may say "I" where the art brief gives it a voice (`copy-voice`).
- A price, terms, an error, a permission reason and anything the person has to act on are said by the app, in the app's voice, never put in the character's mouth.
- Where its form stands for a value, a plant that grows, a statue carved further, a creature that evolves, each stage maps to a stated threshold and the number stays printed beside it (`gamify-level`). The drawing adds to the figure and never replaces it.
- It moves in one beat on its event and then holds still or leaves (`motion-loop`). It stays clear of controls and of the text it is next to, in the slot the piece was drawn for.

## `icon-stand-in` A domain with pictures in it gets pictures

Some products are mostly text and some are not. Where the thing the screen is about has a look, what it looks like is content: the dish, the movement, the place, the garment, the room, the face of the person the row is about. A screen that replaces those with a glyph centred in a filled rectangle has not drawn its content, it has labelled the absence of it, and a column of those is the screen saying it has nothing to show. That is `icon-depicts` in the form it takes most often, because a glyph is easy and a picture is not.

The absence of real bytes is not the reason. A screen drawn before its backend exists still has to be judged, and it is judged on what a picture does to the weight, the reading order and the density around it, which a grey block does not do.

- Stand in with a photograph, seeded from the item's stable identifier so it stays attached to its row, or draw the subject as vector. The services and their costs are in `references/icon-and-image-assets.md`, and sample imagery is sample content under the same fence as the rest of it: `copy-sample-data`.
- What stands in does not ship. A build pointing at somebody else's photo service carries a third-party request per row (`priv-instrument`) and a payload nobody budgeted (`net-payload`, `net-metered`), and the licence to the picture is not the product's.
- A glyph is right where the thing genuinely has no appearance: a category, a setting, a state, an action. Those are labels and the glyph is the label.
- The picture keeps the edge its medium gives it (`layout-shape`). A decorative rule or a coloured frame added around content artwork is treatment standing where the subject should be, and it reads as a sticker.

## `icon-alt` A picture is content or it is decoration, and it says which

Content describes what it shows. Decoration is hidden instead of described, which is `a11y-hidden`. Nothing sits between the two, both answers compile, and a screen where every image says nothing looks identical to one where every image is right.

- The description is what the picture shows, not what the file is: `contentDescription`, `accessibilityLabel`, `semanticLabel`. In one column the picture is frequently the whole payload of the screen, so for a user who is not seeing it that sentence is the screen.
- Two descriptions pass every automated check and carry nothing: the file name, and the word image, photo or icon.
- A chart, a diagram, or the illustration holding an empty state's meaning owes the sentence it is making rather than an inventory of its parts.
- An icon that is the only label on a control is not this rule. What is spoken there is the action, which is `a11y-name`.

## `icon-lettered` Words go over the picture as text, never into its pixels

A promotional banner, an offer tile, an onboarding illustration with its headline drawn in: the words are part of the bitmap, so they cannot be translated, do not grow with the reader's text size, are not read by the screen reader, do not follow the dark appearance, and cannot be corrected without producing a new image. A banner one column wide also shrinks its lettering with it, so the words drawn into it are usually the smallest text on the screen.

- The headline, the price, the date and the call to action are text laid over the artwork from the string table (`l10n-strings`), with room for the longest translation (`l10n-expansion`) and a ground that keeps their contrast over every part of the picture they can land on (`color-contrast`).
- Artwork that arrives from a server, a campaign tile, a partner's banner, brings its words as fields beside the image, and the app sets them. Where only the picture arrives, its words are its description (`icon-alt`), and the tile is never the only route to what it advertises.
- A figure that changes, a price, a discount, a date, a countdown, is text in every case.
- Lettering that is itself the artwork, a wordmark, a hand-drawn title, ships one asset per locale where it is translated and carries its words as its accessible name (`a11y-name`).

## `icon-dark` Artwork that cannot be tinted needs a second asset

A single-colour glyph needs no dark variant, because it is tinted from a theme role and follows it. Everything else does.

- Illustrations, marketing art, logo lockups and anything with colour baked in ship a light file and a dark file, selected through the asset system rather than by a conditional written inside a component.
- The asset carrying its own opaque background is the one to hunt for. A white-backed PNG on a dark surface is a white rectangle, and it survives review because review happens in light.
- An inverted copy is not a dark variant. Inverting artwork shifts every hue in it, and inverting a photograph is simply wrong: `color-dark-composed`.
- Screenshots of the product inside the product are recaptured in dark, or they are not shown in dark.

## `icon-avatar` The fallback is the common case

Most accounts have no photo, so the fallback is the state to design first and the one that will be on screen most.

It works because a person has no subject to draw: an initial or a generated shape identifies them, and there was never a picture of something to show instead. Artwork that does have a subject is `icon-depicts`, whatever it stands in for, and a letter on a filled square in its place abbreviates a picture rather than identifying an account.

- Initials from the name, or a shape generated from a stable identifier, so the same person keeps the same avatar between sessions and between devices. One shared silhouette for every user is decoration, and a list of them carries no information at all.
- The fallback fills the same box the photo would, so a list of people keeps its rhythm while photos load.
- Never a broken image frame, an alt-text box, or the platform's missing-asset glyph. At the size an avatar is actually drawn that is a dark square with a question mark in it, repeated down the list.
- Initials come from the display name as the locale orders it, one or two characters, and they are measured against their generated background like any other text: `l10n-personal`, `color-contrast`.
- The missing name is a case too. Deleted accounts, invited users who never joined, and system actors all arrive at the same component.
- Never a drawn human face. It puts an invented person on somebody's account, it is the same face every time the component renders, and a column of them is three strangers who look related. Initials, a generated shape, or the product's own mark.

## `icon-app` One asset, no words, no fine detail

The app icon is drawn at about the size of a fingertip, beside twenty others, inside a mask the launcher picks and at whatever smaller sizes the system generates for search and settings.

- No text in it. Words in an app icon are never translated and never read out, and at the drawn size they are texture.
- No screenshot of the interface, no hairline strokes, no small detail. Each of them survives the 1024px master and none survives the home screen.
- Ship the layers unmasked and square, with no shadow, bevel, glow or highlight painted in. The system applies its own, dynamically, and a pre-lit or pre-masked layer fights it and produces jagged edges.
- Respect the launcher's geometry, which fails at both ends. On Android the outer band of the canvas belongs to the mask and to the parallax effect, so a mark drawn to the edge loses its edge to whatever shape that launcher applies; a mark drawn too small floats in the middle of a canvas everyone else fills. The safe box has a floor as well as a ceiling, and both are in the reference.
- Ship the monochrome layer on Android, and the dark and tinted appearances on iOS. Both systems generate any variant that is not supplied, so the choice is not whether the app has one, it is whether anybody drew it. An alternate app icon needs its own full set.
- The mark is the product's own. System symbols may not be used in an app icon or a logo, and platform hardware may not be drawn inside one.
- The label under the icon is part of it. It is the product's display name, localised where the name is translated, never the package identifier, the project folder or a slug with underscores that a template left in the manifest or the bundle settings, and it fits the launcher without being cut: a long store title gets a short label of its own.

**Flutter**

`android:label` in `AndroidManifest.xml` and `CFBundleDisplayName` in `Info.plist`; neither is read from `pubspec.yaml`.

**SwiftUI**

`CFBundleDisplayName`, localised in `InfoPlist.strings`, rather than the target name.

**Jetpack Compose**

`android:label` on the application and the launcher activity, pointing at a string resource.

**React Native**

`android:label` and `CFBundleDisplayName` in the native projects, or `name` in the Expo config, which writes both.

**Mobile web**

`short_name` in the web app manifest, which is what the home screen shows.

**Unity**

Product Name in the Player Settings, which both platforms show under the icon; the Localization package's Android and iOS app info metadata translates it.

**Any other stack**

Whatever the build sets as the display name on each platform, checked on the home screen of a device rather than in the project settings.

## Check

Review answers each of these against the code, pointing at the line:

- One icon set is in use, with one dependency or a stated reason for a second, every glyph on a screen comes from that set at the weight of the text beside it, and a filled selected state is that set's own fill rather than a second file. `icon-one-set`
- Every icon beside text matches its weight, scales with the user's text setting, sets the optical size wherever the set carries that axis, and sits on the text baseline on iOS. `icon-weight`
- No emoji and no glyph borrowed from a prose typeface stands in for an icon, a bullet, an arrow or a button mark anywhere in the interface. `icon-no-emoji`
- Flat artwork is vector and tintable in one colour, and every raster interface asset is authored at each density the platform asks for. `icon-vector`
- Every remote image outside a list takes its dimensions from the layout before the request is made, and nothing below it moves when it lands. `icon-reserve`
- Each image surface names one aspect ratio, or a fixed short list of them, plus one fill mode, and images crop rather than stretch or letterbox. `icon-crop`
- Every region larger than a touch target that is not text, a control or data depicts something nameable in the product, and no glow, blob, wash or abstract gradient stands where an image belongs. `icon-depicts`
- A written brief for the artwork exists in `DESIGN.md`, any character in it has its poses listed per state and appears only in those, every illustration answers to it and sits beside the others as one set, no edge shows a rim, fringe or compression blocks on either surface, and every subject sits in the free part of its slot. `icon-art-set`
- A character's emotion follows an outcome already reached and is never distress on a poor result, no emotion sits beside a pending decision, its lines are live text read with the speaker, no price, term, error or permission reason is in its mouth, a form standing for a value has stated thresholds with the number beside it, and it moves in one beat clear of controls and text. `icon-character`
- Everything the screen is about that has an appearance is shown as a photograph or a drawing of its subject, seeded so it stays with its item, rather than as a glyph on a filled rectangle; nothing that stands in for missing bytes ships; and no content artwork carries an added decorative frame. `icon-stand-in`
- Every image either describes what it shows or is hidden as decoration, and no description is a file name or the word image. `icon-alt`
- No headline, price, date or call to action is painted into a bitmap: words are text over the artwork with room for translation and a measured ground, server-sent artwork carries its words as fields or as its description, and lettering that is the artwork ships per locale with an accessible name. `icon-lettered`
- Every asset that cannot be tinted has a dark counterpart selected by the asset system, and no asset carries an opaque light background. `icon-dark`
- The avatar has a generated fallback at the same size, stable per user, covering the missing name, carrying no drawn human face, and no path renders a broken image. `icon-avatar`
- The app icon carries no text, ships unmasked layers with no baked effects, keeps its mark inside the safe box, and supplies the monochrome layer on Android and the dark and tinted appearances on iOS rather than letting the system invent them. The launcher label is the product's display name, not a package identifier or project slug, and it is not truncated on the home screen. `icon-app`

Check `icon-dark`, `icon-avatar` and `icon-app` on a rendered screen in dark appearance, and `icon-weight` at the largest text step. All four pass a light-theme, default-size screenshot.

## Reaches

The rules this file cites and the files that hold them. Open one when a citation above decides something this file does not.

- `heuristics/accessibility.md`: `a11y-name`, `a11y-hidden`
- `heuristics/buttons.md`: `button-tabs`, `button-label`
- `heuristics/colors.md`: `color-contrast`, `color-dark-composed`
- `heuristics/copy.md`: `copy-voice`, `copy-sample-data`
- `heuristics/gamification.md`: `gamify-level`
- `heuristics/layout.md`: `layout-shape`
- `heuristics/learning.md`: `learn-stakes`
- `heuristics/lists.md`: `list-images`
- `heuristics/localization.md`: `l10n-no-mirror`, `l10n-strings`, `l10n-expansion`, `l10n-personal`
- `heuristics/motion.md`: `motion-loop`
- `heuristics/privacy-ui.md`: `priv-instrument`
- `heuristics/splashscreen.md`: `splash-contents`
- `heuristics/states.md`: `state-loading`, `state-error`
- `heuristics/subscriptions.md`: `sub-honest`, `sub-children`
- `heuristics/touch.md`: `touch-floor`
- `platform/network.md`: `net-payload`, `net-metered`
- `platform/performance.md`: `perf-size`, `perf-decode`
