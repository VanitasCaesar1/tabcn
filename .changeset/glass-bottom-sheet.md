---
'react-native-tabcn-glass': minor
---

`BottomSheet` with `glass`: Apple's sheet on iOS 26, and on Android a glass sheet laid out as iOS's (floating 8 points in at partial heights, docked and opaque at full height, with iOS's dim, grabber and spring). The Android glass `Button` now sizes to its label instead of sticking to the top of a centred row. `react-native-gesture-handler` and `react-native-reanimated` are now declared peer dependencies; PanelUI already needs both.

Where TrueSheet (`@lodev09/react-native-true-sheet`, an optional peer dependency) is installed, the glass sheet is presented by it on both platforms: real detents from `snapPoints`, native drag and nested scrolling, with this package's glass inside on Android. Glass dialogs and sheets now dim the page's glass controls too, which an ordinary dim couldn't reach on Android.

Without TrueSheet, iOS presents SwiftUI's sheet through `@expo/ui` with the content filling the sheet at each height, instead of PanelUI's `native` sheet, which centred content that didn't match the sheet (a list opened with its title above the sheet's top edge).
