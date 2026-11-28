# react-native-tabcn-glass

[PanelUI](https://panelui.dev)'s `Button` and `Switch` in Liquid Glass, looking and moving as close to iOS as Android allows.

| Where                                  | What draws it                                                                                                                                                                                           |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **iOS 26** with `@expo/ui`             | Apple's own: SwiftUI's glass button, and Apple's toggle.                                                                                                                                                |
| **Android 13+** in a development build | This package's native glass, measured against recordings of Apple's controls: the same sizes and colours, a capsule that swells under the finger, a switch thumb that turns into a lens over its track. |
| **Everywhere else**                    | PanelUI's own `Button` and `Switch`, unchanged: the web, Android 12 and below, low-memory phones, and any device where the glass fails.                                                                 |

> **Status:** private, not on npm yet. Checked on the iOS 26.5 simulator and the Android 16 emulator; not yet on a real Android phone. The design is in [`docs/designs/glass-controls.md`](../../docs/designs/glass-controls.md).

## Install

```sh
npx expo install react-native-tabcn-glass panelui-native @expo/ui
```

The Android glass is a native module that links on its own in a development or release build; there is no config plugin. `@expo/ui` is optional: without it, iOS uses PanelUI's controls.

## Use

```tsx
import { Button, Switch } from 'react-native-tabcn-glass';

<Button glass variant="primary" onPress={book}>
  Book a table
</Button>

<Button glass variant="secondary" size="icon" accessibilityLabel="Like" onPress={like}>
  <HeartIcon size={20} />
</Button>

<Switch glass label="Wi-Fi" value={wifi} onValueChange={setWifi} />
```

Without `glass` they are PanelUI's `Button` and `Switch`, prop for prop.

### What glass changes

Glass follows Apple's controls, so it takes their limits on every platform:

- **Button:** a text label, or an icon with `size="icon"`. It sizes itself to the label. `className`, `fullWidth`, `loading`, `startContent` and `endContent` don't apply (a development warning names the ones you passed). `primary` and `destructive` get the tinted glass in iOS's system blue and red, not your theme's colours.
- **Switch:** iOS's size and green. `size` and `className` don't apply. `label` names it to VoiceOver and TalkBack; it isn't drawn.

## Credits

The Android glass engine is a fork of [rit3zh/expo-glass-custom-menu](https://github.com/rit3zh/expo-glass-custom-menu) (MIT). The API and the fallbacks are PanelUI's; iOS draws with [@expo/ui](https://docs.expo.dev/versions/latest/sdk/ui/). See [NOTICE](NOTICE).
