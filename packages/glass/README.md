# react-native-tabcn-glass

[PanelUI](https://panelui.dev)'s `Button`, `Switch`, `ToggleButton`, `Slider`, segmented `Tabs`, `Dialog`, `SearchBar`, `Select`, `Popover`, `NumberInput` and `BottomSheet` in Liquid Glass, looking and moving as close to iOS as Android allows.

| Where                                  | What draws it                                                                                                                                                                                           |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **iOS 26** with `@expo/ui`             | Apple's own: SwiftUI's glass button and toggle button, Apple's toggle, slider and segmented control.                                                                                                    |
| **Android 13+** in a development build | This package's native glass, measured against recordings of Apple's controls: the same sizes and colours, a capsule that swells under the finger, a switch thumb that turns into a lens over its track. |
| **Everywhere else**                    | PanelUI's own `Button` and `Switch`, unchanged: the web, Android 12 and below, low-memory phones, and any device where the glass fails.                                                                 |

> **Status:** 0.1.0 on npm. Checked on the iOS 26.5 simulator and the Android 16 emulator; not yet on a real Android phone. The design is in [`docs/designs/glass-controls.md`](../../docs/designs/glass-controls.md).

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

<ToggleButtonGroup glass selectionMode="multiple" value={marks} onValueChange={setMarks}>
  <ToggleButton id="bold">Bold</ToggleButton>
  <ToggleButton id="italic">Italic</ToggleButton>
</ToggleButtonGroup>

<Slider glass label="Brightness" min={0} max={100} value={level} onValueChange={setLevel} />

<Tabs glass variant="segmented" value={view} onValueChange={setView} defaultValue="map">
  <Tabs.List>
    <Tabs.Trigger value="map">Map</Tabs.Trigger>
    <Tabs.Trigger value="transit">Transit</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="map">…</Tabs.Content>
  <Tabs.Content value="transit">…</Tabs.Content>
</Tabs>

<Select glass value={seating} onValueChange={setSeating}>
  <Select.Group label="Inside">
    <Select.Item value="indoor" label="Dining room" />
    <Select.Item value="bar" label="At the bar" />
  </Select.Group>
</Select>

<Popover glass>
  <Popover.Trigger>
    <Button glass variant="secondary" size="sm">Today</Button>
  </Popover.Trigger>
  <Popover.Content placement="bottom" align="end" width={264}>
    <Popover.Title>Open until 23:00</Popover.Title>
    <Popover.Description>Kitchen closes at 22:00.</Popover.Description>
  </Popover.Content>
</Popover>

<NumberInput glass label="Guests" min={1} max={12} value={guests} onValueChange={setGuests} />

<BottomSheet glass snapPoints={['half', 'full']}>
  <BottomSheet.Trigger>
    <Button glass variant="secondary" size="sm">View</Button>
  </BottomSheet.Trigger>
  <BottomSheet.Content>
    <BottomSheet.Header title="Today's menu" />
    <BottomSheet.Body>{dishes}</BottomSheet.Body>
  </BottomSheet.Content>
</BottomSheet>
```

Without `glass` they are PanelUI's controls, prop for prop. On Android the switch, the slider and the segmented control share iOS 26's lens: the white thumb or pill turns into clear glass that magnifies what's under it while you drag.

### What glass changes

Glass follows Apple's controls, so it takes their limits on every platform:

- **Button:** a text label, or an icon with `size="icon"`. It sizes itself to the label. `className`, `fullWidth`, `loading`, `startContent` and `endContent` don't apply (a development warning names the ones you passed). `primary` and `destructive` get the tinted glass in iOS's system blue and red, not your theme's colours.
- **Switch:** iOS's size and green. `size` and `className` don't apply. `label` names it to VoiceOver and TalkBack; it isn't drawn.
- **ToggleButton:** a text label, or an icon with `iconOnly` (give it `systemImage` for iOS). Selected buttons get the tinted glass. A glass `ToggleButtonGroup` keeps PanelUI's selection rules.
- **Slider:** one thumb (a `range` uses PanelUI's slider). PanelUI's header (`showValue`, a drawn `label`) and class props don't apply; `label` names it to assistive technology.
- **Dialog:** `glass` on `Dialog.Content` draws iOS 26's alert, measured from Apple's: a 320-point glass panel, a light dim, and `Dialog.Actions` holding `Dialog.Action` buttons (grey capsules, red text for `destructive`). The open state and trigger are PanelUI's.
- **SearchBar:** `glass` puts the field in a glass capsule. It draws the field alone: a results `panel` and the text `cancel` button aren't drawn.
- **Glass:** PanelUI's `Glass` primitive with real glass on Android too, for your own floating surfaces.
- **Select:** iOS 26's pop-up button: a glass capsule with the chosen option and ⌃⌄ that opens Apple's menu (the engine's glass menu on Android), the chosen option checked, `Select.Group` labels as headings. Write the `Select.Item`s out; `searchable` keeps PanelUI's select, and the sheet, overlay and class props don't apply.
- **Popover:** Apple's popover on iOS 26 (give `Popover.Content` a `width`), the engine's glass with iOS's arrow on Android. The arrow is always drawn, as on iOS; `Popover.Arrow` adds nothing. `presentation="bottom-sheet"` stays PanelUI's.
- **NumberInput:** Apple's stepper in a settings row: `label` leading, the value and − | + trailing. Holding a half repeats, as iOS's does. There's no text field: `editable`, `placeholder`, `variant` and `size` don't apply.
- **BottomSheet:** Apple's sheet on iOS 26, its content filling the sheet at each height; on Android a glass sheet laid out as iOS's: it floats 8 points in at partial heights and docks, opaque, at full height, with iOS's dim, grabber and spring. Install [TrueSheet](https://sheet.lodev09.com) (`@lodev09/react-native-true-sheet`, optional) to get real detents on both platforms: every `snapPoints` entry becomes one, dragged natively, with nested scrolling in `BottomSheet.Body`. Without it, Android draws one height per sheet. A close button only with `showClose`; `blur` and `className` don't apply.
- **Tabs:** only with `variant="segmented"`. The control replaces `Tabs.List` and the selected `Tabs.Content` shows below it; triggers need text labels, and swiping between panels and `keepMounted` don't apply.

## Credits

The Android glass engine is a fork of [rit3zh/expo-glass-custom-menu](https://github.com/rit3zh/expo-glass-custom-menu) (MIT). The API and the fallbacks are PanelUI's; iOS draws with [@expo/ui](https://docs.expo.dev/versions/latest/sdk/ui/). See [NOTICE](NOTICE).
