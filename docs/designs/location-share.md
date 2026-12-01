# Location Share: a chat composer's location flow for React Native and the web

- **Status:** Proposed 2026-12-01. Written alongside the first build, at the owner's request to build it right away ("use the best available tools and libs"). Not yet reviewed with EGM.
- **Package:** `react-native-tabcn-location-share`, in `packages/location-share`. Not published yet.
- **Related:** [`glass-icons.md`](glass-icons.md) (the other package with a native and a `/web` entry), [`composer-dock-split.md`](composer-dock-split.md) (Composer Dock's attachment menu). `react-native-tabcn` never imports this package.

## Why

The owner shared four clips from [kshvbgde on X](https://x.com/kshvbgde/status/2127309170450010159) of a location-sharing flow in a chat composer, and asked for the flow and its parts so they can reuse them on the web or on a phone. The clips are kept, gitignored, in `references/location-share/`.

## The reference, measured

Frames from the 1600 × 1200 clips, scaled to a 340 pt card (about 3.4 px per pt in the map clip, 4.5 in the ruler clip):

- **Composer.** A 44 pt pill. A **+** on the left that turns into **×** while something is open, the placeholder ("Message", or "Add a comment or send" with an attachment), and a 30 pt round send button: grey at rest, black with something to send.
- **Map card.** 208 pt tall, 24 pt corners, 8 pt above the composer. A light street grid at about −28°. "Finding you" at the top left (15 pt semibold), "± 28 m" under it, and a 28 pt round close button at the top right. Two 32 pt buttons, 12 pt from the edges: Request (white) and "Locating…" (grey, faint text), which turns into a black Share. A white fade sits behind the buttons.
- **Locating.** A blue accuracy circle shrinks while the counter drops (1,200 → 640 → 310 → 65 → 28 → 12 m), short blue streaks run along the streets, and the title blurs into "Prospect Heights".
- **Share menu.** A white card of 34 pt rows: For one hour (2:16 PM), Until tonight (11:59 PM), Until I stop (∞), Custom ›. Its times say that now was 1:16 PM.
- **Custom card.** A 36 pt map icon, "Share live until" over the place name, a large time (about 30 pt), its day under it (Today, Tonight, Tomorrow, then the weekday), and a ruler: 36 pt between hours, a tick every 15 minutes, the weekday at midnight in blue, a black needle in the middle, faded ends. Then "For 6 hr 30 min" and a black Start sharing button. Changed digits blur out and in.
- **Durations count from the next quarter hour.** 3:30 PM reads "For 2 hr" and Thursday 4:00 AM reads "For 2 d 14 hr 30 min", both from 1:30 PM.
- **Attachment and bubble.** A 164 pt card: a map thumbnail over a grey caption ("Request location · Asks them to share" in the composer, "Location requested · Waiting for a reply…" once sent, with a dashed ring in place of the dot). Live: "Live location · Until Thursday 4:00 AM", with Stop once sent.
- **Live state.** The **+** carries a blue dot, and the attach menu leads with "Sharing live · until Thursday 4:00 … · Stop".

## Decision

### 1. One package, two entries, shared core

| Entry   | What it is                                                                                                                                                                              |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.`     | React Native: Reanimated 4 (springs, timed fades through its own presence hook, an animated `filter: blur`), Gesture Handler (the ruler), react-native-svg (map, glyphs), expo-haptics. |
| `./web` | React DOM: Motion (springs on the same frames, `AnimatePresence`), plain SVG, inline styles, so it needs no Tailwind or CSS setup.                                                      |

`src/core/` is pure TypeScript that both entries use: the flow's reducer (`flow.ts`), time maths and labels (`time.ts`), the generated map (`map.ts`), the glyph paths (`icons.ts`), and the palettes, sizes and motion (`theme.ts`). Unit tests cover the reducer and the reference's numbers.

**Why a package and not a registry design.** The registry holds tab bars and panels: `check-registry.ts` needs every item to be a `bar` or `panel` in the example's catalog, and designs are React Native only. This flow is neither, and the owner wants it on the web too. A package with a `/web` entry, as Glass Icons has, gives both platforms one source of truth for the flow and the numbers. Apps that want to restyle it pass `palette` and `renderMap`, or copy the source (MIT).

All peer dependencies except React are optional, so a web app doesn't install React Native and a phone app doesn't install Motion.

### 2. Public API

The same names on both entries: `LocationShareComposer`, `LocationBubble`, `TimeRuler`, `BlurText`, `LocatingMap`, the time helpers, `simulatedLocate`, `lightPalette` and `darkPalette`. `onSend` reports the attachment's rectangle on screen (`from`), and `LocationBubble` flies from it.

`locate(report, signal)` is the only way location comes in, so the package doesn't depend on expo-location or ask for permissions itself.

### 3. One surface, one map

The first build cross-faded separate views, and next to the reference it read as cheap. The reference keeps one object on screen through the whole flow. Measured at 60 and 120 fps:

- **+ → menu** (about 300 ms): the menu grows out of the + with a slight overshoot.
- **Location** (about 400 ms): the rows blur away, the Location row's icon becomes a small map, and the white surface grows into the card with the map growing inside it, soft at first. The title and buttons blur in last.
- **Custom** (about 350 ms): the menu and buttons blur out, the full map shrinks into the 36 pt icon at the top left, and the time and ruler blur in.
- **Request / Start sharing** (about 400 ms): the map shrinks or grows into the attachment thumbnail, the card sinks into the composer, and the composer grows up around the thumbnail. The caption appears last.
- **Send** (about 450 ms): the attachment lifts out to its place in the chat, a little larger, while the composer shrinks back to a pill.

So both renderers draw a **stage**: the composer, one surface (menu or card), one map and the attachment's caption card, each absolutely placed. `core/geometry.ts` gives every step's frame for each of them (`stageLayout`). The renderers spring each frame there, placed from the stage's bottom so the stage can change height while they move. Content inside the surface blurs in once the surface is most of the way there, and blurs out quickly.

The map is drawn once at a fixed scale around the dot, and each view crops it. Resizing it only shows more or less of the same drawing, so it can morph between the 18 pt menu icon, the full card, the 36 pt icon and the thumbnail without redrawing or stretching.

### 4. Motion

tabcn's motion (`packages/tabcn/src/motion.ts`): stiffness 420 and damping 41 (critically damped) for movement, 200 ms ease-out fades, exits at about 70% of the enter time. The card growing out of the composer uses a softer spring with a little give (320 / 27). Reduce motion is respected through Reanimated's `ReduceMotion.System` and Motion's `MotionConfig reducedMotion="user"`.

### 5. Not built

- A real map. The map is an illustration, and `renderMap` is the slot for a real one.
- Localised labels and 24-hour times.
- A recording for the README and the site's video. Recording needs the simulator, and this Mac was over its swap limit when this was built.

## Verification

- Two independent reviews (fresh-context agents, each finding then argued against by a second agent): the first confirmed 25 defects (an invisible Remove button over the text field, the ruler re-aiming its own spring, `locate` not aborted on close, a rejected `locate` stuck on "Finding you", hidden layers in the accessibility tree, web focus, reduce motion, `'use client'`, docs samples that didn't compile, and more); the second, on the fixes, confirmed 13 more (sending text while a card covered a draft dropped the draft, late ruler echoes, focus after Send and Remove, a failed `locate` drawn as found, an endless hidden animation). All are fixed, with tests for the reducer changes.

- `bun run check` (lint, types, tests, build). The package's tests cover the time maths against the reference's numbers and the flow's reducer.
- Web: a bundle of the web entry stepped through the whole flow in headless WebKit (Playwright), recorded on video and compared frame by frame with the reference's transitions, with no console errors.
- React Native: run in Expo Go on an iOS 26.5 simulator (iPhone 17 Pro), light and dark. The whole flow was recorded at 60 fps and stepped through: the menu grows into the card, the map shrinks into the custom card's icon and lands in the composer, Send lifts the bubble into the chat. That pass found and fixed: the hidden attachment card catching taps on +, the map card's top fade stretching over the whole card (an SVG `height="100%"` beating its style; now a native `backgroundImage` gradient), a disc and streaks too faint on iOS, and the keyboard staying up behind an open card. **Not yet checked:** an Android device, and the ruler's haptics on a real phone (a simulator has no haptics). Seen once: after switching the system theme with the keyboard up, the empty field showed no placeholder until the next launch.
