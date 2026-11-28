# Composer Dock: hold + for recent photos, and an attachment tray

-   **Status:** Approved by the owner 2026-11-28 ("go all out please finish all phases"), without a Goldfish review. Being built.
-   **Date:** 2026-11-28
-   **Related:** [composer-dock-split.md](composer-dock-split.md) (the file layout this extends), [camera.md](camera.md) (the camera card that later plugs into the same tray)
-   **References:**
    -   Steve Ruiz, 2026: the Claude iOS app. Long-press + opens a strip of recent photos. https://x.com/steveruizok/status/2126405256124981317
    -   Nathan Schroeder, 2026: a ChatGPT-style attachment menu whose Camera row opens a camera card above the keyboard. The shot lands in the composer's tray. https://x.com/nater02/status/2094402454389391548

## What the reference does

Frame by frame (Steve's clip):

1.  The composer is the resting pill: + · "Ask Claude" · mic · voice.
2.  **Hold +.** The composer and tabs blur and dim. A capsule strip of recent photos appears just above the composer, the composer's width. A small "Photos" badge sits at its top-left corner.
3.  **Slide the held finger** along the strip. The badge's icon changes to a hand, and the strip scrolls under the finger, so photos past the edge come into view.
4.  **Lift on a photo.** The strip goes away and the composer opens into its card. The photo sits as a rounded thumbnail at the top-left with an × and an upload spinner, above "Ask Claude", the + and the model chip.
5.  Tapping the field brings the keyboard. The card, with its thumbnail, rides on top of it.

Nate's clip adds the third step on the same path. The + menu's Camera row opens a camera card above the keyboard. Each shot shrinks into the composer's tray, and the tray holds several shots side by side.

## Problem

Composer Dock has an attachment menu, but nothing that shows what was attached. A chat app built on it has to draw its own tray, which means changing the composer's layout from outside a design that keeps its own layout. It also has no quick path for the most common attachment, a recent photo: three taps (+ → Photos → the system picker) for what the reference does in one hold.

## Decision

### 1. Hold + for a recents strip (`recents` prop)

```ts
interface ComposerDockRecents {
  /** The photos to show, newest first. The design never reads the photo library itself. */
  items: readonly { key: string; source: ImageSourcePropType; accessibilityLabel?: string }[];
  /** The badge's text. Default 'Photos'. */
  label?: string;
  /** Runs with the photo lifted on. */
  onChoose: (item: { key: string; source: ImageSourcePropType }) => void;
}
```

-   **Hold +** (`LONG_PRESS_MS`, 500 ms, the same as the tab hold menus, anywhere in the button's touch target) opens the strip. A hold that drifts too far for the slide gesture still opens it, with no finger to slide. A tap still opens the attachment menu. A hold with no `recents` does nothing new.
-   **The strip:** a capsule the composer's width, `COMPOSER_GAP` above it, of square thumbnails with no gaps. It grows out of the + with the hold menus' grow-and-blur, and the blur behind it is the existing `Popover` blur.
-   **Slide to choose** reuses the hold menus' pointer (`Pointer` in `composer-dock-menu.tsx`):
    -   the thumbnail under the finger lifts slightly, with a selection haptic each time it changes;
    -   near either end, the strip scrolls toward the finger, faster the closer it gets (an edge auto-scroll on the UI thread);
    -   lifting on a photo calls `onChoose`, then the strip closes;
    -   lifting outside the strip, or moving more than 44 pt below it, cancels. A photo is only picked while the finger is over the strip (the 44 pt of slack below it holds a finger that has been on the strip, so a thumb resting on the + is not over photo 0). A cancelled touch (a system alert, the app going away) closes the strip without choosing;
    -   lifting without moving leaves the strip open, so a second tap can choose (as the hold menus do).
-   **Where the photos come from is the app's job.** The design takes image sources (a `require()` or `{ uri }`). The demo uses bundled images. A real app reads `expo-media-library` (`getAssetsAsync({ first: 24, sortBy: 'creationTime' })`). This keeps `expo-media-library` and its permission prompt out of the design's dependencies. It also sidesteps Expo Go on Android, which can't get full photo-library access.
-   **Screen readers** don't get the hold. With VoiceOver or TalkBack on, the attachment menu gains a "Recent photos" row that opens the same strip, which can be swiped through and double-tapped. The strip's role is `list`.

### 2. An attachment tray in the composer (`tray` prop)

```ts
interface ComposerDockTrayItem {
  key: string;
  /** An image to show. A file without a preview shows `icon` and `name` instead. */
  source?: ImageSourcePropType;
  icon?: ComposerDockIcon;
  name?: string;
  /** 0 to 1 while uploading, then leave out. Draws a ring over the thumbnail. */
  progress?: number;
  /** Shows a retry glyph instead of the ring. */
  failed?: boolean;
}
// props
tray?: readonly ComposerDockTrayItem[];
onRemoveTrayItem?: (key: string) => void;
onTrayItemPress?: (key: string) => void; // retry, or open a preview
```

-   A non-empty tray opens the composer into its card, as focusing the field does, and keeps it open while the field is blurred. The thumbnails sit in a row at the card's top. The row scrolls sideways once it is wider than the card.
-   **Each thumbnail:** 56 pt, a 12 pt continuous corner, and an × in a small glass (or solid) circle at its top-right.
    -   A new item scales in from 0.9 with a fade.
    -   A removed item collapses its width, so the others slide over.
    -   With reduce motion, both happen instantly.
-   **Send** is disabled while any item has `progress` below 1 or is `failed`. The `onSend` signature stays `(text: string) => void`. The app owns the tray's items, so it already knows what to send with the text. `onSend` can receive `''` when the tray has items and the field is empty, so an app must not treat an empty string as nothing to send. The dock does not clear the tray: the app removes the items it sent.
-   The tray is not the same as the existing `attachments` prop (the + menu's rows). The names stay apart, so 0.2 code keeps compiling.

### 3. Camera, later

The camera card from [camera.md](camera.md) (Phase 6) docks above the composer and adds its shots to `tray`. Composer Dock never imports the camera package. The demo wires the + menu's Camera row to the card, as it would wire any app's own screen. To grow the card from the composer, the dock has one small optional prop, `onComposerLayout(frame)`, called with the composer's window frame when the + menu opens.

### Files

The split's 400-line limit holds, so the new parts get their own files in the same registry item:

| File                                                                                        | Change                                                                                                           |
| ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `registry/designs/composer-dock/composer-dock-recents.tsx`                                  | New. The strip: layout, edge auto-scroll, the thumbnail under the finger, the badge.                             |
| `registry/designs/composer-dock/composer-dock-tray.tsx`                                     | New. The tray row, a thumbnail with its ×, the progress ring and the failed state.                               |
| `registry/designs/composer-dock/composer-dock-composer.tsx`                                 | Hold gesture on +, the card opening when the tray isn't empty, the tray row slot, Send disabled while uploading. |
| `registry/designs/composer-dock/composer-dock.tsx`                                          | New props, the strip's open state, measuring + as the strip's origin. Re-exports the new types.                  |
| `registry/designs/composer-dock/composer-dock-menu.tsx`                                     | Export `Pointer` hit-testing for a horizontal list, so the strip shares it.                                      |
| `registry/designs/composer-dock/composer-dock-theme.tsx`                                    | Types, tray and strip sizes, two colour slots (`trayRing`, `stripBadge`).                                        |
| `registry/designs/composer-dock/composer-dock-icons.tsx`                                    | Photos, hand, ×, retry glyphs.                                                                                   |
| `registry/registry.json`                                                                    | Two new files in the `composer-dock` item. Version 0.3.0. No new dependencies.                                   |
| `apps/example/src/scenes/…` (Composer Dock's scene)                                         | Bundled sample photos, a fake upload that ticks `progress`.                                                      |
| `apps/example/src/demo-actions.ts`                                                          | Steps for a hold-and-slide on +, choosing the third photo, and removing it.                                      |
| `assets/readme/composer-dock.gif`, `apps/site/public/videos/…`, the OG image, the bar loops | Re-recorded, as AGENTS.md requires for a design whose look changes.                                              |
| `docs/designs/bottom-components.md`                                                         | Composer Dock's section points here.                                                                             |

## Alternatives

-   **Read the photo library inside the design.** Rejected. It adds `expo-media-library` and its permission prompt to every install, including apps that never show the strip. It also fails in Expo Go on Android.
-   **Open the strip in a React Native `Modal`.** Rejected for the same reason the split doc gives: a `Modal` cancels the finger still down from the long press, so slide-to-choose breaks.
-   **Put the tray outside the composer** (a separate row above the dock). Rejected. The reference keeps thumbnails inside the card, so they ride the keyboard with it, and a separate row would need its own keyboard handling.

## Verification

-   `bun run check`. Each file stays at or under 400 lines.
-   On the iOS simulator: hold + then slide (auto-scroll at both ends); lift to choose; lift outside to cancel; tap + for the menu; tray add, remove and progress; Send blocked while uploading; the keyboard with a full tray; reduce motion; VoiceOver's "Recent photos" row.
-   Android emulator: the same, on solid material.
