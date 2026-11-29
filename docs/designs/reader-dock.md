# Reader Dock

-   **Status:** Implemented (2026-11-29) from a screen recording the owner shared ([@its_sasikanth on X](https://x.com/its_sasikanth/status/2126922004469325924), "Smoooth transitions!"), without a Goldfish review, as for the last designs. Not yet recorded or checked on a device.
-   **Design:** `reader-dock`, a tab bar in `registry/` (`reader-dock.tsx` with the geometry, colour, tabs, compact, row and icon files beside it). No foundation change: it uses the existing minimize on scroll.

## Overview

A small dark floating capsule for a reading and listening app: three thin outline icons (open in, book, settings), the active one in a lighter accent capsule. It is one dark surface in three shapes.

-   **Bar.** The three tabs.
-   **Compact.** While something is playing and the page scrolls down, the capsule shrinks evenly from both sides to a round artwork and the accent capsule, which now holds a pause (or play) button. Scrolling up expands it.
-   **Card.** When the page is about a different episode from the one playing, the capsule grows up and out into a card with a now-playing row on top (artwork, the title, pause or play, a close cross, a hairline) above the same three tabs. Going back to the playing episode folds it again.

The colours (bar, accent capsule, icons) follow the page you are on: a prop, crossfaded when it changes. The clip's two themes, green and purple, are exported as presets. The capsule is dark on a light page in both.

[`reply-stack`](reply-stack.md) also minimizes on scroll, to a glass circle with a row beside it. Reader Dock keeps the capsule's height and shrinks it to a playback control, and has no glass: it is flat and opaque, so it never needs a blur to change shape.

## The reference, measured

The clip is 9.08 s at 60 fps, 1462 by 720 px: a podcast app's page of show notes with a small player at the top and the dock at the bottom. The phone screen is 720 px wide in the frame, taken as a 402 pt screen: **1 pt is 1.791 px**. Every size is in points and is only as good as that assumption. Times come from the frames' own timestamps (60 fps stretches, read edge by edge).

**Bar (resting).**

-   210 by 57.5 pt, centred, its bottom edge 22 pt above the screen's. A soft shadow (about black at 15%, blur 16, down 8).
-   Icon centres 71 pt apart, the first 34 pt from the bar's edge. The active capsule is 80 by 43 pt (inset 7.5 pt from the top and bottom as measured; the design centres it, 7.25 pt), centred on its icon. Icons about 18 pt, stroke about 1.5.

**Compact.**

-   141 pt wide, same height, still centred: both edges move in by the same amount.
-   Round artwork 43 pt, 7.5 pt in from the start; the 80 by 43 pt accent capsule 7.5 pt in from the end, holding a pause glyph (two rounded bars, about 11 pt wide). The side tabs are gone.

**Card.**

-   300 by 112 pt, same bottom edge (it grows upward and outward), corner radius 28.75 pt (the bar's half height: the card keeps the radius).
-   Row 53 pt tall: artwork 31 pt, 16 pt from the start, centre 28 pt from the top; the title 13 pt regular white on one line from 56 pt, its last 25 pt faded out by a gradient into the bar's colour; the pause glyph centred 68 pt from the end; a close cross (about 12 pt, stroke 1.5) centred 26 pt from the end. A 1 pt divider, white at about 13%, inset 18 pt from both sides. The same three tabs underneath, at the same distances from the card's centre as in the bar.

**Colours.**

|                    | Green episode | Purple episode |
| ------------------ | ------------- | -------------- |
| Page background    | #f3f2e5       | #f4eef7        |
| Bar and card       | #0e1400       | #12003c        |
| Active capsule     | #3f5206       | #463a71        |
| Active icon        | #f2ffb9       | #fcf0ff        |
| Idle icon          | #e2e8d3       | #dfd0ff        |
| Page accent (play) | about #e3f5a0 | #e5dbfe        |

**Motion.**

-   **Collapse** (0.117 to 0.333 s, about 0.22 s): both edges move in, decelerating, with no overshoot. In the first frame the active icon becomes the pause glyph (a one or two frame crossfade), the side icons fade in about 0.1 s, and the artwork fades and scales in from about 0.6 over the second half.
-   **Expand** (1.467 to 1.683 s, about 0.22 s): the reverse, with about a point of overshoot.
-   **Theme change** (3.617 to 3.75 s, about 0.13 s): the bar goes from #0e1400 to #12003c in step with the page.
-   **Card grows** (4.067 to 4.25 s, about 0.18 s, about 0.3 s after the swipe lands): the width overshoots about a point and settles by 4.45 s; the height grows with it. The row's content (artwork, title, pause, close) fades in together over about the last 40% of the grow.
-   **Card folds** (5.333 to 5.45 s, about 0.12 s, about 70% of the grow): no overshoot; the row's content fades out first, in about 0.06 s.

## Material 3 Expressive

The dock is built on Material 3 Expressive, the system the clip's app looks built with (a floating toolbar, morphing shapes, outlined media glyphs). The numbers come from the Compose tokens (`ExpressiveMotionTokens`, `StandardMotionTokens`, `IconButtonTokens`, `FloatingToolbarTokens`, `StandardToolbarTokens`, `VibrantToolbarTokens` in androidx `compose/material3/.../tokens/`), read in November 2026. The m3.material.io pages could not be read, so nothing was checked against the published spec.

-   **Springs, not durations.** Every change of size or place (the bar's collapse and expand, the card's grow and fold, the accent capsule's glide) runs on M3's fast spatial spring; colour and opacity changes run on effects springs (critically damped). `motion` picks the scheme. `'expressive'` is the M3 Expressive default (spatial fast: stiffness 800, damping ratio 0.6, which overshoots visibly; effects: 3800 and 1600, ratio 1). `'standard'` is spatial fast 1400 at 0.9: it settles in about 0.2 s with a 0.15% overshoot, which is what the clip measures (0.22 s, 0.3% on the expand and the grow). Pass `motion="standard"` for the clip's feel.
-   **Overshoot where it fits.** The compact bar is exactly as wide as its artwork and button, so the collapse stops at compact instead of overshooting into them; the overshoot shows on the way back out, as a bulge. The card may grow past its size, but folding stops at the bar.
-   **The fold is quicker than the grow.** An exit should take about 70% of its entrance, and the clip's fold does (0.12 s against 0.18 s). M3 has no exit spring, so the fold is the scheme's fast spatial spring at twice the stiffness and critically damped (about 0.12 s, no overshoot into the bar), starting at once while the row's content fades on the fast effects spring.
-   **Shape morph on press.** As M3 Expressive buttons do, nothing shrinks under the finger: the pressed shape squares its corners to `CornerSmall` (8 pt) on the fast spatial spring and springs back on release. On the active tab and on the compact play button, that shape is the accent capsule itself; an inactive tab shows a 10% state layer (its icon colour, M3's pressed opacity) 64 by 43 pt; the row's pause and close show one 40 pt across (M3's icon button container).
-   **The play button is a toggle.** While the player is paused, the compact capsule's corners square to `CornerMedium` (12 pt), as M3's toggle buttons do when their state changes; playing, it is round.
-   **Colour roles.** The theme's four colours are M3 roles in a dark scheme: `bar` is the toolbar container (a surface container tinted with the episode's hue), `pill` the selected button's container (primary container, tone 30 in the clip), `active` its content (on primary container) and `idle` the other icons (on surface variant). The presets are the clip's two sampled episodes.

-   **A playback ring.** What looked like a ring around the clip's artwork is an M3 circular progress indicator: a light indicator from the top, clockwise, a gap at each of its ends, then a track in the accent capsule's colour, and a dark gap before the picture (1.5 pt stroke, 1.5 pt gap). Its arcs crossfade with the rest of the theme. It draws when `nowPlaying.progress` is given; the clip's episode had just started, so its indicator is a short arc at the top.

## Decisions

-   **The app owns playback and the page.** Props: `theme` (`bar`, `pill`, `active`, `idle`), `nowPlaying` (`id`, `title`, `artwork`, `playing`), `showNowPlaying`, `onTogglePlayback`, `onClose`, `fontFamily` and `haptics`. The dock plays no sound and knows no episode: it calls the handlers and draws what it is given. "Close" asks the app to clear `nowPlaying`; the card folds away with the last item still drawn.
-   **Minimize on scroll is the foundation's.** The dock sets `minimizeBehavior="onScrollDown"`, reads `useTabBarMinimized()` for its progress and the screen's scroll view uses `useMinimizeOnScroll()`. The progress is multiplied by "something is playing" and by "the card is closed", so with no `nowPlaying` the scroll does nothing, and an open card is never also compact. The dock reads only whether the bar is minimized and runs its own spring (see Material 3 Expressive), so the collapse and expand follow M3's motion rather than the foundation's 200 ms timing.
-   **One surface, three sizes.** A single rounded view changes width (210, 141, 300) and height (57.5, 112) on the UI thread, centred in a 300 by 112 stage and held to its bottom edge. Nothing inside it is resized: tabs, artwork and the row are laid out in the stage's coordinates and fade or move on their own, so no text or icon is ever scaled. The stage is 112 pt tall at all times, so the bar reports that height; the empty part passes touches through (`pointerEvents="box-none"`), and the whole card is inside its parent's bounds, which Android hit testing needs.
-   **The accent capsule travels.** In the bar it glides to the active tab on `tabcnSpring`; as the bar collapses it slides to the bar's end (it is the pause button's body). It is drawn once and moved, not drawn twice.
-   **Card.** The card opens on a duration spring (300 ms, damping ratio 0.82: about a point over, settled in about 0.3 s) and folds on a 120 ms ease-out. The content fades in on a 110 ms delay over 90 ms, and out in 60 ms, so it arrives after the shape and leaves before it.
-   **Colours that follow the swipe.** In the clip the bar's colour changes while the page moves. With `pageThemes` (the pages' themes and the pager's position, a shared value the pager's scroll handler writes on the UI thread) the bar and the accent capsule blend between neighbouring pages' colours frame by frame, following the finger. The icons and glyphs, which take plain colours, change with `theme` at the halfway point and crossfade there. Without `pageThemes`, a `theme` change crossfades as below.
-   **Theme crossfade.** The bar's and capsule's colours are one `interpolateColor` on the UI thread on M3's default effects spring (about 0.15 s; the clip measures 0.13 s), from the last theme to the new one. The icons and glyphs are drawn by components that take a plain colour (the app's tab icons are its own), so each crossfades by keeping the old colour's copy laid over the new one while it fades out; they take the active colour as the tab becomes active in the same way. The title's end fade is a gradient drawn in SVG to the bar's colour, crossfaded the same way.
-   **Compact is accessible.** Compact hides the tabs from screen readers and touches. The artwork is an image named "Now playing: <title>" and the capsule is a button named "Pause" or "Play". The row's buttons are "Pause" or "Play" and "Close player". Hidden parts (the row while folded, the compact controls while expanded) are removed from the accessibility tree and take no touches. Tabs keep the foundation's tab semantics.
-   **Reduce motion.** Every animation uses `ReduceMotion.System`: with it on, the bar, card and colours change with no travel.
-   **Haptics.** A selection tick on pressing an inactive tab or a button. `haptics={false}` turns it off. The clip does not show any.
-   **Light and dark.** The dock is dark in both, on a light page; its colours come from `theme`, so a dark page can pass a lighter theme.
-   **Made for three tabs.** The bar is 210 pt wide because it holds three; fewer tabs fit but leave it the same width, and it does not grow for more.
-   **The page's font.** The clip's pages use a rounded geometric sans. The row's title uses the system font; `fontFamily` sets another.
-   **Files.** `reader-dock.tsx` (props, themes, the shape and the shared state), `reader-dock-tabs.tsx` (the tabs and the capsule), `reader-dock-compact.tsx` (artwork and the pause button), `reader-dock-row.tsx` (the row), `reader-dock-color.tsx` (the colour crossfades), `reader-dock-geometry.tsx` (the measurements), `reader-dock-icons.tsx`. Dependencies: `expo-haptics`, `react-native-svg`, `react-native-worklets`. Icons are drawn by hand to the proportions of the clip's glyphs, not traced.

## Not part of the design

-   The page: the show notes, the player at the top (1.0x, back and forward 30, play, sleep timer) and the swipe between episodes are the demo's. The recording needs them, so the example app has its own (`reader-dock-demo.tsx`, three made-up episodes with the app's own covers; the third episode's theme, a warm brown, is the demo's choice).
-   Opening a player or sharing: the tabs only switch tabs.
-   A progress bar, a queue, or reading a theme out of artwork. The app passes the colours.

## Demo

The page is set in Outfit, the clip's rounded geometric face (`@expo-google-fonts/outfit`, loaded in the app's root layout), and the dock's row title takes it through `fontFamily`. The pager passes its position to the dock (`pageThemes`).

A listening app's page of show notes in a pager of three episodes, each with its own colours; swiping changes the page and the dock's theme together. Episode one plays. Scroll its notes and the dock shrinks to artwork and a pause button, scroll up and it expands; on episodes two and three the dock grows into the card with episode one's row. Pause toggles playback; the cross closes the player. The recording steps (`demo-actions.ts`) scroll the notes down and back up, swipe to episode two, wait for the card and swipe back.

## Honoured and not honoured

-   Every size, colour and duration above is used as measured, except: and the motion, which is M3's springs (with `motion="standard"`, within a few hundredths of a second and a fraction of a point of the clip).
-   The icons are close to the clip's, not copies.

## Verification

-   Tests in `designs.test.tsx`: the generic bar tests (a tab per route, presses through, works under a provider, re-renders on a tab change) and eight of its own: the themes' measured values; only tabs without a now-playing item; no row until the page asks for it; the row's pause, play and close buttons call the handlers; the row leaves when the page shows the playing episode; a new theme re-renders; a scroll with something playing collapses the bar, hides the tabs and leaves the pause button working; nothing playing leaves the bar full. The Jest stand-in for Reanimated finishes every animation at once and returns empty animated styles, so none of the motion is covered.
-   iOS simulator (iPhone 17 Pro, iOS 26.5, Expo Go): the resting bar, the compact bar and the card were compared with the clip's frames at the same scale (1.791 px per pt) and match in size, position, insets, divider and colour; the glyphs were redrawn after that comparison (the outlined pause, the window "open in" icon, the six-tooth cog). The demo's steps (scroll down, scroll up, swipe to the second episode and back) were recorded for the README and the site.
-   Also filmed: the press morphs, reduce motion (one-frame changes), and a slow swipe whose bar colour moves through the in-between shades. Not yet done: Android, the web, a device; VoiceOver and TalkBack reading the buttons; a large text size (the title stops growing at 1.2x and is clipped at its window).

## Review fixes

A fresh-context review of the M3 rework found, and this version fixes: a pressed shape that stayed squared (or a state layer that stayed visible) when the active tab changed while a finger was down; a theme change in the middle of a crossfade snapping back before fading; a fixed 210 pt bar that two or four tabs didn't fit (its width now follows the count, with a development warning outside two to four); the compact glyph's opacity going below 0 during the expand's overshoot (Android draws that wrongly); no way back to the tabs for a screen reader user in the compact bar (the artwork is now a button that restores the bar); and the title's end fade not flipping right to left. The compact bar is also re-measured: 6.75 pt insets, a 42.5 pt ringed artwork and a 5 pt gap.
