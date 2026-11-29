# Stretch Tabs

-   **Status:** Implemented (2026-11-29) from a screen recording the owner shared ([kinari_kuramoto on X](https://x.com/kinari_kuramoto/status/2126514719704162599), a 15 s clip of an Android app's bar), without a Goldfish review, as for the last designs. Not yet recorded or checked on a device.
-   **Design:** `stretch-tabs`, a tab bar in `registry/` (`stretch-tabs.tsx` and `icons.tsx`). No foundation change.

## Overview

A flat, light bar for an Android-first app: four outlined icons on the page's own grey, no glass, no blur, no border. The active tab sits in a soft grey pill and its icon turns solid. Press and slide along the bar and the pill leaves its tab and follows the finger like a drop of liquid, longer while it moves; each icon fills as the pill passes over it, and a dark rounded label with the name of the tab under the finger rides above the bar. Lifting chooses the tab. A tap does not slide the pill: the old pill gives way to the new one in a frame or two.

The author says they prefer this to a cheap Liquid Glass imitation on Android, which is why it is a design of its own and not another lens in a glass bar.

## The reference, measured

The clip is 1280 by 720 px (1278 px between two 1 px black edges), 59.94 fps, 15.1 s: the bottom of a phone, the screen filling the width. Assuming a 412 dp wide phone, **1 dp is 3.1 px**; every size below is in dp and is only as good as that assumption. The clip is variable frame rate (762 distinct frames over 903 slots), so timings are read from timestamps and are good to about one frame (17 ms).

-   **Bar.** The same grey as the page behind it (#f0f0f0, measured 240), so there is no edge. The tab row's top is 8 dp above the pill's top, where the page's last white card ends. Under it is Android's own gesture line (324 px by 12 px, #616161): the system's, not drawn by the design.
-   **Tabs.** Four, centres 256, 512, 768 and 1024 px: a pitch of 82.5 dp, the row 330 dp wide with 41 dp left and right. The row is 58 dp tall.
-   **Pill.** 196 by 130 px: **63 by 42 dp**, fully round, centred on its tab (9 dp in from each side of an 82 dp tab, 8 dp from the row's top and bottom). Selected colour #e3e3e3 (227).
-   **Icons.** Outline glyphs about 20 dp across (62 px), stroke about 2 dp, near-black. Active: solid. Puzzle piece, layers, app grid, sparkles. The idle strokes are a little lighter than the solid ones; the clip does not allow a firmer number than #454545 and #1d1d1d.
-   **The last tab's faint pill.** The sparkles tab keeps a pill of #eaeaea (234) whenever it is not active. It stays for the whole clip (6 s and more at a time, with no finger on the bar) and is lighter than the selected pill, so it is a resting style of that tab, not the pressed state. When sparkles is active it wears the normal pill.
-   **Pressed.** Under a held finger the tab's pill is drawn (even on an idle tab) and goes darker than the selected pill, with a soft darker spot where the finger is (Android's ripple). The clip does not give the darker colour a clean number; this design lays 6% black over the pill.
-   **Label.** Fill #303030, white text about 14 sp medium. 94 px tall: **30 dp**; "Basics" 64 dp wide, "Components" 103 dp: 12 dp of padding each side. Its bottom edge is 13 dp above the pill's top (5 dp above the row's top), so it sits over the page, never over the bar. Its middle is over the finger while it moves and over the tab's middle when the finger holds the tab's middle.
-   **Not part of the design.** The pale blue ring that follows the finger is Android's "show touches" developer setting; the clip's app (a component gallery) and its cards are the demo page.

## The clip, frame by frame

Motion segments were found with a frame-difference pass over the bottom 190 px, then stepped through at the full frame rate, with the pill's and label's edges tracked per frame.

-   **Press (0.85 s, 7.42 s, 9.68 s and others).** On touch down the label comes up in one or two frames: first small (about 0.6 of its size) and pale, a little lower, then full size and solid a frame or two later, so under 50 ms in the clip. The tab's pill is drawn at once (darker if it is the active tab).
-   **Slide left, Motion to Components (finger moves 1.49 s to 2.55 s, about 270 dp/s).**
    -   The pill leaves Motion's tab when the finger has moved a few dp. Its leading (left) edge follows the finger: 14 px a frame, about 12 dp ahead of the finger. Its trailing (right) edge stays at Motion for 8 frames (1.50 to 1.63 s), then follows.
    -   The width peaks at **313 px (101 dp, 1.6 times the resting 63 dp)** at 1.635 s, 0.14 s after the move starts, then settles to **255 to 260 px (about 83 dp, 1.3 times)** for the rest of the slide, leading edge about 12 dp ahead of the finger and trailing edge about 72 dp behind it.
    -   Each icon fills (and the one behind it empties) as the label's tab changes, in one to two frames: layers at 1.86 s, grid, and so on. The old tab's pill goes to its faint form at once (Motion's faint pill appears at 1.63 s).
    -   The label changes its text at the same moments as the icons and follows the finger smoothly in x.
    -   When the finger stops over Components (2.55 s) the pill's two edges come together in about 0.2 s: width 270, 231, 203, 196 px at 2.54, 2.60, 2.67 and 2.74 s. The trailing edge lags the leading one by about 2 frames at the end.
-   **Slide right, Components to Containers to Basics to Motion (2.84 s to 3.4 s).** The pill does the opposite: it stays behind the finger and **thins**. Its trailing (left) edge follows the finger about 71 dp behind it while its leading (right) edge hangs back, so the width falls from 197 px (3.04 s) to 119 (3.17 s), 60 (3.24 s) and a sliver 20 px (6 dp) wide, which then vanishes for three frames (3.44 to 3.50 s) while the finger is over Motion. It then grows back out of the finger's place into the full pill on Motion over 0.23 s (254 px at 3.54 s, 196 px at 3.77 s). The same thinning shows on the second rightward slide (4.0 s). The reading that fits both directions: the pill's left edge always runs fast and its right edge always runs slow, whichever way the finger goes, so a leftward slide stretches the pill and a rightward one squeezes it shut.
-   **Lift on a tab (6.0 s, finger over Basics).** The pill (688 to 896 px, still a little ahead of Basics' centre) settles on the tab in about 3 frames (669 to 865). The label stays to the last frame, drops to half opacity for one frame (6.12 s) and is gone the next: about 2 frames, with no movement or scale. Basics' icon is solid; the finger had already filled it.
-   **A tap and a hold (7.42 to 7.77 s on Components; 9.68 to 9.91 s on Basics).** Pressing an idle tab shows the label and a pill on that tab at once; the active tab keeps its pill and icon until the finger lifts. On lift, in one frame, the old tab's pill and solid icon are gone, and the new tab has its pill and solid icon. The pill does not travel and does not stretch. The label fades over the same two frames. The tab's own screen changes about 0.1 s later.
-   **At rest.** Nothing moves: no idle animation, no bounce on landing.

## Decisions

-   **One pill is two things.** Each tab draws its own pill for the _active_ and _pressed_ states, which a tap crossfades (70 ms) with no travel, as the clip does. While a scrub is on, one liquid pill (a view in the tab list) appears on the tab under the finger (the active tab's own pill, at the same size and place, when the slide starts there), follows the finger, and hands back to the landing tab's own pill 420 ms after the lift, when the spring has settled to within half a percent. The two are drawn in the same colour at the same place, so the swap shows nothing.
-   **The stretch, from the foundation's indicator and one extra spring.** `useTabIndicator` already follows the finger inside `TabScrub` on `tabcnSpring`, centred on the finger and as big as the tab under it. That is the leading edge. It would spring over from the active tab when a slide starts on another tab, so the start puts both edges straight onto the tab under the finger (a slide that began on Motion with Components active was the case that showed it). The trailing edge follows the leading one on a second, softer critically damped spring (stiffness 700, damping 53, about 75 ms of extra lag). The pill spans the lower of the two left edges to the higher of the two right edges, so whichever edge faces the direction of travel is the fast one: at the clip's 270 dp/s the pill is about 20 dp longer than at rest (1.3 times, as measured), and a start from rest overshoots toward the peak the clip shows (about 1.6 times). The pill is round again within about 0.2 s of the finger stopping.
-   **Stretch both ways, not the clip's squeeze.** The clip's rightward slides squeeze the pill to nothing. That reads as a bug, not a style, and it hides the pill for a third of a second. This design stretches in both directions (the edge that leads is the fast one) and so also works in right-to-left layouts.
-   **The faint last-tab pill is a prop, on by default** (`lastTabHint`). It is the clip's look and is cheap to turn off for apps whose last tab isn't special. It is drawn under the liquid pill, which covers it as it passes, as in the clip.
-   **Taps don't slide.** This follows the clip: a tap crossfades the pill. `useTabIndicator`'s own glide runs on every tab change, but here it is hidden unless a scrub is on.
-   **The label.** Drawn inside the tab list, above the row. It shows on every touch down, not only a scrub; a hold shows it over the pressed tab, a scrub over the liquid pill's middle (so it follows the finger with the pill's spring, a few frames behind the finger), clamped 8 dp inside the screen. Its text changes on `onScrubStart` and `onTabCross`, which run on the JS thread, so it can be a frame or two late on a slow device. It scales from 0.6 to 1 and rises 6 dp over 110 ms (ease out) and fades out over 80 ms (about 70% of the enter, ease in, since nobody tapped it away). The clip's enter is faster (under 50 ms, but it was captured at a variable rate); 110 ms is the quickest that reads as motion rather than a pop on a phone.
-   **Icons fill under the finger.** The tab the finger is over is the solid one, whichever tab is active, until the scrub ends; then the chosen tab (or the active one, if the finger lifted away) is solid. A 70 ms crossfade, about the clip's frame or two.
-   **Press feedback.** The pressed tab's pill appears in 50 ms and leaves in 120 ms; a pressed active tab gets 6% black over its pill. `TabButton`'s press scale stays at 1: nothing shrinks.
-   **Haptics.** A selection tick on touch down and on each tab the finger crosses, as Scrub Pill does. `haptics={false}` turns them off.
-   **Light and dark.** `scheme` picks the palette; without it the system's appearance. The dark palette keeps the light one's steps in the other direction: bar #1b1b1d, pill #303033 and the faint pill #27272a (a little further from the bar than the light ones, since small steps read weaker on dark), icons #c4c4c8 and #f3f3f5, and an inverted label (#e6e6e9 with #1b1b1d text). Every colour can be overridden through `colors`. The dark values are derived, not measured.
-   **Layout.** `TabBarRoot placement="docked"`; the tab row is centred with 82 dp tabs that shrink (to 40 dp) when more tabs than the screen fits. Four tabs on a 412 dp phone give the clip's 41 dp margins; three to six work, and with more tabs the pill is narrower (9 dp in from each side of its tab). The bar pads the bottom safe area, which is where Android's gesture line sits.
-   **Reduce motion.** The liquid pill moves tab by tab (`TabScrub` snaps it to each tab's frame) with no stretch (the trailing edge doesn't chase), crossfades and the label's scale and fade are instant, and press feedback is instant.
-   **Accessibility.** Tabs are read as tabs with their badge and selected state, by `TabButton`. The label is a visual copy of the tab's name, hidden from screen readers. Screen readers select tabs as usual; a long press is left to the tab. The row keeps the `tablist` role.
-   **Gestures.** `TabScrub` from `react-native-tabcn/gestures`, so the design needs react-native-gesture-handler and a `GestureHandlerRootView` around the app. `scrub={false}` gives taps only: no liquid pill and no scrub (the label still shows on a hold).
-   **Icons.** Drawn by hand to the clip's proportions, not traced: a puzzle piece (a knob on top and on the right, a bite out of the left), a diamond on two chevrons, four rounded squares, and a large four-point star with two small ones. Names `ComponentsIcon`, `ContainersIcon`, `BasicsIcon`, `MotionIcon`, named for the clip's tabs.
-   **Badges.** A count or a dot at the icon's top right, as in Scrub Pill; the clip has none.

## Demo

The example app opens on Motion, the last tab, as the clip does, with four tabs named as in the clip: Components, Containers, Basics, Motion. The demo steps (`demo-actions.ts`) press Motion and slide left to Components, wait, slide right to Basics, then switch to Motion with a tap. The page is the shared Files scene on light grey (#f0f0f0).

## Out of scope

-   The squeeze on rightward slides.
-   A ripple. The pressed pill is a darker fill, not Android's expanding wave.
-   Android's gesture line: the system draws it.

## Verification

-   The registry's bar tests cover it (one tab per route, presses through, works under a provider), plus two of its own: pressing a tab puts a label with its name in the tree, hidden from screen readers, and `scrub={false}` presses through in the dark palette. `bun run check`'s pieces were run: `bunx biome check .`, `bun run registry`, the foundation's tests and the example app's `tsc --noEmit`.
-   Not done: nothing here has been run on a simulator, an emulator or a phone. Needs a look on a device: the stretch's size at a real finger's speed, the pill's landing hand-over at 420 ms, the label's position and clamp (the docked bar draws it outside its own bounds), the faint pill, dark colours, six tabs, right to left, Reduce Motion, 120 Hz, and the web.
-   The numbers above come from one clip, and the dp sizes from the assumption of a 412 dp wide phone.
