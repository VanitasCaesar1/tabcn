/**
 * Stretch Tabs: a flat, light bar of outlined icons. The active tab sits in a soft grey pill
 * and its icon turns solid. Press and slide along the bar: the pill leaves its tab and
 * follows the finger, stretching like liquid (its leading edge runs ahead, its trailing edge
 * lags), each icon fills as the pill passes over it, and a dark label with the name of the
 * tab under the finger rides above the bar. Lift to choose the tab under the finger. A tap
 * crossfades the pill to the new tab without travelling, and shows the label while held.
 *
 * Scrubbing comes from `TabScrub` in 'react-native-tabcn/gestures', so this design needs
 * `react-native-gesture-handler` and a `GestureHandlerRootView` around the app. A tap is
 * still a tap; a vertical swipe (the home indicator) is left to the system. Pass
 * `scrub={false}` for a plain bar (taps only).
 *
 * ```tsx
 * <Tabs tabBar={tabBar(<StretchTabs />)} screenOptions={{ headerShown: false }} />
 * ```
 *
 * The pill glides on tabcnSpring; its trailing edge follows that glide on a second, softer
 * spring. Colours and icons swap in about 70 ms. The label scales in over 110 ms and fades
 * out over 80 ms. With "reduce motion" on, the pill moves tab by tab with no stretch and
 * everything else changes at once. The label is for sighted users: screen readers read the
 * tabs as usual.
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import * as Haptics from 'expo-haptics';
// 'react-native-tabcn/gestures' needs react-native-gesture-handler (an optional peer of tabcn). Importing it
// here names it as this design's own dependency, so `shadcn add` installs it.
import 'react-native-gesture-handler';
import { useEffect, useRef, useState } from 'react';
import {
  I18nManager,
  type LayoutChangeEvent,
  StyleSheet,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  type SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {
  BadgeCount,
  TabBarRoot,
  TabButton,
  type TabItem,
  tabcnTiming,
  useFocusProgress,
  useTabBar,
  useTabIndicator,
} from 'react-native-tabcn';
import { TabScrub } from 'react-native-tabcn/gestures';

const light = {
  /** The bar: the same grey as the page behind it, so it has no edge. Measured #f0f0f0. */
  background: '#f0f0f0',
  /** The pill behind the active tab, and under the finger while scrubbing. Measured #e3e3e3. */
  pill: '#e3e3e3',
  /** The faint resting pill on the last tab (`lastTabHint`). Measured #eaeaea. */
  hint: '#eaeaea',
  /** Laid over a pressed tab's pill. */
  pressed: 'rgba(0, 0, 0, 0.06)',
  /** Idle (outline) icons. */
  icon: '#454545',
  /** The active (solid) icon. */
  active: '#1d1d1d',
  /** The label's fill and its text. Measured #303030. */
  label: '#303030',
  labelText: '#ffffff',
  /** Badge fill, drawn only when a tab sets `tabBarBadge`. */
  badge: '#d93025',
  badgeText: '#ffffff',
};

const dark: StretchTabsColors = {
  background: '#1b1b1d',
  pill: '#303033',
  hint: '#27272a',
  pressed: 'rgba(255, 255, 255, 0.08)',
  icon: '#c4c4c8',
  active: '#f3f3f5',
  label: '#e6e6e9',
  labelText: '#1b1b1d',
  badge: '#f28b82',
  badgeText: '#1b1b1d',
};

export type StretchTabsColors = typeof light;

/** A tab's place in the list. */
type Frame = { x: number; width: number };

export interface StretchTabsProps {
  colors?: Partial<StretchTabsColors>;
  /** The light or dark palette. Default: the system's. */
  scheme?: 'light' | 'dark';
  /** A selection haptic on press and for each tab the finger crosses. Default true. */
  haptics?: boolean;
  /** Press and slide along the bar to move through the tabs. Default true. */
  scrub?: boolean;
  /** Keeps a faint pill on the last tab even when it isn't active, as the clip's sparkles tab does. Default true. */
  lastTabHint?: boolean;
}

export function StretchTabs({
  colors: custom,
  scheme,
  haptics = true,
  scrub = true,
  lastTabHint = true,
}: StretchTabsProps) {
  const system = useColorScheme();
  const colors = { ...((scheme ?? system) === 'dark' ? dark : light), ...custom };
  const { tabs, activeIndex } = useTabBar();
  const { width: screenWidth } = useWindowDimensions();
  // The width the list is centred in: the bar's, which can be narrower than the window (safe
  // area insets in landscape, a padded bar).
  const [areaWidth, setAreaWidth] = useState(screenWidth);

  // 1 while the liquid pill is out (from the scrub's start until it has landed), 0 otherwise.
  const liquid = useSharedValue(0);
  const labelShown = useSharedValue(0);
  const pressedCx = useSharedValue(0);
  // Where the liquid pill starts when a slide begins: the tab under the finger.
  const startFrame = useSharedValue<Frame | null>(null);
  const frames = useRef<Frame[]>([]);
  const settle = useRef<ReturnType<typeof setTimeout> | null>(null);
  // True from a scrub's start to its end (the pill may still be landing after that).
  const scrubbing = useRef(false);
  // The tab under the finger while scrubbing (null otherwise) and the one the label names.
  const [hover, setHover] = useState<number | null>(null);
  const [labelIndex, setLabelIndex] = useState(0);
  // Where the last tab sits in the list, for its resting pill.
  const [lastFrame, setLastFrame] = useState<{ x: number; width: number } | null>(null);
  const latest = useRef(activeIndex);
  latest.current = activeIndex;

  useEffect(
    () => () => {
      if (settle.current !== null) clearTimeout(settle.current);
    },
    [],
  );

  // A change to the tabs or to scrubbing rebuilds the scrub gesture, which can drop a scrub in
  // progress without its end: put everything back to rest. The last tab's hint follows the
  // new count (its frame may not change, so no layout event would move it).
  const count = tabs.length;
  const mounted = useRef(false);
  // biome-ignore lint/correctness/useExhaustiveDependencies: resets whenever scrubbing is turned on or off.
  useEffect(() => {
    frames.current.length = count;
    const last = frames.current[count - 1];
    setLastFrame((was) =>
      !last ? null : was?.x === last.x && was.width === last.width ? was : { ...last },
    );
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (settle.current !== null) clearTimeout(settle.current);
    settle.current = null;
    scrubbing.current = false;
    liquid.value = 0;
    labelShown.value = 0;
    setHover(null);
  }, [count, scrub, liquid, labelShown]);

  const tabsWidth = Math.min(tabs.length * TAB_WIDTH, areaWidth);
  // How far the label may reach past the list's ends and stay inside the bar.
  const room = Math.max(0, (areaWidth - tabsWidth) / 2 - LABEL_MARGIN);

  const onScrubStart = (tab: TabItem) => {
    if (settle.current !== null) clearTimeout(settle.current);
    settle.current = null;
    scrubbing.current = true;
    liquid.value = 1;
    // The slide owns the label from here: the press that started it may be cancelled under it.
    labelShown.value = withTiming(1, LABEL_IN);
    setHover(tab.index);
    setLabelIndex(tab.index);
  };
  const onTabCross = (tab: TabItem) => {
    if (haptics) Haptics.selectionAsync();
    setHover(tab.index);
    setLabelIndex(tab.index);
  };
  const onScrubEnd = (tab: TabItem | null) => {
    scrubbing.current = false;
    labelShown.value = withTiming(0, LABEL_OUT);
    setHover(tab ? tab.index : latest.current);
    // The pill lands on the tab under the finger, then the tab's own pill takes over.
    settle.current = setTimeout(() => {
      settle.current = null;
      liquid.value = 0;
      setHover(null);
    }, LAND_MS);
  };

  return (
    <TabBarRoot placement="docked" style={{ backgroundColor: colors.background }}>
      <View
        style={styles.centred}
        onLayout={(e) => {
          const width = e.nativeEvent.layout.width;
          setAreaWidth((was) => (was === width ? was : width));
        }}
      >
        <TabScrub
          enabled={scrub}
          onScrubStart={onScrubStart}
          onTabCross={onTabCross}
          onScrubEnd={onScrubEnd}
          style={styles.list}
        >
          {lastTabHint && lastFrame ? (
            // Under the liquid pill, so the pill covers it as it passes.
            <View
              pointerEvents="none"
              style={[
                styles.hint,
                PHYSICAL_LEFT,
                {
                  backgroundColor: colors.hint,
                  width: lastFrame.width - PILL_INSET_X * 2,
                  transform: [{ translateX: lastFrame.x + PILL_INSET_X }],
                },
              ]}
            />
          ) : null}
          <StretchLayer
            colors={colors}
            liquid={liquid}
            labelShown={labelShown}
            pressedCx={pressedCx}
            startFrame={startFrame}
            label={tabs[labelIndex]?.label ?? ''}
            listWidth={tabsWidth}
            room={room}
          />
          {tabs.map((tab) => (
            <Tab
              key={tab.key}
              tab={tab}
              colors={colors}
              filled={hover !== null ? hover === tab.index : tab.focused}
              liquid={liquid}
              haptics={haptics}
              onLayout={(e) => {
                const { x, width } = e.nativeEvent.layout;
                frames.current[tab.index] = { x, width };
                if (tab.index === tabs.length - 1) {
                  setLastFrame((was) => (was?.x === x && was.width === width ? was : { x, width }));
                }
              }}
              onPressIn={() => {
                // A touch during the pill's landing ends the landing: the tap takes over.
                if (settle.current !== null) {
                  clearTimeout(settle.current);
                  settle.current = null;
                  liquid.value = 0;
                  setHover(null);
                }
                setLabelIndex(tab.index);
                const frame = frames.current[tab.index];
                pressedCx.value = frame ? frame.x + frame.width / 2 : 0;
                labelShown.value = withTiming(1, LABEL_IN);
                // The finger lands before it moves far enough to scrub, so the hidden pill can
                // wait under it here: a slide then starts from this tab, not from the active one
                // (which may be far away).
                if (frame) startFrame.value = { ...frame };
              }}
              onPressOut={() => {
                // A slide that took over from this press keeps the label until it ends.
                if (!scrubbing.current) labelShown.value = withTiming(0, LABEL_OUT);
              }}
            />
          ))}
        </TabScrub>
      </View>
    </TabBarRoot>
  );
}

/**
 * The liquid pill and the label, both inside the tab list. The pill follows the finger on
 * the foundation's indicator (a spring) and shows only while a scrub is on; its trailing edge
 * follows that on a second, softer spring, so the pill is longer while it moves and round
 * again once it stops. The label sits above the pill: over the pressed tab at first, then
 * over the pill's middle while scrubbing.
 */
function StretchLayer({
  colors,
  liquid,
  labelShown,
  pressedCx,
  startFrame,
  label,
  listWidth,
  room,
}: {
  colors: StretchTabsColors;
  liquid: SharedValue<number>;
  labelShown: SharedValue<number>;
  pressedCx: SharedValue<number>;
  startFrame: SharedValue<Frame | null>;
  label: string;
  listWidth: number;
  room: number;
}) {
  const reduceMotion = useReducedMotion();
  const ind = useTabIndicator({ inset: { x: PILL_INSET_X, y: PILL_INSET_Y } });
  const tailLeft = useSharedValue(0);
  const tailRight = useSharedValue(0);
  const labelWidth = useSharedValue(0);

  // Each trailing edge chases its leading twin on a softer spring. Hidden, or with reduce
  // motion on, it doesn't chase: it is already there when the scrub starts.
  useAnimatedReaction(
    () => ind.x.value,
    (left) => {
      if (liquid.value === 0 || reduceMotion || !ind.ready.value) tailLeft.value = left;
      else tailLeft.value = withSpring(left, TAIL_SPRING);
    },
  );
  useAnimatedReaction(
    () => ind.x.value + ind.width.value,
    (right) => {
      if (liquid.value === 0 || reduceMotion || !ind.ready.value) tailRight.value = right;
      else tailRight.value = withSpring(right, TAIL_SPRING);
    },
  );

  // A finger landed: while the pill is hidden, put it (both edges) on the tab under the finger,
  // so a slide starts there instead of gliding over from the active tab. A visible pill is
  // never moved: that would snap it back under a finger already sliding.
  useAnimatedReaction(
    () => startFrame.value,
    (frame) => {
      if (!frame || liquid.value !== 0) return;
      const left = frame.x + PILL_INSET_X;
      const right = frame.x + frame.width - PILL_INSET_X;
      ind.x.value = left;
      ind.width.value = right - left;
      tailLeft.value = left;
      tailRight.value = right;
    },
  );

  const pill = useAnimatedStyle(() => {
    const left = Math.min(ind.x.value, tailLeft.value);
    const right = Math.max(ind.x.value + ind.width.value, tailRight.value);
    return {
      opacity: ind.ready.value ? liquid.value : 0,
      width: right - left,
      height: ind.height.value,
      transform: [{ translateX: left }, { translateY: ind.y.value }],
    };
  });

  const tooltip = useAnimatedStyle(() => {
    const centre = liquid.value > 0 ? ind.x.value + ind.width.value / 2 : pressedCx.value;
    const w = labelWidth.value;
    // In the lane, which starts `room` before the list.
    const x = Math.min(Math.max(centre - w / 2, -room), listWidth + room - w) + room;
    const s = labelShown.value;
    return {
      opacity: s,
      transform: [{ translateX: x }, { translateY: (1 - s) * 6 }, { scale: 0.6 + 0.4 * s }],
    };
  });

  return (
    <>
      <Animated.View
        pointerEvents="none"
        style={[styles.liquid, PHYSICAL_LEFT, { backgroundColor: colors.pill }, pill]}
      />
      {/* The label's lane reaches past the list's ends by `room`, so a long name isn't cut to
          the list's width (two tabs make a short list). */}
      <View
        pointerEvents="none"
        // Decorative: the tabs already say their names.
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden
        style={[styles.lane, PHYSICAL_LEFT, { left: -room, width: listWidth + room * 2 }]}
      >
        <Animated.View
          onLayout={(e: LayoutChangeEvent) => {
            labelWidth.value = e.nativeEvent.layout.width;
          }}
          style={[styles.label, PHYSICAL_LEFT, { backgroundColor: colors.label }, tooltip]}
        >
          <Text
            numberOfLines={1}
            maxFontSizeMultiplier={1.2}
            style={[styles.labelText, { color: colors.labelText }]}
          >
            {label}
          </Text>
        </Animated.View>
      </View>
    </>
  );
}

function Tab({
  tab,
  colors,
  filled,
  liquid,
  haptics,
  onLayout,
  onPressIn,
  onPressOut,
}: {
  tab: TabItem;
  colors: StretchTabsColors;
  /** Draw the solid icon: the active tab's, or the tab under the finger while scrubbing. */
  filled: boolean;
  liquid: SharedValue<number>;
  haptics: boolean;
  onLayout: (e: LayoutChangeEvent) => void;
  onPressIn: () => void;
  onPressOut: () => void;
}) {
  const selected = useFocusProgress(tab, SWAP);
  const pressed = useSharedValue(0);
  const fill = useSharedValue(filled ? 1 : 0);
  useEffect(() => {
    fill.value = withTiming(filled ? 1 : 0, SWAP);
  }, [filled, fill]);

  // The tab's own pill shows when the tab is active or pressed, except while the liquid pill
  // stands in for it.
  const base = useAnimatedStyle(() => ({
    opacity: Math.max(selected.value, pressed.value) * (1 - liquid.value),
  }));
  const press = useAnimatedStyle(() => ({
    opacity: pressed.value * selected.value * (1 - liquid.value),
  }));
  const outline = useAnimatedStyle(() => ({ opacity: 1 - fill.value }));
  const solid = useAnimatedStyle(() => ({ opacity: fill.value }));

  return (
    <TabButton
      tab={tab}
      style={styles.tab}
      onLayout={onLayout}
      onPressIn={() => {
        pressed.value = withTiming(1, PRESS_IN);
        if (haptics) Haptics.selectionAsync();
        onPressIn();
      }}
      onPressOut={() => {
        pressed.value = withTiming(0, PRESS_OUT);
        onPressOut();
      }}
    >
      <Animated.View style={[styles.pill, { backgroundColor: colors.pill }, base]} />
      <Animated.View style={[styles.pill, { backgroundColor: colors.pressed }, press]} />
      {tab.renderIcon ? (
        <View>
          <Animated.View style={outline}>
            {tab.renderIcon({ focused: false, color: colors.icon, size: ICON })}
          </Animated.View>
          <Animated.View style={[StyleSheet.absoluteFill, solid]}>
            {tab.renderIcon({ focused: true, color: colors.active, size: ICON })}
          </Animated.View>
          <Badge badge={tab.badge} colors={colors} />
        </View>
      ) : (
        <Text
          numberOfLines={1}
          maxFontSizeMultiplier={1.3}
          style={[styles.fallback, { color: filled ? colors.active : colors.icon }]}
        >
          {tab.label}
        </Text>
      )}
    </TabButton>
  );
}

/**
 * A badge at the icon's top right, drawn only when the tab sets one: an empty badge ('') is a
 * dot, a number a count. Hidden from screen readers: `TabButton` reads it with the label.
 */
function Badge({ badge, colors }: { badge: TabItem['badge']; colors: StretchTabsColors }) {
  if (badge == null) return null;
  const text = String(badge).trim();
  if (!text) return <View style={[styles.dot, { backgroundColor: colors.badge }]} />;
  const textStyle = [styles.badgeText, { color: colors.badgeText }];
  return (
    <View
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
      style={[styles.count, { backgroundColor: colors.badge }]}
    >
      {typeof badge === 'number' ? (
        <BadgeCount value={badge} textStyle={textStyle} />
      ) : (
        <Text numberOfLines={1} maxFontSizeMultiplier={1.3} style={[textStyle, styles.badgeCap]}>
          {text}
        </Text>
      )}
    </View>
  );
}

// Sizes in points. The clip is 1278 px wide and was taken to be a 412 dp phone, so 3.1 px per dp.
const ICON = 24;
const TAB_WIDTH = 82;
const TAB_HEIGHT = 58;
const PILL_HEIGHT = 42;
const PILL_INSET_X = 9;
const PILL_INSET_Y = (TAB_HEIGHT - PILL_HEIGHT) / 2;
const LABEL_HEIGHT = 30;
/** From the pill's top edge up to the label's bottom edge: 13 pt; the list's top is 8 pt above the pill. */
const LABEL_GAP = 5;
const LABEL_MARGIN = 8;
/** How long the liquid pill has to land on its tab before the tab's own pill replaces it. */
const LAND_MS = 420;

/**
 * The trailing edge's spring: critically damped like `tabcnSpring` but softer in its own right,
 * so the edge lags the leading one by about 75 ms (about 20 pt at a finger's 270 pt/s).
 */
const TAIL_SPRING = {
  stiffness: 700,
  damping: 53,
  mass: 1,
  overshootClamping: true,
  reduceMotion: ReduceMotion.System,
};
/** Colours, icons and the tab's pill swap in a few frames, as in the clip. */
const SWAP = {
  ...tabcnTiming,
  duration: 70,
  easing: Easing.out(Easing.quad),
};
const PRESS_IN = {
  duration: 50,
  easing: Easing.out(Easing.quad),
  reduceMotion: ReduceMotion.System,
};
const PRESS_OUT = {
  duration: 120,
  easing: Easing.out(Easing.quad),
  reduceMotion: ReduceMotion.System,
};
const LABEL_IN = {
  duration: 110,
  easing: Easing.out(Easing.cubic),
  reduceMotion: ReduceMotion.System,
};
/** Exits take about 70% of the enter. Nobody tapped it away, so it eases in. */
const LABEL_OUT = {
  duration: 80,
  easing: Easing.in(Easing.quad),
  reduceMotion: ReduceMotion.System,
};

/**
 * The pills and the label are placed by physical offsets from the list's left edge, but in a
 * right-to-left layout React Native reads `left` as the start edge, the right, unless the app
 * turned that swap off. Pin them to the physical left either way.
 */
const PHYSICAL_LEFT =
  I18nManager.isRTL && (I18nManager.getConstants?.().doLeftAndRightSwapInRTL ?? true)
    ? { right: 0 }
    : { left: 0 };

const styles = StyleSheet.create({
  centred: { alignItems: 'center' },
  list: {
    // Fits the screen when the tabs' full width doesn't: they shrink instead.
    maxWidth: '100%',
    height: TAB_HEIGHT,
  },
  tab: {
    width: TAB_WIDTH,
    flexShrink: 1,
    // Low enough that seven tabs fit a 320 pt screen.
    minWidth: 40,
    height: TAB_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pill: {
    position: 'absolute',
    top: PILL_INSET_Y,
    bottom: PILL_INSET_Y,
    left: PILL_INSET_X,
    right: PILL_INSET_X,
    borderRadius: 999,
  },
  liquid: { position: 'absolute', top: 0, borderRadius: 999 },
  hint: {
    position: 'absolute',
    top: PILL_INSET_Y,
    height: PILL_HEIGHT,
    borderRadius: 999,
  },
  lane: {
    position: 'absolute',
    top: -(LABEL_HEIGHT + LABEL_GAP),
    height: LABEL_HEIGHT,
  },
  label: {
    position: 'absolute',
    top: 0,
    height: LABEL_HEIGHT,
    paddingHorizontal: 12,
    borderRadius: 999,
    justifyContent: 'center',
  },
  labelText: { fontSize: 14, lineHeight: 18, fontWeight: '500' },
  fallback: { fontSize: 12, fontWeight: '600' },
  badgeCap: { maxWidth: 56 },
  dot: { position: 'absolute', top: -1, right: -2, width: 8, height: 8, borderRadius: 4 },
  count: {
    position: 'absolute',
    top: -6,
    left: ICON - 9,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { fontSize: 10, lineHeight: 13, fontWeight: '700' },
});
