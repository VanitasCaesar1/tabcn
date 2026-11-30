# react-native-tabcn-glass-icons

910 frosted glass icons for React Native and the web. Each one is a dark base shape under a translucent glass layer with a blurred edge and a bright rim, drawn as SVG.

Browse them, and copy any icon's import or SVG, at https://vanitascaesar1.github.io/tabcn/components/glass-icons/.

## Install

```sh
bunx expo install react-native-tabcn-glass-icons react-native-svg
```

## Use

```tsx
import { Search } from 'react-native-tabcn-glass-icons';

<Search size={24} accessibilityLabel="Search" />
<Search size={32} blur={false} />
<Search size={24} tint="#0a7d5a" />
```

| Entry                                          | Renders                                                          |
| ---------------------------------------------- | ---------------------------------------------------------------- |
| `react-native-tabcn-glass-icons`               | `react-native-svg` on iOS and Android; a DOM `<svg>` on Expo web |
| `react-native-tabcn-glass-icons/<id>`          | one icon, so Metro bundles only what you import                  |
| `react-native-tabcn-glass-icons/web`           | DOM `<svg>` components for Next.js and other React DOM apps      |
| `react-native-tabcn-glass-icons/web/<id>`      | one DOM icon                                                     |
| `react-native-tabcn-glass-icons/manifest.json` | every icon's `id`, `componentName`, `name` and `category`        |

Component names are the icon id in PascalCase (`cloud-sun` is `CloudSun`). Names that would shadow a JavaScript or browser global get an `Icon` suffix: `ClipboardIcon`, `FileIcon`, `GamepadIcon`, `HistoryIcon`, `ImageIcon`, `InfinityIcon`, `KeyboardIcon`, `OptionIcon`.

## Props

| Prop                           | Default |                                                                                                   |
| ------------------------------ | ------- | ------------------------------------------------------------------------------------------------- |
| `size`                         | `24`    | Width and height                                                                                  |
| `blur`                         | `true`  | Draws the frosted blur. Turn it off in long lists on low-end Android                              |
| `glassOpacity`                 | `1`     | Scales the glass layer's opacity, `0` to `1`                                                      |
| `tint`                         |         | Re-colours the dark base from a hex colour (`#rgb` or `#rrggbb`). The glass and rim stay as drawn |
| `title` / `accessibilityLabel` |         | Names the icon for screen readers. Without one, the icon is decorative and hidden from them       |

Other props pass through to `Svg` (React Native) or `<svg>` (web). The icons are drawn in fixed colours, so there is no `color` prop. To match a brand colour, pass `tint`: the dark base shapes are re-coloured as lighter and darker shades of it, while the frosted glass, the bright rim and the highlights keep their own colours. Without `tint`, an icon renders exactly as drawn.

They read best on light and mid-grey surfaces. On near-black, the dark base fades into the background; put dark-mode icons on a raised tile.

## Adding or changing icons

Icons are declarative specs in `src/specs/<id>.ts`. Everything else in `src/` that names an icon (`native/`, `web/`, both barrels, `manifest.json`) and the site's loaders are generated from them:

```sh
bun run --cwd packages/glass-icons generate && bun run format
```

## License

- The icon artwork (`src/specs/` and everything generated from it) is [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), in `ICONS-LICENSE`. Use the icons in any app or site, free or paid. Credit "tabcn glass icons" where you credit other assets (an app's acknowledgements screen is enough), and share icons you change under the same license.
- The runtime code is MIT, in `LICENSE`.

The glass treatment takes after the glass style of [Jiggicons](https://jiggicons.com). No Jiggicons artwork is included; their terms don't allow it in a public package.
