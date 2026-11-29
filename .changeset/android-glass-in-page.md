---
'react-native-tabcn-glass': minor
'react-native-tabcn-menu': patch
---

On Android, glass is drawn as part of the page instead of in an overlay above the window: views drawn after a glass control now cover it (toasts, headers, sheets, the navigation bar), and it scrolls, scales, fades and stretches with the page in the same frame. Glass now refracts other glass and the dim. The sheet and dialog dim is a plain view. The native module's API version is now 4, so this requires a native rebuild; an app whose native build is older falls back to PanelUI's controls.
