# react-native-tabcn-location-share

A chat composer's location flow, for React Native and the web from one package:

1. **+** grows an attach menu (Photos & videos, Files, Location) out of itself.
2. **Location**: the menu grows into a card and the Location icon grows into the map. It finds you: light runs along the streets of a drawn map while the accuracy narrows from ±1,200 m to ±12 m, and the title changes from "Finding you" to the place name.
3. **Request** attaches a request for the other person's location. **Share** offers For one hour, Until tonight, Until I stop, or **Custom**: the map shrinks into the card's icon and a ruler you drag to pick when sharing stops ("4:00 AM · Thursday · For 2 d 14 hr 30 min"), with digits that blur as they change.
4. The map lands in the composer as the attachment and the composer grows around it. It waits for a comment, then lifts into the chat as a bubble ("Live location · Until Thursday 4:00 AM · Stop").
5. While you share, the **+** carries a blue dot and the attach menu leads with a "Sharing live · Stop" row.

> **Status:** 0.1.0, not yet on npm. The web build is checked in WebKit and the React Native build on an iOS simulator, both in light and dark and compared frame by frame with the reference. Not yet tried on Android or a real iPhone. The design is in [`docs/designs/location-share.md`](../../docs/designs/location-share.md).

**[Try it on the site →](https://vanitascaesar1.github.io/tabcn/components/location-share/)**. The native demo is [`apps/example/src/location-share-demo.tsx`](../../apps/example/src/location-share-demo.tsx).

## Install

React Native (Expo):

```sh
npx expo install react-native-tabcn-location-share react-native-reanimated react-native-gesture-handler react-native-svg expo-haptics
```

Web (React 19):

```sh
npm install react-native-tabcn-location-share motion
```

## Use

```tsx
// React Native
import { LocationBubble, LocationShareComposer } from 'react-native-tabcn-location-share';

<LocationShareComposer
  sharing={sharing} // { end: Date | null } while live, else null
  onStopSharing={stop}
  onSend={({ text, attachment, from }) => {
    // Render <LocationBubble attachment={attachment} from={from} /> in the thread:
    // `from` makes it fly there from the composer.
  }}
/>;
```

```tsx
// Web
import { LocationBubble, LocationShareComposer } from 'react-native-tabcn-location-share/web';

<LocationShareComposer
  onSend={({ attachment, from }) => {
    // Render <LocationBubble attachment={attachment} from={from} />: it flies there from the
    // composer, as on a phone.
  }}
/>;
```

React Native needs a `GestureHandlerRootView` around the app.

### Real locations

`locate(report, signal)` finds the person. Call `report(metres)` as the accuracy narrows, resolve with `{ place, accuracy }`, and stop when `signal.aborted` turns true (the card closed, or the person moved on with Request). If it rejects, the card says "Location unavailable", Share stays off and Request still works. By default it simulates a fix on Prospect Heights. Use `expo-location` on a phone and `navigator.geolocation` on the web. The map is drawn, not real; `renderMap` puts your own map (MapLibre, react-native-maps) in the card.

## Parts

Both entries export the same parts:

| Export                  | What it is                                                                                             |
| ----------------------- | ------------------------------------------------------------------------------------------------------ |
| `LocationShareComposer` | The composer and the whole flow.                                                                       |
| `LocationBubble`        | The chat card: a request, live location (with Stop) or ended. `from` flies it in.                      |
| `TimeRuler`             | Pick a time in quarter hours up to a week out. Drag, flick, wheel, keys and screen readers.            |
| `BlurText`              | Text whose changed characters swap with a blur. Suits prices, timers and counts.                       |
| `LocatingMap`           | The drawn map and dot, any size (it crops, so it can morph): `locating`, `found`, `live`, `requested`. |

Plus the time helpers (`describeEnd`, `untilLabel`, `presets`, `formatDuration`, `formatClock`, `quarterCeil`), `simulatedLocate`, and the `lightPalette` and `darkPalette`. Every component except `BlurText` takes a `palette` override; `BlurText` takes its colour from `style`.

## Motion and accessibility

- tabcn's motion: a critically damped spring for movement and size, 200 ms ease-out fades, and exits at about 70% of the enter time. The card grows out of the composer with a little give.
- The ruler follows the finger 1:1, carries a flick's speed and settles on a quarter hour. On a phone each quarter hour gives a haptic tick, and a fix gives a success tap.
- Reduce motion leaves out the streaks, the pulses and the blur.
- Screen readers: the ruler is adjustable (a slider on the web) and reads "8:00 PM, Tonight. For 6 hr 30 min". The finding-you header is a live region on Android and the web, and on iOS the place is announced when it is found. Hidden parts of the composer are hidden from screen readers too. On the web, focus moves into each menu and card and back to + when they close; the menus take arrow keys and Escape closes what is open. On Android, the back button does.
- Labels are in English, with 12-hour times.

## Credits

The flow follows a concept that [kshvbgde shared on X](https://x.com/kshvbgde/status/2127309170450010159). The code, the drawn map and the glyphs were written for tabcn. MIT.
