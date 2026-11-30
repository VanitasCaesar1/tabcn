# Glass Button and Switch

-   **Author:** tabcn maintainers (drafted with Claude)
-   **Status:** Proposed
-   **Date:** 2026-11-29

---

## Overview

A package that gives PanelUI's `Button` and `Switch` a Liquid Glass look on iOS 26 and on Android
13+, and makes the two platforms look and move as alike as they can. On iOS the glass is Apple's
own. On Android it is drawn by the engine already in `react-native-tabcn-menu` (a fork of rit3zh's
glass menu), tuned against recordings of the iOS controls. Everywhere else, and after any failure,
the app gets PanelUI's own control, unchanged.

The API is PanelUI's: same components, same props, plus `glass`. An app that already uses
PanelUI's `Button` and `Switch` changes one import and adds one prop where it wants glass.

## The Problem

An app built with PanelUI that wants iOS 26's glass controls can have them on iOS only:

- `Button` with `native` and `glass` asks SwiftUI for `.glass` or `.glassProminent`.
- `Switch` with `native` is Apple's toggle, whose thumb turns into a glass lens while it is
  dragged.

The same code on Android draws something else. The button is a flat token fill, because PanelUI's
`Glass` is a solid fallback on Android by choice. The native switch is Material's. One codebase,
two different-looking apps. The owner wants the Android app to look and move as close to the iOS
one as possible.

Nothing available closes that gap for React Native:

- **PanelUI** declines on purpose ("an iOS look pasted onto a platform that never asked for it").
- **Kyant0/AndroidLiquidGlass** has a glass button and toggle, but it can only refract content drawn
  in Compose. A React Native screen behind the control is not Compose, so it sees nothing.
- **rit3zh's** only Android glass is the menu.

The menu package's engine is the one piece that refracts React Native views on Android. It ran on
the Android 16 emulator on 29 Nov 2026: refraction, the morph out of the trigger, drag-to-choose,
2.7% janky frames. It already draws a menu trigger as a resting glass pill over live content,
which is most of a glass button. What is missing is a button and a switch built on it, and a way
to make them match iOS.

## Goals

1.  **One API, three outcomes.** `<Button glass>` and `<Switch glass>` take PanelUI's props. On
    iOS 26 they draw Apple's glass. On Android 13+ they draw the engine's glass. Everywhere else
    (web, Android 12 and below, iOS below 26, low-RAM phones, Reduce Transparency, a missing native
    module, a shader failure) they draw PanelUI's control with the same layout box.
2.  **Android matches iOS, and the match is measured, not eyeballed.** For each control, the same
    screen is recorded on the iOS 26 simulator and the Android emulator at 60 fps, and compared
    frame by frame on:
    - shape: a capsule, the same height and corner radius in points;
    - material: refraction at the edge, the lit rim, frost, and the tint of the prominent button;
    - press: how much the glass swells, how fast, and how it settles on release;
    - switch: the thumb turning into a lens on touch, stretching while dragged, and the spring into
      place;
    - timing: Android's key moments land within 2 frames (33 ms) of iOS's, and sizes within 5%.

    The owner signs off on the side-by-side recordings. Numbers come from the iOS recordings, not
    from guesses.
3.  **It feels as fluid as the menu.** On a mid-range Android 13 phone, with 10 glass controls over
    a scrolling list: median frame time at or under 16.7 ms and fewer than 5% janky frames. While
    nothing on screen moves, the glass draws nothing extra.
4.  **Never worse than PanelUI.** Any failure turns glass off for the process and every control
    becomes PanelUI's, in place, without a crash or a layout jump.
5.  **Same meaning to assistive technology.** Each control has the same role, label, state and
    hint as PanelUI's: a button, or a switch that is on or off. TalkBack and VoiceOver read them the
    same way. The touch target is at least 48 dp on Android and 44 pt on iOS.
6.  **One engine per window.** Buttons, switches and menus share one overlay, so the window behind
    them is recorded once per frame, not once per control.
    _Superseded for resting surfaces (29 Nov 2026): each glass view now draws its own glass in the page; see [android-glass-in-page.md](./android-glass-in-page.md)._

## Non-Goals

-   **Other controls.** `ToggleButton`, `Slider`, segmented controls and a glass `ContextMenu` get
    their own docs once this one ships.
-   **Glass where the platform can't draw it.** No glass on the web, below Android 13, or below
    iOS 26.
-   **A Material look on Android.** The owner chose iOS parity; Android users get iOS-style glass
    controls on purpose.
-   **Pixel-identical rendering.** Apple's material is private. Android matches it to the thresholds
    in Goal 2, not bit for bit.
-   **Glass by default.** A plain `<Button>` stays PanelUI's flat button on every platform.
-   **Changing PanelUI.** PanelUI stays a peer dependency; nothing is upstreamed or patched.
-   **Theme tokens inside the glass.** Glass takes a tint colour; PanelUI's fill, border and shadow
    classes don't apply to it.

## Decisions (the questions the first draft left open)

The owner asked for Android as close to iOS as possible and for the work to start, so each open
question is settled by that rule:

-   **Package: `react-native-tabcn-glass`.** A new package owns the Android engine (moved out of the
    menu package) and the glass `Button` and `Switch`. `react-native-tabcn-menu` 0.2.0 depends on
    it for its Android side. One native module per app means one overlay per window (Goal 6).
-   **Apple's real button is the reference.** On iOS, `Button glass` is PanelUI's `Button native
    glass`: SwiftUI's own `.glass` / `.glassProminent` button. Its limits become the glass API's
    limits on every platform: a string label, or an icon when `size="icon"`; it sizes itself to
    its label; `className`, `fullWidth`, `loading` and `startContent` don't apply. Android copies
    Apple's heights, padding and corner shape, measured from the simulator.
-   **Look and motion follow iOS; platform behaviour stays Android's.** Back, TalkBack, the 48 dp
    target and the haptics API are Android's. The switch ticks on Android too, through Android's
    own toggle haptic.
-   **Reference clips** of the iOS controls are recorded once at 60 fps and kept with this design
    (`docs/designs/glass-controls/`), with the numbers measured from them.

## Critical User Journeys (CUJs)

### CUJ 1: A floating glass button over a photo

-   **Given**: an Expo app with PanelUI, `react-native-tabcn-glass` installed, a development build,
    a screen with a full-bleed photo.
-   **When**: the developer writes `<Button glass variant="primary">Book</Button>` over the photo
    and the user presses it.
-   **Then**: on iOS 26 it is Apple's prominent glass button; on an Android 13+ phone it is a tinted
    glass capsule of the same size that bends the photo at its edge, swells under the finger, and
    settles back on release with the same timing as iOS (Goal 2). `onPress` fires once on both.

### CUJ 2: A settings row with a glass switch

-   **Given**: a settings list using PanelUI's `Field`.
-   **When**: the developer writes `<Switch glass value={on} onValueChange={setOn} label="Wi-Fi" />`
    and the user taps it, then drags its thumb.
-   **Then**: on iOS it is Apple's toggle. On Android the track is the same capsule and colours; on
    touch the thumb widens into a clear lens that magnifies the track, stretches toward the finger
    while dragged, and springs to the other side. TalkBack reads "Wi-Fi, switch, on".

### CUJ 3: Fallback

-   **Given**: the same code on the web, an Android 12 phone, a low-RAM phone, or with Reduce
    Transparency on.
-   **When**: the screen renders.
-   **Then**: PanelUI's own `Button` and `Switch` draw in the same layout box, with no warning
    beyond one development log naming the reason.

## Technical Plan (Architecture)

### Where each control comes from

```text
                         <Button glass> / <Switch glass>   (react-native-tabcn-glass, JS)
                                         |
                         resolve(): platform + capability + preferences
                 /                       |                          \
          iOS 26+, @expo/ui        Android 13+, module ok        everything else
                |                        |                            |
   PanelUI Button native glass    TabcnGlass native views      PanelUI Button / Switch
   PanelUI Switch native          (GlassButtonView,            (unchanged)
   (SwiftUI)                       GlassSwitchView)
                                         |
                            GlassOverlay (one per window)
                            records the window once per frame,
                            draws every glass surface from it
                            (menu triggers, menus, buttons)
```

_Superseded for resting surfaces (29 Nov 2026): each glass view now draws its own glass in the page; see [android-glass-in-page.md](./android-glass-in-page.md)._

`resolve()` is the menu's `resolveRenderer` generalised: it returns `system`, `glass` or `panel`
and a reason. It reads the same inputs: `Platform.OS`, iOS version, whether `@expo/ui` loaded,
the native module's `supportsGlass` and `apiVersion`, the process-wide "glass broke" flag, and
`AccessibilityInfo.isReduceTransparencyEnabled` (iOS) / the window's blur-disabled state (Android).
A `GlassConfigProvider` sets a default renderer for a subtree, as `MenuConfigProvider` does now.

### The Android engine, shared

The menu's engine moves to `packages/glass/android` with its history (git mv), renamed from
`expo.modules.tabcnmenu` to `expo.modules.tabcnglass`, module `TabcnGlass`. What changes:

1.  **`GlassOverlay`** (was `GlassMenuOverlay`) draws a list of `GlassSurface`s instead of only
    menu anchors. A surface reports its bounds in the window, corner radius, tint, opacity, jelly
    state and clip. The menu trigger, the button and the switch's thumb lens are surfaces. Backdrop
    recording stays as now: only while at least one surface is visible, and only on frames where
    the window drew.
2.  **Clipping.** Each surface's clip is the intersection of its ancestors' visible rects
    (`getGlobalVisibleRect` on the surface, refreshed on pre-draw). A glass button scrolled under a
    header is cut by the scroll view's edge instead of drawing over the header. The menu's trigger
    gains this too.
3.  **Recording only what is needed.** The backdrop is recorded with the canvas clipped to the union
    of the visible surfaces' capture rects, so a screen with three small buttons rasterises three
    small regions, not the window.
    _Superseded for resting surfaces (29 Nov 2026): each glass view now draws its own glass in the page; see [android-glass-in-page.md](./android-glass-in-page.md)._

### Glass `Button`

-   **iOS:** `<PanelButton native glass {...props} />`. Nothing new is drawn by this package.
-   **Android:** `GlassButtonView`, an `ExpoView` that hosts the label as React children (a `Text`
    the JS side renders with iOS's font size and weight for that control size) and registers itself
    as a surface. Touch handling is the menu trigger's: `GlassJelly` swells the glass, glows, and
    moves the light to the finger; release springs back. A tap inside the bounds on release fires
    `onPress` through an event; the JS wrapper is a `Pressable` with `accessibilityRole="button"` so
    TalkBack, focus and `disabled` behave as PanelUI's do.
-   **Prominent:** `primary` and `destructive` tint the glass with the theme's `--color-primary` or
    `--color-destructive` at the opacity measured from iOS's `.glassProminent`, and draw the label
    white, as PanelUI's native path does.
-   **Sizes:** `xs`–`xl` and `icon` map to the heights, horizontal padding and font sizes measured
    from Apple's `controlSize` mini → extraLarge. The numbers live in one table, `src/metrics.ts`,
    passed to Kotlin as props so the two never drift. Until measured, PanelUI's own heights stand
    in.

### Glass `Switch`

-   **iOS:** `<PanelSwitch native {...props} />`: Apple's toggle.
-   **Android:** `GlassSwitchView` draws the whole control natively, because iOS's switch is one
    piece of motion, not a thumb on a React track:
    - Track: a capsule at iOS's size, off colour iOS's system fill (light and dark), on colour the
      theme's `--color-primary` (iOS uses the accent the same way). Colour crossfades with the
      thumb's travel.
    - Thumb at rest: a white capsule with iOS's shadow.
    - Touch down: the thumb widens and turns into a lens over the track. It records its own track
      into a `RenderNode` and draws it through the engine's material shader with the lens
      refraction on, so it magnifies the track rather than the window. No overlay is needed for the
      switch, which also keeps it out of scroll-clipping trouble.
    - Drag: `GlassJelly` stretches the lens toward the finger; crossing the middle flips the target.
    - Release: `GlassSpring` carries the thumb to its side with the response and damping measured
      from iOS; the lens shrinks back to the white thumb.
    - Haptic: `HapticFeedbackConstants.TOGGLE_ON` / `TOGGLE_OFF` on API 34+, `CLOCK_TICK` below.
    - Events: `onValueChange(next)`. The view never changes `value` itself; the JS prop does, so it
      stays controlled like PanelUI's.
    - Accessibility: the JS wrapper has `accessibilityRole="switch"` and
      `accessibilityState={{ checked, disabled }}`; the native view is hidden from accessibility.
      The wrapper's hit slop gives a 48 dp target, as PanelUI's switch does.

### Matching iOS: how the numbers are made

1.  A reference screen in the example app (`glass?reference=1`) shows each control alone on a
    mid-grey and on a photo, at every size.
2.  It is recorded on the iOS 26 simulator at 60 fps while a script presses, holds, drags and
    releases at fixed times (agent-device gestures).
3.  `packages/glass/scripts/parity.py` reads the clip, finds the control's outline frame by frame
    (OpenCV threshold on the difference from the empty frame), and writes:
    - sizes at rest and at peak press, in points;
    - the press curve and release curve, fitted to a spring (response, damping);
    - for the switch, the lens width over time and the thumb's travel curve;
    - track and tint colours, sampled.
4.  Those numbers go into `src/metrics.ts`. The same script, run on the Android emulator's
    recording of the same screen, reports the difference against Goal 2's thresholds and writes a
    side-by-side video for the owner.

## Alternatives Considered

### A. Kyant0/AndroidLiquidGlass in Compose

-   **Pros**: Maintained, Apache-2.0, already has a button, toggle and slider with good motion.
-   **Cons**: Its backdrop records Compose content only. Behind our control is a React Native view
    tree, which it can't see, so the glass would refract nothing.
-   **Reason for Rejection**: It can't do the core job. Its toggle stays a reference for motion.

### B. PanelUI's `Glass` primitive around PanelUI's own button on iOS

-   **Pros**: Keeps PanelUI's sizes, classes, `loading` and `startContent` on iOS.
-   **Cons**: It is a hand-made button inside Apple's material, not Apple's button: the press, the
    sizes and the label differ from iOS's own. Parity would be measured against a copy.
-   **Reason for Rejection**: The owner's rule is "as close to iOS as possible"; Apple's button is
    the reference, so it has to be Apple's button on iOS.

### C. Material controls on Android (`@expo/ui`'s Compose `Button` and `Switch`)

-   **Pros**: Native to Android, no engine work.
-   **Cons**: The opposite of the owner's goal: a different look per platform.
-   **Reason for Rejection**: Ruled out by the owner.

### D. A controls package with its own copy of the engine

-   **Pros**: No change to the published menu package.
-   **Cons**: Two native modules, two overlays, each recording the window every frame; glass from
    one wouldn't see glass from the other.
-   **Reason for Rejection**: Doubles the most expensive work and breaks Goal 6.

### E. Skia shaders from JavaScript

-   **Pros**: Cross-platform code.
-   **Cons**: Skia can't see the native views behind it without snapshotting the screen every frame
    (`makeImageFromView`), which is far too slow for a press animation; adds a large dependency.
-   **Reason for Rejection**: Can't meet Goal 3.

### F. Add the controls to `react-native-tabcn-menu`

-   **Pros**: No new package, no move.
-   **Cons**: A menu package exporting `Button` and `Switch` is a confusing promise, and every later
    control would grow it further.
-   **Reason for Rejection**: Package names are long-term promises (AGENTS.md); `glass` fits the
    scope.

---

## Build notes (29 Nov 2026)

What changed from the plan while building, and what was measured:

-   **Resolution and config stay in the menu package for now.** The glass package exposes the
    shared module (`nativeGlassAvailable`, `requireGlassView`, `GLASS_API_VERSION`); the menu keeps
    its own `resolve.ts` and `MenuConfigProvider`. `GlassConfigProvider` is not built yet: nothing
    needs it until a second consumer wants a subtree default.
-   **The Android button reuses the menu's anchor view.** `GlassMenuAndroidView` with no rows and
    `glass` on is already a resting glass capsule with the press swell and moving light, so
    `GlassButtonView` was not written. Its trigger config carries the tint, `jelly` (1.25) and
    `shine` (0.45).
-   **The Android switch draws its own lens.** `GlassSwitchView` uses a small AGSL shader of its own
    over its own track (`toggle/GlassSwitchShader.kt`), not the menu's material shader, and needs no
    overlay.
-   **iOS switch:** `@expo/ui`'s `Toggle` with `labelsHidden()`, not PanelUI's `Switch native`,
    which draws its label as visible text.
-   **Measured on the iOS 26.5 simulator** (screenshots at 3x and 30 fps recordings, compared frame by
    frame with the Android 16 emulator):
    - glass button, control size regular: 33.7 pt tall, 17 pt regular label, about 118 pt wide for
      "Book a table"; prominent tint is system blue (`#007AFF`, seen as `#007EEF` through the glass);
      pressed, it grows about 13 to 15% with a local glow and a translucent label;
    - switch: track about 63 × 28, thumb 37 × 24, off track `#C5C5C7` on white, on `#34C759`; the
      lens is about 57 × 38, overhangs the track, casts a soft shadow, has a thin dark outline, a white
      band along its bottom edge and a faint colour fringe; the track stays grey while dragged and
      turns green on release;
    - the iOS button's swell starts about 250 ms after touch-down inside a scroll view, which is the
      scroll view delaying touches, not the glass; Android doesn't copy it.
-   **Published:** `react-native-tabcn-glass` 0.1.0 by hand on 29 Nov 2026, before the menu's
    release that depends on it. Its trusted publisher still has to be added on npmjs.com.
-   **Clipping:** a resting glass surface is cut to every ancestor that clips (scroll views always),
    checked each frame from `getGlobalVisibleRect`. Checked with a horizontal row of glass chips.
-   **Not done yet:** backdrop recording limited to the
    surfaces, the other button sizes measured, dark mode compared, `parity.py` (the comparison so far
    is a frame-aligned side-by-side script), and a real phone. The showcase is built: `/components/glass`
    on the site, a README entry and the example app's `/glass` demo.

## Second set (approved 29 Nov 2026)

The owner asked for five more, with the same rule (PanelUI's API plus `glass`, Android as close to
iOS as it can, PanelUI's control everywhere else). Sheets are out (the owner uses True Sheet);
dialogs and the search bar are phase 2.

| Control                             | iOS                                                                                                    | Android 13+                                                                                                                               | Package |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `ToggleButton`, `ToggleButtonGroup` | `@expo/ui` `Toggle` with `toggleStyle('button')` and `buttonStyle('glass')`: Apple's own toggle button | The glass button, tinted when selected                                                                                                    | glass   |
| `Slider`                            | PanelUI's `Slider native` (SwiftUI's slider; its thumb turns into glass while dragged on iOS 26)       | New native `GlassSliderView`: iOS's track and fill, a white thumb that turns into the switch's lens while dragged                         | glass   |
| `Tabs variant="segmented"`          | `@expo/ui` `Picker` with `pickerStyle('segmented')`                                                    | New native `GlassSegmentedView`: iOS's capsule track and white selected pill, which turns into the lens while dragged across the segments | glass   |
| `ContextMenu`                       | Apple's context menu (unchanged)                                                                       | The glass menu, opened from a long press at the finger, with the screen behind frosted                                                    | menu    |
| `Fab` (`Fab.Group`)                 | PanelUI's `Fab` with `glass` and the `native` group layout (SwiftUI's menu)                            | A round glass button that morphs into the glass menu (the engine's glass trigger)                                                         | menu    |

Decisions:

-   **The lens is shared.** The switch's lens (track left out under it, magnified track inside, dark
    outline, white bottom band, shadow) becomes `toggle/GlassLens.kt`, used by the switch, the slider
    and the segmented control.
-   **The glass package keeps its own `ToggleButtonGroup`.** PanelUI's group context is private, so
    the glass group re-implements its selection rules (single: pressing the selected one clears it;
    multiple: independent marks) with the same props.
-   **Segmented glass takes over the tab strip only.** `Tabs` with `glass` and `variant="segmented"`
    draws the native control in place of `Tabs.List` and shows the selected `Tabs.Content`; swiping
    between panels and `keepMounted` don't apply in glass mode. Triggers need string labels.
-   **`Fab` lives in the menu package.** On Android a glass FAB is a menu with a glass trigger, and the
    glass package can't depend on the menu (the menu depends on it). PanelUI's `Fab.Action` children
    become menu rows.
-   **Android context menus get no lifted preview yet.** The menu opens from the press point over a
    frosted screen; the lifted preview stays deferred (menu design, Deferred).

## Second set: build notes (29 Nov 2026)

-   **Built as planned,** with these findings from the iOS 26.5 simulator and the Android 16 emulator:
    - PanelUI's native slider draws its `label` as visible text, so iOS uses `@expo/ui`'s `Slider`
      with `labelsHidden()`; its label must be a SwiftUI `Text`, since a bare string crashes the slot.
      SwiftUI draws a tick per step, so steps finer than 1/20 of the range are rounded in JS.
    - iOS icon toggle buttons need `labelStyle('iconOnly')`; `labelsHidden()` doesn't hide a
      button-style toggle's title.
    - PanelUI's iOS glass FAB is clear glass with a foreground icon, so the Android FAB is too.
    - iOS's clear glass casts a soft shadow that keeps it visible on white; Android clear glass
      buttons get `boxShadow: 0 2px 8px rgba(0,0,0,0.12)`.
    - React Native already has a bubbling `select` event, so the segmented view's event is
      `onSegmentSelect`.
    - For a context menu the engine's view sits under the content as an invisible layer: anything
      inside it is treated as a trigger that turns into the menu, and a native view on top swallows
      the touches. The menu opens from a 44 pt square at the long-press point.
-   **Checked:** all five draw and respond on both platforms; TalkBack reads tabs with their selected
    state, toggle buttons with their checked state and an adjustable slider; the lens follows the
    finger on the slider and across segments.
-   **Not checked:** dark mode, a real phone, a `Fab.Group` near the top of the screen, and the context
    menu inside a scroll view.

## Second set: matched against iOS (29 Nov 2026)

Recorded on the iOS 26.5 simulator and the Android 16 emulator with the same scripted gestures, in
light and dark, and compared at 3 px per point, frame-aligned:

|                 | iOS 26.5, light                 | iOS 26.5, dark                          | Android now                                           |
| --------------- | ------------------------------- | --------------------------------------- | ----------------------------------------------------- |
| Segmented track | `#EEEEEF`, 32 pt                | `#313136`                               | same                                                  |
| Segmented pill  | white, inset about 3 pt         | `#69696F`                               | same                                                  |
| Segmented label | about 13 pt                     | white                                   | 13 pt medium                                          |
| Slider track    | 6 pt, `#E6E6E6`                 | `#323234`                               | same                                                  |
| Slider fill     | `#0088FF`                       | `#0091FF`                               | same (iOS 26's systemBlue)                            |
| Slider thumb    | about 37 × 24, white            | white                                   | same                                                  |
| Toggle button   | 34 pt; icon toggle is a capsule | clear glass `#1A1A1C`, faint light edge | same; dark clear glass tinted black at 45%, no shadow |

Motion: on both the slider and the segmented control the lens trails the finger on a quick spring,
and the slider's fill ends at the lens, so it shows through magnified. The lens's shadow falls only
outside it. Toggle buttons swell and dim under the finger and turn blue on release.

Layout heights follow SwiftUI (slider 31 pt, segmented 32 pt); the native views' overflow keeps the
touch area larger. iOS 26 moved systemBlue to `#0088FF` / `#0091FF` and systemRed to `#FF383C` /
`#FF4245`; the tinted glass uses those.

## Phase 2: dialog and search bar (29 Nov 2026)

Sheets stay out (the owner uses True Sheet).

-   **`Glass`:** PanelUI's primitive with real glass on Android 13+ (the engine's resting surface,
    holding the children; still unless `interactive`). iOS keeps PanelUI's (Apple's material).
-   **`Dialog`:** `glass` on `Dialog.Content`. Android puts the engine's glass inside PanelUI's panel,
    with a panel material (frost ×3.5, refraction ×0.35, a light tint) so text reads over anything.
    iOS draws the panel in its own overlay (PanelUI's portal and scrim, a scale-only spring): Apple's
    material never rendered inside PanelUI's dialog, which fades and zooms in from nothing, even when
    the glass mounted after the entrance. `Dialog.Close` reads this package's open state so it works
    in both.
-   **`SearchBar`:** `glass` wraps PanelUI's field (pill, no border, no fill) in a glass capsule; the
    results panel and the text cancel button aren't drawn, as iOS 26's floating search field has none.
-   **Destructive buttons on iOS:** PanelUI's native glass button maps `destructive` to
    `glassProminent` without a red tint, so it drew blue. This package draws that one with `@expo/ui`'s
    `Button`, `glassProminent` and `tint(systemRed)`.
-   **Checked:** both platforms, light mode: the search field (typing, clear), the glass card over the
    photo, the dialog opening, its buttons, closing. **Not checked:** dark mode for these three, the
    search field with tokens, a dialog with a long body.

## Dialog and glass card, measured against Apple's (29 Nov 2026)

The first phase-2 dialog was laid out from memory and the card's material was tuned to nothing. Both
were then compared with Apple's own on the iOS 26.5 simulator.

-   **Apple's alert** (`Alert.alert`, UIKit's real alert): a 320 pt panel, 35 pt corners, centred in
    the safe area over a 20% black dim; title 17 pt semibold and message 15 pt at about 74% of the
    label colour (`#6A6A6B` on the panel), both inset 32 pt; two equal grey capsules 140 × 48, 8 pt
    apart, inset 16 pt, with red text for the destructive one (not a red fill); three or more stack.
    It grows in from about 110% while fading, in about 200 ms. The glass `Dialog` now draws exactly
    this in its own overlay on both platforms, with `Dialog.Actions` / `Dialog.Action` for the buttons
    (on iOS the panel scales without fading). Side by side, Apple's and ours match in size, position,
    type, colours and buttons.
-   **Apple's glass card** (Maps' panel and floating controls): clear, bright glass that keeps the
    hue behind it, large corners, capsule pills (the status capsule is 32 pt tall). Over the demo's
    photo, Apple's regular glass lifts the backdrop from 166 to 226; the engine's untinted glass
    reached 206 and drew a grey outline where the rim's refraction pulled in dark pixels. Android's
    `Glass` now adds a 42% white tint in light mode and bends the edge at 0.4 of the default: card
    222 against 226, search field 237 against 237.
-   **Not checked:** dark mode for the dialog and card against Apple's, and hue over a coloured
    backdrop (the demo's photos are greyscale).

## Dialog, search field and card: second pass against Apple's (29 Nov 2026)

Light and dark, iOS 26.5 simulator and Android 16 emulator, with a temporary harness (Apple's alert
with two and three buttons, ours with three and a long message, a glass card over a colour gradient).

-   **Dialog behaviour:** Apple's alert stays open on a tap outside, so the glass dialog does too
    (`dismissible` defaults to false); Back still closes it on Android. Three or more actions stack,
    in Apple's order; a long message wraps at the same words as Apple's.
-   **Dialog colours,** Apple then ours after tuning: light buttons 207/207, message 104/101; dark
    buttons 49/~49, message 163/~163, title 243/243. Text inset 30 pt. Android's light panel is now
    90% white so a saturated backdrop doesn't show through, as Apple's doesn't.
-   **Search field:** Apple's (Maps) has a bold, full-strength magnifier and 17 pt-sized placeholder;
    ours matched the text size and now draws the magnifier at 2.6 stroke in the foreground colour.
-   **Adaptive glass on iOS:** Apple's material turns light over a bright backdrop even in dark mode,
    and Apple's own symbols flip dark to stay readable. React text and icons can't flip, so they
    vanished (white on light glass). Fixes: `Glass` on iOS holds the theme with a light tint (white
    25% / black 45%), and a glass icon `Button` with `systemImage` is drawn as Apple's own symbol
    button, which flips like Apple's. Android doesn't copy the flip: its glass stays dark in dark mode.
-   **Card over colour:** both platforms keep the hue (pastel in light, darkened in dark). Android
    dark glass is now tinted black at 60%: card 57 vs Apple's 57, search field 64 vs 63.
-   **Not checked:** dynamic type, VoiceOver/TalkBack inside the glass dialog, the dialog's exit
    motion against Apple's.

## Dialog exit, matched to Apple's (29 Nov 2026)

Apple's alert closing (tapping a button), recorded at 30 fps on iOS 26.5 and measured per frame
(share of the panel still visible, and the dim's brightness): it fades without changing size, after
a one-frame pause, 94 → 93 → 83 → 61 → 49 → 29 → 11 → 7 → 4 → 3 %, with the dim clearing on about the
same curve. That is an ease-out over about 300 ms for both.

Ours didn't animate at all at first: PanelUI's portal unmounts its content at once, so a Reanimated
`exiting` animation never played (it measured as a 4-frame cut). The glass dialog now keeps itself
mounted while `open` is false, fades the panel and the dim with `Easing.out(quad)` over 300 ms, then
unmounts. Lined up by the dim, the panel stays within about 5% of Apple's at every frame on iOS, and
within a frame on Android. Each opening remounts the panel, because on iOS Apple's material never
comes back once it has faded, so reopening mid-fade would otherwise show an empty panel.

## Phase 3: Select, Popover and NumberInput (29 Nov 2026)

Approved by the founder from the "what's next" list (Toast declined). Each takes PanelUI's props plus `glass`.

- **`Select`**: iOS 26's pop-up button. On iOS a glass `Menu` (`@expo/ui`) whose label is the chosen option and ⌃⌄, holding one `Section` per `Select.Group` and a `Toggle` per option: inside a menu a toggle is drawn as a picker's row (Apple's checkmark leading, every row indented alike), and unlike an inline `Picker` it keeps the section headings and honours `disabled`. Toggles are remounted on every pick, so a press on the checked row can't leave it unchecked natively. On Android the engine's anchor view with rows (`checked`, `heading`, `separator`), as `react-native-tabcn-menu` draws, so the capsule swells and morphs into the menu. Options are read from the written `Select.Item`/`Select.Group` children; `searchable` keeps PanelUI's select.
- **`Popover`**: on iOS PanelUI's `native` path, which is Apple's popover (glass on iOS 26, anchored on a phone, its own arrow). On Android PanelUI's positioned panel with `unstyled` and the engine's glass as its `background`, plus iOS's arrow drawn as PanelUI's arrow scaled 1.5× in the glass's settled colour (the engine only rounds rectangles). Content is inset 20 points at the sides and 16 above and below on both platforms: PanelUI's 8 put the text against the 32-point corner (founder, 29 Nov).
- **`NumberInput`**: Apple's stepper. A settings row: the label leading, the value and the − | + trailing. iOS draws `@expo/ui`'s `Stepper`; Android and everywhere else draw it in React Native (two halves of a grey capsule, the signs drawn as bars, adjustable for TalkBack). No text field: `editable` and the field props are unused.

Measured on the iOS 26.5 simulator (light and dark, 3×):

|                | iOS 26.5                                                                                                                         | Android build                                               |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Pop-up capsule | 134 × 34 pt, text inset 12, chevron 8 × 12 pt, 14 pt from the end                                                                | 34 pt high, 12 pt inset, Lucide ⌃⌄ at 19 pt (same ink size) |
| Popover        | 240 pt wide (asked width), corner 32, 243 over a white card, 30 over a dark one                                                  | corner 32, tint `#F2F2F2` 0.8 / `#1C1C1E` 0.7               |
| Popover arrow  | 12 pt tall, ~26 pt at the panel, tip 1 pt short of the trigger                                                                   | 18 pt square turned 45°, offset 13.7                        |
| Stepper        | 93 × 32 pt capsule; fill (120,120,128) at 0.12 light, (118,118,128) at 0.18 dark; 1 pt divider; signs 12 pt with a 1.7 pt stroke | the same values                                             |
| Stepper hold   | +1 on touch; none more before ~1 s; then 3 more by 1.8 s; to +10 within 4 s                                                      | 1 s delay, then 350 ms quickening 50 ms a step to 100 ms    |

Checked on the Android 16 emulator the same day: the glass menu draws the headings, the checkmark and the dimmed row as iOS's does, and picking moves the check; the popover reads 241–244 over a white card and 29 over a dark one; the stepper's dark fill reads (44, 44, 48) against iOS's (44, 44, 47); holds of 0.8, 1.3 and 1.8 s end on 2, 3 and 5 from 1, as on iOS. The popover's content sits inside the glass view: as a sibling the engine's overlay drew the glass over it.
_Superseded for resting surfaces (29 Nov 2026): each glass view now draws its own glass in the page; see [android-glass-in-page.md](./android-glass-in-page.md)._

Known differences: Android opens the menu where it fits below the capsule, iOS chose above in the demo; Android doesn't dim the page's tint colours while a popover is open (iOS greys the accent); the Android arrow is a flat colour, not glass, so over a busy photo it can differ from the frosted panel by a few levels.

## Phase 4: BottomSheet (29 Nov 2026)

Asked for by the founder ("glass sheet on android"). `BottomSheet` takes PanelUI's props plus `glass` on the root; `Trigger`, `Content`, `Header`, `Body` and `Footer` keep PanelUI's names.

- **iOS 26**: PanelUI's `native` path, which presents Apple's sheet (`@expo/ui`) with the system's detents, drag, dim and grabber. `nativeBackground` is dropped with a warning, since it paints over the glass.
  - _Superseded (30 Nov 2026): TrueSheet's sheet where it is linked, and otherwise this package's own SwiftUI sheet (`src/ios-sheet.tsx`); see "iOS without TrueSheet" below._
- **Android 13+**: a sheet of this package's own, in a `ModalPortal`, laid out as iOS's. The drag, the hand-off to a scrolling `BottomSheet.Body` (the list keeps the drag until it is back at its top, and is held still while the sheet has it) and the flick projection are PanelUI's styled sheet (MIT), adapted. PanelUI's styled sheet itself can't be reused: its 50% black dim is fixed, and Apple's is 20%.
  - Below full height it floats 8 pt in from the sides and the bottom with 52 pt corners, in the engine's glass. With the three-button bar (bottom inset over 32 dp) it floats above the bar, so the buttons stay reachable.
  - At full height it docks under the status bar with 38 pt corners and turns opaque, as iOS's does. It is still the engine's glass, fully tinted: the engine draws every glass view in an overlay above the app's own views, so a plain view didn't cover the glass buttons on the page behind (seen on the emulator).
  - It rises from just below its own measured height, not from the bottom of the screen, and the dim follows the sheet as it is dragged.
  - Back closes it when `dismissible`. A close button is drawn only for `showClose`, since iOS's sheet has none. `blur` and `className` don't apply.
  - One height per sheet: the first of the root's `snapPoints`, or `Content`'s `size`. (On TrueSheet, below, every snap point is a detent.)

Measured on the iOS 26.5 simulator (iPhone 17 Pro, 3×, light and dark) and matched on the Android 16 emulator:

|                       | iOS 26.5                                                                               | Android build                                                    |
| --------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Floating sheet        | 8 pt from the sides and the bottom, corners ~52 pt                                     | the same                                                         |
| Docked (full) sheet   | top at the safe area (62 pt), top corners ~38 pt, opaque                               | top at the safe area, 38 pt corners, opaque                      |
| Floating glass, light | 233 over the dimmed page (242 → 194)                                                   | 233–234 (tint `#EBEBED` at 0.71 over an ordinary dim; see below) |
| Floating glass, dark  | 30 over the dimmed black page                                                          | 30–31 (tint `#1E1E20` at 0.81)                                   |
| Docked surface        | 255 light, `#1C1C1E` dark                                                              | the same                                                         |
| Dim                   | black 0.2 light (white card → 204), 0.48 dark (`#1C1C1E` → 15)                         | the same readings                                                |
| Grabber               | 36 × 5 pt, 5 pt from the top; 198 on white, 97 on `#1C1C1E`                            | 36 × 5 dp; 194 on white, 95 dark                                 |
| Motion                | in: critically damped, half way in 0.1 s, settled ~0.37 s (ω ≈ 16.8/s); out ω ≈ 18.5/s | Reanimated springs of 490 ms and 445 ms, which solve to those ω  |

The emulator's screen recorder drops frames under load, so the Android motion wasn't measured frame by frame. The durations come from Reanimated's own stiffness search (energy 6e-9 at 1.5 × `duration`), solved for iOS's ω.

Also checked on the emulator: a drag up in the menu scrolls the list while the sheet stays put, a drag down from the top dismisses it, and Back closes only the sheet.

Found and fixed alongside: the Android glass `Button` was held at `alignSelf: 'flex-start'` so it wouldn't stretch in a column, which pinned it to the top of a centred row (the demo's View and Read sat 10 dp high). It now measures its label once and holds that width, as SwiftUI's `matchContents` host does, so a row's `alignItems` applies. A caller who sizes it (`width`, `flex`, `flexGrow`, `alignSelf`) is left alone.

Known differences: the docked Android sheet rounds its bottom corners at 38 dp where iOS follows the screen's (~63 pt), since the engine rounds all four corners alike; on a phone the display's own corners hide this. The app behind doesn't scale back at full height, which an Expo-hosted iOS sheet didn't do either.

### Phase 4, second pass: on TrueSheet, and the dim over glass (29 Nov 2026)

The founder: "not good enough yet, also what about true sheet?". The first pass fell short of Apple's sheet in three ways, all fixed here:

1. **One height per sheet**, with a drawn drag. Apple's sheet has detents and moves between them under the finger.
2. **The page's glass stayed bright under the dim.** The engine draws every glass view in one overlay above the app, so an ordinary dim view sat under the page's glass buttons: over a white page Italic read 235 instead of 203, and Cancel booking stayed full red. The glass Dialog had the same fault.
3. **PanelUI's `Header` kept room for a close button** a glass sheet doesn't draw, so the description wrapped early on both platforms.

What changed:

- **TrueSheet** (`@lodev09/react-native-true-sheet` ≥ 4.1, an optional peer dependency) presents the glass sheet wherever its native module is linked (`src/true-sheet.tsx`). Without it (Expo Go, or an app that doesn't install it) the first pass's paths stay: PanelUI's `native` sheet on iOS (since 30 Nov, this package's SwiftUI sheet) and the drawn sheet on Android.
  - iOS 26: TrueSheet's own sheet, which is UIKit's Liquid Glass sheet with real detents and a content-sized `auto` height.
  - Android: TrueSheet presents Material's bottom sheet in the activity's own window, so glass inside it refracts the app behind. Its surface (`backgroundColor="transparent"`), grabber, elevation and corner radius are off. The glass inside floats 8 dp in, and docks, opaque, once the sheet's top passes the safe area plus 12% of the screen: the position comes from TrueSheet's `onPositionChange`, read on the UI thread. TrueSheet's own dim stays, at opacity 0, for the tap outside. Its container tracks the sheet's visible height in the same frame while dragging, so content given `flex: 1` resizes with the sheet, as iOS's does.
  - PanelUI's heights map onto TrueSheet's detents: `half` 0.5, `full` 1, `{ fraction }` as is, `{ height }` and a number over the available height, a percentage as its fraction, and `auto` otherwise. Up to three `snapPoints` become three detents.
  - A `Body` inside is a plain scroll view handed to TrueSheet's `scrollableRef`, which gives native nested scrolling.
  - TrueSheet's content is its own React root, so it is wrapped in `GestureHandlerRootView`; that view's default `flex: 1` collapsed an `auto` sheet to its grabber, so it is `flex: 0` there.
- **The dim is glass** (`GlassDim` in `src/sheet-style.tsx`): a full-screen engine surface tinted solid black, faded by its opacity (0.2 light, 0.48 dark). It is mounted a frame before the sheet's glass, and the overlay draws glass in the order it attaches, so it lands between the page's glass and the sheet. Used by both Android sheets and the glass Dialog. Off Android it is a plain black view.
  - With the dim in the overlay the sheet's glass samples the page undimmed, so the floating tint moved to `#E0E0E2` at 0.71 (light) to read 233 again; dark is unchanged at `#1E1E20` 0.81.
- **`BottomSheet.Header`** drops PanelUI's end padding (`pe-0`) inside a glass sheet that draws no close button.
  - _Superseded (29 Nov 2026): the dim is now a plain view and glass is drawn in the page; the floating tint moved to `#E8E8EA` / `#1A1A1C` at 0.71 / 0.81 to read 233 / 30 over the dim. See [android-glass-in-page.md](./android-glass-in-page.md)._

Checked on the Android 16 emulator (Pixel, 3-button navigation), with TrueSheet linked:

|                                     | Android build                                                                                |
| ----------------------------------- | -------------------------------------------------------------------------------------------- |
| Page glass under the dim, light     | Italic 255 → 203, Cancel booking (253, 75, 79) → (202, 60, 63), as the card (255 → 203)      |
| Floating glass over the page, light | 233 (iOS 233)                                                                                |
| Floating glass, dark                | 30–35 (iOS 30)                                                                               |
| Docked surface                      | `#1C1C1E` dark, 255 light                                                                    |
| Half → full                         | a drag up snaps to full and the glass docks; a drag down from the list's top returns to half |
| Scrolling at full height            | the list scrolls; the sheet stays put                                                        |

Checked on the iOS 26.5 simulator with the example's development build (TrueSheet linked): the menu opens at half height as Apple's floating glass with its list, a drag up docks it opaque at full height with the list scrolling, and House rules sizes to its text. Two fixes came out of it: a fixed-height sheet's content now fills it (`style={{ flex: 1 }}` on TrueSheet, as on Android), without which the list had no height; and the content's own bottom padding no longer stacks on TrueSheet's safe-area inset.

### iOS without TrueSheet: SwiftUI's sheet, sized by the sheet (30 Nov 2026)

Found while recording the site's iPhone video in Expo Go: PanelUI's `native` sheet (1.4.0) opened the menu with its title and first dish above the sheet's top edge. PanelUI hosts the content at the height React Native lays it out at (`RNHostView matchContents`, with the first detent's height as a `minHeight`), and `@expo/ui`'s sheet aligns its content to the top horizontally only, so SwiftUI centres content that doesn't match the sheet: a `Body` that grew to all its rows stuck out 138 pt above the top at half height, and short content floated in the middle at full.

- `src/ios-sheet.tsx` presents SwiftUI's sheet through `@expo/ui/swift-ui` directly (`BottomSheet`, `Group`, `RNHostView` and the presentation modifiers), for iOS 26 without TrueSheet.
  - **With heights** (`snapPoints`, or a `size` that is one): PanelUI's heights become SwiftUI's detents (`half` → `medium`, `full` → `large`, `{ fraction }` and `{ height }` as they are, a number or a percentage as one of those), and `RNHostView` runs without `matchContents`, so the content is handed the sheet's height at each detent and a `Body` fills what the header leaves. A `frame(maxHeight: .infinity, alignment: .top)` keeps it at the top.
  - **Without**: the sheet fits its content (`fitToContents`), as PanelUI's does. The frame takes no `maxHeight` there, or the content would fill the sheet and the sheet would measure itself.
  - The content has an explicit width: the window's, then the one the host reports. Laid out before SwiftUI sizes the host, it has no width, and text measured then kept its unwrapped width: the Shakshuka row's description pushed its price to 3.7 pt.
  - A present that arrives while the last sheet is leaving is held until SwiftUI reports it gone (or 600 ms), since UIKit drops it otherwise; PanelUI's sheet does the same.
- PanelUI's `native` sheet stays as the fallback where `@expo/ui` has no `BottomSheet`, `Group` or `RNHostView`.

Checked in Expo Go on the iOS 26.5 simulator: the menu opens at half height with its title under the grabber; a swipe on the list grows it to full height with every dish in view; it closes by a swipe or a tap on the dim and reopens 0.6 s later (a tap sooner lands while UIKit is still dismissing and is dropped by UIKit); House rules fits its text; Requests rises above the keyboard with the field in view; dark mode follows the app.

## Non-Functional Requirements

-   **Performance:** Goal 3's numbers, measured with `dumpsys gfxinfo` on the emulator during
    development and on a phone before release. Backdrop recording is clipped to the surfaces
    (Technical Plan, step 3); the switch needs no backdrop.
-   **Failure:** every draw runs inside the existing try/catch; a throw marks glass broken for the
    process and every surface tells JS, which remounts PanelUI's control (as the menu does now).
-   **Rollout:** `react-native-tabcn-glass` 0.1.0 is published by hand first (trusted publishing
    can't create a package), then `react-native-tabcn-menu` 0.2.0 through CI with its new
    dependency. The menu's public API doesn't change. `GLASS_API_VERSION` moves to the glass
    package and both JS sides read it from there.

---

### Additional Resources

-   `docs/designs/menu.md`: the engine, its fork changes and device results.
-   PanelUI `components/button` (native glass path) and `components/switch` (native path).
-   Kyant0/AndroidLiquidGlass `catalog/components/LiquidToggle.kt`: motion reference only, no code
    copied.

### Future Improvements

-   `ToggleButton` on the same `GlassButtonView` with a selected state.
-   Glass buttons that merge when close, as iOS 26's `GlassEffectContainer` does (the engine's
    Gaussian field already merges shapes).
-   `Slider` with a lens thumb, reusing the switch's lens.

---

## Detailed Implementation Plan

Order: calibrate iOS first (the numbers drive Android), then move the engine and re-check the menu,
then the button, then the switch, then the showcase.

### Target Files to Create/Modify

#### 1. `packages/glass/package.json`, `tsconfig.json`, `tsconfig.build.json`, `LICENSE`, `README.md` (Create)

-   **Type / Scope**: package setup, built with react-native-builder-bob like the menu.
-   **Proposed Changes**: `react-native-tabcn-glass` 0.1.0, `private` until the first manual
    publish; peers `panelui-native ~1.4`, `@expo/ui >=58.0.27` (optional), `expo`, `react`,
    `react-native`, `uniwind`; `tabcn-source` export condition; `files` as the menu's. README: what
    it draws where, install, `Button glass` and `Switch glass` usage, the glass-mode limits, credits.

#### 2. `packages/glass/NOTICE`, `packages/glass/licenses/expo-glass-custom-menu-LICENSE` (Create, moved)

-   **Type / Scope**: credits.
-   **Proposed Changes**: rit3zh's MIT notice moves with the engine; PanelUI and `@expo/ui` as now;
    a line that Kyant0/AndroidLiquidGlass was used as a motion reference with no code copied.

#### 3. `packages/glass/expo-module.config.json` (Create, moved from the menu)

-   **Type / Scope**: Expo module registration.
-   **Proposed Changes**: Android module `expo.modules.tabcnglass.TabcnGlassModule`.

#### 4. `packages/glass/android/**` (Move from `packages/menu/android/**`, then modify)

-   **Type / Scope**: Kotlin.
-   **Proposed Changes**: `git mv`; package rename; `GlassMenuOverlay` → `overlay/GlassOverlay.kt`
    drawing `GlassSurface`s; new `surface/GlassSurface.kt` (interface: `surfaceRect(out)`,
    `clipRect(out)`, `cornerRadiusPx`, `tint`, `opacity`, `jelly`, `isDark`); new
    `surface/SurfaceClip.kt` (ancestor clip from `getGlobalVisibleRect`, refreshed on pre-draw);
    the menu view moves to `menu/GlassMenuView.kt` and implements `GlassSurface`; new
    `button/GlassButtonView.kt` (hosts children, jelly touch handling, `onPress` and
    `onGlassUnavailable` events, props `tint`, `tintOpacity`, `cornerRadius`, `colorScheme`,
    `metrics`); new `switch/GlassSwitchView.kt` and `switch/GlassSwitchMotion.kt` (track, thumb,
    lens, springs, haptics, `onValueChange` event, props `value`, `disabled`, `onColor`,
    `offColor`, `metrics`); `TabcnGlassModule.kt` registers the three views and the constants
    `supportsGlass` and `apiVersion`; `GlassCapability.ApiVersion` bumped to 2.

#### 5. `packages/glass/src/capability.ts` (Create)

-   **Type / Scope**: TypeScript.
-   **Proposed Changes**: loads the native module with `requireOptionalNativeModule('TabcnGlass')`,
    checks `apiVersion === GLASS_API_VERSION`, holds the process-wide broken flag, and exports
    `useGlassRenderer(kind, preference)` → `{ renderer, reason }`, including Reduce Transparency.
    The menu's `resolve.ts` logic moves here and the menu imports it.

#### 6. `packages/glass/src/config.tsx` (Create)

-   **Type / Scope**: TypeScript.
-   **Proposed Changes**: `GlassConfigProvider` (default renderer per subtree) and
    `useGlassRendererInfo()`; `MenuConfigProvider` in the menu becomes a re-export alias.

#### 7. `packages/glass/src/metrics.ts` (Create)

-   **Type / Scope**: TypeScript data.
-   **Proposed Changes**: per control size: height, horizontal padding, font size and weight, corner
    radius, press scale, press and release spring (response, damping), prominent tint opacity;
    switch: track size, thumb size, lens width, lens refraction, travel spring, colours. Filled from
    `parity.py`; a comment names the iOS version and date measured.

#### 8. `packages/glass/src/button.tsx` (Create)

-   **Type / Scope**: TypeScript component.
-   **Proposed Changes**: `Button` with PanelUI's `ButtonProps` plus `glass?: boolean`. Without
    `glass`, renders PanelUI's `Button` unchanged. With `glass`: `system` → PanelUI `Button native
    glass`; `glass` → `Pressable` (role, disabled, hit slop) around `GlassButtonView` with the label
    rendered from `metrics`; `panel` → PanelUI `Button`. Development warning, once, when a glass-mode
    prop is ignored (`className`, `fullWidth`, `loading`, `startContent`, element children without
    `size="icon"`).

#### 9. `packages/glass/src/switch.tsx` (Create)

-   **Type / Scope**: TypeScript component.
-   **Proposed Changes**: `Switch` with PanelUI's `SwitchProps` plus `glass?: boolean`. `system` →
    PanelUI `Switch native`; `glass` → a `View` with switch role and state around `GlassSwitchView`;
    `panel` → PanelUI `Switch`. Reads `--color-primary` with `useCSSVariable` for the on colour.

#### 10. `packages/glass/src/index.ts` (Create)

-   **Type / Scope**: public API.
-   **Proposed Changes**: exports `Button`, `Switch`, `GlassConfigProvider`, `useGlassRendererInfo`,
    and their prop types. Nothing else.

#### 11. `packages/glass/src/__tests__/*.test.tsx`, `packages/glass/jest/*` (Create)

-   **Type / Scope**: Jest (jest-expo), mocks copied from the menu package.
-   **Proposed Changes**: resolution matrix per platform and capability; `glass` off renders
    PanelUI's control unchanged; glass-mode prop warnings fire once; switch stays controlled;
    `onPress` fires once per tap; the broken flag remounts PanelUI's control.

#### 12. `packages/glass/scripts/parity.py` (Create)

-   **Type / Scope**: Python 3 + OpenCV + NumPy, run by hand.
-   **Proposed Changes**: `measure <clip> --control button|switch` → JSON of sizes, curves, fitted
    springs and colours; `compare <ios.json> <android.json>` → pass or fail against Goal 2 and a
    side-by-side MP4.

#### 13. `docs/designs/glass-controls/` (Create)

-   **Type / Scope**: reference data.
-   **Proposed Changes**: the iOS reference clips (each under 1 MB, H.264), their measured JSON, and
    the latest Android comparison.

#### 14. `packages/menu/package.json`, `packages/menu/src/renderers/glass.android.tsx`, `packages/menu/src/resolve.ts`, `packages/menu/src/config.tsx` (Modify)

-   **Type / Scope**: the menu moves onto the shared engine.
-   **Proposed Changes**: depend on `react-native-tabcn-glass`; drop `android/` and
    `expo-module.config.json`; the glass renderer loads `GlassMenuView` from `TabcnGlass`;
    resolution and config come from the glass package; version 0.2.0. Public API unchanged.

#### 15. `packages/menu/README.md`, `packages/menu/NOTICE`, `docs/designs/menu.md` (Modify)

-   **Type / Scope**: docs.
-   **Proposed Changes**: say where the Android side now lives; the NOTICE points to the glass
    package for the fork; §6 of the menu design notes the move.

#### 16. `.github/workflows/menu-android.yml` → `.github/workflows/glass-android.yml` (Move, modify)

-   **Type / Scope**: CI.
-   **Proposed Changes**: compile `packages/glass/android` on every pull request touching it or the
    menu.

#### 17. `AGENTS.md` (Modify)

-   **Type / Scope**: agent notes.
-   **Proposed Changes**: `packages/glass` holds the native module and its source `android/`
    folder; keep `GlassCapability.ApiVersion` and `GLASS_API_VERSION` equal; the menu depends on it;
    `react-native-tabcn` never imports either.

#### 18. `apps/example/src/glass-demo.tsx`, `apps/example/src/app/glass.tsx`, `apps/example/src/app/_layout.tsx`, `apps/example/src/app/index.tsx`, `apps/example/package.json` (Create/Modify)

-   **Type / Scope**: example app.
-   **Proposed Changes**: a demo screen with glass buttons (plain, prominent, icon) floating over a
    photo and a scrolling list, and a settings card with glass switches; `?reference=1` shows the
    calibration layout; the route, a footer link, the `embed?.design === 'glass'` redirect for the
    site; the new workspace dependency.

#### 19. `apps/site/src/lib/docs.ts`, `apps/site/src/lib/components.ts`, `apps/site/src/app/components/glass-controls/page.tsx`, `apps/site/public/videos/glass-controls.{mp4,jpg}`, `README.md`, `assets/readme/glass-controls.gif` (Create/Modify)

-   **Type / Scope**: showcase.
-   **Proposed Changes**: a Components page like the menu's: iPhone and Android recordings side by
    side, the live web preview (PanelUI's controls), install, usage, the glass-mode limits, what each
    platform draws, credits. A README section with the GIF.

#### 20. `.changeset/*.md`, `docs/designs/README.md` (Create/Modify)

-   **Type / Scope**: release and index.
-   **Proposed Changes**: changesets for `react-native-tabcn-glass` (new) and
    `react-native-tabcn-menu` (minor); this design listed in the designs index.

### Verification Plan

-   **Compilation/Build**: `bun run check`; `cd apps/example && bunx expo-doctor`; the
    `glass-android.yml` Gradle compile; a debug build of the example app on the Android 16 emulator
    (from the worktree on the external SSD) and on the iOS 26 simulator.
-   **Unit Tests**: `packages/glass` Jest suite (item 11); the menu's existing 26 tests still pass
    after the move.
-   **Static Analysis & Linting**: Biome via `bun run check`; TypeScript for the package, the example
    app and the site.
-   **Device checks**: the menu checklist re-run after the engine move; for each control, the
    reference screen recorded on both platforms and `parity.py compare` passing Goal 2; TalkBack and
    VoiceOver read role, label and state (accessibility snapshot); Reduce Transparency and the
    broken flag fall back to PanelUI.
-   **Performance**: `dumpsys gfxinfo` over a scripted session with 10 glass buttons over a
    scrolling list: median ≤ 16.7 ms, janky < 5%; with nothing moving, no frames drawn for 5 s.
-   **Owner sign-off**: the side-by-side iOS/Android recordings for the button and the switch.

---

_Drafted with EGM_
