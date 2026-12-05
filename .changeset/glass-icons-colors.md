---
'react-native-tabcn-glass-icons': minor
---

Add role-based icon recolouring via the `colors` prop (`GlassIconColors`) and two exported presets, `nightColors` and `paperColors`, for dark ink and warm paper surfaces. On the web, `colors` accepts CSS variables (`var(--...)`) rendered via inline `stop-color` styles; unset roles fall back to `tint` and the spec colours.

Mark `react-native` and `react-native-svg` optional in `peerDependenciesMeta` so DOM-only apps can install `./web` without React Native peers, and drop the React Native prop/component types (`GlassIconNativeProps`, `GlassIconProps`, `GlassIconComponent`) from the `./web` barrel exports.
