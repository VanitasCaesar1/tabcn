/**
 * Reader Dock's three tabs and the accent capsule behind the active one. The capsule glides
 * to the tab you pick; when the bar goes compact it slides to the bar's end and carries the
 * pause glyph, and the tabs' icons fade out. Presses are Material 3 Expressive: nothing
 * shrinks; the pressed shape squares its corners to `CornerSmall` on the fast spatial spring
 * (the accent capsule itself on the active tab, a faint state layer on the others).
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import * as Haptics from 'expo-haptics';
import { StyleSheet, View } from 'react-native';
import Animated, {
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  type WithSpringConfig,
  withSpring,
} from 'react-native-reanimated';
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
import { CORNER, PRESSED_LAYER } from './reader-dock-motion';

/** The accent capsule, `left` from the stage's left (it glides to a tab, or to the bar's end). */
export function ActivePill({
  left,
  corner,
  color,
}: {
  left: SharedValue<number>;
  /** Its corner radius: round at rest, squarer while pressed or paused. */
  corner: SharedValue<number>;
  color: SharedValue<string>;
}) {
  const style = useAnimatedStyle(() => ({
    left: left.value,
    borderRadius: corner.value,
    backgroundColor: color.value,
  }));
  return <Animated.View pointerEvents="none" style={[styles.pill, style]} />;
}

export function ReaderTabs({
  theme,
  collapse,
  compact,
  pillPressed,
  motion,
  haptics,
}: {
  theme: ReaderDockTheme;
  collapse: SharedValue<number>;
  /** True once the bar is compact: the tabs are out of sight, so they take no touches. */
  compact: boolean;
  /** Set to 1 while the active tab is pressed: the accent capsule squares its corners. */
  pillPressed: SharedValue<number>;
  motion: { spatialFast: WithSpringConfig; effectsFast: WithSpringConfig };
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
          <Tab
            key={tab.key}
            tab={tab}
            theme={theme}
            collapse={collapse}
            pillPressed={pillPressed}
            motion={motion}
            haptics={haptics}
          />
        ))}
      </TabList>
    </View>
  );
}

function Tab({
  tab,
  theme,
  collapse,
  pillPressed,
  motion,
  haptics,
}: {
  tab: TabItem;
  theme: ReaderDockTheme;
  collapse: SharedValue<number>;
  pillPressed: SharedValue<number>;
  motion: { spatialFast: WithSpringConfig; effectsFast: WithSpringConfig };
  haptics: boolean;
}) {
  const focused = tab.focused;
  // The state layer of an inactive tab: it fades in (effects spring) and squares its corners
  // (spatial spring) while pressed.
  const layer = useSharedValue(0);
  const corner = useSharedValue(LAYER_HEIGHT / 2);
  const press = (down: boolean) => {
    if (down) {
      // The active tab's pressed shape is the accent capsule; the others show a state layer.
      if (focused) pillPressed.value = 1;
      else {
        layer.value = withSpring(1, motion.effectsFast);
        corner.value = withSpring(CORNER.small, motion.spatialFast);
      }
      return;
    }
    // Release both, whatever this tab was when the finger came down: the tab can become (or stop
    // being) the active one while it is held.
    pillPressed.value = 0;
    layer.value = withSpring(0, motion.effectsFast);
    corner.value = withSpring(LAYER_HEIGHT / 2, motion.spatialFast);
  };
  const layerStyle = useAnimatedStyle(() => ({
    opacity: layer.value * PRESSED_LAYER,
    borderRadius: corner.value,
  }));
  // The side icons fade in about 0.1 s of the collapse; the active one is gone in a frame or two,
  // as the pause glyph takes its place.
  const fade = useAnimatedStyle(() => ({
    opacity: 1 - Math.min(1, collapse.value * (focused ? 8 : 2.2)),
  }));
  return (
    <TabButton
      tab={tab}
      scale={1}
      style={styles.tab}
      onPressIn={() => {
        press(true);
        if (haptics && !focused) Haptics.selectionAsync();
      }}
      onPressOut={() => press(false)}
    >
      <Animated.View
        pointerEvents="none"
        style={[styles.layer, { backgroundColor: theme.idle }, layerStyle]}
      />
      <Animated.View style={fade}>
        <ColorFade color={focused ? theme.active : theme.idle} style={styles.icon}>
          {(color) => tab.renderIcon?.({ focused, color, size: ICON })}
        </ColorFade>
      </Animated.View>
    </TabButton>
  );
}

/** An inactive tab's pressed state layer: as tall as the accent capsule, inside its own slot. */
const LAYER_HEIGHT = PILL_HEIGHT;
const LAYER_WIDTH = 64;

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
  layer: {
    position: 'absolute',
    width: LAYER_WIDTH,
    height: LAYER_HEIGHT,
    borderCurve: 'continuous',
  },
  icon: { width: ICON, height: ICON, alignItems: 'center', justifyContent: 'center' },
});
