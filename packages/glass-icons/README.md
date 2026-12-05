# react-native-tabcn-glass-icons

922 frosted glass icons for React Native and the web. Each one is a dark base shape under a translucent glass layer with a blurred edge and a bright rim, drawn as SVG.

Browse them, and copy any icon's import or SVG, at https://vanitascaesar1.github.io/tabcn/components/glass-icons/.

## Install

In Expo or React Native (requires `react-native-svg`):

```sh
bunx expo install react-native-tabcn-glass-icons react-native-svg
```

In a React DOM / web app (`react-native` and `react-native-svg` are optional peers):

```sh
npm i react-native-tabcn-glass-icons react react-dom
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

| Prop                           | Default |                                                                                                          |
| ------------------------------ | ------- | -------------------------------------------------------------------------------------------------------- |
| `size`                         | `24`    | Width and height                                                                                         |
| `blur`                         | `true`  | Draws the frosted blur. Turn it off in long lists on low-end Android                                     |
| `glassOpacity`                 | `1`     | Scales the glass layer's opacity, `0` to `1`                                                             |
| `tint`                         |         | Re-colours the dark base from a hex colour (`#rgb` or `#rrggbb`). The glass and rim stay as drawn        |
| `colors`                       |         | Role-based colour overrides (`GlassIconColors`): `base`, `glass`, `rim`, `mark`, `markLight`, `markEdge` |
| `title` / `accessibilityLabel` |         | Names the icon for screen readers. Without one, the icon is decorative and hidden from them              |

Other props pass through to `Svg` (React Native) or `<svg>` (web). There is no single `color` prop: to match a brand colour, pass `tint` (which re-colours the dark base shapes while leaving the frosted glass, bright rim and highlights untouched) or `colors` (to re-colour by gradient role). Without `tint` or `colors`, an icon renders exactly as drawn.

They read best on light and mid-grey surfaces. On near-black, the dark base fades into the background unless you place dark-mode icons on a raised tile or pass `colors={nightColors}`.

## Role colours and presets

Each gradient in a package spec carries a `role`:

- `base`: the base shape behind the glass, and marks sitting on the ground outside it (takes `[first, last]`)
- `glass`: the frosted glass layer (`[first, last]`)
- `rim`: the bright highlight edge (a single colour applied to every stop, preserving stop opacities)
- `mark`: a dark mark sitting on the glass (`[first, last]`)
- `markLight`: a light mark sitting on the base (`[first, last]`)
- `markEdge`: a dark mark that crosses the glass edge, such as a badge or slash (`[first, last]`)

Any role omitted from `colors` falls back to `tint` / the drawn spec colours, so `tint` and partial `colors` can be combined.

Two frozen presets are exported from both `.` and `./web`:

```tsx
import { KeyRound, nightColors, paperColors } from 'react-native-tabcn-glass-icons/web';

<KeyRound colors={nightColors} />
<KeyRound colors={paperColors} />
```

Both presets are measured against WCAG 2.x 3:1 graphical contrast (with glass measured at 0.62 opacity blended over its base stop):

- `nightColors` (for `#070b24` and `#10163a` grounds): `base` (3.82–11.19), `glass` (8.43–14.89), `mark` on glass (9.33–13.70), `markLight` on base (4.23–8.35), `markLight` on `markEdge` (3.15), `markEdge` on grounds (3.82–4.23) and `markEdge` on top glass (3.52) all exceed 3:1. Known shortfall: `markEdge` against the lower cream glass is 2.21:1.
- `paperColors` (for `#f8f6f1` and `#fffdf7` grounds): `base` (7.21–7.66), lower `glass` (4.79–5.08), `mark` on glass (3.75–7.62), `markLight` on base (6.48–7.66), `markLight` on `markEdge` (7.66), `markEdge` on grounds (7.21–7.66) and `markEdge` on glass (3.32–3.45) all exceed 3:1. Known shortfall: the upper frost highlight is 2.17–2.30:1 against the paper grounds; the outline comes from the base and lower glass.

### CSS-variable theming (web only)

On the web (`./web`, `./web/<id>`, or Expo web), `colors` accepts any CSS colour, including `var(--...)` custom properties. Stops overridden by `colors` render with `style="stop-color: ..."`, so CSS theme switches recolour icons without re-rendering JavaScript:

```tsx
import type { GlassIconColors } from 'react-native-tabcn-glass-icons/web';
import { KeyRound } from 'react-native-tabcn-glass-icons/web/key-round';

// Define once at module level so React.memo isn't defeated on re-renders.
const themeColors: GlassIconColors = {
  base: ['var(--icon-base-start)', 'var(--icon-base-end)'],
  glass: ['var(--icon-glass-start)', 'var(--icon-glass-end)'],
  rim: 'var(--icon-rim)',
  mark: ['var(--icon-mark-start)', 'var(--icon-mark-end)'],
};

<KeyRound colors={themeColors} />;
```

Define `colors` objects once at module level rather than inline in JSX so components stay memoized. CSS variables are web-only; on React Native, pass colours that `react-native-svg` supports (hex, `rgb()`, named colours, or the exported presets).

## Adding or changing icons

Icons are declarative specs in `src/specs/<id>.ts`. Everything else in `src/` that names an icon (`native/`, `web/`, both barrels, `manifest.json`) and the site's loaders are generated from them:

```sh
bun run --cwd packages/glass-icons generate && bun run format
```

## License

- The icon artwork (`src/specs/` and everything generated from it) is [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), in `ICONS-LICENSE`. Use the icons in any app or site, free or paid. Credit "tabcn glass icons" where you credit other assets (an app's acknowledgements screen is enough), and share icons you change under the same license.
- The runtime code is MIT, in `LICENSE`.

The glass treatment takes after the glass style of [Jiggicons](https://jiggicons.com). No Jiggicons artwork is included; their terms don't allow it in a public package.
