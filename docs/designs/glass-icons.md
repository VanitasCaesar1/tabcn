# Glass icons: 922 frosted glass icons for React Native and the web

- **Status:** Proposed 2026-11-29. Written after the first build, from the owner's decisions and an independent review on the branch `feat/glass-icons`. Not yet reviewed with EGM.
- **Package:** `react-native-tabcn-glass-icons`, in `packages/glass-icons`. 0.1.0 was published to npm by hand, as with the menu; later versions go out through changesets and `release.yml` once its trusted publisher is set up on npmjs.com.
- **Related:** [`website.md`](website.md) (the site), [`menu.md`](menu.md) (the other add-on package). `react-native-tabcn` never imports this package.

## Why

The owner wanted Jiggicons' frosted glass look for tab bars and app chrome, in React Native and on the site. A tab bar library that ships its own icon set lets every design show the same glyphs on iOS, Android and the web.

## Decision

### 1. What ships, and under which license

Jiggicons' terms (jiggicons.com/terms, updated 27 Nov 2026) allow their icons in your own apps and sites. They forbid putting them "in a public package or repository that others can install or copy them from". tabcn's repository is public, so:

- The 80 free Jiggicons icons, and 10 variants drawn on their shapes (`bell-off`, `bell-ring`, `bookmark-check`/`-minus`/`-plus`/`-x`, `eye-off`, `heart-off`, `heart-pulse`, `pin-off`), stay on the owner's Mac in the gitignored `references/jiggicons/glass-specs/`. They never enter the repository.
- The other 910 icons were drawn for tabcn. The owner chose to put the artwork under **CC BY-SA 4.0** (`ICONS-LICENSE`). The runtime code stays **MIT** (`LICENSE`), like the rest of tabcn. `package.json` says `MIT AND CC-BY-SA-4.0`.
- A test fails if any spec mentions Jiggicons. The README credits Jiggicons' style and says none of their artwork is included.

### 2. Specs are the source; everything else is generated

Each icon is a declarative `IconSpec` in `src/specs/<id>.ts`: a viewBox, defs (gradients, masks, one blur filter) and a body tree. `scripts/generate.ts` writes the rest from them: one React Native and one DOM component per icon (`src/native/`, `src/web/`), both barrels, `manifest.json`, and the site's lazy loaders (`apps/site/src/lib/glass-icon-loaders.ts`). Generated files say so in their first line.

### 3. Public API

| Entry             | What it is                                                                                               |
| ----------------- | -------------------------------------------------------------------------------------------------------- |
| `.`               | React Native components (`react-native-svg`); on Expo web, `runtime.web.tsx` renders DOM `<svg>` instead |
| `./<id>`          | One React Native icon, because Metro does not tree-shake barrels                                         |
| `./web`           | DOM components for React DOM apps                                                                        |
| `./web/<id>`      | One DOM icon                                                                                             |
| `./manifest.json` | `count` and `icons[]`: `id`, `componentName`, `name`, `category`                                         |

Plus `createGlassIcon` / `createGlassIconWeb`, the `nightColors` and `paperColors` presets, and the spec types (`./web` exports only `spec-types.ts` and omits the React Native `GlassIconNativeProps`, `GlassIconProps` and `GlassIconComponent` types so DOM-only installs work without `react-native-svg`; see [`lullaby-icons.md`](lullaby-icons.md)), so an app can render specs of its own, such as the local Jiggicons ones.

Props: `size`, `blur`, `glassOpacity` (scales the glass gradients' stop opacity, clamped to 0..1), `tint`, `colors` (`GlassIconColors`, re-colouring gradients by `role` — `base`, `glass`, `rim`, `mark`, `markLight`, `markEdge` — with CSS variable support on the web), `title` / `accessibilityLabel`. Everything else passes through. There is no `color` prop: the icons use fixed or role-mapped colours, so the type rejects it.

`tint` (added after 0.1.0, for apps that want icons in their brand colour instead of near-black) takes a hex colour and re-colours only the dark base gradients. `tintStop` in `shared.ts` maps each base grey to the tint mixed toward white or black by a fixed amount (`#5b5b5e` +0.18, `#161617` −0.42, `#6c6c72` +0.32, `#2d2d32` −0.18, and the three single greys `#7e7e84`, `#7c7c82`, `#78787e` +0.4/+0.4/+0.38), so the base keeps its light-to-dark depth. The glass (`#e3e3e5`/`#bbbbc0`), the rim (`#fff`) and the light pair (`#fbfbfc`/`#d9d9de`) are never changed, nor is any other stop. Without `tint`, or with a value that isn't `#rgb`/`#rrggbb`, the output is the same as before.

Component names are the id in PascalCase. Eight that would shadow a JavaScript or browser global get an `Icon` suffix (`ImageIcon`, `FileIcon`, `InfinityIcon`…); the list lives in the generator.

### 4. Accessibility

- With a label: React Native gets `accessible`, `accessibilityRole="image"` and the label; the web gets `role="img"` and a `<title>`.
- Without one, the icon is decorative: hidden from VoiceOver and TalkBack (`accessibilityElementsHidden`, `importantForAccessibility="no-hide-descendants"`) and `aria-hidden` with no `<title>` on the web, so no hover tooltip.

### 5. Expo web

On Expo web, Metro picks `runtime.web.tsx` for the main entry, so React Native props map onto a DOM `<svg>`. `style` (arrays flattened), `testID` (as `data-testid`), `nativeID`, `pointerEvents`, `onPress` (as `onClick`) and `aria-*` props carry over. Native-only props are dropped.

### 6. The site

- `/components/glass-icons/` is a Components docs page with an explorer. Each icon is its own chunk, loaded when its tile scrolls into view, so the page starts with the manifest only. Tiles use `content-visibility: auto`. Each icon can be copied as an import or as SVG; the SVG carries a CC BY-SA credit comment.
- The home page shows 16 icons on a light and a dark card from a server component: the icons are in the static HTML and ship no JavaScript.
- The site builds the package from source through Turbopack aliases (`apps/site/next.config.ts`), so the Pages workflow needs no package build first.

### 7. Contrast

The icons pair a dark base with a light glass layer. On near-black the base fades, and on pure white the glass highlights fade a little. The copy says so, instead of claiming they are crisp on every surface, and the home page features icons that hold up on both cards. A light-on-dark variant of each icon would be a later design change.

## Verification

- `bun run check`: Biome, `tsc` in every workspace, the registry check, Jest (the package's tests cover the manifest, the Jiggicons guard, unique def ids, labels, blur, `glassOpacity` clamping, Expo web props, and every icon on both runtimes) and `bob build`.
- `bunx next build` in `apps/site` with `packages/glass-icons/lib/` absent, as CI runs it.
- `cd apps/example && bunx expo-doctor`.

## Deferred

- Trusted publishing for `release.yml` on npmjs.com (VanitasCaesar1/tabcn, release.yml), so later versions publish from CI.
- A README GIF: this is a package, not a registry design, so the per-design GIF rule doesn't apply. A site recording can come with the npm release.
- Light-on-dark and warm-paper palettes are now addressed by `colors`, `nightColors` and `paperColors` in [`lullaby-icons.md`](lullaby-icons.md).
