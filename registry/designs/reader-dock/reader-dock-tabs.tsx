/**
 * Reader Dock's three tabs and the accent capsule behind the active one. The capsule glides
 * to the tab you pick; when the bar goes compact it slides to the bar's end and carries the
 * pause glyph, and the tabs' icons fade out.
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import * as Haptics from 'expo-haptics';
import { StyleSheet, View } from 'react-native';
import Animated, { type SharedValue, useAnimatedStyle } from 'react-native-reanimated';
import { TabButton, type TabItem, TabList, useTabBar } from 'react-native-tabcn';
import type { ReaderDockTheme } from './reader-dock';
import { ColorFade } from './reader-dock-color';
import {
  BAR_HEIGHT,
  CARD_WIDTH,
  ICON,
  PILL_HEIGHT,
  PILL_INSET,
  PILL_WIDTH,
  TAB_PITCH,
} from './reader-dock-geometry';

/** The accent capsule, `left` from the stage's left (it glides to a tab, or to the bar's end). */
export function ActivePill({
  left,
  color,
}: {
  left: SharedValue<number>;
  color: SharedValue<string>;
}) {
  const style = useAnimatedStyle(() => ({ left: left.value, backgroundColor: color.value }));
  return <Animated.View pointerEvents="none" style={[styles.pill, style]} />;
}

export function ReaderTabs({
  theme,
  collapse,
  compact,
  haptics,
}: {
  theme: ReaderDockTheme;
  collapse: SharedValue<number>;
  /** True once the bar is compact: the tabs are out of sight, so they take no touches. */
  compact: boolean;
  haptics: boolean;
}) {
  const { tabs } = useTabBar();
  const width = TAB_PITCH * tabs.length;
  return (
    <View
      pointerEvents={compact ? 'none' : 'box-none'}
      aria-hidden={compact}
      accessibilityElementsHidden={compact}
      importantForAccessibility={compact ? 'no-hide-descendants' : 'auto'}
      style={[styles.list, { left: (CARD_WIDTH - width) / 2, width }]}
    >
      <TabList style={styles.row}>
        {tabs.map((tab) => (
          <Tab key={tab.key} tab={tab} theme={theme} collapse={collapse} haptics={haptics} />
        ))}
      </TabList>
    </View>
  );
}

function Tab({
  tab,
  theme,
  collapse,
  haptics,
}: {
  tab: TabItem;
  theme: ReaderDockTheme;
  collapse: SharedValue<number>;
  haptics: boolean;
}) {
  const focused = tab.focused;
  // The side icons fade in about 0.1 s of the collapse; the active one is gone in a frame or two,
  // as the pause glyph takes its place.
  const fade = useAnimatedStyle(() => ({
    opacity: 1 - Math.min(1, collapse.value * (focused ? 8 : 2.2)),
  }));
  return (
    <TabButton
      tab={tab}
      scale={0.94}
      style={styles.tab}
      onPressIn={haptics && !focused ? () => Haptics.selectionAsync() : undefined}
    >
      <Animated.View style={fade}>
        <ColorFade color={focused ? theme.active : theme.idle} style={styles.icon}>
          {(color) => tab.renderIcon?.({ focused, color, size: ICON })}
        </ColorFade>
      </Animated.View>
    </TabButton>
  );
}

const styles = StyleSheet.create({
  pill: {
    position: 'absolute',
    bottom: PILL_INSET,
    width: PILL_WIDTH,
    height: PILL_HEIGHT,
    borderRadius: PILL_HEIGHT / 2,
    borderCurve: 'continuous',
  },
  list: { position: 'absolute', bottom: 0, height: BAR_HEIGHT },
  row: { height: BAR_HEIGHT },
  tab: { width: TAB_PITCH, height: BAR_HEIGHT, alignItems: 'center', justifyContent: 'center' },
  icon: { width: ICON, height: ICON, alignItems: 'center', justifyContent: 'center' },
});
