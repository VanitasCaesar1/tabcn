/**
 * Track Dock's top row: the round back button and the glass capsule of icon tabs. The active
 * tab sits in a dark inner capsule that glides to the new tab on tabcnSpring; its icon is in the
 * track's accent colour and the others are dim, crossfading as the capsule arrives.
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import * as Haptics from 'expo-haptics';
import { I18nManager, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import {
  PressableScale,
  TabButton,
  type TabItem,
  TabList,
  useFocusProgress,
  useTabBar,
  useTabIndicator,
} from 'react-native-tabcn';
import type { TrackDockColors } from './track-dock';
import { Glass, type Surface } from './track-dock-glass';
import { BackIcon } from './track-dock-icons';

/** One tab's cell, and the row's height: both the back button and the capsule are 52 pt tall. */
export const TAB_WIDTH = 62;
export const ROW_HEIGHT = 52;
/** The dark inner capsule sits 2.5 pt in from its cell's sides and 2 pt from its top and bottom. */
const CIRCLE_INSET_X = 2.5;
const CIRCLE_INSET_Y = 2;
const ICON = 32;
const BACK_ICON = 30;

interface Look {
  surface: Surface;
  tint: 'light' | 'dark';
  colors: TrackDockColors;
  intensity: number;
}

export function BackButton({
  look,
  accent,
  label,
  onPress,
  haptics,
}: {
  look: Look;
  accent: string;
  label: string;
  onPress: () => void;
  haptics: boolean;
}) {
  return (
    <PressableScale
      accessibilityLabel={label}
      onPress={onPress}
      onPressIn={haptics ? () => Haptics.selectionAsync() : undefined}
      scale={0.92}
      style={[styles.back, { boxShadow: `0 4px 18px ${look.colors.shadow}` }]}
    >
      <Glass {...look} />
      {/* The chevron points to the start: it mirrors in a right-to-left layout. */}
      <View style={I18nManager.isRTL ? styles.mirrored : null}>
        <BackIcon color={accent} size={BACK_ICON} />
      </View>
    </PressableScale>
  );
}

export function TabCapsule({
  look,
  accent,
  haptics,
  room,
}: {
  look: Look;
  accent: string;
  haptics: boolean;
  /** The most width the capsule may take: on a narrow screen its tabs narrow to fit. */
  room: number;
}) {
  const { tabs } = useTabBar();
  const width = Math.min(TAB_WIDTH * tabs.length, room);
  return (
    <View style={[styles.capsule, { width, boxShadow: `0 4px 18px ${look.colors.shadow}` }]}>
      <Glass {...look} />
      <TabList style={styles.list}>
        <Row colors={look.colors} accent={accent} haptics={haptics} />
      </TabList>
    </View>
  );
}

/** The inner capsule and the tabs, under `TabList`, which the indicator has to be inside. */
function Row({
  colors,
  accent,
  haptics,
}: {
  colors: TrackDockColors;
  accent: string;
  haptics: boolean;
}) {
  const { tabs } = useTabBar();
  const indicator = useTabIndicator({ inset: { x: CIRCLE_INSET_X, y: CIRCLE_INSET_Y } });
  return (
    <>
      <Animated.View
        pointerEvents="none"
        style={[indicator.style, styles.circle, { backgroundColor: colors.circle }]}
      />
      {tabs.map((tab) => (
        <Tab key={tab.key} tab={tab} colors={colors} accent={accent} haptics={haptics} />
      ))}
    </>
  );
}

function Tab({
  tab,
  colors,
  accent,
  haptics,
}: {
  tab: TabItem;
  colors: TrackDockColors;
  accent: string;
  haptics: boolean;
}) {
  // Dim to accent, following the tab's focus: the inner capsule arrives as the colour does.
  const focus = useFocusProgress(tab);
  const on = useAnimatedStyle(() => ({ opacity: focus.value }));
  const off = useAnimatedStyle(() => ({ opacity: 1 - focus.value }));
  return (
    <TabButton
      tab={tab}
      scale={0.94}
      style={styles.tab}
      onPressIn={haptics && !tab.focused ? () => Haptics.selectionAsync() : undefined}
    >
      <Animated.View style={[StyleSheet.absoluteFill, styles.center, off]}>
        {tab.renderIcon?.({ focused: false, color: colors.foreground, size: ICON })}
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, styles.center, on]}>
        {tab.renderIcon?.({ focused: true, color: accent, size: ICON })}
      </Animated.View>
    </TabButton>
  );
}

const styles = StyleSheet.create({
  back: {
    width: ROW_HEIGHT,
    height: ROW_HEIGHT,
    borderRadius: ROW_HEIGHT / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mirrored: { transform: [{ scaleX: -1 }] },
  capsule: { height: ROW_HEIGHT, borderRadius: ROW_HEIGHT / 2 },
  list: { flex: 1, flexDirection: 'row' },
  circle: { borderRadius: 999, borderCurve: 'continuous' },
  // Equal shares of the capsule: TAB_WIDTH each, less on a screen too narrow for that.
  tab: { flex: 1, height: ROW_HEIGHT, alignItems: 'center', justifyContent: 'center' },
  center: { alignItems: 'center', justifyContent: 'center' },
});
