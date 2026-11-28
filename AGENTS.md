# tabcn: agent notes

Monorepo (Bun workspaces, hoisted `node_modules`). Read README.md for the layout.

- `packages/tabcn`: the foundation library, built with react-native-builder-bob. Keep the public API small; every export is a long-term promise.
- `apps/example`: Expo SDK 58 + Expo Router app. Routes live in `src/app/`. Use `bunx expo install <pkg>` to add Expo-compatible versions. Expo changes every SDK: check https://docs.expo.dev/versions/v58.0.0/ (and https://docs.expo.dev/llms.txt) instead of relying on memory.
- `registry/`: copyable designs. They may import only from `react-native-tabcn`, React Native, and the dependencies listed in their own registry entry.
- Expo Router 58 ships its own fork of React Navigation's bottom tabs (`expo-router/js-tabs`, types from `expo-router/react-navigation`). The foundation must work with both that fork and `@react-navigation/bottom-tabs`.
- New public API or install-flow changes start as a doc in `docs/designs/`.
- Native `ios/` and `android/` folders under `apps/` are generated; never edit them by hand.
- `packages/glass` (`react-native-tabcn-glass`, see `docs/designs/glass-controls.md`): the Android glass engine and the glass `Button` and `Switch`. Its `android/` folder is source: a fork of rit3zh/expo-glass-custom-menu (MIT, credited in `packages/glass/NOTICE`), compiled by `.github/workflows/glass-android.yml` on every pull request that touches it, the menu or Seek. Keep `GlassCapability.ApiVersion` (Kotlin) and `GLASS_API_VERSION` (`packages/glass/src/native.ts`) equal, and bump both when the native props or events change.
- `packages/menu` (`react-native-tabcn-menu`, see `docs/designs/menu.md`): one PanelUI-style menu drawn by Apple's menu on iOS (`@expo/ui`), a Liquid Glass menu on Android 13+ (the glass package's module), and PanelUI's menu elsewhere. `react-native-tabcn` never imports either package.
- The README shows every design moving (`assets/readme/<id>.gif`, linked to its page on the site). Adding a design or changing how one looks means updating its GIF, the site's recording in `apps/site/public/videos/`, and its link-preview image (`python3 apps/site/scripts/og-images.py <recordings dir>`) in the same change.
- Changing how a design looks also means re-running `apps/site/scripts/bar-loops.py <recordings dir>` (the home page's bar loops in `apps/site/public/bars/`).
- For a polished demo video (a framed iPhone, a camera that zooms in on each touch and follows a drag, touch rings, 60 fps), use `python3 apps/site/scripts/studio.py record|render <out dir> <id>`; it plays the same `demo-actions.ts` steps. Turn off Expo Go's floating tools button first.
- Record designs with `apps/site/scripts/record.sh <out dir> <id>...` (one prepared simulator, Expo Go, the example app's Metro), then `encode.py`, `bar-loops.py` and `og-images.py` on the same recordings; the script's header lists the steps. Demo screens are the app scenes in `apps/example/src/scenes/` (`design-tags.ts` assigns them); panels are driven by the steps in `apps/example/src/demo-actions.ts`.
- `main` is protected: work on a short-lived branch and open a pull request; CI's `check` must pass before it merges.

Before declaring work done: `bun run check`. For example-app changes, also `cd apps/example && bunx expo-doctor`.
