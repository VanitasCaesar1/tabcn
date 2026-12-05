# Lullaby icons: role colours, night and paper presets, and 12 new glass icons

- **Status:** Approved 2026-12-05. Drafted and reviewed with EGM, then approved by the founder, who kept the CC BY-SA 4.0 licence.
- **Package:** `react-native-tabcn-glass-icons` (`packages/glass-icons`). No new package.
- **Who does what:** the founder approves this doc. Gemini 4 Hydrogen (an AI model, run as a delegated agent) writes the code and draws the icons. An orchestrating agent (the orchestrator) reviews every batch. EGM is the design-review process this doc went through.
- **Evidence:** the prototype sheets, `.egm/role-audit.json` and `.egm/role-audit-light.json` are in `.egm/`, a local review folder that isn't committed. Each implementation PR attaches the same sheets.
- **Related:** [`glass-icons.md`](glass-icons.md), the package this extends. Its "Deferred" list names "a light-on-dark variant for dark surfaces". Lullaby's design is `docs/designs/night-design-system.md` in [VanitasCaesar1/Lullaby](https://github.com/VanitasCaesar1/Lullaby) (PRs #7–#13), read on the `Lullaby-night2a` worktree at `fc59fa6`.

## Overview

Lullaby is a self-hostable sign-in service. Its "night" design system has two themes:

- **night**: an ink ground `#070b24` and cream text `#fbf3e0`;
- **paper**: a paper ground `#f8f6f1` and navy text `#0c1240`.

A fixed gold means "lit" and appears only in three places. Lullaby's console imports 95 icons from `lucide-react`.

This design does three things:

1. **Role colours.** This design adds a role to each gradient in a glass icon: the base, the glass, the rim or a mark. A new `colors` prop recolours an icon by those roles. On the web a colour may be a CSS variable, so a site that switches themes in CSS, as Lullaby does, recolours its icons with no JavaScript.
2. **Two presets, `nightColors` and `paperColors`.** Their values come from Lullaby's token table, and Goal 2 sets the contrast they must meet.
3. **The missing icons.** The design maps every icon Lullaby uses to a glass icon and draws the 12 that have no match.

The 910 existing drawings don't change. The only edit to them is a role field on each gradient.

## The problem

1. **The glass icons lose their base shape on dark grounds.** Each icon is a dark grey base shape under a frosted light glass layer. On ink, the base disappears. See the top row of `.egm/palette-prototype.png`, and [`glass-icons.md` §7](glass-icons.md#7-contrast).
2. **Their colours aren't Lullaby's.** The greys are neutral; Lullaby's greys are tinted toward navy (night) and cream (paper). Its rules ban colours that aren't in its token table, and its `check:design` fails a raw hex in a component.
3. **Some of Lullaby's icons aren't in the repository.** The 80 free Jiggicons icons stay on the owner's Mac under Jiggicons' terms ([`glass-icons.md` §1](glass-icons.md#1-what-ships-and-under-which-license)). Five of the icons Lullaby uses have no stand-in among the other 910: mail, eye, globe, star and camera. `Mail` alone appears in 12 of Lullaby's files.
4. **Lucide has no icon for some of Lullaby's product ideas.** The console borrows `Fingerprint`, `Smartphone` and `RefreshCw` for passkeys, authenticator codes, single sign-on, directory sync, signing keys, sessions and account recovery.

## Goals

1. Every icon used by Lullaby's console, account center, hosted pages and website has a glass icon, mapped or newly drawn. The [inventory](#appendix-the-inventory) is the checklist.
2. **Contrast, measured** with the WCAG formula. Glass is measured as its stop at 0.62 opacity over the base stop beneath it. Each preset must meet these on its two grounds (`nightColors`: ink `#070b24` and the night card `#10163a`; `paperColors`: the paper ground `#f8f6f1` and paper white `#fffdf7`):
   - the base reaches 3:1 against the ground at both stops (in paper, 3:1 against the ground for the base and the lower glass, which together carry the outline);
   - `mark` reaches 3:1 against the glass at both stops;
   - `markLight` reaches 3:1 against the base and against a `markEdge` badge;
   - `markEdge` reaches 3:1 against both grounds and the upper glass.

   Decision 3 lists each measured pair and the two known shortfalls. A unit test computes the pairs from the presets, with a small luminance and blend helper in the test file that doesn't ship, and asserts each minimum and the two named exceptions. The exact ratios stay in this doc only. On top of the numbers, every icon must pass the contact-sheet review at 16, 20, 24 and 48 px.
3. Every preset colour is a value from Lullaby's token table (`web/scripts/gen-tokens.mjs`), and the table in Decision 3 names its step. This is checked by review against that table, since tabcn can't read Lullaby's repository.
4. Lullaby can use the icons from a React 19 + Vite app without installing React Native, and without a raw hex in its components.
5. Nothing changes for existing users. An icon rendered without `colors` produces byte-for-byte the same SVG as today.

## Non-goals

- **Wiring the icons into Lullaby.** Replacing `lucide-react` in Lullaby's `web/` is a later change in the Lullaby repository, under its own design. That change also settles Lullaby's own obligations: the CSS variables, the lit override and the licence credit.
- **A line-icon set.** The glass construction stays. There is no outline style to match the website's 1.75-stroke line icons.
- **Brand logos.** The website's GitHub mark stays Lullaby's own file.
- **Gold in tabcn.** Gold means "lit" in Lullaby. The presets contain no gold.
- **Redrawing existing icons.** The 93 gradients that straddle the glass edge are handled by a role, not by artwork changes.
- **Moving `tint` onto roles.** `tint` stays keyed on colour, because its output for current users must not change. It could later become `colors={{ base }}`, but this design doesn't plan that.

## Open questions

None. The founder confirmed on 2026-12-05 that the 12 new icons stay CC BY-SA 4.0 like the other 910 (Decision 6), so Lullaby keeps a credit in `THIRD_PARTY_LICENSES.md`.

## Expected use in Lullaby (not built here)

This is the one fact about Lullaby that shapes this design. Lullaby switches themes in CSS (`data-theme` on `<html>`, set before first paint) and bans raw hex in its components. So on the web, `colors` accepts `var(…)` values. Lullaby can then pass one module-level object of its own CSS variables, with the values in its token table and no hex in a component. Its gold stays in its own CSS, where its `lit` rule allows it. Everything else about the wiring belongs to the later Lullaby change. The README shows the pattern with neutral variable names.

## Decisions

### 1. The API: one prop and two presets

```tsx
import { KeyRound, nightColors, paperColors } from 'react-native-tabcn-glass-icons/web';

<KeyRound colors={nightColors} />                                    // fixed colours, both runtimes
<KeyRound colors={{ base: ['var(--icon-base-0)', 'var(--icon-base-1)'] }} />   // web: any CSS colour
<KeyRound />                                                          // as drawn today
```

```ts
type ColorPair = readonly [first: string, last: string];
export type GlassIconColors = {
  readonly base?: ColorPair;
  readonly glass?: ColorPair;
  readonly rim?: string;
  readonly mark?: ColorPair;
  readonly markLight?: ColorPair;
  readonly markEdge?: ColorPair;
};
export const nightColors: GlassIconColors; // Object.freeze on the object and on each pair
export const paperColors: GlassIconColors;
```

- **`colors?: GlassIconColors`** is a prop on all three render paths: native, the DOM entry, and Expo web, where `createGlassIcon`'s web version forwards it to the DOM renderer along with `size`, `blur`, `glassOpacity` and `tint`. For each gradient, the runtime picks the stop colours as follows:
  - A pair colours a gradient's first stop with `first` and its last stop with `last`. Middle stops keep the spec's colour; no package gradient has any.
  - `rim` colours every stop of a rim gradient.
  - Stop offsets and `stopOpacity` always stay as drawn.
  - A role that `colors` leaves out, or a gradient with no role, falls back to today's colour: `tintStop(spec colour, tint)`. So `tint` still recolours the base when `colors` sets only `glass`.
  - `glassOpacity` keeps finding the glass by its spec colour, as today, so it works with or without `colors`.
- **Web markup.** Without `colors`, nothing changes: `<stop stop-color="#e3e3e5" stop-opacity="0.62">`. With `colors`, a stop whose role it sets is written as `<stop style="stop-color: var(--x)" stop-opacity="0.62">`, with no `stop-color` attribute, so values such as `var(--x)` work. A stop whose role it doesn't set keeps the attribute form.
  - CSS variables inherit into a `<defs>` stop, including an override set on an ancestor class. The CSS spec requires this inheritance. It has been checked in WebKit only; Lullaby's own change will check Chromium and Firefox.
- **React Native** takes the colours `react-native-svg` accepts (hex, `rgb()`, named colours). CSS variables are web-only, and the README says so.
- **`colors` objects should be stable.** An inline object gives every render a new prop, which defeats the components' `memo`. The README tells apps to define the object once at module level, as the presets are.
- **`nightColors` and `paperColors`** are exported from both entries.

The public surface grows by one prop, one type and two constants. Lullaby's theme names never become API.

### 2. Each gradient gains a role

A gradient's colour doesn't say what it draws: base gradients use two different grey pairs, and marks use the same greys as bases. The roles, measured over all 910 specs (`.egm/role-audit.json`):

| Role        | What it draws                                                                                                    | Found by                                                                  | Gradients  |
| ----------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ---------- |
| `base`      | the shape behind the glass, and marks that sit on the ground outside it (log-out's arrow)                        | id ends `-b<n>`, or a dark mark with 20% or less of its area on the glass | 1,125 + 46 |
| `glass`     | the frosted layer                                                                                                | id ends `-g<n>`                                                           | 1,179      |
| `rim`       | the bright edge                                                                                                  | id ends `-r<n>`                                                           | 1,179      |
| `mark`      | a dark mark on the glass (a tick, a slot)                                                                        | a dark mark with 80% or more on the glass                                 | 495        |
| `markLight` | a light mark on the base                                                                                         | id ends `-f<n>` or `-fa<n>`, stops `#fbfbfc→#d9d9de`                      | 113        |
| `markEdge`  | a dark mark that crosses the glass edge: badges and slashes (`user-plus`, `shield-off`, `external-link`, `plug`) | a dark mark with more than 20% and less than 80% on the glass             | 93         |

The total is 4,230, every `linearGradient` in the specs. All of them, the `custom-*` ids included, end in one of these suffixes. The specs are the source of truth from batch 1 on. New icons get their roles from whoever draws them. The [appendix](#mark-roles-measurement-and-assignments) records how the split was measured and lists every gradient moved off `mark`.

Without the `markEdge` role, `user-plus` loses its badge on ink, because the badge is half on cream glass and half on the ground. See `.egm/prototype-straddle.png`: row `nightEdge` is the chosen treatment, and row `nightEdgeB`, which used the base pair, gave the badge less contrast on the glass.

`linearGradient` defs gain `role?: 'base' | 'glass' | 'rim' | 'mark' | 'markLight' | 'markEdge'`. Every package spec sets it, and a test fails if one doesn't. It stays optional in the exported `IconSpec` type, so apps' own specs still compile. In those specs, a gradient without a role ignores `colors`.

### 3. The presets, from Lullaby's token table

A role's pair is its gradient's first and last stop. Offsets and opacities stay as drawn; the glass stays at 0.62.

| Role      | `nightColors`          | Lullaby step                                | `paperColors`          | Lullaby step                   |
| --------- | ---------------------- | ------------------------------------------- | ---------------------- | ------------------------------ |
| base      | `#b9c3ef` → `#6571b4`  | night gray-11 → night gray-8                | `#4a5075` (both stops) | paper gray-11                  |
| glass     | `#fbf3e0` → `#e8dbb8`  | night gray-12 (cream) → night primary-hover | `#e3dfd4` → `#827e72`  | paper gray-5 → paper gray-9    |
| rim       | `#fffdf7`              | paper `surface` (paper white)               | `#fffdf7`              | paper `surface`                |
| mark      | `#0c1240` → `#070b24`  | paper gray-12 (navy) → night gray-1 (ink)   | `#0c1240` → `#070b24`  | paper gray-12 → night gray-1   |
| markLight | `#1d2556` → `#070b24`  | night gray-4 → night gray-1                 | `#fffdf7` → `#edeae2`  | paper `surface` → paper gray-3 |
| markEdge  | `#6571b4` (both stops) | night gray-8                                | `#4a5075` → `#0c1240`  | paper gray-11 → paper gray-12  |

- **Night** works like Lullaby's night primary button: a cream face with an ink label. `markEdge` is flat `#6571b4`, a mid-tone between the cream glass and the ink ground.
- **Paper** gets a stone-grey glass that darkens toward the bottom, over a flat gray-11 base. [`glass-icons.md` §7](glass-icons.md#7-contrast) records that the original near-white glass has low contrast on light grounds. The values were chosen by searching every pair of paper grey steps for the combination that keeps marks at 3:1 on the glass while giving the glass the most contrast against the ground. Rejected candidates are on `.egm/prototype-paper.png`: a navy base made the lower glass so dark that marks on it fell to 2.6:1, and a lighter glass left glyphs drawn only in glass (check, chevrons) faint.

**Measured pairs** (WCAG contrast ratio; glass is the blend described in Goal 2):

| Pair                              | Night (ink / card) | Paper (ground / paper white) | Minimum                   |
| --------------------------------- | ------------------ | ---------------------------- | ------------------------- |
| base, top stop, on ground         | 11.19 / 10.11      | 7.21 / 7.66                  | 3                         |
| base, bottom stop, on ground      | 4.23 / 3.82        | 7.21 / 7.66                  | 3                         |
| glass, bottom, on ground          | 9.34 / 8.44        | 4.76 / 5.05                  | 3                         |
| glass, top, on ground             | 14.92 / 13.48      | **2.16 / 2.30**              | none: the frost highlight |
| `mark` on glass, top / bottom     | 13.73 / 9.34       | 7.64 / 3.77                  | 3                         |
| `markLight` on base, top / bottom | 8.35 / 4.23        | 7.66 / 6.48                  | 3                         |
| `markLight` on a `markEdge` badge | 3.15               | 7.66                         | 3                         |
| `markEdge` on ground              | 4.23 / 3.82        | 7.21 / 7.66                  | 3                         |
| `markEdge` on glass, top / bottom | 3.53 / **2.21**    | 3.33 / 3.47                  | 3 on top                  |

**Known shortfalls:**

- **Paper's upper glass** is 2.2:1 against the ground. That is the frost highlight. The outline comes from the base and the lower glass, which are both above 3:1.
- **Night `markEdge` against the lower glass** is 2.2:1. No single colour reaches 3:1 against both the ink ground and the lower cream glass. The badge stays readable because its shape is cut out of the glass, and the contact-sheet review checks every `markEdge` icon at 16 px.
- **The source** is the night and paper columns of the token table. A colour is chosen by its value, not by its token's meaning; the rim, for example, borrows paper white.

The hex values in this table are the contract; the Lullaby steps beside them record where each one came from. These are tabcn's presets from now on. If Lullaby's table changes, Lullaby's own CSS variables follow it, and the presets are updated only by a later change here.

### 4. Using the DOM entry without React Native

Lullaby installs with npm, which installs required peer dependencies, so adding the package today would pull in `react-native` and `react-native-svg`. And `web.d.ts` re-exports `types.ts`, which imports `SvgProps` from `react-native-svg`.

- `package.json` marks `react-native` and `react-native-svg` optional in `peerDependenciesMeta`. `react` stays required.
- **No file that `./web` or `./web/<id>` reaches may import `types.ts`.** That set is `web.ts`, `web/<id>.ts`, `dom.tsx`, `shared.ts`, `presets.ts`, `spec-types.ts` and every `specs/<id>.ts`. To get there:
  - `spec-types.ts` (new) holds the spec types, `GlassIconColors`, `GlassIconCommonProps`, `GlassIconWebProps` and `GlassIconWebComponent`. `types.ts` re-exports it and keeps only the native types.
  - Every spec's `import type { IconSpec } from '../types'` becomes `'../spec-types'`, as do `shared.ts` and `scripts/generate.ts`.
  - The presets go in `presets.ts`, which imports only `spec-types`.
  - `runtime.web.tsx` splits in two:
    - `dom.tsx` holds `renderBodyNode`, `renderDefNode`, `GlassIconWebBase` (exported for `runtime.web.tsx`, not re-exported from `web.ts`) and `createGlassIconWeb`;
    - `runtime.web.tsx` keeps `flattenStyle`, `renderNativePropsOnWeb` and the Expo-web `createGlassIcon`, and imports `GlassIconWebBase` from `./dom`.
- **A type change for `./web`.** It stops re-exporting `GlassIconNativeProps`, `GlassIconProps` and `GlassIconComponent`, which describe React Native props and have no use in a DOM app. The package is at 0.x, so this ships as a minor, and the changeset says so. The root entry keeps every type it has today.
- **A type test** proves the boundary. It uses the TypeScript compiler API with `skipLibCheck: false`, the `tabcn-source` condition, and `paths` mapping `react-native-svg` to a missing file. It checks two fixtures:
  - one that imports `nightColors` and `KeyRound` from the package's `src/web.ts` must compile with no errors;
  - a control that imports from `src/index.ts` must report TS2307 for `react-native-svg`, which proves the test can fail.

Lullaby would import single icons (`react-native-tabcn-glass-icons/web/key-round`), as tabcn's site does.

### 5. The 12 new icons

They are drawn in the glass construction as `IconSpec`s with roles, and checked with no `colors`, with `nightColors` and with `paperColors`. They join the shared set, so the count becomes 922.

- **Five for the Jiggicons gap:** `mail`, `eye`, `globe`, `star`, `camera`. The shared set has no icon for any of these today. The other 11 gap icons map to existing ones (marked "gap, mapped" in the inventory); `eye-off`, for example, maps to `eye-closed`, which also avoids a clash with the owner's local Jiggicons `eye-off`.
- **Seven for Lullaby's product ideas**, which the founder asked for:
  - `passkey`: a key whose bow is a person's head;
  - `authenticator`: a phone showing a six-digit code and a timer arc;
  - `single-sign-on`: one key over three stacked app windows. It serves both SAML and OIDC; the text label tells them apart;
  - `directory-sync`: a list of people with two circling arrows (SCIM);
  - `signing-key`: a key with a pen nib for a bit;
  - `session`: a monitor with a small clock badge;
  - `life-buoy`: account recovery.

| id               | name           | category      |
| ---------------- | -------------- | ------------- |
| `mail`           | Mail           | Communication |
| `eye`            | Eye            | Interface     |
| `globe`          | Globe          | Travel        |
| `star`           | Star           | Interface     |
| `camera`         | Camera         | Media         |
| `passkey`        | Passkey        | Security      |
| `authenticator`  | Authenticator  | Security      |
| `single-sign-on` | Single sign-on | Security      |
| `directory-sync` | Directory sync | Users         |
| `signing-key`    | Signing key    | Security      |
| `session`        | Session        | Devices       |
| `life-buoy`      | Life buoy      | Security      |

**The drawing contract.** Each new spec follows an existing one: `specs/log-out.ts` for an icon with a mark outside the glass, `specs/shield-check.ts` for one with a mark on the glass. That means:

- a 24×24 viewBox;
- the `gicon-<id>-glass-…` id scheme: `-blur`, `-out` and `-in` masks, and gradients `-b<n>`, `-g<n>`, `-r<n>`, and `-f<n>` or `-fa<n>`;
- the same greys, glass opacity and blur;
- a `role` on every gradient, with at least one `base`, `glass` and `rim`.

They go in their own PR, which can be held back without affecting the rest.

Every new icon is drawn from scratch. Nothing is traced from Lucide or Jiggicons. The Jiggicons references aren't in the repository, and the drawing brief forbids looking for them. Lucide's ISC licence would allow deriving from it with notice, but that would put a second licence into the artwork.

### 6. Licence

The 12 new icons are CC BY-SA 4.0, like the other 910. The `colors` mechanism and the presets are MIT code.

For Lullaby, a public repository whose crates declare `MIT OR Apache-2.0` and whose README says its licence isn't final:

- **Unchanged use doesn't reach Lullaby's own code.** Using the icons unchanged from npm, and recolouring them at render time, isn't an adaptation, so ShareAlike doesn't apply to it.
- **Lullaby owes a credit,** because its served bundle contains the artwork. It already keeps such entries in `THIRD_PARTY_LICENSES.md`.
- **Copies of icon paths committed to Lullaby would be CC BY-SA.**

None of these obligations affects Lullaby's own code. The founder confirmed this licence on 2026-12-05; a permissive release of the icons was considered and not chosen.

## Technical plan

```text
spec-types.ts ← types.ts (adds native props)        dom.tsx ← runtime.web.tsx (Expo web)
      ▲   (./web, ./web/<id>, specs, shared, presets and dom import only spec-types)
specs/<id>.ts      each linearGradient carries `role`
       │
       ▼
runtime.tsx / runtime.web.tsx
  `colors[role]` set            → that colour (web: style="stop-color: …")
  otherwise                     → tintStop(spec colour, tint)      (today's path, unchanged)
```

- A helper in `shared.ts` picks each stop's colour by role for all three paths. The presets live in `presets.ts`, with each colour's Lullaby step as a comment.
- `manifest.json` keeps its shape. The generator adds the 12 icons to the barrels and the site's loaders.
- The site's explorer (`/components/glass-icons/`) gains a Colours switch next to its existing surface switch (auto, light `#ffffff`, dark `#1b1b1f`). It is the review surface for every batch.
  - **Glass:** no `colors`, and the surface switch works as today.
  - **Night:** `nightColors` on ink `#070b24`.
  - **Paper:** `paperColors` on the paper ground `#f8f6f1`.
  - With Night or Paper selected, the surface switch is disabled. The copied SVG carries the chosen colours, and the copied import adds the `colors` prop.

## Alternatives considered

- **Named palettes as a prop (`palette="night" | "paper" | "css"`).** This was the first draft. Rejected after review: it makes one customer's theme names permanent API, and it needs a Lullaby-specific fallback for the CSS mode. The generic `colors` prop covers both uses with one prop and no theme names.
- **A sibling package with its own specs.** Rejected: a second copy of 910 specs and a second generator to keep in step.
- **Generated per-variant components (`KeyRoundNight`).** Rejected: twice the exports and loaders for a difference that is only colour, and no way to express CSS-variable theming.
- **Keying colours on the stop colour, as `tint` does.** Rejected after the prototype: base and mark gradients share greys, so marks on the ground and marks on the glass can't be told apart.
- **Deriving roles at runtime from id suffixes.** Rejected: suffixes can't tell `mark` from `base` or `markEdge`, and deriving roles at runtime would make the id naming convention public API.
- **Splitting the 93 straddling marks into two gradients each.** Rejected: it needs 93 artwork edits, where one `markEdge` role, with a colour visible on both glass and ground, gives nearly the same result (see the shortfall in Decision 3).
- **A separate DOM-only package or entry with no React Native peers.** Rejected: optional peers and the type split give Lullaby the same install with no second package to publish and version. The cost is that native users no longer get a missing-peer warning (see Risks).
- **Deferring the seven product icons to the Lullaby wiring design.** Raised in review. Rejected because the founder asked for every icon Lullaby needs. They sit in their own PR so they can be held.
- **Drawing all 16 Jiggicons-gap icons.** Rejected in review: 11 have close existing equivalents.

## Risks

| Risk                                                                        | Mitigation                                                                                                                                                                                                      |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The 20%/80% split misclassifies a mark                                      | The contact sheet in batch 1's review shows every icon with a non-base mark, in both presets. A misclassified mark gets its role corrected by hand in the spec.                                                 |
| Blur at 16 px makes the presets soft                                        | In the prototype, every mark in the sampled icons was visible at 16 px. Each batch review checks 16 px with `blur` on and off.                                                                                  |
| CSS-variable inheritance into `<defs>` stops differs in Chromium or Firefox | Checked in WebKit only. Lullaby's wiring change checks its browsers, and the fixed presets don't depend on it.                                                                                                  |
| Optional peers hide a missing `react-native-svg` from native users          | The README's install line names it, and a missing module fails loudly at import on native.                                                                                                                      |
| A drawn icon resembles Jiggicons or Lucide artwork                          | The drawing agent has no access to the Jiggicons references, the brief forbids tracing, and the orchestrator compares each new icon with Lucide's glyph of the same name before accepting it.                   |
| Output without `colors` changes                                             | Batch 1's first commit, before any runtime edit, records a hash of every package icon rendered without `colors`: the web markup and the native element tree and props. Later commits must leave them unchanged. |

## Detailed implementation plan

Gemini 4 Hydrogen, run as a delegated agent, writes the code and draws the icons, one batch at a time. The orchestrator reviews each batch before the next starts: the artwork on ink, the night card, paper and paper white at 16, 20, 24 and 48 px; the diff; and the tests. Every commit below must pass `bun run check` on its own.

### Batch 1: roles and `colors` (one PR, stacked on the design doc's PR)

**Commit 1: the no-change baseline, with today's runtime.**

- `packages/glass-icons/src/__tests__/baseline.test.tsx` (new) renders every package icon in three modes:
  - web: `createGlassIconWeb`, through `react-dom/server`'s `renderToStaticMarkup`;
  - Expo web: `createGlassIcon` from `runtime.web`;
  - native: the existing `react-native-svg` mock, serialised to JSON.
- Each mode renders with four prop sets: `{}`, `{ blur: false }`, `{ tint: '#336699' }` and `{ glassOpacity: 0.5 }`.
- For each mode and prop set, the test calls `toMatchSnapshot()` once, on a `Record<id, string>` whose values are the SHA-256 (`node:crypto`) of that icon's output. That makes 12 snapshots, each holding 910 hashes.
- Later commits must leave them unchanged.

**Commit 2: the type boundary (Decision 4).**

- Add `spec-types.ts`. Trim `types.ts` to the native types plus a re-export.
- Point `shared.ts`, `scripts/generate.ts` and all 910 specs at `spec-types`. The specs change by a one-line import edit, made mechanically.
- Split `dom.tsx` out of `runtime.web.tsx`. `generate.ts` writes `web.ts` and `web/<id>.ts` against `./dom`, and `web.ts` does `export * from './spec-types'`. `index.ts` keeps `export * from './types'`.
- Regenerate with `bun run --cwd packages/glass-icons generate && bun run format`. This rewrites `src/web/*.ts`, `src/web.ts` and `src/index.ts`.
- `package.json`: add `peerDependenciesMeta`.
- `src/__tests__/web-types.test.ts` (new): the type test from Decision 4, with its fixtures in `src/__tests__/__fixtures__/`.

**Commit 3: roles in every spec.**

- A one-off script, which isn't committed, adds `role: '<role>',` on the line after `id:` in every `linearGradient`. It assigns roles in this order:
  1. an id ending `-b<n>` gets `base`, `-g<n>` gets `glass` and `-r<n>` gets `rim`;
  2. an id ending `-f<n>` or `-fa<n>` whose stops are `#fbfbfc→#d9d9de` gets `markLight`;
  3. any other `-f`/`-fa` id is looked up by `grad` in `.egm/role-audit.json`, which is in this worktree, and the delegate's brief carries its path. `frac` of 0.2 or less gives `base`, 0.8 or more gives `mark`, anything else gives `markEdge`.
- The script fails unless the totals are 1,171 `base`, 1,179 `glass`, 1,179 `rim`, 495 `mark`, 113 `markLight` and 93 `markEdge`.
- The `role` field is added to the gradient type in `spec-types.ts`.
- New test: every package gradient has a role, and every spec has at least one `base`, `glass` and `rim`.
- The baseline must not change, because roles aren't read yet.

**Commit 4: `colors`, the presets and the three runtimes.**

- `shared.ts` gains the stop-colour helper:

  ```ts
  resolveStop(def: LinearGradientSpec, index: number, colors: GlassIconColors | undefined, tint: string | undefined): { color: string; fromColors: boolean }
  ```

  "First" means index 0 and "last" means `stops.length - 1`. A one-stop gradient takes `first`. A middle stop, or a role that `colors` doesn't set, returns `tintStop(spec colour, tint)` with `fromColors: false`.
- `presets.ts` holds `nightColors` and `paperColors`, frozen (each object and each pair), with every colour commented with its Lullaby step. Both barrels export them; `generate.ts` writes the export.
- `runtime.tsx` uses the helper. `GlassIconBase` takes `colors` out of `...rest`.
- `dom.tsx` uses the helper. When `fromColors` is true it renders `stopColor={undefined} style={{ stopColor: color }}`. `GlassIconWebBase` takes `colors` out of `...rest`.
- `runtime.web.tsx`: `renderNativePropsOnWeb` forwards `colors`.
- Tests in `glass-icons.test.tsx`:
  - The presets give the expected stop colours on `log-out` (a base mark), `shield-check` (a mark), `user-plus` (a markEdge) and `bell-plus` (a markLight).
  - `tint` with `colors={{ glass }}` tints the base and colours the glass.
  - `rim` keeps each stop's opacity.
  - On the web, a `var(--x)` value matches `/style="stop-color:var\(--x\)"/`, with no `stop-color="` attribute on that stop.
  - No `colors` attribute reaches the DOM.
  - On native, the strings reach `Stop` unchanged.
  - Expo web's `createGlassIcon` forwards `colors`.
  - The baseline is unchanged.
- `src/__tests__/contrast.test.ts` (new) checks the Goal 2 pairs:
  - Its helpers live in the test file and don't ship. One computes WCAG relative luminance. The other blends glass over base per sRGB channel before linearising: `glass[i] × 0.62 + base[i] × 0.38`, where i pairs top with top and bottom with bottom.
  - Rows that must reach 3, for each preset on both of its grounds:
    - `base[0]` and `base[1]` on the ground (paper: `base`, and the bottom glass blend);
    - `mark[i]` on the glass blend `[i]`;
    - `markLight[i]` on `base[i]`;
    - `markLight[0]` on `markEdge[0]`;
    - `markEdge[i]` on the ground;
    - `markEdge[0]` on the top glass blend.
  - Rows asserted below 3, so that a change to either is noticed:
    - paper: the top glass blend on the ground;
    - night: `markEdge[1]` on the bottom glass blend.

**Commit 5: the site.**

- `apps/site/src/components/pill-radio.tsx` gains `disabled?: boolean`, which dims the control and sets `aria-disabled`.
- `apps/site/src/components/glass-icons-explorer.tsx` gains a Colours `PillRadio`:
  - its values are `'glass' | 'night' | 'paper'`, labelled Glass, Night and Paper;
  - it imports the presets from `react-native-tabcn-glass-icons/web`;
  - `LazyIcon` takes `colors`, and its `onMarkup` effect lists `colors` among its dependencies, so the copied SVG matches what is shown.
- Explorer behaviour by mode:
  - **Night:** the grid ground is ink `#070b24`, and the two preview cards show ink and the night card `#10163a`.
  - **Paper:** the grid ground is `#f8f6f1`, and the cards show `#f8f6f1` and `#fffdf7`.
  - **Glass:** everything works as today.
  - In Night and Paper, the surface switch is disabled.
  - The copied import becomes `import { KeyRound, nightColors } from 'react-native-tabcn-glass-icons';`, and a second copy line `<KeyRound colors={nightColors} />` replaces the label under it.
- Check: the explorer route's First Load JS in the `next build` output grows by no more than 5 KB. If it grows more, the barrel isn't being tree-shaken, and the presets are inlined in the explorer instead.
- `apps/site/src/app/(docs)/components/glass-icons/page.tsx`: the props table gains `colors`.

**Commit 6: documentation.**

- `packages/glass-icons/README.md`:
  - `colors` and its roles;
  - the presets, and the measured-pairs summary;
  - CSS-variable theming, with variable names that don't mention Lullaby;
  - keeping `colors` objects stable;
  - CSS variables being web-only;
  - the DOM-only install: `npm i react-native-tabcn-glass-icons react react-dom`.
- `docs/designs/glass-icons.md`: §3 gains `colors`, and "Deferred" drops the light-on-dark item and links here.
- `.changeset/<name>.md`: a minor bump. It names `colors`, the presets, the optional peers, and the `./web` type removal.

### Batch 2: the 12 new icons (one PR, stacked on batch 1)

- `packages/glass-icons/src/specs/<id>.ts` × 12, following Decision 5's contract, with roles.
- Regenerate with `bun run --cwd packages/glass-icons generate && bun run format`. This writes `src/native/`, `src/web/`, both barrels, `manifest.json` and `apps/site/src/lib/glass-icon-loaders.ts`.
- `src/__tests__/__snapshots__/baseline.test.tsx.snap`: run `jest -u`. The diff may only add the 12 new keys to each of the 12 maps.
- The count becomes 922 in exactly these places:
  - `packages/glass-icons/README.md:3`
  - `packages/glass-icons/package.json:4`
  - `apps/site/src/components/glass-icons-preview.tsx:58` and `:84`
  - `apps/site/src/lib/docs.ts:100`
  - `apps/example/src/app/index.tsx:273`
  - `docs/designs/README.md:27`
  - `docs/designs/glass-icons.md:1`

  Line 18 of `glass-icons.md` stays: it records the original 910.
- `.changeset/<name>.md`: a minor bump naming the 12 icons.

### Gates, for every PR

- `bun run check` (Biome, `tsc` in every workspace, the registry check, Jest and `bob build`).
- `rm -rf packages/glass-icons/lib && bun run --cwd apps/site build`. The site's `build` script writes the generated props file first, as the Pages workflow does.
- `cd apps/example && bunx expo-doctor`.
- A contact sheet of the changed icons: no `colors` and both presets, on the four grounds, at 16, 20, 24 and 48 px. The orchestrator renders it in WebKit with a local script that isn't committed and attaches it to the PR. The delegate isn't expected to produce it.

## Verification

Verification is the gates above, plus the orchestrator's review. Not verified here: the icons inside Lullaby's console. That is the later Lullaby change.

## Appendix: the inventory

Built on 2026-12-05 from the `Lullaby-night2a` worktree at commit `fc59fa6` and the `Lullaby-sidebar` worktree at commit `7c5b335`. **Totals:**

- 95 Lucide icons: 90 map to existing glass icons and 5 are drawn new;
- the website needs no new icons;
- all 7 sidebar sections map to existing glass icons;
- 7 product ideas are drawn new.

That makes 12 new icons in all.

Sources:

- the `lucide-react` imports in `Lullaby-night2a/web/src`: every `.ts` and `.tsx` import block, excluding the `LucideIcon` and `LucideProps` types;
- `Lullaby-night2a/site/components/landing/icons.tsx`;
- the sidebar sections in `nav.ts`, which exists only on Lullaby's `console/sidebar-shell` branch (PR #6, read in the `Lullaby-sidebar` worktree at commit `7c5b335`);
- the product features named in Lullaby's `docs/designs/night-design-system.md` and its console pages under `web/src/pages/` at `fc59fa6`.

### Sidebar sections (`nav.ts`)

| Section      | Lucide today      | Glass id           |
| ------------ | ----------------- | ------------------ |
| Overview     | `LayoutDashboard` | `layout-dashboard` |
| People       | `Users`           | `users`            |
| Apps         | `AppWindow`       | `app-window`       |
| Security     | `Shield`          | `shield`           |
| Activity     | `Activity`        | `activity`         |
| Deployment   | `Settings`        | `settings`         |
| Your account | `UserCircle`      | `circle-user`      |

### Website (`site/components/landing/icons.tsx`)

| Icon         | Glass id                                                   |
| ------------ | ---------------------------------------------------------- |
| `ArrowIcon`  | `arrow-right`                                              |
| `CheckIcon`  | `check`                                                    |
| `CopyIcon`   | `copy`                                                     |
| `GitHubIcon` | none: a brand mark, which stays Lullaby's own (a non-goal) |

### Product ideas

| Idea                           | Where in Lullaby                       | Glass id                 |
| ------------------------------ | -------------------------------------- | ------------------------ |
| Passkeys                       | account Security, sign-in              | **new `passkey`**        |
| Authenticator codes (TOTP)     | account Security, a sign-in step       | **new `authenticator`**  |
| Single sign-on (SAML and OIDC) | `SamlSettings.tsx`, `OidcSettings.tsx` | **new `single-sign-on`** |
| Directory sync (SCIM)          | `DirectorySyncCard.tsx`, Directory     | **new `directory-sync`** |
| Signing keys                   | Security → Signing keys                | **new `signing-key`**    |
| Sessions                       | Global sessions, account Sessions      | **new `session`**        |
| Account recovery               | account Recovery                       | **new `life-buoy`**      |
| Webhooks                       | Activity → Webhooks                    | `webhook`                |
| Audit logs                     | Activity → Audit logs                  | `scroll-text`            |
| Organizations                  | People → Organizations                 | `building-2`             |
| Management keys                | Security                               | `key-square`             |
| Secrets                        | Security                               | `vault`                  |
| Impersonation                  | Security                               | `venetian-mask`          |
| Log streams                    | Activity                               | `radio`                  |
| Trusted devices                | account Devices                        | `monitor-check`          |
| Groups                         | People → Groups                        | `users-round`            |
| Roles and scopes               | Apps                                   | `user-cog`               |
| Email code                     | sign-in, account Email                 | `mail-check`             |
| SMS code                       | sign-in recovery                       | `message-square`         |
| Password                       | sign-in, Set password                  | `rectangle-ellipsis`     |
| Identity providers             | Deployment → Providers                 | `plug`                   |
| Multi-factor                   | Security                               | `shield-check`           |

### Lucide imports in `web/src`

"Files" is how many files import the icon, with one example.

| Lucide name (web/src) | Files                                             | Glass id             | Note                                                                                  |
| --------------------- | ------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------- |
| `Activity`            | 3 (`pages/account/ActivityTimeline.tsx`)          | `activity`           |                                                                                       |
| `AlertCircle`         | 1 (`pages/dashboard/Directory.tsx`)               | `alert-circle`       |                                                                                       |
| `AlertTriangle`       | 3 (`pages/account/ActivityTimeline.tsx`)          | `alert-triangle`     |                                                                                       |
| `AppWindow`           | 3 (`components/Sidebar.tsx`)                      | `app-window`         |                                                                                       |
| `Archive`             | 1 (`pages/account/OrgProfileTab.tsx`)             | `archive`            |                                                                                       |
| `ArchiveRestore`      | 1 (`pages/dashboard/Organizations.tsx`)           | `archive-restore`    |                                                                                       |
| `ArrowLeft`           | 2 (`pages/auth/signin-parts.tsx`)                 | `arrow-left`         |                                                                                       |
| `ArrowLeftRight`      | 1 (`pages/account/MyOrganizations.tsx`)           | `arrow-left-right`   |                                                                                       |
| `ArrowRight`          | 1 (`pages/account/AccountMerge.tsx`)              | `arrow-right`        |                                                                                       |
| `Ban`                 | 2 (`pages/dashboard/UserDetail.tsx`)              | `ban`                |                                                                                       |
| `BarChart3`           | 1 (`components/Sidebar.tsx`)                      | `bar-chart`          | same meaning (column chart)                                                           |
| `BookOpen`            | 1 (`components/Sidebar.tsx`)                      | `book-open`          |                                                                                       |
| `Braces`              | 1 (`pages/dashboard/Applications.tsx`)            | `braces`             |                                                                                       |
| `Building2`           | 11 (`components/Sidebar.tsx`)                     | `building-2`         |                                                                                       |
| `Camera`              | 1 (`pages/account/MyProfile.tsx`)                 | **new `camera`**     | Jiggicons gap; only camera-off exists                                                 |
| `Check`               | 6 (`components/dashboard/shared.tsx`)             | `check`              |                                                                                       |
| `CheckCircle`         | 11 (`components/StatusCard.tsx`)                  | `check-circle`       |                                                                                       |
| `CheckCircle2`        | 1 (`pages/account/AccountMerge.tsx`)              | `check-circle`       | same glyph family                                                                     |
| `ChevronDown`         | 1 (`pages/dashboard/PermissionsSync.tsx`)         | `chevron-down`       |                                                                                       |
| `ChevronLeft`         | 1 (`components/Sidebar.tsx`)                      | `chevron-left`       |                                                                                       |
| `ChevronRight`        | 1 (`components/Sidebar.tsx`)                      | `chevron-right`      |                                                                                       |
| `ChevronUp`           | 1 (`pages/dashboard/PermissionsSync.tsx`)         | `chevron-up`         |                                                                                       |
| `Clock`               | 1 (`components/Sidebar.tsx`)                      | `clock-3`            | gap, mapped: Lucide's Clock also shows a fixed time                                   |
| `Copy`                | 6 (`components/dashboard/shared.tsx`)             | `copy`               |                                                                                       |
| `Cpu`                 | 1 (`pages/account/OrgDevelopersTab.tsx`)          | `cpu`                |                                                                                       |
| `Crown`               | 1 (`pages/account/OrgMembersTab.tsx`)             | `crown`              |                                                                                       |
| `Download`            | 5 (`components/dashboard/SamlSettings.tsx`)       | `arrow-down-to-line` | gap, mapped: same meaning                                                             |
| `ExternalLink`        | 2 (`components/shell/EnvironmentBadge.tsx`)       | `external-link`      |                                                                                       |
| `Eye`                 | 2 (`pages/auth/signin-parts.tsx`)                 | **new `eye`**        | Jiggicons gap; show password, the pair of eye-closed                                  |
| `EyeOff`              | 1 (`pages/auth/signin-parts.tsx`)                 | `eye-closed`         | gap, mapped: hide password; avoids a clash with the owner's local Jiggicons `eye-off` |
| `Fingerprint`         | 8 (`pages/account/MySecurity.tsx`)                | `fingerprint`        |                                                                                       |
| `GitMerge`            | 2 (`components/Sidebar.tsx`)                      | `git-merge`          |                                                                                       |
| `Globe`               | 5 (`components/Sidebar.tsx`)                      | **new `globe`**      | Jiggicons gap; globe-lock and earth-lock add a lock                                   |
| `History`             | 1 (`components/Sidebar.tsx`)                      | `history`            |                                                                                       |
| `ImageUp`             | 1 (`pages/dashboard/Branding.tsx`)                | `image-up`           |                                                                                       |
| `Info`                | 1 (`pages/dashboard/SecurityEvents.tsx`)          | `info`               |                                                                                       |
| `Key`                 | 6 (`components/Sidebar.tsx`)                      | `key-square`         | gap, mapped: a plain key; KeyRound stays distinct                                     |
| `KeyRound`            | 11 (`components/Sidebar.tsx`)                     | `key-round`          |                                                                                       |
| `Languages`           | 1 (`components/auth/SignInFrame.tsx`)             | `languages`          |                                                                                       |
| `Layers`              | 1 (`components/Sidebar.tsx`)                      | `layers`             |                                                                                       |
| `LayoutDashboard`     | 1 (`components/Sidebar.tsx`)                      | `layout-dashboard`   |                                                                                       |
| `Link`                | 2 (`components/dashboard/OidcSettings.tsx`)       | `link`               |                                                                                       |
| `Link2`               | 2 (`components/dashboard/SetupLinkCard.tsx`)      | `link`               | same meaning (setup link)                                                             |
| `ListChecks`          | 2 (`pages/account/OrgWebhooksSection.tsx`)        | `list-checks`        |                                                                                       |
| `Lock`                | 5 (`components/Sidebar.tsx`)                      | `lock-keyhole`       | gap, mapped: same meaning                                                             |
| `LogIn`               | 1 (`pages/account/ActivityTimeline.tsx`)          | `log-in`             |                                                                                       |
| `LogOut`              | 7 (`components/Sidebar.tsx`)                      | `log-out`            |                                                                                       |
| `Mail`                | 12 (`components/Sidebar.tsx`)                     | **new `mail`**       | Jiggicons gap; every `mail-*` variant exists except the plain envelope                |
| `MessageSquare`       | 1 (`pages/auth/steps/RecoverChooseStep.tsx`)      | `message-square`     |                                                                                       |
| `Monitor`             | 7 (`components/Topbar.tsx`)                       | `monitor`            |                                                                                       |
| `Moon`                | 1 (`components/Topbar.tsx`)                       | `moon-star`          | gap, mapped: night theme                                                              |
| `Network`             | 1 (`components/Sidebar.tsx`)                      | `network`            |                                                                                       |
| `Palette`             | 2 (`components/Sidebar.tsx`)                      | `swatch-book`        | gap, mapped: Branding                                                                 |
| `PauseCircle`         | 1 (`pages/dashboard/Webhooks.tsx`)                | `circle-pause`       | renamed in Lucide                                                                     |
| `Pencil`              | 9 (`components/dashboard/RolesEditor.tsx`)        | `pencil`             |                                                                                       |
| `Phone`               | 4 (`pages/account/Credentials.tsx`)               | `phone-call`         | gap, mapped: phone number                                                             |
| `Play`                | 3 (`pages/account/OrgWebhooksSection.tsx`)        | `play`               |                                                                                       |
| `PlayCircle`          | 1 (`pages/dashboard/Webhooks.tsx`)                | `circle-play`        | renamed in Lucide                                                                     |
| `Plug`                | 1 (`components/Sidebar.tsx`)                      | `plug`               |                                                                                       |
| `Plus`                | 20 (`components/dashboard/JwtTemplateDialog.tsx`) | `plus`               |                                                                                       |
| `Power`               | 1 (`pages/dashboard/LogStreams.tsx`)              | `power`              |                                                                                       |
| `Radio`               | 2 (`components/Sidebar.tsx`)                      | `radio`              |                                                                                       |
| `RefreshCcwDot`       | 1 (`components/Sidebar.tsx`)                      | `refresh-ccw-dot`    |                                                                                       |
| `RefreshCw`           | 12 (`components/dashboard/DirectorySyncCard.tsx`) | `refresh`            | gap, mapped: the same two arrows                                                      |
| `RotateCcw`           | 8 (`pages/account/OrgWebhooksSection.tsx`)        | `rotate-ccw`         |                                                                                       |
| `RotateCw`            | 1 (`pages/account/OrgInvitationsTab.tsx`)         | `rotate-cw`          |                                                                                       |
| `Save`                | 1 (`pages/dashboard/Settings.tsx`)                | `save`               |                                                                                       |
| `ScanSearch`          | 1 (`pages/dashboard/PermissionsSync.tsx`)         | `scan-eye`           | gap, mapped: scan frame with an eye                                                   |
| `Search`              | 2 (`components/dashboard/shared.tsx`)             | `search`             |                                                                                       |
| `Send`                | 3 (`components/Sidebar.tsx`)                      | `send-horizontal`    | gap, mapped: same meaning                                                             |
| `Server`              | 2 (`pages/auth/steps/IdentifyStep.tsx`)           | `server`             |                                                                                       |
| `Settings`            | 2 (`components/Sidebar.tsx`)                      | `settings`           |                                                                                       |
| `Settings2`           | 1 (`pages/dashboard/Messaging.tsx`)               | `sliders-horizontal` | same meaning (adjust)                                                                 |
| `Shield`              | 3 (`components/Sidebar.tsx`)                      | `shield`             |                                                                                       |
| `ShieldAlert`         | 4 (`components/Sidebar.tsx`)                      | `shield-alert`       |                                                                                       |
| `ShieldCheck`         | 6 (`components/Sidebar.tsx`)                      | `shield-check`       |                                                                                       |
| `ShieldOff`           | 2 (`pages/account/OrganizationSettings.tsx`)      | `shield-off`         |                                                                                       |
| `Smartphone`          | 14 (`components/Sidebar.tsx`)                     | `smartphone`         |                                                                                       |
| `SquareTerminal`      | 2 (`components/Sidebar.tsx`)                      | `square-terminal`    |                                                                                       |
| `Star`                | 1 (`pages/account/Credentials.tsx`)               | **new `star`**       | Jiggicons gap; preferred sign-in method                                               |
| `Sun`                 | 1 (`components/Topbar.tsx`)                       | `sun`                |                                                                                       |
| `Tag`                 | 3 (`components/Sidebar.tsx`)                      | `tag`                |                                                                                       |
| `Trash2`              | 27 (`components/Sidebar.tsx`)                     | `trash`              | same meaning                                                                          |
| `TrendingUp`          | 2 (`pages/dashboard/Analytics.tsx`)               | `trending-up`        |                                                                                       |
| `Unlock`              | 2 (`pages/dashboard/UserDetail.tsx`)              | `unlock`             |                                                                                       |
| `Upload`              | 1 (`pages/dashboard/Branding.tsx`)                | `arrow-up-from-line` | gap, mapped: same meaning                                                             |
| `UserCheck`           | 2 (`components/Sidebar.tsx`)                      | `user-check`         |                                                                                       |
| `UserCircle`          | 1 (`components/Sidebar.tsx`)                      | `circle-user`        | renamed in Lucide                                                                     |
| `UserCog`             | 2 (`components/Sidebar.tsx`)                      | `user-cog`           |                                                                                       |
| `UserPlus`            | 5 (`pages/account/OrgMembersTab.tsx`)             | `user-plus`          |                                                                                       |
| `Users`               | 4 (`components/Sidebar.tsx`)                      | `users`              |                                                                                       |
| `Vault`               | 1 (`components/Sidebar.tsx`)                      | `vault`              |                                                                                       |
| `Webhook`             | 2 (`components/Sidebar.tsx`)                      | `webhook`            |                                                                                       |
| `X`                   | 3 (`pages/account/OrgAutoJoinTab.tsx`)            | `x`                  |                                                                                       |
| `XCircle`             | 7 (`components/StatusCard.tsx`)                   | `x-circle`           |                                                                                       |

### Mark roles: measurement and assignments

**How "on the glass" was measured.**

- A dark mark is a gradient whose id ends `-f<n>` or `-fa<n>` and whose stops are not the light pair `#fbfbfc→#d9d9de`.
- Its shapes are the body paths filled with it. The glass shapes are the body paths filled with a `-g` gradient. Masks are ignored.
- Both are drawn, each path with its own fill rule, on a 96×96 canvas scaled from the viewBox. A pixel counts when its alpha is above 0.5.
- The score is the mark's pixels inside the glass divided by all its pixels.

The measurement ran once, in a browser canvas, for this design. Its result is the `role` written into each spec, and the specs are the source of truth from then on.

**Light marks were measured the same way**, against the base and dark-mark shapes they are drawn on (`.egm/role-audit-light.json`). Of the 113 light marks, 111 have 80% or more of their area on those shapes. The other two, the lightning bolts in `cloud-lightning` (59%) and `database-zap` (79%), go on the hand-check list for batch 1's contact sheet.

The 495 dark-mark gradients not listed below get the role `mark`. The orchestrator checks the listed icons on batch 1's contact sheet.

**Marks on the ground, role `base` (46 gradients in 45 icons):** `brain-cog`, `cast`, `database-backup`, `database-zap`, `flag`, `gauge`, `git-branch-plus`, `hard-hat`, `headphone-off`, `log-out`, `mail-check`, `mail-plus`, `mail-search`, `mail-warning`, `mail-x`, `map-pin-house`, `map-pin-minus`, `map-pin-x`, `package-check`, `package-open`, `package-plus`, `package-search`, `package-x`, `paintbrush`, `phone-call`, `podcast`, `power-off`, `repeat-1`, `route-off`, `satellite-dish`, `scatter-chart`, `server-cog`, `server-crash`, `sparkles`, `sticker`, `swords`, `timer-reset`, `torus`, `unlink`, `volume-1`, `volume-2`, `volume-high`, `volume-x`, `wand`, `wifi-off`.

**Marks across the glass edge, role `markEdge` (93 gradients in 92 icons):** `alarm-clock-off`, `bath`, `bell-dot`, `bell-minus`, `bell-plus`, `bluetooth-off`, `boom-box`, `briefcase-business`, `bug-off`, `bug-play`, `calendar-arrow-down`, `calendar-arrow-up`, `calendar-minus`, `calendar-off`, `camera-off`, `clipboard-check`, `clipboard-copy`, `clipboard-list`, `clipboard-x`, `clock-alert`, `clock-arrow-down`, `clock-arrow-up`, `clock-check`, `clock-plus`, `cloud-lightning`, `cloud-off`, `cylinder`, `disc-2`, `dna-off`, `ear`, `earth-lock`, `eclipse`, `external-link`, `file-clock`, `file-code-2`, `file-cog`, `file-minus`, `file-pen`, `file-plus`, `file-warning`, `file-x`, `flower`, `flower-2`, `globe-lock`, `house-plus`, `image-down`, `image-minus`, `image-plus`, `image-up`, `keyboard-off`, `lightbulb-off`, `map-pin-off`, `map-plus`, `message-plus`, `mic-off`, `monitor-off`, `mouse-off`, `navigation-off`, `package`, `package-2`, `package-minus`, `phone-off`, `plug`, `printer-check`, `remove-formatting`, `scan`, `server-off`, `shield-off`, `smile-plus`, `strikethrough`, `timer-off`, `umbrella-off`, `user-check`, `user-cog`, `user-lock`, `user-minus`, `user-pen`, `user-plus`, `user-round-check`, `user-round-cog`, `user-round-minus`, `user-round-pen`, `user-round-plus`, `user-round-search`, `user-round-x`, `user-search`, `user-shield`, `user-x`, `video-off`, `videotape`, `volume-off`, `zap-off`.
