# react-native-tabcn-menu

One menu, written with [PanelUI](https://panelui.dev)'s parts, drawn three ways:

| Renderer   | Where                                                                                                                                                                                                                                        |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **System** | iOS: Apple's own menu through `@expo/ui` (Liquid Glass on iOS 26).                                                                                                                                                                           |
| **Glass**  | Android 13+: a Liquid Glass menu that grows out of its trigger, stretches toward your finger, and lets you drag across rows and lift to choose. A fork of [rit3zh/expo-glass-custom-menu](https://github.com/rit3zh/expo-glass-custom-menu). |
| **Panel**  | Everywhere else: PanelUI's own menu, unchanged. That covers older Android, low-memory phones, web, and any device where the glass fails.                                                                                                     |

> **Status:** 0.1.0 on npm. Checked on the iOS simulator, the Android 16 emulator and the web; not yet on a real Android phone. Results are in the design doc's "Device results". The design is in [`docs/designs/menu.md`](../../docs/designs/menu.md).

**[See it on the site →](https://vanitascaesar1.github.io/tabcn/components/menu/)** A recording on an iPhone and the demo running live in the page. The demo's source is [`apps/example/src/menu-demo.tsx`](../../apps/example/src/menu-demo.tsx).

## Install

The package needs:

- `panelui-native` ~1.4, set up as PanelUI's docs describe (Uniwind theme and `PanelUIProvider`);
- `@expo/ui` for the iOS menu. It is optional: without it, iOS uses PanelUI's menu.

```sh
bunx expo install @expo/ui
```

On Android 13+ the glass menu needs a development or release build. Its native module comes from [`react-native-tabcn-glass`](../glass/), which installs with the menu and autolinks; there is no config plugin. Where it isn't linked, Android shows PanelUI's menu.

## Use

It's PanelUI's API. A tree written for PanelUI works after changing the import.

```tsx
import { Menu } from 'react-native-tabcn-menu';

<Menu>
  <Menu.Trigger>
    <Button variant="outline">Options</Button>
  </Menu.Trigger>
  <Menu.Content>
    <Menu.Label>Edit</Menu.Label>
    <Menu.Item icon={<PencilIcon size={16} />} systemImage="pencil" onSelect={rename}>
      Rename
    </Menu.Item>
    <Menu.CheckboxItem checked={pinned} onCheckedChange={setPinned} systemImage="pin">
      Pinned
    </Menu.CheckboxItem>
    <Menu.Separator />
    <Menu.Item variant="destructive" systemImage="trash" onSelect={remove}>
      Delete
    </Menu.Item>
  </Menu.Content>
</Menu>;
```

This package adds three props:

- **`systemImage`** on rows: the SF Symbol Apple's menu shows. The system renderer can't draw a React `icon`.
- **`glass`** on `Menu.Content`: options for the glass menu, `{ trigger, morphOrigin, blur, tintColor, tintOpacity, triggerTintColor, triggerTintOpacity, jelly, speed }`.
- **`renderer`** on `Menu` and `ContextMenu`: `'auto'` (default), `'system'`, `'glass'` or `'panel'`.

`MenuConfigProvider renderer="panel"` turns the native menus off app-wide, for example from remote config. `useMenuRenderer()` tells you which renderer a menu here would use, and why.

`ContextMenu` works the same way. iOS uses Apple's context menu, including `ContextMenu.Preview`. Android 13+ opens the glass menu from the finger on a long press, with the content left in place (no lifted preview yet). Everywhere else uses PanelUI's.

`Fab` is PanelUI's floating action button. With `glass`, a `Fab.Group` opens Apple's menu on iOS and, on Android 13+, morphs from a clear glass button into the glass menu; each `Fab.Action` is a row.

```tsx
import { Fab } from 'react-native-tabcn-menu';

<Fab.Group glass icon={<PlusIcon size={24} />} accessibilityLabel="New">
  <Fab.Action
    icon={<FolderIcon size={18} />}
    systemImage="folder.badge.plus"
    label="New folder"
    onPress={newFolder}
  />
  <Fab.Action
    icon={<UploadIcon size={18} />}
    systemImage="square.and.arrow.up"
    label="Upload"
    onPress={upload}
  />
</Fab.Group>;
```

## What each renderer draws

|                                                        | System (iOS)                                  | Glass (Android 13+)        | Panel |
| ------------------------------------------------------ | --------------------------------------------- | -------------------------- | ----- |
| Item, description, destructive, disabled               | ✓                                             | ✓                          | ✓     |
| `icon`                                                 | `systemImage` only                            | ✓ (tinted to the row)      | ✓     |
| `closeOnSelect={false}`                                | iOS 16.4+                                     | ✓                          | ✓     |
| CheckboxItem, RadioGroup / RadioItem, Label, Separator | ✓                                             | ✓                          | ✓     |
| Sub / SubTrigger / SubContent                          | ✓ (opens the iOS way)                         | uses Panel                 | ✓     |
| `shortcut`, `trailing`, `Menu.Background`              | ignored                                       | ignored                    | ✓     |
| `onPress` on a row                                     | not called; use `onSelect`                    | not called; use `onSelect` | ✓     |
| `open` / `defaultOpen`                                 | ignored (SwiftUI can't open a menu from code) | ✓                          | ✓     |
| `onOpenChange`                                         | not fired (warning)                           | ✓                          | ✓     |
| ContextMenu                                            | ✓                                             | uses Panel                 | ✓     |

In development, each ignored feature is reported once.

Some menus always use PanelUI's renderer:

- a menu whose row label isn't plain text;
- a menu containing a component that wraps a part (for example your own `DeleteRow` that returns a `Menu.Item`).

Use the parts directly to get the native menus.

## Before the first publish: device checklist

Results so far are under "Device results" in `docs/designs/menu.md`; note new ones there.

- [ ] **iOS 26, 18 and 16.4:**
  - rows, subtitles from `description`, a `Section` from `Menu.Label`;
  - a checkbox that stays open, radio rows, a nested submenu, a destructive row;
- [ ] **iOS:**
  - the trigger keeps its own look and size inside SwiftUI's label slot;
  - a disabled trigger;
  - `ContextMenu` with and without `Preview`, and a short press on its trigger.
- [ ] **Android 13+ (a Pixel, a Samsung, a low-end Mali or MediaTek phone):**
  - the glass opens from the trigger, drag-to-scrub with ticks, lift to choose;
  - a checkbox that stays open updates in place;
  - Back and a tap outside close it;
  - TalkBack reads every row.
- [ ] **Android:** frame time while open, and no cost while closed, on a mid-range API 33 phone with a scrolling list behind the menu.
- [ ] **Android 12 and a low-RAM device:** PanelUI's menu.
- [ ] **Android without the native module:** PanelUI's menu, no warnings about a missing view.
- [ ] **Light app theme on a phone set to dark (and the reverse):** glass and rows follow the app.

## Credits

See [NOTICE](NOTICE). The Android glass is rit3zh's work, forked under MIT. The API is PanelUI's (MIT). The iOS mapping follows Expo's `@expo/ui` `MenuView` (MIT).
