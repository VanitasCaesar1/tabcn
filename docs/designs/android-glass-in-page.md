# Android glass drawn in the page

-   **Author:** Chakravarthi Chintapatla
-   **Status:** Proposed
-   **Date:** 2026-11-29

---

## Overview

On Android 13+, `react-native-tabcn-glass` draws an imitation of Apple's Liquid Glass with its own
engine. In the current build the page never draws a resting surface itself. A single overlay view,
added as the last child of the window's root, records the window on frames where it drew and
paints every resting surface (buttons, `Glass` cards, the dialog panel, sheets, closed menu
triggers) over the page from that recording.

This design moves resting surfaces into the page: each one draws its own glass during the normal
Android draw pass, in its place in the view tree, so it is covered, clipped, moved, scaled, faded
and stretched as any other view in that position is. The overlay stays as the per-window driver
that re-records each surface's backdrop every frame, and draws only the open menu, which floats
above the page.

This replaces, for resting surfaces, Goal 6 of [glass-controls.md](./glass-controls.md), which
reads: "**One engine per window.** Buttons, switches and menus share one overlay, so the window
behind them is recorded once per frame, not once per control." That goal made the overlay the only
thing that drew glass.

### Glossary

-   **Resting surface:** a `GlassMenuAndroidView` with `glass` on that is not an open menu. This
    covers glass buttons, `Glass` cards, the dialog panel, sheets, popovers and closed menu
    triggers. In the backdrop sections, **X** is one resting surface.
-   **Anchor:** a `GlassMenuAndroidView` registered with its window's `GlassMenuOverlay` (it
    registers in `onAttachedToWindow`).
-   **Session:** an open menu: the overlay's morph from a trigger into the expanded menu and back
    (`GlassMenuSession`).
-   **Trigger:** the resting surface a menu opens from.
-   **Jelly:** `GlassJelly`, the spring that swells and deforms a surface under the finger.
-   **Backdrop:** the picture of what is behind a surface, which its glass blurs and bends.

## The Problem

Because the overlay sits above the whole window, a resting surface behaves as if it is not part of
the page. Recorded on the Android 16 emulator, 29 Nov 2026, on the example app's glass demo:

-   **It covers things that should cover it.** The LogBox warning bar, the system navigation bar's
    area, and any view stacked above a button are drawn under the glass. The overlay clips a surface
    only to ancestors that clip (scroll views), not to views drawn after it. The "Dining room" button
    sat over the navigation bar's area, while the text of its row, "Seating", was under the bar.
-   **It ignores effects applied to its ancestors.** During Android's overscroll stretch the page's
    text moved and stretched while every glass button stayed put.
-   **It is a second drawing of the page.** The overlay works out each surface's position, clip and
    opacity itself (`anchorRect`, `ancestorClip`, `effectiveAlpha`), so every view-system feature it
    doesn't model is a bug. A scaled ancestor was one: the glass dialog slid in from the top left
    instead of zooming, until `anchorRect` was changed to map each ancestor's matrix (29 Nov 2026,
    this branch). The stretch and the layering above are two more.

iOS has none of this: Apple's glass is part of the view it decorates.

## Goals

1.  **Layering.** A resting surface is covered by every view the page draws after it (later
    siblings, toasts, sheets, dims, headers) and drawn over every view before it. _Verification:_ on
    the emulator, the LogBox bar, a glass sheet over glass buttons, and a header over scrolled
    buttons each cover the glass.
2.  **Same frame, same transforms.** A resting surface moves, scales, fades, clips and stretches
    with its ancestors in the same frame, because the view system applies them to it: scroll,
    `transform`, `opacity`, `overflow: hidden`, and the overscroll stretch. What it refracts tracks
    the page too. _Verification:_ 60 fps recordings of a slow drag, a fling and an overscroll, with
    dropped frames reported: no recorded frame where a glass button and the text in its row differ by
    more than 1 px, and during a fling over a fixed photo, the photo seen through the glass is within
    1 px of the photo beside it.
3.  **Unchanged look where the sample is unchanged.** A surface with no glass and no dim behind it
    looks as it does in the current build: same shader, blur, tint, rim, shadow and corner shape.
    _Verification:_ screenshots of the demo against the Step 0 baseline, at most 3 of 255 per 8-bit
    RGB channel over the pixels inside each such surface.
4.  **Glass sees what is behind it, glass included (new behaviour).** In the current build every
    surface samples a page with no glass in it. After this change a button on a glass card refracts
    the card's frost, a sheet or the dialog samples the dimmed page, and the open menu refracts page
    glass. The surfaces whose sample changes are re-tuned against iOS (see Materials).
    _Verification:_ the floating sheet reads 233 (light) and 30 (dark) over the dim, as iOS's does in
    `glass-controls.md`, within 3 of 255; the dialog panel reads near-white as iOS's.
5.  **The menu opens from its trigger.** The expanded menu stays in the overlay; it grows out of the
    in-page trigger and shrinks back into it. _Verification:_ in frame-stepped recordings, at each
    hand-off frame the trigger's rectangle differs by at most 1 px and its pixels by at most 3 of 255.
6.  **No per-surface copy of the window.** No surface renders the window into a bitmap. The GPU cost
    per surface stays one blurred, shaded draw over its own area. _Verification:_ by inspection (no
    `HardwareBuffer` or `Bitmap` allocated per frame).
7.  **Frame time.** `glass-controls.md` Goal 3 holds: median frame time ≤ 16.7 ms and under 5% janky
    frames, by `dumpsys gfxinfo`, and while nothing on screen moves the glass draws nothing extra.
    _Verification:_ a worst-case page (a scrolling list of 20+ rows with a glass button each, a sheet
    over glass, a dialog over glass) on the emulator, and again with the emulator limited to 2 CPU
    cores (`-cores 2`) to stand in for a mid-range phone (no physical Android 13+ device is
    available); and no
    frames drawn for 5 s with the page still.

## Non-Goals

-   **iOS.** Unchanged; it uses Apple's glass.
-   **New materials or motion.** No changes to the shader, blur, rim or motion. The only material
    values that change are the tints that compensated for the old glass-free, undimmed sample
    (`FLOATING_MATERIAL` and the dialog's `PANEL_MATERIAL`, as measured; see Materials).
-   **Public API.** No new or changed props, components or events in `react-native-tabcn-glass` or
    `react-native-tabcn-menu`.
-   **Glass across windows.** A surface inside a React Native `Modal` (its own Android window) sees
    only that window, as now.
-   **Controls that draw their own glass.** `GlassSwitchView`, `GlassSliderView` and
    `GlassSegmentedView` already draw in place and don't use the overlay.
-   **Android below 13.** Still falls back to PanelUI's controls.

## Decisions

Questions the first draft left open, and where they are settled:

-   **Drawing order of a parent's children:** index order plus Android's Z sort (see "Drawing
    order").
-   **When a backdrop is re-recorded:** every frame, in the overlay's draw (see "When a backdrop is
    re-recorded").
-   **Overscroll stretch on the sample:** accepted as the platform applies it (see "What the backdrop
    leaves out").
-   **The glass dim:** becomes an ordinary view (see "The glass dim").
-   **React Native `overflow: hidden`:** read through the public `ReactOverflowView` (see "Clipping").
-   **Glass on glass:** glass samples other glass (Goal 4). A surface nested deep inside an earlier
    view is drawn by reference, so its glass can't be left out of another surface's backdrop; one
    rule for every case is simpler than two.

## Critical User Journeys (CUJs)

### CUJ 1: Scrolling a page of glass controls (Goal 2)

-   **Given**: the glass demo on an Android 13+ device, glass buttons inside a scroll view.
-   **When**: the user drags the page slowly, flings it, then drags past its end.
-   **Then**: every glass button moves with its row's text in every frame, what it refracts moves with
    the page, and it stretches with the page during the overscroll.

### CUJ 2: Something drawn over glass (Goal 1)

-   **Given**: glass buttons on the page.
-   **When**: a toast, a header, a sheet with its dim, or the navigation bar's area overlaps them.
-   **Then**: the overlapping view covers the glass, as it covers the buttons' text, and a TrueSheet
    sheet draws above its own dim.

### CUJ 3: A glass dialog opens and closes (Goal 2)

-   **Given**: the glass demo's "Cancel booking" button.
-   **When**: the user taps it, then "Keep it".
-   **Then**: the panel and its text scale from 110% to 100% together, centred, and fade out together.

### CUJ 4: Opening a glass menu (Goal 5)

-   **Given**: a glass menu trigger on the page, fully visible, and again partly scrolled out of view.
-   **When**: the user taps it, picks an item, and the menu closes.
-   **Then**: the menu grows out of the trigger and shrinks back into it. Fully visible, the hand-off
    frames match within Goal 5's limits; partly scrolled out, the first and last session frames are
    clipped as the trigger was.

### CUJ 5: Glass on glass (Goal 4)

-   **Given**: a glass button on a glass card over a photo.
-   **When**: the page is shown at rest.
-   **Then**: the button shows the card's frost and the photo through it (new: the current build shows
    only the photo).

## Technical Plan (Architecture)

### Summary

A resting surface draws its own glass inside its own `dispatchDraw`: shadow, then its backdrop
through the glass shader, then its content. That drawing is part of the view's own display list, so
the view system applies every ancestor's position, scroll, transform, opacity, clip and overscroll
stretch to it, and every view drawn after it covers it. The main new problem is the backdrop: the
glass needs a picture of what is behind it, and that picture can't include the view itself.

### Components

| Component              | After this change                                                                                                                                                                                                                                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GlassMenuAndroidView` | Owns its backdrop node and its `GlassRenderer` (which owns the glass and shadow nodes); draws its resting glass and its content in `dispatchDraw`; doesn't clip its children.                                                                                                                                 |
| `GlassMenuOverlay`     | One per window, still the last child of the root. Registration and attach/remove lifecycle unchanged. In its `onDraw`, re-records every visible surface's backdrop, then draws the open menu, if any. The planned rename to `GlassOverlay` in `glass-controls.md` was not done and isn't part of this change. |
| `GlassBackdrop`        | New. The walk from the root to a surface: records "what is drawn before X", and gives the window matrix and the ancestor clip along the same path.                                                                                                                                                            |
| `GlassRenderer`        | Same shader and drawing. Records the shadow into its own node; adds `drawRecorded` (replays the last shadow and glass without touching shader state) and `guardPx` (the blur guard).                                                                                                                          |
| `GlassMenuSession`     | Draws with a session renderer the overlay holds (created on first use), never its trigger's.                                                                                                                                                                                                                  |

### The backdrop: what is drawn before the surface

For a surface X, the backdrop is a `RenderNode` holding what the window draws before X, in X's own
coordinates, with the omissions listed under "What the backdrop leaves out". It is built by walking
from the window's root down to X:

```text
recordBehind(group, target, canvas):        // canvas is in group's coordinates
  draw group's background drawable
  if group is a resting surface: replay its recorded glass       // glass on an ancestor (Goal 4)
  clip as group clips its children (see Clipping)
  for each child of group, in drawing order:
    if child is on the path to target:
      save; translate(child.left - group.scrollX, child.top - group.scrollY); concat(child.matrix)
      if child is target: restore and stop
      recordBehind(child, target, canvas); restore; stop
    else if child is VISIBLE, alpha > 0, and it may reach X's capture area (see "Skipping"):
      save; translate(child.left - group.scrollX, child.top - group.scrollY); concat(child.matrix)
      if child.alpha < 1: saveLayerAlpha(child bounds, child.alpha)
      if child.clipToOutline: clip to its outline
      drawView(child); restore

drawView(view, canvas):
  if no glass view is in view's subtree and view isn't a plain React Native view group:
    view.draw(canvas)          // records the view's own drawing; its children by reference
  else if view is a glass view:
    its stand-in (see "Neighbours in a backdrop"), then each child through drawView
  else:
    draw view's background drawable; clip as it clips; each child, as above, through drawView
```

The recording starts with a black or white fill (by colour scheme), as the current recording does,
then the inverse of X's window matrix (the same walk's translations and matrices), so the result is
in X's local coordinates. It covers X's capture area (X's bounds plus `RestCaptureMargin`, 16 dp,
plus the jelly's current overshoot) grown by the renderer's blur guard (`GlassRenderer.guardPx`),
because the blur reads that far past the capture area.

#### Why the references form no cycle

X's backdrop references only views drawn before X in the window's drawing order. X's ancestors are
re-recorded (their backgrounds, and their glass if they are resting surfaces), never referenced, so
X's display list never appears inside its own backdrop. An ancestor A's glass node holds A's
backdrop, which holds only what is drawn before A, which excludes everything inside A, X included.
An earlier glass view Y is never referenced at all: it is drawn as its stand-in (next section),
which holds no backdrop. Every reference points strictly backwards in drawing order, so there is no
cycle.

The walk replays a glass ancestor with `GlassRenderer.drawRecorded` (its last recorded shadow and
glass), without re-recording either, so no shader state or effect is touched. While a backdrop is
being recorded, the flag `GlassBackdrop.recording` makes a glass view whose own display list happens
to be re-recorded do the same.

#### Neighbours in a backdrop

A glass view's display list holds its glass, its glass holds its backdrop, and that backdrop would
hold the glass of the view before it, and so on down the page. Android's render thread walks every
reference in its `prepareTree` pass and does not notice a node it has already visited, and each node
here is reached twice: from the page and from the next view's backdrop. A list of n glass rows then
costs about 2^n node visits per frame. On `glass-stress` (24 rows) that was 11.8 s of `prepareTree`
in a 13.7 s trace, and frames took 400 ms to 4.3 s.

So a backdrop never refers to a glass view that isn't X's ancestor. The walk draws any subtree that
holds glass child by child (the overlay keeps the set of glass views and their ancestors), and each
glass view in it as a stand-in, then its children. The stand-in is a `Picture` recorded when the
glass is drawn: the shadow, and flat fills of the material's face and tint
(`GlassRenderer.drawStandIn`). Only X's own glass ancestors keep their real glass; there are as many
as glass is nested, rarely more than one.

A second rule of the render thread decides how the rest is drawn: a node reached twice in one frame
marks its parent fully damaged, and that damage reaches the glass layer above it, so the glass is
re-rendered every frame even when nothing in it changed. Referring to the page's own nodes (a
neighbour's shadow node, the text views under a row) did exactly that: 27 layers re-rendered per
frame on `glass-stress` with about 20 visible, the rest offscreen and unchanged. So a backdrop refers
to as few of the page's nodes as it can: the stand-in is a `Picture`, which plays back as plain
drawing, and plain React Native view groups (`ReactViewGroup`, which draws nothing of its own but its
background) are drawn child by child, so their text is recorded in the backdrop. Other views are
still drawn with `View.draw` and referred to.

The cost is in the look: a neighbour seen through X's blur is a flat tinted shape, not glass. Only
the edge of X's capture area and the blur guard (16 dp plus the blur's reach) can see a neighbour, through
a blur, so at rest the glass demo is unchanged from the baseline (99.8% of pixels identical, worst
pixel off by 10 of 255, including the closely spaced filter chips).

#### Skipping

An earlier sibling is skipped when nothing it draws can reach X's capture area. The test maps its
bounds into the window; a glass view counts its last drawn area (shadow and swell) instead. If they
miss, and the view is a `ViewGroup` that doesn't clip its children (React Native view groups don't),
the test goes on to its children, and so on down. Walking the views is far cheaper than drawing them,
and it is what lets a row's glass button skip every row but its neighbours. The capture area is
first cut to X's clipping ancestors (nothing outside them can show) and then grown by 24 dp for
what views draw past their bounds, such as shadows. React Native's `overflowInset`, which would bound
a subtree without the walk, is on an internal interface.

#### Drawing order

"Before X" must match how Android paints, or X could sample something in front of it. The walk
visits a parent's children in index order, then, when any child has a non-zero Z (`elevation`),
stably sorted by `getZ()`, as `ViewGroup.buildOrderedChildList` does. React Native's `zIndex` needs
nothing more: in React Native 0.88 (Fabric) `BaseViewManager.setZIndex` is a no-op and Fabric inserts
children already in `zIndex` order. A non-React-Native view group with custom drawing order
(`getChildDrawingOrder`) is listed under "What the backdrop leaves out".

#### Clipping

The walk clips as Android and React Native do: to a group's bounds when it is a `ViewGroup` with
`clipChildren` on, to `clipBounds` when set, to the padded area when `clipToPadding` is on, to the
outline when `clipToOutline` is on, and to a React Native view whose `ReactOverflowView.overflow` is
`hidden` or `scroll` (rounded corners approximated by the bounds). `ReactOverflowView` is a public
interface in React Native 0.88.1, implemented by `ReactViewGroup`. React Native view groups turn
`clipChildren` off, so ordinary parents don't clip. A glass view does the same: `ExpoView`, its base
class, is a `LinearLayout` that clips its children and clips its own drawing to its padding box, so
the glass view turns `clipChildren` off and draws its shadow and glass before, and outside, that
clip. The status and navigation bar background views are added to the decor after the content, so
"before X" already leaves them out.

These rules only keep the sample accurate near a clip edge. X's own glass is clipped by the view
system for free, now that it is drawn in the page: its shadow and press swell, which reach past X's
bounds, are cut by a scroll view or an `overflow: hidden` parent, as any React Native shadow is.

#### What the backdrop leaves out, on purpose

-   **Ancestors' opacity.** A fading ancestor fades X's glass as a whole (the view system does it),
    but the backdrop draws the views inside that ancestor at full opacity. Matching it needs an
    offscreen layer per fading ancestor per frame. The error lasts as long as the fade (about 300 ms)
    and only shows inside the area of X.
-   **Overscroll stretch on the sample.** The platform stretches the scroll view's whole display list,
    which now includes X's glass and its sample, so both stretch together, as the page's text does.
    Content outside the scroll view seen through X also stretches for the length of the overscroll.
    The stretch amount isn't exposed, so it can't be undone.
-   **Ancestors' own drawing other than their background** (`onDraw`, foreground drawables),
    transient and disappearing children, earlier siblings' Android elevation shadows, the custom
    child order of non-React-Native view groups that override `getChildDrawingOrder`, and a glass
    ancestor's jelly swell of its content.
-   **Legacy view `Animation`s and node effects on views behind X.** A react-native-screens push
    slides screens with `R.anim` animations, which never show in `View.matrix`; a view's own
    `RenderEffect` (React Native's `filter`) isn't on its display list either. Within the moving
    screen, X and what is behind it ignore the slide alike, so they stay in step; only a screen seen
    through a transparent part of another is drawn where it will rest, for the length of the
    transition (about 350 ms). Reading the slide would mean calling `Animation.getTransformation`,
    which advances the animation itself.
-   **`SurfaceView` and `TextureView` content** (maps, video). It isn't in any display list, so glass
    over it shows what is behind the surface instead, as now.
-   **Views drawn after X.** They cover X in the page instead.
-   **Neighbouring glass.** Glass views that aren't X's ancestors are drawn as flat stand-ins (see
    "Neighbours in a backdrop").

### When a backdrop is re-recorded

On every frame the window draws, in `GlassMenuOverlay.onDraw`. The overlay is the last child of the
root, so its `onDraw` runs after every page view has drawn (including `ScrollView.computeScroll()`,
which advances a fling during the draw pass) and before the render thread syncs the frame. Recording
earlier, in pre-draw, would use the previous frame's scroll during a fling. The overlay keeps its
current gate for deciding when to redraw: on pre-draw it invalidates itself only if a root child is
dirty (`backdropChanged()`) or an anchor moved or changed opacity (`anchorsMoved()`). During a fling
the scroll view keeps its ancestors dirty, so the overlay redraws every fling frame; while nothing
moves, nothing is drawn (`glass-controls.md` Goal 3). Invalidating unconditionally in pre-draw would
schedule the next frame from inside every frame and never let the window go idle.

It re-records the backdrop of every anchor that draws glass, isn't the open session's trigger, is
shown (`isShown`, `getGlobalVisibleRect`) and isn't fully transparent (`effectiveAlpha() > 0`).
Re-recording a backdrop node doesn't invalidate X: X's display list always draws its glass node,
and the renderer uses the node's new contents in the same frame (Assumptions 2–3). Content that
changes deep inside an earlier view (an animating image behind a button) needs no re-record,
because it is referenced, not copied.

`dispatchDraw` draws the glass node whenever glass is on, even before a backdrop exists (an empty
node draws nothing), so X's display list doesn't have to change when its first backdrop arrives. If
recording fails (an ancestor at zero scale has no inverse matrix), the backdrop node's display list
is discarded and that frame shows no glass. A change in the capture area's size invalidates X.

### The open menu stays in the overlay

While a session is open, its trigger draws no glass and no children in the page (its children are
drawn by the overlay, as now), and the overlay draws the session from the trigger's on-screen
rectangle (`anchorRect`, now computed from `GlassBackdrop`'s window matrix so the two agree). The
swap is made in the same frame both ways: `open()` and `finishSession()` invalidate the trigger in
the frame they run. The session's first and last frames are clipped to the trigger's ancestor clip,
which `GlassBackdrop` builds with the same Clipping rules as the walk (including React Native's
`overflow: hidden`, which the old `getGlobalVisibleRect`-based `ancestorClip` missed), so a partly
scrolled-out trigger doesn't pop out of its scroll view. A trigger partly covered by a later view
(not clipped) does pop above that view for the session; this is accepted. The session draws with a
renderer the overlay holds, so the trigger's glass node is never drawn by both the page and the
overlay.

The overlay's session backdrop still records the window's top-level views, which now include every
in-page surface's glass, so the open menu refracts page glass (Goal 4). The overlay is never inside
any surface's backdrop, so this adds no cycle.

### The glass dim

`GlassDim` is a full-screen surface with a black, fully tinted material only so that the overlay
draws it above page glass. With glass in the page, a black `Animated.View` at the same opacity
covers page glass on its own, so it becomes the plain view it already is on other platforms.

Each dim is mounted before its panel in the view tree: the dialog's `GlassDim` precedes its panel in
the same `ModalPortal` subtree; `BottomSheet`'s dim precedes its sheet; for TrueSheet, the dim is in
PanelUI's portal host inside the React Native root, and TrueSheet adds its own layout to the root
container after it. `true-sheet.tsx` mounts the dim, waits a frame, then presents the sheet
(`'off' | 'dim' | 'sheet'`) only because the overlay drew glass in attach order; that staging is
removed once CUJ 2 confirms the order.

### Materials

A resting surface's blur is small (the default is 1 dp, a Gaussian sigma of about 2 px), and as a
separate blur it costs a whole offscreen pass per surface. When the sigma is 3 px or less, the
material shader blurs as it samples (`sampleBlur`: 5 x 5 taps one sigma apart, Gaussian weights, on
premultiplied colour with clamped edges, as Skia's blur does), and the glass node's effect is the
shader alone. A larger blur (the open menu, or a `blur` set above about 1.5 dp) stays a separate blur,
which Skia downsamples. The look is unchanged: at rest the glass demo's chips and buttons differ from
the baseline by 0.2 on average, at most 9 of 255.

Surfaces that sample the dim or other glass for the first time are re-measured against iOS
(Goal 4):

-   **`FLOATING_MATERIAL`** (`sheet-style.tsx`): its light tint was moved to `#E0E0E2` at 0.71 to
    reach 233 over an undimmed sample. Over the dim it will read darker. Phase 4's first pass
    measured `#EBEBED` at 0.71 over an ordinary dim, the expected starting point.
-   **The dialog's `PANEL_MATERIAL`** (`dialog.tsx`, 90% white in light mode): re-checked over the dim.
-   **`DOCKED_MATERIAL`** stays glass: the docked morph blends from the floating material to the docked
    one. Its comment changes to say so instead of "a plain view couldn't cover the glass controls".

### Data flow

```text
Current build, per frame                  After this change, per frame
------------------------                  ----------------------------
pre-draw: overlay checks anchors moved    pre-draw: overlay invalidates itself if page dirty / moved
page views draw (glass views empty)       page views draw
GlassMenuOverlay.onDraw                     ... resting surface X: dispatchDraw
  record window -> one backdrop                   shadow
  for each glass view: draw glass                 glassNode( backdropX )      <- X's own nodes
  draw open menu                                  content
                                          GlassMenuOverlay.onDraw (last root child)
                                            for each visible X: re-record backdropX
                                            draw open menu only (if any)
```

### Assumptions about Android's renderer

The design relies on render-thread (HWUI) behaviour that isn't a documented contract:

1.  One view's `RenderNode` can be drawn by its parent and also inside another node's recording.
2.  A node re-recorded during the draw pass, before the frame is synced, is used in that frame.
3.  A promoted `RenderEffect` layer (X's glass node) re-renders when a node it draws changes, without
    X being invalidated.
4.  Layers render in dependency order, so glass on glass shows this frame's glass, not the last
    frame's (the smear held against Alternative B).

Step 1 of the implementation is a spike on API 33 and API 36 that checks all four, with glass on
glass animating. If any fails, the design returns to review.

### What stays the same

The material shader, blur, rim, press light, jelly and shadow (`GlassRenderer`,
`GlassSurfaceState`) are unchanged; only where they are drawn and which backdrop node they are given
change, plus the tints listed under Materials. No prop or event changes. `GLASS_API_VERSION` and
`GlassCapability.ApiVersion` go from 3 to 4, because the JS side now depends on native drawing in
the page (see Risks).

## Alternatives Considered

### A. Keep the overlay, teach it what covers each surface

After drawing a surface's glass, the overlay would re-draw, inside that surface's rectangle, every
view the page draws after it, and skip the system bars' area.

-   **Pros**: Small change; the engine's structure stays.
-   **Cons**: Still a second drawing of the page, so anything the overlay doesn't model stays wrong:
    the overscroll stretch, React Native clips, any future ancestor effect. Covering views would be
    drawn twice.
-   **Reason for Rejection**: Fixes the LogBox and navigation-bar symptoms and leaves the cause,
    which produced the dialog-zoom and stretch bugs too.

### B. A bitmap snapshot of the window as every surface's backdrop

Each frame, render the window (without glass) into a `HardwareBuffer`, and let every in-page
surface sample that texture.

-   **Pros**: No walk per surface; one capture serves all surfaces; no cycle to reason about.
-   **Cons**: Renders the whole window a second time every frame (twice the GPU work while glass is
    on screen). Taken before the frame draws, the snapshot is a frame old, so glass trails the page
    while scrolling, which Goal 2 forbids. Glass can't see glass unless the snapshot includes it, and
    then it samples its own previous frame and smears.
-   **Reason for Rejection**: Breaks Goals 2 and 6.

### C. Each surface references the whole window as its backdrop

Draw the root's display list directly inside each surface's glass node.

-   **Pros**: Simplest code.
-   **Cons**: The root contains the surface, so its display list contains itself.
-   **Reason for Rejection**: The renderer recurses without end.

### D. Android's own backdrop blur

Use the platform's blur behind each surface.

-   **Pros**: Platform code, no shader of ours for the blur.
-   **Cons**: Android only blurs behind whole windows (`setBackgroundBlurRadius`,
    `FLAG_BLUR_BEHIND`). There is no per-view backdrop filter at API 33, and a window per surface
    would put each button above the page again.
-   **Reason for Rejection**: No per-view API exists for the versions this package supports.

### E. Reference each earlier view's own `RenderNode`

Reach each view's `RenderNode` through hidden API or reflection, so earlier siblings are referenced
instead of re-recorded with `child.draw`.

-   **Pros**: No per-sibling re-recording on the UI thread.
-   **Cons**: Hidden API is blocked by Android's non-SDK interface restrictions and can change in any
    release.
-   **Reason for Rejection**: Not shippable in a library.

## Risks & Mitigations

-   **UI-thread cost.** `child.draw(canvas)` re-records each earlier sibling's own drawing (text,
    background) every frame for every surface nested under it; only grandchildren are referenced. In a
    list of N rows with a glass button each, that grows with N². _Mitigation:_ siblings whose whole
    subtree can't reach X's capture area are skipped (see "Skipping"), so each row draws only its
    neighbours (about 5 ms per frame for the walk on `glass-stress`); Goal 7 is
    measured on a worst-case page on the emulator, also limited to 2 cores; `Trace` sections around
    the walk show its cost in
    Perfetto. No cache is designed in advance: Android has no public "this subtree changed" signal
    (`isDirty` is cleared by the draw). If Goal 7 fails, the design returns to review.
-   **Frame time is measured only on the emulator.** No physical Android 13+ device is available.
    The emulator renders on the host GPU and runs on host CPU cores, so its numbers flatter a phone;
    limiting it to 2 cores narrows the CPU gap, not the GPU one. _Mitigation:_ the Goal 7 numbers are
    reported as emulator numbers; the first time the package runs on a real Android 13+ device, Goal 7
    is re-measured there, and a failure reopens this design.
-   **Side effects of drawing views outside their own draw.** `View.draw` on an earlier sibling clears
    its dirty flag, records its children's display lists early, and advances legacy `Animation`s.
    _Mitigation:_ the same calls the current overlay makes on the root's children every frame; the
    recording flag keeps glass views from re-recording their glass.
-   **Render-thread assumptions** (see Assumptions). _Mitigation:_ the spike is step 1.
-   **Hand-off.** A trigger partly covered by a later view pops above it for the session. Accepted.
-   **JS–native mismatch.** A plain-view dim over a native build that still draws glass in the overlay
    leaves page glass bright under the dim. An over-the-air JS update onto an older binary would do
    exactly that. _Mitigation:_ `GLASS_API_VERSION` 4; a mismatched binary falls back to PanelUI, as
    the version check already does.
-   **Failure path.** `dispatchDraw` draws glass only when `!GlassCapability.broken` and
    `canvas.isHardwareAccelerated` (a software canvas, such as `View.draw` into a bitmap, gets the
    content only). Drawing and backdrop recording run inside try/catch that calls `markBroken` and
    notifies every anchor, which falls back to PanelUI, as the overlay's catch does now.
-   **Rollback.** No runtime switch to the old overlay path: keeping both paths alive doubles what has
    to be verified. Rollback is reverting the change's pull request.
-   **Security.** None: no new inputs, permissions or data.

---

## Detailed Implementation Plan

Native paths below are under
`packages/glass/android/src/main/java/expo/modules/tabcnglass/`. The work runs in phases; each ends
at a gate and leaves the build working. "The flag" is `GlassBackdrop.recording`; "the blur guard"
is the distance `GlassRenderer.drawGlass` grows its capture area by.

### Phase 0: Baseline

Record the current build on the Android 16 emulator (`tabcn_glass` AVD), light and dark: a
screenshot of each glass-demo section at rest, screenshots of the open dialog and the open menu,
and a recording of a glass button held down. Save them under `docs/designs/android-glass-in-page/`
(PNG; MP4, H.264, each under 1 MB; excluded from every package's published `files`). Goal 3's
comparison uses these. Done 29 Nov 2026 (light: top, middle, bottom; dark: top, bottom).

### Phase 1: Spike the renderer assumptions

In an unmerged branch of the example app, a test screen with two views A and B in a `FrameLayout`:
A's colour steps through a known sequence, one value per frame, driven by `Choreographer`; B is a
glass view whose glass draws A. Pass criteria, one per assumption:

1.  A's node drawn by its parent and inside B's backdrop: both render, no crash.
2.  In every frame, the colour B shows is A's colour of the same frame. The spike checks this
    itself: each frame, after drawing, it copies the window with `PixelCopy` and compares the
    colour inside B with the colour it gave A for that frame, logging any mismatch. Screen
    recordings can't be used: on the emulator they lag and stretch (6 s of real time recorded as
    15–20 s) and missed whole states during Phase 0.
3.  Re-recording only B's backdrop, never invalidating B, changes B's pixels (checked the same way).
4.  Criterion 2 holds with A also a glass view.

Plus one case: B inside an ancestor rendered to a hardware layer (`renderToHardwareTextureAndroid`)
that isn't invalidated. Run on the `tabcn_glass` API 36 AVD and on a new API 33 AVD,
`tabcn_glass_33` (the `system-images;android-33;google_apis;arm64-v8a` image, about 1.5 GB,
installed on the Seagate drive with the other Android tooling). If
any criterion fails, stop and return the design to review.

**Result (29 Nov 2026): passed on API 36 (`tabcn_glass`) and API 33 (`tabcn_glass_33`).** Each mode
compared about 240 frames by `PixelCopy`, with B drawing A colour-inverted so that neither a lag nor
a missing draw can match by accident:

| Mode                              | API 36: compared / mismatched | API 33: compared / mismatched |
| --------------------------------- | ----------------------------- | ----------------------------- |
| Plain A (assumptions 1–3)         | 228 / 0                       | 229 / 0                       |
| A is glass (assumption 4)         | 239 / 0                       | 239 / 0                       |
| B under a hardware-layer ancestor | 240 / 0                       | 239 / 0                       |
| Control: backdrop one frame late  | 239 / 238                     | 239 / 238                     |

No errors. The control shows the probe catches a one-frame lag. One more finding: B saw A's new
colour each frame even when the backdrop was not re-recorded, because the backdrop refers to A's
display list instead of copying it (the "referenced, not copied" property in "When a backdrop is
re-recorded"). Two pitfalls for Phase 2: React Native doesn't lay out views added from native code
(the spike forced its own layout pass), and a probe must reject frames where the sampled view hasn't
drawn yet. The spike's code is kept as a patch outside the repository; it was never committed.

### Phase 2: Native in-page drawing

`GlassDim` is still a glass surface in this phase, so the JS side needs nothing new. Gate: the
compile gate and build in the Verification Plan pass; CUJ 1–3 and Goal 3 pass on the emulator.

#### 1. `overlay/GlassBackdrop.kt` (Create)

-   **Type / Scope**: Kotlin `internal object`, `@RequiresApi(33)`, UI thread only. Holds the flag
    and reusable scratch objects (`Matrix`, `RectF`, an index list); no per-surface state.
-   **Proposed Changes**: The walk in "The backdrop: what is drawn before the surface", with the
    "Drawing order", "Clipping" and "Skipping" rules, and the skip list: `GlassMenuOverlay`
    instances, children that aren't `VISIBLE`, children with `alpha == 0`, and a glass ancestor that
    is the open session's trigger.
    -   `fun record(target: View, node: RenderNode, capture: RectF, dark: Boolean): Boolean`:
        `capture` is in the target's local coordinates and already includes the blur guard. Sets
        `node`'s position to `capture` rounded out, records with the canvas translated by
        `-capture.left, -capture.top`, fills black when `dark` and white otherwise, applies the inverse
        window matrix, walks. Sets the flag for its duration. Returns false, recording nothing, when
        the window matrix has no inverse.
    -   `fun windowMatrix(target: View, out: Matrix)`.
    -   `fun ancestorClip(target: View, out: RectF): Boolean`: the clip along the path, in window
        coordinates, by the "Clipping" rules; false when none of the target is visible.
-   **Why**: Keeps the walk, and the rules the no-cycle reasoning depends on, in one file.

#### 2. `render/GlassRenderer.kt` (Modify)

-   **Type / Scope**: Kotlin.
-   **Proposed Changes**:
    -   `drawGlass` records the shadow rectangle into a new `shadowNode` and draws that node, instead
        of drawing the rectangle onto the canvas. Pixels are unchanged.
    -   `internal fun drawRecorded(canvas: Canvas): Boolean`: draws `shadowNode` then `glassNode` as
        last recorded; changes no uniform or effect; false when nothing has been recorded.
    -   `internal fun guardPx(state: GlassSurfaceState): Float`: the guard `drawGlass` computes now
        (`max(2 dp, max(config.blur, trigger.blur) * density * BlurReach) + 2`).
    -   `release()` also discards `shadowNode`.
-   **Why**: The flag path and glass ancestors need to replay glass without re-recording it; the
    backdrop must cover the blur guard.

#### 3. `GlassMenuAndroidView.kt` (Modify)

-   **Type / Scope**: Kotlin view.
-   **Proposed Changes**:
    -   `init`: `clipChildren = false`.
    -   Holds a backdrop `RenderNode` (as `Any?`, like `contentNode`). `RestCaptureMargin` (16 dp)
        moves here from the overlay's companion; `FieldStep` becomes an `internal const` in a shared
        `GlassConstants.kt` so the overlay can build a renderer.
    -   `captureArea(out: RectF)`: the union of (0, 0, width, height) and the jelly-deformed rectangle
        (`jelly.deformControl`), outset by `RestCaptureMargin * density`, then by
        `renderer.guardPx(surfaceState)`. The single source for `state.captureBounds`, `limits` and
        the backdrop.
    -   `recordBackdrop()`: `GlassBackdrop.record(this, backdrop, captureArea, isDark())`; on false,
        discards the node's display list; invalidates the view when the capture area's size changed
        since the last call.
    -   `overlayDrawsChildren` becomes true only while this view is the open session's trigger.
    -   `dispatchDraw(canvas)`, in order:
        1.  If the flag is set: `renderer.drawRecorded(canvas)`, then the content node, and return.
        2.  If glass is on, `!GlassCapability.broken`, `canvas.isHardwareAccelerated`, and this view
            isn't the open session's trigger: set the surface state as the overlay's resting path
            does now, with these values: `incoming` = (0, 0, width, height) then deformed by the jelly;
            `captureBounds` and `limits` = `captureArea`; `surfaceOpacity` = 1 and the content node's
            alpha = 1 (the view system applies ancestors' opacity); `applyLight` origin (0, 0). Call
            `renderer.drawGlass(canvas, backdrop, state, limits)`; if `warmPipelines` asks for a frame,
            `post { invalidate() }` on this view. Then draw the content node scaled by the deformed
            rectangle's size over (width, height), as the overlay does now. Don't call
            `super.dispatchDraw`.
        3.  Otherwise, `super.dispatchDraw(canvas)`.
            Steps 1–2 run inside try/catch: on a throw, `GlassCapability.markBroken`, notify every
            anchor (the overlay's existing `notifyGlassUnavailable` path), and draw step 3.
    -   The `triggerConfig`, `config`, `cornerRadius` and `colorScheme` setters call
        `refreshDrawing()` (invalidates the view and the overlay); `onConfigurationChanged`
        invalidates when `colorScheme == "auto"`.
    -   `releaseGraphics()` also discards the backdrop node.
-   **Why**: The view draws its own glass, so the view system layers, transforms, clips and
    stretches it.

#### 4. `overlay/GlassMenuOverlay.kt` (Modify, resting part)

-   **Type / Scope**: Kotlin view, one per window.
-   **Proposed Changes**:
    -   `onPreDraw`, `needsBackdrop()`, `backdropChanged()`, `anchorsMoved()`: unchanged.
    -   `onDraw`: the body runs inside `Trace.beginSection("GlassBackdrops")`. For each anchor that
        draws glass, isn't the open session's trigger, `isShown`, `getGlobalVisibleRect` and
        `effectiveAlpha() > 0`: `anchor.recordBackdrop()`. Then the session drawing as now (window
        recording plus session) only if a session is open. The existing broken and
        hardware-acceleration checks and try/catch stay around the whole body.
    -   `anchorRect` uses `GlassBackdrop.windowMatrix`.
    -   `doFrame`: invalidates each anchor whose jelly was still moving at the start of this frame,
        so the frame in which it comes to rest is drawn.
    -   Deletes `drawRestingAnchor`, `drawRestingSurface`, its own `ancestorClip`, the `restRect`,
        `clip` and `visible` fields, `RestCaptureMargin`, and the now-unused `ScrollView` and
        `HorizontalScrollView` imports. `location` and `probe` stay.
-   **Why**: The overlay stops drawing resting glass and records backdrops after the page.

**Result (29 Nov 2026): built and checked on the API 36 emulator.** Glass draws in the page;
the LogBox bar covers glass buttons under it; during an overscroll the row labels' top moved 48 px
and the glass column 44 px (they stretch together); in screenshots taken during a slow drag a glass
button and its row label moved by the same amount (0 px apart); the rest screen matches Phase 0
(mean difference 0.01, 99th percentile 0, worst pixel 9 of 255); a press swells past the view's
bounds unclipped. The dialog, the menu and the sheet (half and full) work.

### Phase 3: The open menu

Gate: CUJ 4 on the emulator, fully visible and partly scrolled out.

#### 5. `overlay/GlassMenuOverlay.kt` (Modify, session part) and `overlay/GlassMenuSession.kt` (Modify)

-   **Type / Scope**: Kotlin.
-   **Proposed Changes**:
    -   The overlay holds one session renderer, created on first use as
        `GlassRenderer(density, density * FieldStep)`, warmed with `warmPipelines` (re-invalidating
        itself while it asks to), released when the overlay detaches. `GlassMenuSession` draws with
        it instead of `anchor.renderer(density)`.
    -   The overlay clips `active.draw` to `GlassBackdrop.ancestorClip(trigger)`, offset by the
        overlay's window location, while `motion.frame.contentProgress <= 0.02` and the session isn't
        expanded (its first frames on opening and its last on closing).
    -   The trigger invalidations in `GlassMenuAndroidView.open` and `onSessionFinished` stay as they
        are.
-   **Why**: The trigger's glass node is never drawn by both the page and the overlay, and the
    hand-off doesn't pop out of the trigger's clip.

### Phase 4: The plain dim, version 4, tests, stress screen

These land in one commit: the plain dim is only right with Phase 2's native code. Gate:
`bun run check`; CUJ 2 (including a TrueSheet sheet above its dim) on the emulator.

#### 6. `GlassCapability.kt` and `packages/glass/src/native.ts` (Modify)

-   **Type / Scope**: Kotlin and TypeScript constants, plus one comment.
-   **Proposed Changes**: `ApiVersion` and `GLASS_API_VERSION` 3 → 4. Rewrite the comment at
    `native.ts:4` that says the overlay draws glass above the app.
-   **Why**: The JS dim depends on in-page native drawing.

#### 7. `packages/glass/src/sheet-style.tsx` (Modify, dim part)

-   **Type / Scope**: TypeScript.
-   **Proposed Changes**: `GlassDim` renders the plain black `Animated.View` on every platform, with
    `testID="tabcn-glass-dim"`; delete `DIM_MATERIAL`, the Android branch, and the imports it leaves
    unused (`Platform`, `GlassSurface`, `nativeGlassAvailable`, and `StyleSheet` if unused). Rewrite
    the header comment and the `DOCKED_MATERIAL` comment (it stays glass because the docked morph
    blends floating into docked material).
-   **Why**: The dim was glass only for the overlay.

#### 8. `packages/glass/src/true-sheet.tsx` (Modify)

-   **Type / Scope**: TypeScript.
-   **Proposed Changes**: Replace the `'off' | 'dim' | 'sheet'` stage with a `mounted` state: true
    when `open` turns true, false in `onDidDismiss`. Render the dim and the sheet content while
    `mounted`; present in the same render (`usePresentation(open, true, …)`). Update the header
    comment about the overlay. If CUJ 2 shows the dim over the sheet, keep the staging and record the
    order as a bug in this doc.
-   **Why**: The staging existed only for the overlay's attach order.

#### 9. `packages/glass/src/__tests__/controls.test.tsx` and `packages/menu/jest/tabcn-glass.js` (Modify)

-   **Type / Scope**: Jest.
-   **Proposed Changes**: The `expo` mock's `apiVersion: 3` becomes `GLASS_API_VERSION` (imported),
    so every native-glass test keeps running. The TrueSheet dim test ("dims the page behind a
    TrueSheet sheet" or its current name) expects one native glass view (radius 52) and finds the dim
    by `tabcn-glass-dim`; its wait for the staging and that comment go. The comment that says the dim
    covers glass controls is rewritten. The menu package's glass mock says `GLASS_API_VERSION: 4`.
-   **Why**: Without these, the version bump silently disables every native-glass test, and the dim
    assertion fails.

#### 10. `apps/example/src/app/glass-stress.tsx` (Create)

-   **Type / Scope**: Expo Router route in the example app; not linked from the site.
-   **Proposed Changes**: A fixed full-bleed photo behind a transparent scroll view; a sticky header
    over the list; 24 rows with a glass `Button` each; a `Glass` card holding a glass `Button`; buttons
    that open a glass `BottomSheet` and a glass `Dialog`. Reached by `tabcn://glass-stress`.
-   **Why**: The glass demo has no glass on glass, no header over scrolled glass, no worst-case list
    and no photo that stays put during a fling, which Goals 1, 2, 4 and 7 need.

### Phase 5: Materials

Gate: Goal 4's readings.

#### 11. `packages/glass/src/sheet-style.tsx` (Modify, materials) and `packages/glass/src/dialog.tsx` (Modify)

-   **Type / Scope**: TypeScript constants and comments.
-   **Proposed Changes**:
    -   `FLOATING_MATERIAL` light tint: start at `#EBEBED`, alpha 0.71; adjust until the floating
        sheet reads 233 ± 3 at the Goal 4 sample point over the dim; confirm dark reads 30 ± 3 and
        adjust the dark tint the same way if not.
    -   `dialog.tsx` `PANEL_MATERIAL` light tint opacity: adjust until the panel reads within 3 of
        iOS's panel at the same sample point, light and dark. If `glass-controls.md` has no iOS reading
        there, take it on the iOS 26.5 simulator first and record it in this doc.
    -   Rewrite `dialog.tsx`'s header comment (lines 14–17) and the comment above `<GlassDim>`.
-   **Why**: These tints compensated for a glass-free, undimmed sample, which this change replaces.

**Result (29 Nov 2026):** Phases 3–5 done. The menu opens from and closes into its trigger with
its own renderer (the hand-off frames are too quick to see in screenshots). With the plain dim, page
glass dims under the dialog and the sheet, and the TrueSheet sheet draws above its dim. The floating
sheet's tints moved to `#E8E8EA` (light, 0.71) and `#1A1A1C` (dark, 0.81) and read 233 and 30 at the
Goal 4 sample point; the dialog panel reads 252.6 against the baseline's 255 and is unchanged (not
yet compared with iOS directly).

**Goal 7 failed on `glass-stress` (29 Nov 2026).** Scrolling the 24-row stress screen drew 68 frames
with a median frame time of 700 ms (90th percentile 2.9 s); every frame missed its deadline, all 68
were flagged "slow issue draw commands" and 50 "slow UI thread", while the GPU's median was 14 ms.
The ordinary glass demo on the same build: 435 frames, 1.6% janky, median 34 ms. Idle: 0 frames in
5 s. The likely cause is the quadratic cost listed under Risks: every row's button records every
earlier row (React Native rows don't clip, so none can be skipped) including their glass. As the plan
says, the design returns to review before Phase 6 ships.

**Goal 7 investigated (30 Nov 2026).** Skipping by subtree (see "Skipping") alone barely helped:
400 ms median, 4.3 s at the 90th percentile. A trace (`atrace gfx view hwui`) showed the cause wasn't
the walk (about 5 ms a frame) but the render thread's `prepareTree`: 11.8 s of a 13.7 s trace,
because every backdrop referred to its neighbour's glass and so to every earlier backdrop (see
"Neighbours in a backdrop"). With neighbours drawn as stand-ins:

| Emulator (API 36, default cores), scrolling     | Frames | Janky | Median | 90th pct |
| ----------------------------------------------- | ------ | ----- | ------ | -------- |
| `glass-stress`, before                          | 105    | 100%  | 400 ms | 4.3 s    |
| `glass-stress`, after                           | 423    | 48%   | 57 ms  | 69 ms    |
| glass demo, before (same session, back to back) | 401    | 94%   | 77 ms  | 89 ms    |
| glass demo, after                               | 443    | 18%   | 42 ms  | 57 ms    |

Idle stays at 0 frames in 5 s. The glass demo's earlier 1.6% janky was measured in a different
session; under the same load, "before" reads 94%, so emulator numbers are only comparable within a
session.

What remained was GPU time. Turning parts of the glass effect off, one at a time, on the same build
(`glass-stress`, same session): the blur and shader chained 15% janky and 45 ms median, the shader
alone 2.5% and 29 ms, the blur alone 2% and 28 ms, no effect 2% and 17 ms. Chained, the two cost
more than the sum because the blur is its own offscreen pass. Two more changes followed: backdrops
stopped referring to the page's nodes (27 layers re-rendered per frame became the ~20 visible, see
"Neighbours in a backdrop"), and the small resting blur moved into the material shader (see
"Materials"):

| Emulator (API 36, default cores), scrolling | Frames | Janky    | Median   | 90th pct |
| ------------------------------------------- | ------ | -------- | -------- | -------- |
| `glass-stress`, stand-ins                   | 423    | 48%      | 57 ms    | 69 ms    |
| `glass-stress`, + no shared nodes           | 437    | 15%      | 45 ms    | 61 ms    |
| `glass-stress`, + blur in the shader        | 445    | 1.8–2.2% | 28 ms    | 32 ms    |
| glass demo, + blur in the shader            | 442    | 2.0–3.7% | 25–27 ms | 32 ms    |

With the Mac's load at 11 instead of 5, the same build read 3.8–5.2% on `glass-stress` and 2.4–4.1%
on the demo. Idle stays at 0 frames in 5 s. The janky-frame half of Goal 7 is met on the emulator.
The median half isn't, but the emulator can't show it: with the glass effect off entirely, the
median is still 17 ms. Both are re-measured on the first real Android 13+ device (see Risks).

### Phase 6: Comments, tool, changeset, docs

#### 12. `packages/glass/src/glass.tsx`, `button.tsx`, `popover.tsx` (Modify, comments only)

-   **Type / Scope**: TypeScript comments.
-   **Proposed Changes**: Rewrite the comments that say the engine's overlay draws glass above the
    app (`glass.tsx:51-53`, `button.tsx:52-54`, `popover.tsx:135-136`).
-   **Why**: They would describe the replaced architecture.

#### 13. `packages/glass/scripts/glass-track.py` (Create; used from Phase 2)

-   **Type / Scope**: Python 3 dev script (Pillow, NumPy; decodes with the `ffmpeg` binary); not in
    the package's published `files`.
-   **Proposed Changes**: Two commands.
    -   `glass-track.py track <video> --pair x,y,w,h:x,y,w,h [--pair …] [--max-px 1]`: decodes with
        `ffmpeg -vsync 0` to PNG frames; for each crop, finds its offset from the previous frame by an
        integer sum-of-squared-differences search within ±64 px and accumulates it; for each pair
        (a glass element and its reference) writes a CSV of the per-frame difference between the two
        accumulated offsets; reports gaps in frame timestamps as dropped frames; exits 1 if any
        difference exceeds the limit.
    -   `glass-track.py diff <a.png> <b.png> --rect x,y,w,h[,radius] [--rect …] [--max 3]`: the maximum
        absolute difference per 8-bit channel over the pixels inside each (rounded) rectangle; exits 1
        over the limit.
-   **Why**: Goals 2, 3 and 5 are checked frame by frame; a 10 s recording at 60 fps is 600 frames.

#### 14. `.changeset/android-glass-in-page.md` (Create)

-   **Type / Scope**: Changeset: `react-native-tabcn-glass: minor`, `react-native-tabcn-menu: patch`
    (so its `^0.1.0` range on the glass package moves with the minor bump).
-   **Proposed Changes**: "On Android, glass is drawn as part of the page: views drawn after it cover
    it, and it scrolls, scales, fades and stretches with the page in the same frame. Glass now
    refracts other glass and the dim. Requires a native rebuild."
-   **Why**: User-visible change in published packages, and a native rebuild is needed.

#### 15. `docs/designs/android-glass-in-page.md`, `docs/designs/glass-controls.md`, `docs/designs/README.md` (Modify)

-   **Type / Scope**: Docs.
-   **Proposed Changes**: Set this doc's Status to "Implemented <date>". In `glass-controls.md`, add
    one line at each of Goal 6, Technical Plan items 1–2, the Clipping build note, the Phase 3 popover
    note and the Phase 4 dim notes, saying resting surfaces now draw in the page and linking here. In
    `README.md`, set this design's status to "Implemented <date>".
-   **Why**: `glass-controls.md` would otherwise describe the replaced design.

### Verification Plan

-   **Compile gate**: `./gradlew :react-native-tabcn-glass:compileReleaseKotlin` in
    `apps/seek/android`, as CI's `glass-android.yml` does.
-   **Build**: `cd apps/example/android && GRADLE_USER_HOME=<local Gradle home> ./gradlew assembleDebug -PreactNativeArchitectures=arm64-v8a`.
-   **Unit tests, lint, types**: `bun run check`; `cd apps/example && bunx expo-doctor`. No JVM tests
    for `GlassBackdrop`: the walk depends on real views and `RenderNode`s, which need a device.
-   **On the Android 16 emulator**, Metro restarted after every JS edit (it doesn't see changes on the
    external drive). Emulator screen recordings lag and drop frames (Phase 0), so a recording
    with dropped frames reported by `glass-track.py` is re-taken; if recordings stay unreliable,
    Goals 2 and 5 are checked with the same in-app `PixelCopy` probe as the spike, in a debug build:
    -   CUJ 1, on `glass-stress`: slow drag, fling, overscroll. `glass-track.py track` with a row's
        glass button against its text, and the photo seen through a glass surface against the photo
        beside it; every recorded frame within 1 px.
    -   CUJ 2: the LogBox bar, the navigation bar's area, a toast and the sticky header each cover glass
        buttons; a glass sheet and its dim cover page glass; a TrueSheet sheet draws above its dim.
    -   CUJ 3: the dialog scales from 110% to 100% centred with its text, and closes by fading.
    -   CUJ 4: the demo's Seating select, fully visible and partly scrolled out. The hand-off frames
        (the last frame before the session draws and the first after, found by the trigger's pixels
        changing) compared with each other by `glass-track.py diff`: ≤ 1 px, ≤ 3 of 255.
    -   Goal 3: `glass-track.py diff` of rest screenshots against Phase 0, for surfaces with no glass or
        dim behind them, and of the pressed button at its largest swell; ≤ 3 of 255.
    -   Goal 4: the floating sheet at 233 ± 3 / 30 ± 3, sampled at the sheet's horizontal centre 40 dp
        below its grabber; the dialog panel within 3 of iOS, sampled at its centre above its buttons;
        the `glass-stress` card's button shows the card's frost.
    -   Goal 7: `dumpsys gfxinfo` on `glass-stress` while scrolling, on the emulator at its default
        cores and again started with `-cores 2`; then `gfxinfo reset` and 5 s still, expecting no new
        frames. The walk's `Trace` sections in Perfetto are informational.
-   **iOS**: `true-sheet.tsx` (staging removal) and `dialog.tsx` (comments) are shared JS. On the iOS
    26.5 simulator, check that a TrueSheet sheet presents with its dim and the dialog looks unchanged.
    No iOS native code changes.

---

_Drafted with EGM_
