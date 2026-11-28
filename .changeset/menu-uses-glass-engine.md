---
'react-native-tabcn-menu': minor
---

The Android glass menu now draws with `react-native-tabcn-glass`, which holds the native glass engine for the menu and the glass controls, so an app has one native module and one overlay per screen. It installs with the menu as a dependency; nothing changes in your code. PanelUI's dropdown panel also gets a 240-point minimum width, which stops its rows collapsing on Android.
