# Camera: an iPhone-style camera for Expo, in Liquid Glass where the platform has it

-   **Status:** Approved by the owner 2026-11-28 ("go all out please finish all phases"), without a Goldfish review. Being built; VisionCamera pinned to the latest release.
-   **Date:** 2026-11-28
-   **Package:** `react-native-tabcn-camera`, in `packages/camera` (new)
-   **Related:**
    -   [menu.md](menu.md): the three-renderer pattern this copies.
    -   [glass-controls.md](glass-controls.md) (on the `glass-controls` branch, PRs #61 and #62): the shared Android glass engine, `react-native-tabcn-glass`, that the camera draws its Android glass with. It is the menu's engine moved into its own package.
    -   [composer-attachments.md](composer-attachments.md): the tray the camera card fills.
-   **References:**
    -   [VisionCamera](https://github.com/margelo/react-native-vision-camera), the capture engine.
    -   [Tendbble on the Expo blog](https://expo.dev/blog/shipping-a-performance-first-video-feed-how-tendbble-built-a-real-time-social-app-with-expo), May 2026: VisionCamera 4.7.3 in production, and the capture-session leak below.
    -   Nathan Schroeder's ChatGPT-style camera card, 2026: https://x.com/nater02/status/2094402454389391548
    -   Coverage of the iOS 26 Camera redesign: [MacRumors](https://macrumors.com/guide/ios-26-camera-app), [9to5Mac](https://9to5mac.com/2025/06/09/ios-26-dramatically-overhauls-the-camera-interface/).

## Overview

A camera screen for Expo apps that looks and behaves like the iPhone's Camera app in iOS 26:

-   a Photo / Video mode dial;
-   a shutter, with the last shot on its left and a flip button on its right;
-   lens pills (.5, 1×, 2×, …) that turn into a zoom dial when held;
-   tap to focus, with an exposure slider beside the square;
-   swipe up for a tray of settings, each of which morphs into its own control;
-   hold the shutter to record a video (QuickTake).

Controls are Liquid Glass on iOS 26, glass from tabcn's Android engine on Android 13+, and a dark translucent fill everywhere else.

VisionCamera does the capture. This package does what sits on top of it, which every app gets wrong in its own way: lens and zoom math, the mode state machine, gestures, orientation, the session lifecycle, and the controls.

It ships three ways in:

1.  **`Viewfinder`**, a full-screen camera.
2.  **A single-shot flow** (`Viewfinder` with `flow="single"`): capture, then Retake / Use Photo, then return the result. This replaces `expo-image-picker`'s camera.
3.  **`CameraCard`** (Phase 6), a camera in a card that grows out of a measured frame, such as a composer, and shrinks each shot back into it.

## Can we do it? Yes, with one hard unknown

| Platform                       | Glass over a live camera preview                                                                                                                                                                                                                                                         | Confidence                                                                                                                                                                                                                |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **iOS 26+**                    | `expo-glass-effect`'s `GlassView` is `UIGlassEffect`. The system compositor samples whatever is below it, the preview layer included. Apple's own Camera app does exactly this.                                                                                                          | High. Confirm on a phone in Phase 0.                                                                                                                                                                                      |
| **iOS 16–25**                  | `expo-blur` dark material, which is the iOS 18 Camera look.                                                                                                                                                                                                                              | High                                                                                                                                                                                                                      |
| **Android 13+**                | The glass engine re-records the window's views into a `RenderNode` and samples that. A camera preview drawn by a `SurfaceView` is a separate surface the recording can't see, so the glass would show a hole. CameraX's `TextureView` mode ("compatible") can be recorded, at some cost. | **Wired up (2026-11-29), not yet measured.** The preview switches to `TextureView` whenever Android glass draws (`PreviewProps.layered`). Spike B's frame-time check on the emulator and a mid-range phone is still open. |
| **Android < 13, web, failure** | Dark translucent fills (`#000` at 35–55 %) with a hairline. This is what Pixel Camera does anyway.                                                                                                                                                                                       | High                                                                                                                                                                                                                      |

The menu worked because each platform's menu is drawn by something that can see behind it. The camera adds the one surface Android's glass can't see by default. If spike B fails, Android ships the fill look and glass there is deferred. The rest of the design doesn't change.

## Problem

-   **Default pickers.** Apps that need a capture screen ship `expo-image-picker`'s camera (the system's plain `UIImagePickerController`) or build one on VisionCamera from scratch.
-   **Building from scratch keeps getting the same things wrong:**
    -   zoom that ignores the phone's lens switch-over points, so the "2×" pill doesn't land on the telephoto;
    -   a capture session left running when the screen is hidden (Tendbble had to patch VisionCamera 4.7.3 for this);
    -   controls that don't rotate with the phone;
    -   no tap-to-focus or exposure;
    -   no haptics;
    -   shutter lag from React re-rendering during a pinch.
-   **No one ships the iOS 26 look.** No Expo library puts Liquid Glass controls over a live preview, or matches the platform on Android.

## Goals

1.  **Reads as the iPhone Camera at a glance** on iOS 26: same layout, gestures and timing. Checked side by side with the system app on one phone.
2.  **Capture is never late.** Shutter to the photo callback costs no more than VisionCamera's own `takePhoto`. No React render happens between finger-down and the native call. Pinch, zoom dial and exposure run on the UI thread.
3.  **Lens-correct zoom.** The pills come from the device's own switch-over factors. Tapping "2×" on an iPhone 17 Pro lands where the system app lands.
4.  **The session stops** when the screen loses focus, the app goes to the background, or the view unmounts. Verified with Instruments: no running `AVCaptureSession` after leaving the screen.
5.  **The same fallback rules as the menu:**
    -   `material: 'auto' | 'glass' | 'solid'` on the component, plus a provider default (so glass can be switched off over the air);
    -   solid under Reduce Transparency;
    -   instant motion under Reduce Motion.
6.  **Accessible.**
    -   Every control has a label.
    -   The mode dial is `adjustable`.
    -   The shutter announces the mode and any recording time.
    -   Focus can be reached without a tap in the preview, through a "Focus" action.
7.  **No hidden storage.** Shots go to the app's callback as files in the cache directory. Nothing is saved to the photo library unless the app asks (`saveToLibrary`). Some apps photograph things that must never reach a personal camera roll, such as clinical images.

## Non-goals (v1)

-   **Apple's computational modes:** Portrait / depth, Cinematic, Spatial, Pano, Night mode, ProRAW, Photographic Styles, Live Photos, Macro switching. VisionCamera doesn't expose them, and faking them would mislead.
-   **Slo-mo and time-lapse.** Deferred, and only if Phase 0 shows usable high-frame-rate formats.
-   **The Camera Control button and volume-button capture.** These need `AVCaptureEventInteraction` in a native module. Deferred.
-   **An editor, filters or a gallery.** The thumbnail opens a review screen, not Photos.
-   **Landscape layout and iPad.** The UI stays portrait. Glyphs rotate in place, as the iPhone app does.
-   **QR or barcode scanning UI.** VisionCamera's code scanner works underneath; the UI is deferred.
-   **Web.** It uses the demo engine only, for the site's previews.
-   **SF Symbols on Android or web.** Apple's licence limits them to Apple platforms. Android and web use the package's own SVG glyphs.

## Technical plan

### Layers

```
App
 └─ <Viewfinder modes flow material onCapture …>   ← public, parts below are 0.x
     ├─ useCameraController()   state machine, zoom model, capture queue (headless, public)
     │    └─ CameraEngine         adapter: 'vision' (VisionCamera) | 'demo' (looping video)
     ├─ Preview + gestures       tap / long-press focus, pinch, swipe modes, swipe up tray
     └─ Controls                  TopBar · ZoomControl · ShutterRow · ModeDial · SettingsTray
          └─ Surface              material renderer: ios-glass | android-glass | blur | fill
```

The controller knows nothing about drawing. The controls know nothing about VisionCamera. That split is what lets the demo engine record deterministic videos in Expo Go and on the site, and what lets tests run without a camera.

### The engine adapter

```ts
interface CameraEngine {
  devices(): CameraDeviceInfo[]; // position, physical lenses, minZoom / maxZoom, zoomLensSwitchFactors, display ratio
  formats(device): FormatInfo[];
  Preview: ComponentType<{
    device;
    zoom: SharedValue<number>;
    exposure: SharedValue<number>;
    active: boolean;
    format;
    torch;
  }>;
  takePhoto(opts: { flash; quality: 'speed' | 'balanced' | 'quality' }): Promise<Shot>;
  startRecording(opts: { flash; codec? }): void;
  stopRecording(): Promise<Shot>;
  pauseRecording(): void;
  resumeRecording(): void;
  focus(point: { x: number; y: number }): Promise<void>;
  lock?(point): Promise<void>; // AE/AF lock, where the engine supports it
}
```

-   **`vision`** wraps **VisionCamera 5** (5.2.5, 25 Nov 2026), the Nitro Modules rewrite. V4 is no longer maintained. Facts checked against [visioncamera.margelo.com](https://visioncamera.margelo.com/docs) on 2026-11-28:
    -   **Install:** `react-native-vision-camera`, `react-native-nitro-modules` (0.37.2 or later) and `react-native-nitro-image`. It needs a development build: no Expo Go, no web.
    -   **No config plugin:** 5.2.5 ships no `app.plugin.js`, so ours writes `NSCameraUsageDescription`, `NSMicrophoneUsageDescription` and the Android `CAMERA` / `RECORD_AUDIO` permissions.
    -   **Devices:** `useCameraDevice('back', { physicalDevices: ['ultra-wide-angle', 'wide-angle', 'telephoto'] })` gives one virtual device that **switches lenses by itself as zoom changes**. The pills are zoom targets on that one device, not device swaps.
        -   It reports `minZoom`, `maxZoom` and `zoomLensSwitchFactors` (for example `[1, 3]`).
        -   `controller.displayableZoomFactor` gives the user-facing number (0.5 when the raw zoom is 1).
        -   There is no `neutralZoom` in v5.
    -   **Zoom and exposure** take a Reanimated `SharedValue` as props, so pinch and the dial never cross the JS thread.
    -   **Photos:** `usePhotoOutput({ qualityPrioritization })`, then `capturePhotoToFile(settings, callbacks)`.
        -   `'speed'` gives zero shutter lag where `supportsSpeedQualityPrioritization` is true.
        -   `onWillCapturePhoto` drives the shutter blink.
        -   `onPreviewImageAvailable` gives an early thumbnail for the fly-in.
        -   It returns a bare path, which the adapter turns into a `file://` URI.
    -   **Video:** `useVideoOutput({ enableAudio, enablePersistentRecorder: true })`, so a recording survives a flip. Each recording takes a fresh `createRecorder()`, with pause, resume, stop and cancel.
    -   **Focus:** `focusTo({ x, y }, { adaptiveness })`. `'locked'` is the AE/AF lock. Exposure bias is clamped to `min/maxExposureBias`.
    -   **Orientation:** `orientationSource="device"` writes the right orientation into the file. `onUIRotationChanged` drives the rotating glyphs, so no `expo-sensors` is needed on a real camera.
    -   **Preview snapshot (`takeSnapshot`) is Android only.** The flip blur therefore animates a `BlurView` over the live preview, which works on iOS because the preview is a layer the compositor can blur. It needs no still frame.
    -   **Not offered:** Live Photos, Photographic Styles, macro switching, Cinematic depth, the Camera Control button and volume-button capture. Android vendor extensions (`night`, `bokeh`, `hdr`) exist through `cameraExtension`. A Night toggle on Android is deferred.
-   **`demo`** plays a bundled clip with `expo-video` under the controls, and returns frames of it as "photos".
    -   Used in Expo Go, on web, in the iOS simulator without a virtual camera, and for every README and site recording.
    -   Chosen automatically when VisionCamera's native module is missing (`requireOptionalNativeModule`), so the example app keeps running in Expo Go.
-   An `expo-camera` engine is deferred. It would trade lens control for Expo Go support, and nobody has asked for it yet.

### The controller

`useCameraController({ modes, engine, initialMode })` returns shared values (zoom, exposure, orientation) and a small reducer state.

**States:**

- `idle`
- `photo.ready`
- `photo.capturing`
- `video.ready`
- `video.recording(paused?)`
- `quicktake.recording(locked?)`
- `timer.counting(n)`
- `review(shot)` (single flow only)
- `error(reason)`

Each transition is a pure function, unit-tested without a device.

**Zoom model.** The pills come from `minZoom` (the ultra-wide, about 0.5 on the display scale) and `zoomLensSwitchFactors`, with labels from the engine's displayable factor:

-   **Pill labels:**
    -   a lens at raw zoom `z` shows `z × (displayed / raw)`, the ratio the engine reports;
    -   a 2× crop stop is added between wide and tele when the gap is 3× or more, as Apple does on the 48 MP main lens;
    -   the front camera has one pill, 1× (Apple's 0.8× / 1× "wide selfie" toggle is deferred).
-   **The dial** maps an arc angle to zoom on a log scale, so .5→1 and 1→2 take equal travel. It gives a haptic detent at every pill value.
-   **Pinch** multiplies zoom by the pinch scale. It clamps to `[minZoom, min(maxZoom, the raw zoom that displays as 15×)]` and rubber-bands past the ends.

**Lifecycle.** `active = screenFocused && appState === 'active' && !unmounting`.

-   Screen focus comes from `@react-navigation/native`'s `useIsFocused` when present, otherwise from an `active` prop.
-   On unmount, `active` is set to false first, then the view is removed. Tendbble found VisionCamera 4.7.3 kept the `AVCaptureSession` running after the view left the window; v5 is a rewrite, and spike A checks it with Instruments. Driving `isActive` ourselves holds either way.

**Orientation.** The UI stays portrait. Device orientation comes from VisionCamera's `onUIRotationChanged`, or from `expo-sensors` `DeviceMotion` in the demo engine.

-   It drives a `rotation` shared value. Every glyph (flash, flip, the thumbnail, zoom pill text) turns in place with a 250 ms ease-out.
-   The engine's output orientation follows the device, so files come out the right way up.

### Screen anatomy (iOS 27 layout, portrait)

Measured in points on a 402 × 874 screen, from real iOS 27 screenshots.

```
┌───────────────────────────────┐
│ ×          JPEG  ⚡︎A  ◷        │  Essentials, centre at y 92: bare glyphs, 44 pt apart; × at x 20
│                               │
│┌─────────────────────────────┐│  Preview: edge to edge, 4:3, top at y 137, square corners.
││                             ││  Tap: yellow square + sun slider. Long-press: "AE/AF LOCK".
││                             ││  Swipe ←→: change mode. Swipe ↑: controls sheet.
││        .5   1  (2×)  5      ││  Zoom: bare numbers 35 pt above the bottom edge; hold or drag → dial arc
│└─────────────────────────────┘│
│         ╭ ─ ─ ─ ╮               │
│   ·     │  ◯  │      ⁝⁝       │  Shutter row, centre y 730: empty slot · shutter · controls button
│         ╰ ─ ─ ─ ╯               │
│  (▣)  [VIDEO |PHOTO|]  (⟲)    │  Bottom row, centre y 827: last shot (circle) · mode capsule · flip
└───────────────────────────────┘
```

-   **Essentials:** the format ("JPEG" over "12", or "4K · 30" in Video), flash and timer, white and 22 pt, yellow when on. There are no circles or backgrounds. The close × is a bare 20 pt glyph at the left of the same row.
-   **Zoom:** white 15 pt semibold numbers about 40 pt apart. The chosen one sits in a 38 pt circle of 45 % black, in yellow with a "×". Hold or drag and the numbers give way to an arc of white ticks over the bottom of the preview, with the live value in the same dark circle (no grey slab).
-   **Shutter:** a 66 pt white disc, a 3 pt gap, and an 80 pt ring of 30 % white, 4 pt thick. The slot at the left stays empty (Apple's depth button). The right button is a 47 pt #1C1C1E circle with a 3×2 grid of dots.
-   **Bottom row:** 47 pt controls in #1C1C1E. The mode capsule is 47 pt tall with an inner capsule (#2C2C2E, 40 pt) behind the chosen mode, whose name is yellow; names are 14 pt medium, upper case, letter-spacing 0.6. The inner capsule slides on a spring. Glyphs are our own SVGs, so Android matches.

**Controls sheet.** Swipe up on the bottom area or the preview, or tap the dots button. A Liquid Glass sheet (a dark blur on other platforms) rises over the bottom of the screen, 8 pt in from the sides and bottom, with 52 pt corners, a grabber, and a 3-column grid of 69 pt circles with a 30 pt glyph and an upper-case label (15 pt medium, letter-spacing 1.2):

-   FLASH (auto, on, off)
-   TIMER (off, 3 s, 10 s; the value shows beside the glyph)
-   EXPOSURE
-   ASPECT (4:3, 16:9, 1:1)
-   GRID
-   LEVEL
-   FORMAT (shown, not changeable)

Tapping a circle cycles its value, and a glyph is yellow when on. EXPOSURE swaps the grid for a tick slider with "0.0 EV" above it and a Back button. Apps can add their own circles (`trayItems`: `{ key, label, icon, value, onPress }`; they run `onPress`). Tap the preview, swipe down on the sheet, or tap the button again to close it; it closes by itself when a recording starts. The sheet is in over 300 ms and out over 210 ms. Grid is the 3×3 thirds at 35 % white.

**Level.** With LEVEL on, a 120 pt line crosses the middle of the preview, split by a gap. Its middle segment follows the phone's roll (`expo-sensors`' `DeviceMotion`); within 1° of level the halves join and it turns yellow.

**Video mode:**

-   the shutter disc turns red, then a 30 pt rounded square while recording (the ring stays);
-   the thumbnail becomes a still-capture button (`actions.captureStill()`, which takes a photo through the engine while the recorder runs and never ends the recording);
-   a pause button replaces flip;
-   a red timer pill with tabular numbers replaces the essentials.

**QuickTake** (Photo mode):

-   hold the shutter for 300 ms to record;
-   a lock target appears on the right, and sliding onto it locks recording and frees the finger;
-   lifting without locking stops the recording;
-   a slide to the left (burst) is deferred.

**Capture feedback:**

-   a 100 ms dim of the preview (the shutter blink);
-   a rigid haptic;
-   the shot shrinks into the thumbnail slot along a shared path;
-   the thumbnail opens the review screen.

**Flip:**

-   fade a `BlurView` in over the live preview (120 ms), and turn the preview card 180° about the Y axis (`perspective: 800`, 350 ms);
-   swap the device at the halfway point;
-   clear the blur when the first frame arrives (`onPreviewStarted`), or after 600 ms at most.

### Glass surfaces: three renderers

The controls pick a renderer the way the menu does ([menu.md](menu.md)), in this order:

1.  the `material` prop;
2.  the provider default;
3.  availability;
4.  Reduce Transparency.

`material: 'glass'` or `'auto'` takes the best renderer the device has. `'solid'`, or Reduce Transparency, takes the fill. `useCameraMaterial()` reports the choice and why.

| Renderer                             | When                                                                                          | How                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------ | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`system`** (iOS)                   | iOS 26 and `@expo/ui` has `Host`, `Button` and `GlassEffectContainer` (feature-checked, lazy) | The chrome is Apple's own, drawn by SwiftUI through `@expo/ui`, as the menu's system renderer is. `buttonStyle('glass')` circles, `glassEffect`, `GlassEffectContainer` with `glassEffectId` in a `Namespace`, a native `BottomSheet`, a real `Menu`, and SF Symbols. Files: `ui/system/*.ios.tsx`, with stubs in `ui/system/index.ts`.                                                                                                                                                                               |
| **RN glass and fill** (the fallback) | everything else: Android, web, iOS < 26, no `@expo/ui`, `'solid'`, Reduce Transparency        | React Native views. `ios-glass` (`expo-glass-effect`) where it exists, `blur` on iOS < 26, else `fill` (`rgba(0,0,0,0.45)` with a 0.5 pt hairline at 18 %). Our own SVG glyphs. These controls are unchanged and are what Android and web draw.                                                                                                                                                                                                                                                                       |
| **`android-glass`**                  | Android 13+ with `react-native-tabcn-glass` installed and its `nativeGlassAvailable` true     | The shared engine's resting glass: its native view with no menu items, as the package's own glass `Button` uses it, with the camera's dark tint. A control's glyphs and labels are children of that view, because the engine's overlay draws every glass surface above the window. A sibling would be covered. The preview runs in CameraX's `TextureView` mode, and the demo clip in `expo-video`'s `textureView`, so the engine can sample them. A drawing failure turns every surface to the fill for the session. |

What the `system` renderer draws in SwiftUI, one `Host` per region so the preview, the QuickTake shutter and the zoom dial stay React Native:

-   **Top bar:** bare white SF Symbols on `buttonStyle('plain')`: `xmark`, the format text, `bolt.badge.automatic.fill` / `bolt.fill` / `bolt.slash.fill` (yellow when on), `timer`.
-   **Zoom row:** plain text buttons; the chosen stop has a dark-tinted circle `glassEffect` with `glassEffectId('zoom-selected')`, so the glass slides between pills. A pinch updates the text only when the rounded value changes. Hold or drag still opens the RN zoom dial.
-   **Shutter row:** the shutter stays RN. The controls button is a glass circle (`buttonStyle('glass')`, `buttonBorderShape('circle')`); the left slot stays empty, as Apple's depth button has no counterpart here.
-   **Bottom row:** the last shot in a glass circle (the picture is an RN view hosted with `RNHostView`), the modes in a glass capsule whose lozenge is `glassEffectId('mode')`, and flip as `arrow.triangle.2.circlepath.camera`.
-   **Controls sheet:** a native `BottomSheet` at the medium detent with a drag indicator, swipe to dismiss, and the preview still touchable. A `Grid` of three columns of glass circles (`bolt.badge.automatic`, `timer`, `plusminus`, `squareshape.split.3x3`, `level`, text for aspect and format), each with an upper-case label. EXPOSURE turns the grid into a `Slider`.
-   **Camera card:** back (`chevron.backward`) as a glass circle, and ⋯ as a real SwiftUI `Menu` (Flip, and Flash with checkmarks).

Limits of the system renderer:

-   Glyphs do not rotate with the phone (the UI is portrait-locked, as Apple's is). The two single-button hosts do.
-   SwiftUI popovers (the ⋯ menu) follow the system appearance, not the Host's `colorScheme`, so over a dark camera in light mode the menu is light.
-   A glass control over pure black reads as a dark grey disc: that is what Liquid Glass does with nothing behind it.

The shutter itself is never glass, on any platform: it is a white ring and disc, as in the reference. The camera is always dark UI, whatever the app's theme.

### Motion and haptics

One crisp tone, written as tokens in `motion.ts`, run with Reanimated on the UI thread, and kept within `feel`'s rules (exits about 70 % of the enter time, no ease-in on a tap).

| Move          | Timing                                                                                                                    |
| ------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Mode change   | Dial snaps on a spring (damping 1, response 0.3). The preview crossfades through 150 ms of black when the aspect changes. |
| Zoom pill tap | 300 ms ease-out on the zoom value. Selection haptic.                                                                      |
| Zoom dial     | Appears from the held pill in 200 ms. Fades 2 s after the finger lifts. Light impact at each detent.                      |
| Focus square  | Scales 1.4 → 1 in 250 ms, holds for 1.5 s, then dims to 50 %. Long-press locks with a medium impact.                      |
| Sheet         | The controls sheet rises in 300 ms (no bounce) and leaves in 210 ms.                                                      |
| Capture       | Blink, rigid impact, thumbnail fly 350 ms.                                                                                |
| Recording     | Shutter morphs from disc to rounded square in 200 ms.                                                                     |

### Flows

1.  **`<Viewfinder />` full screen.** The app presents it as a full-screen modal route (Expo Router `presentation: 'fullScreenModal'`). `onCapture(shot)` runs once per shot. Close is the top-left glass ×, or swiping down (Escape on a keyboard).
2.  **Single shot:** `<Viewfinder flow="single" onDone={(shot) => …} onCancel />`.
    -   After the capture, the review screen shows the shot full-bleed with Retake and Use Photo (or Use Video, with a scrubber).
    -   Retake returns to the live preview with the same lens and zoom.
3.  **Camera card**: `<CameraCard from={menuFrame} shotTarget={slot} onShot onClose />`, Nate's ChatGPT flow.
    -   The + menu itself morphs into a card (blur and fade out, card grows from `from`) that ends 6 pt from the screen's sides and bottom, starting 43 % down, over the keyboard. Corners are the device's (40 pt); the screen above it goes black with a soft glow.
    -   It has a plain white shutter, a back chevron and ⋯ (flip, flash), each button a 32 pt dark blurred circle.
    -   One shot per open: a tap freezes the card on the shot, which shrinks and flies into `shotTarget` (the composer's attachment slot) and then calls `onShot`. Another photo means opening + then Camera again.
    -   Back shrinks the card into `from` with no shot.

**Permissions.** The package shows its own pre-prompt screen, not an alert, with the app's text. It then calls the engine's permission request. On denial it shows an "Open Settings" button (`Linking.openSettings`). The microphone is requested only on the first video.

### Public API (0.1)

-   **Components:** `Viewfinder`, `CameraCard` (Phase 6) and `CameraConfigProvider`.
-   **Hooks:** `useCameraController` and `useCameraMaterial`, which reports the renderer the nearest surface would pick, and why.
-   **Types:** `Shot`, `CameraMode`, `TrayItem` and `CameraEngine`.
-   **Not exported in 0.1:** the parts (`TopBar`, `ZoomControl`, `ShutterRow`, `ModeDial`, `SettingsTray`). Each export is a long-term promise. Parts are exported once a second app needs to rearrange them.

## Alternatives considered

-   **A copyable registry design** instead of a package. Rejected:
    -   it is too big (about 3,000 lines with the controller);
    -   it has native dependencies;
    -   a renderer must be picked at run time, the same reasons the menu became a package.

    The look stays adjustable through `colors`, `labels` and tray items.
-   **`expo-camera` as the engine.** Rejected for v1:
    -   it has no list of physical lenses or switch-over factors, so the zoom pills can't be right;
    -   it has no fine format, frame-rate or codec control, which is why Tendbble moved off it.

    It works in Expo Go, which the demo engine covers for recordings.
-   **A native SwiftUI camera screen** (all of it in Swift, through `@expo/ui`). Rejected:
    -   it would need a second implementation for Android;
    -   app developers couldn't change it in JavaScript;
    -   tabcn's other packages are JS over native pieces.
-   **Drawing the preview with Skia so Android glass can sample it.** Kept as spike B's fallback plan, not the default: it costs a GPU copy per frame and a heavier dependency.
-   **Glass on every control, including the shutter.** Rejected. It isn't what the reference does, and a glass shutter over a busy scene loses contrast.

## Phases

| #   | Phase                                                                                    | Output                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Exit                                               |
| --- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| 0   | **Spikes** (a dev build, a real iPhone, and the Android emulator's virtual scene camera) | **A:** VisionCamera 5.2.5 builds on SDK 58 / RN 0.88 (Nitro 0.37.2+); the session stops on unmount; lens list and switch-over factors on an iPhone 17 Pro. **B:** Android glass over a `TextureView` preview, with frame time on a mid-range phone, or the "fill only" decision. **C:** `GlassView` and `GlassContainer` morph over the preview on iOS 26. **D:** agent testing with SimCam (Software Mansion; check its licence) or the open-source SimulatorCamera on the iOS simulator. | Findings written into this doc.                    |
| 1   | Review                                                                                   | `egm-review` of this doc, `egm-resolve`, the owner's approval.                                                                                                                                                                                                                                                                                                                                                                                                                             | Approved status.                                   |
| 2   | Package skeleton                                                                         | `packages/camera`: engine adapter (`vision`, `demo`), controller, zoom model, unit tests, `fill` surface, Photo mode end to end.                                                                                                                                                                                                                                                                                                                                                           | Takes a photo on a phone; tests green.             |
| 3   | iOS look                                                                                 | `ios-glass` and `blur` surfaces, zoom dial, focus and exposure, flip, orientation, haptics, motion tokens.                                                                                                                                                                                                                                                                                                                                                                                 | Side-by-side check with the system app.            |
| 4   | Video                                                                                    | Video mode, QuickTake with lock, timer pill, pause, microphone permission.                                                                                                                                                                                                                                                                                                                                                                                                                 | Records and stops cleanly; no leak in Instruments. |
| 5   | Tray and single flow                                                                     | Settings tray with morph, timer, aspect, grid, review screen, `flow="single"`.                                                                                                                                                                                                                                                                                                                                                                                                             | —                                                  |
| 6   | Camera card and Composer Dock                                                            | `CameraCard`; the example's Composer Dock wires Camera → card → `tray`.                                                                                                                                                                                                                                                                                                                                                                                                                    | Nate's flow reproduced.                            |
| 7   | Android glass                                                                            | `android-glass` surface on `react-native-tabcn-glass` (wired 2026-11-29; spike B's measurements still to do).                                                                                                                                                                                                                                                                                                                                                                              | Emulator and one phone.                            |
| 8   | Showcase and publish                                                                     | Example scene, site page, README GIF (demo engine), `studio.py` video, OG image, npm 0.1.0.                                                                                                                                                                                                                                                                                                                                                                                                | `bun run check`, `expo-doctor`.                    |

Phases 2–5 don't wait on the glass-controls work. Phase 7 does.

### Files (Phase 2–5)

| File                                                                                                                                                                                                                 | What and why                                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/camera/package.json`, `tsconfig*.json`, `README.md`, `LICENSE`                                                                                                                                             | New package, built with bob like `packages/menu`. Peers: `react-native-vision-camera` ^5 with `react-native-nitro-modules` and `react-native-nitro-image` (optional), `expo-glass-effect`, `expo-blur`, `expo-haptics`, `react-native-reanimated`, `react-native-gesture-handler`, `react-native-svg`, `expo-video` (optional, demo engine). |
| `packages/camera/app.plugin.js`                                                                                                                                                                                      | Writes the camera and microphone usage strings and Android permissions (VisionCamera 5 has no config plugin of its own).                                                                                                                                                                                                                     |
| `src/index.ts`                                                                                                                                                                                                       | Public exports (see Public API).                                                                                                                                                                                                                                                                                                             |
| `src/engine/types.ts`, `vision.tsx`, `demo.tsx`, `resolve.ts`                                                                                                                                                        | Adapter interface, the two engines, and automatic choice.                                                                                                                                                                                                                                                                                    |
| `src/controller/machine.ts`, `zoom.ts`, `orientation.ts`, `lifecycle.ts`, `use-camera-controller.ts`                                                                                                                 | Pure state machine, lens math, rotation, session lifecycle.                                                                                                                                                                                                                                                                                  |
| `src/surface/surface.tsx`, `resolve.ts`, `config.tsx`                                                                                                                                                                | Renderer choice and `CameraConfigProvider`.                                                                                                                                                                                                                                                                                                  |
| `src/ui/viewfinder.tsx`, `top-bar.tsx`, `zoom-control.tsx`, `zoom-dial.tsx`, `shutter-row.tsx`, `mode-dial.tsx`, `settings-tray.tsx`, `focus-reticle.tsx`, `review.tsx`, `permission.tsx`, `glyphs.tsx`, `motion.ts` | Controls, each under 400 lines.                                                                                                                                                                                                                                                                                                              |
| `src/__tests__/machine.test.ts`, `zoom.test.ts`, `resolve.test.ts`, `viewfinder.test.tsx`                                                                                                                            | Transitions, pill labels for known lens sets (the 17 Pro, 16e, a Pixel 9), renderer choice, render with the demo engine.                                                                                                                                                                                                                     |
| `apps/example/app.json`                                                                                                                                                                                              | VisionCamera and camera plugins (dev build only; Expo Go uses the demo engine).                                                                                                                                                                                                                                                              |
| `apps/example/src/app/camera.tsx`, `src/scenes/camera/*`                                                                                                                                                             | Demo route and scene.                                                                                                                                                                                                                                                                                                                        |
| `apps/example/src/demo-actions.ts`                                                                                                                                                                                   | Steps: tap 2×, hold for the dial, swipe to Video, record 2 s, open the tray, change the timer.                                                                                                                                                                                                                                               |
| `.github/workflows/ci.yml`                                                                                                                                                                                           | Builds and tests the new package as part of `check`.                                                                                                                                                                                                                                                                                         |
| `docs/designs/README.md`                                                                                                                                                                                             | Adds this doc and composer-attachments.md.                                                                                                                                                                                                                                                                                                   |

## Risks

-   **Android glass costs too much over a live preview** (spike B). The engine re-records the window every frame the preview changes, and a `TextureView` preview is slower than a `SurfaceView`. Mitigation: if the frame time misses the menu's bar, `CameraConfigProvider material="solid"` (or dropping the optional peer) ships the fill on Android. That is an honest platform look, not a failure.
-   **VisionCamera version churn.** A major rewrite could rename everything; the adapter keeps that to one file. Weekly typecheck against the newest release, like `menu-weekly.yml`.
-   **Testing on this Mac.** Lens switching, real exposure and Instruments need a physical iPhone. The simulator only gets a virtual camera through SimCam, and the emulator a virtual scene. Native builds are heavy, so one at a time, with one simulator, per the machine limits.
-   **Recordings.** `record.sh` drives Expo Go. The camera's recordings use the demo engine there; real-camera footage needs the dev-build recording path the menu also deferred.
-   **"Looks like Apple's" is a judgement call.** Layout, gestures and motion are copied. Apple's icons and wordmarks are not. Android gets its own glyphs.

## Deferred

| Item                                                                    | Trigger                                            |
| ----------------------------------------------------------------------- | -------------------------------------------------- |
| Volume buttons and Camera Control capture (`AVCaptureEventInteraction`) | When an app asks; needs a small native module      |
| Slo-mo / time-lapse modes                                               | Spike A shows high-fps formats on target phones    |
| Burst (slide shutter left)                                              | When asked                                         |
| `expo-camera` engine                                                    | Someone needs real capture in Expo Go              |
| Exported parts (`TopBar`, …)                                            | A second app rearranges the screen                 |
| QR / document scanning UI                                               | When asked; VisionCamera's code scanner underneath |
| Landscape / iPad layout                                                 | When asked                                         |
