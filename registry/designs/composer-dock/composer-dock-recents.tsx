/**
 * Composer Dock's recents strip: a capsule of square photos that grows out of the + while it is
 * held, over a blurred, dimmed screen. A held finger slides along it (it scrolls toward the
 * finger near either end) and lifting on a photo chooses it. Part of the Composer Dock design
 * (composer-dock.tsx). Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  BackHandler,
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, {
  Easing,
  interpolate,
  ReduceMotion,
  runOnJS,
  type SharedValue,
  scrollTo,
  useAnimatedProps,
  useAnimatedReaction,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useFrameCallback,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { HandGlyph, PhotosAppGlyph } from './composer-dock-icons';
import { blurTint, type Pointer } from './composer-dock-menu';
import {
  type ComposerDockColors,
  type ComposerDockLabels,
  type ComposerDockRecentPhoto,
  type ComposerDockRecents,
  type Frame,
  STRIP_GAP,
  STRIP_HEIGHT,
} from './composer-dock-theme';

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

/** A hairline between photos. */
const SEAM = 1.5;
const STEP = STRIP_HEIGHT + SEAM;
/** Within this far of either end, the strip scrolls toward the finger. */
const EDGE = 56;
/** Points a second at the very end. */
const MAX_SPEED = 720;
/** How far above the strip, and below it once the finger has been on it, a finger still counts as on it. */
const REACH_ABOVE = 40;
const REACH_BELOW = 44;

/** Where the strip sits, for matching a held finger to a photo. Window coordinates. */
interface Box {
  open: boolean;
  left: number;
  width: number;
  top: number;
  /** The strip's own bottom edge. */
  bottom: number;
  count: number;
}

/** The photo under `point`, or -1. Runs on the UI thread as the finger moves, and on lift. */
function photoAt(point: Pointer | null, box: Box, scroll: number, entered: boolean): number {
  'worklet';
  if (!point || !box.open) return -1;
  if (point.x < box.left || point.x > box.left + box.width) return -1;
  // The slack below the strip only holds a finger that has been on it: one resting on the +
  // (a few points under the strip) is not over photo 0.
  if (point.y < box.top - REACH_ABOVE || point.y > box.bottom + (entered ? REACH_BELOW : 0)) {
    return -1;
  }
  const index = Math.floor((point.x - box.left + scroll) / STEP);
  return index >= 0 && index < box.count ? index : -1;
}

/** Whether a screen reader is on: it can't hold and slide, so the attachment menu opens the strip. */
export function useScreenReader() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isScreenReaderEnabled().then(setOn);
    const sub = AccessibilityInfo.addEventListener('screenReaderChanged', setOn);
    return () => sub.remove();
  }, []);
  return on;
}

export function RecentsStrip({
  open,
  onClose,
  recents,
  composer,
  originX,
  origin,
  pointer,
  lifts,
  haptics,
  colors,
  labels,
}: {
  open: boolean;
  onClose: () => void;
  recents: ComposerDockRecents;
  /** The composer's frame in the window: the strip takes its width and sits above it. */
  composer: Frame;
  /** The + button's centre, in the window: the strip grows out of it. */
  originX: number;
  /** Where the dock sits in the window: the overlay is drawn from there to cover the screen. */
  origin: { x: number; y: number };
  /** The finger that opened the strip, while it stays down. */
  pointer: SharedValue<Pointer | null>;
  lifts: number;
  haptics: boolean;
  colors: ComposerDockColors;
  labels: ComposerDockLabels;
}) {
  const screen = useWindowDimensions();
  const { items } = recents;
  const badge = recents.label ?? 'Photos';
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);
  const shown = useSharedValue(0);
  useEffect(() => {
    shown.value = open
      ? withTiming(1, {
          duration: 260,
          easing: Easing.out(Easing.cubic),
          reduceMotion: ReduceMotion.System,
        })
      : withTiming(
          0,
          { duration: 180, easing: Easing.in(Easing.cubic), reduceMotion: ReduceMotion.System },
          (done) => {
            if (done) runOnJS(setMounted)(false);
          },
        );
  }, [open, shown]);

  const latest = useRef({ items, recents, onClose });
  latest.current = { items, recents, onClose };
  const choose = (item: ComposerDockRecentPhoto) => {
    latest.current.recents.onChoose(item);
    latest.current.onClose();
  };

  // Android back closes the strip.
  useEffect(() => {
    if (!open) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      latest.current.onClose();
      return true;
    });
    return () => sub.remove();
  }, [open]);

  const bottom = composer.y - STRIP_GAP;
  const box: Box = {
    open,
    left: composer.x,
    width: composer.width,
    top: bottom - STRIP_HEIGHT,
    bottom,
    count: items.length,
  };
  const boxValue = useSharedValue(box);
  useEffect(() => {
    boxValue.value = { ...box };
  });

  // The finger works on the UI thread: where it began, whether it has moved (a hold that lifts
  // without moving leaves the strip open), the photo under it and the scroll offset.
  const scroller = useAnimatedRef<Animated.ScrollView>();
  const scrollX = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollX.value = e.contentOffset.x;
  });
  const start = useSharedValue<Pointer | null>(null);
  const moved = useSharedValue(false);
  const entered = useSharedValue(false);
  useAnimatedReaction(
    () => pointer.value,
    (p) => {
      if (!p) {
        start.value = null;
        moved.value = false;
        entered.value = false;
        return;
      }
      const b = boxValue.value;
      if (b.open && p.x >= b.left && p.x <= b.left + b.width && p.y >= b.top && p.y <= b.bottom) {
        entered.value = true;
      }
      const from = start.value ?? p;
      start.value = from;
      if (!moved.value && Math.hypot(p.x - from.x, p.y - from.y) > 6) moved.value = true;
    },
  );
  const [hover, setHover] = useState(-1);
  const [sliding, setSliding] = useState(false);
  useAnimatedReaction(
    () => (moved.value ? photoAt(pointer.value, boxValue.value, scrollX.value, entered.value) : -1),
    (next, previous) => {
      if (next !== previous) runOnJS(setHover)(next);
    },
  );
  useAnimatedReaction(
    () => moved.value,
    (next, previous) => {
      if (next !== previous) runOnJS(setSliding)(next);
    },
  );
  // Near either end the strip scrolls toward the finger, faster the closer it gets.
  const follow = useFrameCallback((frame) => {
    const p = pointer.value;
    if (!p || !moved.value || !boxValue.value.open) return;
    const { left, width, count, top, bottom } = boxValue.value;
    // Only while the finger is along the strip, not out in the screen.
    if (p.y < top - REACH_ABOVE || p.y > bottom + REACH_BELOW) return;
    const into = p.x - left;
    const push =
      into < EDGE
        ? -(EDGE - Math.max(into, 0)) / EDGE
        : into > width - EDGE
          ? (EDGE - Math.max(width - into, 0)) / EDGE
          : 0;
    if (push === 0) return;
    const max = Math.max(0, count * STEP - SEAM - width);
    const seconds = (frame.timeSincePreviousFrame ?? 16) / 1000;
    const next = Math.min(max, Math.max(0, scrollX.value + push * MAX_SPEED * seconds));
    if (next === scrollX.value) return;
    scrollX.value = next;
    scrollTo(scroller, next, 0, false);
  }, false);
  useEffect(() => {
    follow.setActive(open);
    if (!open) setHover(-1);
  }, [open, follow]);
  // The offset resets when the list unmounts. Reopening during the close animation keeps the
  // mounted list at its offset, so the tracked value must keep it too.
  useEffect(() => {
    if (!mounted) scrollX.value = 0;
  }, [mounted, scrollX]);

  // A selection tick for each photo the finger slides onto.
  const lastHover = useRef(-1);
  useEffect(() => {
    if (hover >= 0 && hover !== lastHover.current && haptics) Haptics.selectionAsync();
    lastHover.current = hover;
  }, [hover, haptics]);

  // Lifting on a photo chooses it; lifting anywhere else closes the strip. Read where the
  // finger let go, not the last photo rendered: the lift can arrive before the reaction does.
  const seenLifts = useRef(lifts);
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs once per lift, reads the rest from refs and shared values
  useEffect(() => {
    if (lifts === seenLifts.current) return;
    seenLifts.current = lifts;
    if (!open || !moved.get()) return;
    const index = photoAt(pointer.get(), boxValue.get(), scrollX.get(), entered.get());
    const item = latest.current.items[index];
    if (item) choose(item);
    else latest.current.onClose();
  }, [lifts]);

  const washStyle = useAnimatedStyle(() => ({ opacity: shown.value }));
  const blurProps = useAnimatedProps(() => ({ intensity: shown.value * 40 }));
  const stripStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shown.value, [0, 0.45, 1], [0, 0.85, 1]),
    transform: [{ scale: 0.55 + 0.45 * shown.value }],
  }));

  if (!mounted) return null;
  const grow = Math.min(Math.max(originX - composer.x, 0), composer.width);
  return (
    <View
      pointerEvents={open ? 'box-none' : 'none'}
      style={[
        styles.overlay,
        { left: -origin.x, top: -origin.y, width: screen.width, height: screen.height },
      ]}
    >
      <Animated.View style={[StyleSheet.absoluteFill, washStyle]}>
        <AnimatedBlurView
          pointerEvents="none"
          tint={blurTint(colors.background)}
          animatedProps={blurProps}
          style={StyleSheet.absoluteFill}
        />
        <Pressable
          accessibilityLabel={labels.closeMenu}
          onPress={onClose}
          style={[StyleSheet.absoluteFill, { backgroundColor: colors.scrim }]}
        />
      </Animated.View>
      <Animated.View
        accessibilityViewIsModal
        accessibilityLabel={labels.recentPhotos}
        onAccessibilityEscape={onClose}
        role="list"
        style={[
          styles.strip,
          {
            left: composer.x,
            width: composer.width,
            bottom: screen.height - bottom,
            transformOrigin: `${grow}px 100%`,
            backgroundColor: colors.menu,
          },
          stripStyle,
        ]}
      >
        <Animated.ScrollView
          ref={scroller}
          horizontal
          onScroll={onScroll}
          scrollEventThrottle={16}
          showsHorizontalScrollIndicator={false}
        >
          {items.map((item, i) => (
            <Pressable
              key={item.key}
              role="button"
              accessibilityLabel={item.accessibilityLabel ?? `${badge} ${i + 1}`}
              onPress={() => choose(item)}
              style={styles.cell}
            >
              <Image
                source={item.source}
                resizeMode="cover"
                style={[styles.image, hover === i ? styles.lifted : null]}
              />
              {hover === i ? <View style={styles.sheen} /> : null}
            </Pressable>
          ))}
        </Animated.ScrollView>
        <View
          pointerEvents="none"
          style={[styles.badge, { backgroundColor: colors.stripBadge }]}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          {sliding ? <HandGlyph color="#ffffff" size={17} /> : <PhotosAppGlyph size={17} />}
          <Text maxFontSizeMultiplier={1.2} style={styles.badgeText}>
            {badge}
          </Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', zIndex: 10, elevation: 10 },
  strip: {
    position: 'absolute',
    height: STRIP_HEIGHT,
    borderRadius: STRIP_HEIGHT / 2,
    borderCurve: 'continuous',
    overflow: 'hidden',
    boxShadow: '0 8px 28px rgba(0, 0, 0, 0.14)',
  },
  // A photo and the hairline after it: the cell is a step wide, the image a square.
  cell: { width: STEP, height: STRIP_HEIGHT, paddingRight: SEAM, overflow: 'hidden' },
  image: { width: STRIP_HEIGHT, height: STRIP_HEIGHT },
  lifted: { transform: [{ scale: 1.08 }] },
  sheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: SEAM,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 24,
    paddingLeft: 5,
    paddingRight: 9,
    borderRadius: 8,
    borderCurve: 'continuous',
  },
  badgeText: { color: '#ffffff', fontSize: 13, fontWeight: '600' },
});
