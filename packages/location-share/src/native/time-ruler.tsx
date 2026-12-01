import * as Haptics from 'expo-haptics';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import {
  type LayoutChangeEvent,
  type StyleProp,
  StyleSheet,
  Text,
  View,
  type ViewStyle,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  cancelAnimation,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { type LocationSharePalette, STEP_SPACING } from '../core/theme';
import { describeEnd, MAX_STEPS, MIN_STEPS, quarterCeil, rulerMarks } from '../core/time';
import { spring, usePalette } from './theme';

export interface TimeRulerProps {
  /** The current time; the ruler's zero is the next quarter hour after it. */
  now: Date;
  /** The position, in quarter hours from the ruler's zero. */
  steps: number;
  /** Called with the new position each time the ruler passes a quarter hour. */
  onChange: (steps: number) => void;
  /** A light tick of haptic feedback at each quarter hour. Default true. */
  haptics?: boolean;
  /** Colours; defaults to the composer's palette, or the system's light or dark one. */
  palette?: Partial<LocationSharePalette>;
  style?: StyleProp<ViewStyle>;
}

/** Steps drawn on each side of the centre. Re-centred as the ruler moves. */
const WINDOW = 56;
const HEIGHT = 50;

/**
 * A ruler you drag sideways to pick a time: a mark every 15 minutes, hours numbered, and the
 * weekday at midnight in the accent colour. It follows the finger, keeps a flick's speed and
 * settles on a quarter hour. Screen readers adjust it a quarter hour at a time.
 */
export function TimeRuler({
  now,
  steps,
  onChange,
  haptics = true,
  palette: override,
  style,
}: TimeRulerProps) {
  const palette = usePalette(override);
  const base = useMemo(() => quarterCeil(now), [now]);
  const [width, setWidth] = useState(0);
  const offset = useSharedValue(steps * STEP_SPACING);
  const dragging = useSharedValue(false);
  // True from the touch until its settle spring ends: only then does movement count as the
  // person's choice. Springs started from outside (the app, a screen reader) report nothing.
  const userDriven = useSharedValue(false);
  const start = useSharedValue(0);
  const min = MIN_STEPS * STEP_SPACING;
  const max = MAX_STEPS * STEP_SPACING;

  // The drawn window follows the value in jumps, so the marks don't re-render every step.
  const [center, setCenter] = useState(steps);
  if (Math.abs(center - steps) > WINDOW / 3) setCenter(steps);

  // The last value this ruler reported. When it comes back as `steps`, it is an echo, not a
  // request to move.
  const reported = useRef(steps);
  const report = (next: number) => {
    if (next === reported.current) return;
    reported.current = next;
    if (haptics) Haptics.selectionAsync().catch(() => {});
    onChange(next);
  };

  useAnimatedReaction(
    () => Math.round(offset.value / STEP_SPACING),
    (next, prev) => {
      if (prev !== null && next !== prev && userDriven.value) {
        runOnJS(report)(Math.min(MAX_STEPS, Math.max(MIN_STEPS, next)));
      }
    },
  );

  // A value set from outside (a screen reader, the app) moves the ruler.
  useEffect(() => {
    // While the person drives it (touch, then its settle), the ruler owns the value: anything
    // coming back is an echo of what it reported, however late.
    if (steps === reported.current || dragging.value || userDriven.value) return;
    reported.current = steps;
    userDriven.value = false;
    offset.value = withSpring(steps * STEP_SPACING, spring);
  }, [steps, offset, dragging, userDriven]);

  const gesture = useMemo(
    () =>
      Gesture.Pan()
        .activeOffsetX([-4, 4])
        .failOffsetY([-14, 14])
        .onBegin(() => {
          'worklet';
          cancelAnimation(offset);
          start.value = offset.value;
          dragging.value = true;
          userDriven.value = true;
        })
        .onUpdate((e) => {
          'worklet';
          const raw = start.value - e.translationX;
          // Past either end the ruler gives a little, then stops.
          if (raw < min) offset.value = min - Math.sqrt(min - raw) * 2.4;
          else if (raw > max) offset.value = max + Math.sqrt(raw - max) * 2.4;
          else offset.value = raw;
        })
        .onFinalize((e) => {
          'worklet';
          dragging.value = false;
          // Carry the flick: aim where the speed would take it, then settle on a quarter hour.
          const projected = offset.value - e.velocityX * 0.2;
          const target =
            Math.min(MAX_STEPS, Math.max(MIN_STEPS, Math.round(projected / STEP_SPACING))) *
            STEP_SPACING;
          offset.value = withSpring(target, { ...spring, velocity: -e.velocityX }, (finished) => {
            if (finished) userDriven.value = false;
          });
        }),
    [offset, start, dragging, userDriven, min, max],
  );

  const track = useAnimatedStyle(() => ({
    transform: [{ translateX: width / 2 - offset.value }],
  }));

  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);
  const describe = describeEnd(now, steps);

  return (
    <GestureDetector gesture={gesture}>
      <View
        style={[styles.box, style]}
        onLayout={onLayout}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel="Share until"
        accessibilityValue={{ text: `${describe.clock}, ${describe.day}. ${describe.duration}` }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => {
          const next = steps + (e.nativeEvent.actionName === 'increment' ? 1 : -1);
          if (next >= MIN_STEPS && next <= MAX_STEPS) onChange(next);
        }}
      >
        <Animated.View style={[styles.track, track]}>
          <Marks base={base} center={center} palette={palette} />
        </Animated.View>
        <View style={[styles.needle, { left: width / 2 - 1, backgroundColor: palette.text }]} />
        <Fade side="left" color={palette.surface} />
        <Fade side="right" color={palette.surface} />
      </View>
    </GestureDetector>
  );
}

const Marks = memo(function Marks({
  base,
  center,
  palette,
}: {
  base: Date;
  center: number;
  palette: LocationSharePalette;
}) {
  const marks = rulerMarks(
    base,
    Math.max(0, center - WINDOW),
    Math.min(MAX_STEPS + 8, center + WINDOW),
  );
  return (
    <>
      {marks.map((m) => (
        <View key={m.step} style={[styles.mark, { left: m.step * STEP_SPACING - 20 }]}>
          {m.label ? (
            <Text
              style={[
                styles.label,
                { color: m.day ? palette.accent : palette.muted },
                m.day && styles.dayLabel,
              ]}
              numberOfLines={1}
            >
              {m.label}
            </Text>
          ) : (
            <View style={styles.labelSpace} />
          )}
          <View
            style={[
              m.kind === 'hour' ? styles.hourTick : styles.minorTick,
              { backgroundColor: m.kind === 'hour' ? palette.muted : palette.faint },
            ]}
          />
        </View>
      ))}
    </>
  );
});

/** The ruler fades out at both ends; a gradient made of steps keeps it dependency-free. */
function Fade({ side, color }: { side: 'left' | 'right'; color: string }) {
  const bands = [1, 0.85, 0.65, 0.45, 0.28, 0.14, 0.05];
  return (
    <View
      style={[
        styles.fade,
        side === 'left' ? { left: 0 } : { right: 0, flexDirection: 'row-reverse' },
      ]}
      pointerEvents="none"
    >
      {bands.map((opacity) => (
        <View key={opacity} style={{ flex: 1, backgroundColor: color, opacity }} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { height: HEIGHT, overflow: 'hidden', justifyContent: 'flex-end' },
  track: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 0 },
  mark: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 40,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 4,
  },
  label: { fontSize: 12, fontVariant: ['tabular-nums'], marginBottom: 8, height: 15 },
  dayLabel: { fontWeight: '600' },
  labelSpace: { height: 15, marginBottom: 8 },
  hourTick: { width: 1.5, height: 13, borderRadius: 1 },
  minorTick: { width: 1, height: 7, borderRadius: 1 },
  needle: { position: 'absolute', bottom: 2, width: 2.5, height: 22, borderRadius: 2 },
  fade: { position: 'absolute', top: 0, bottom: 0, width: 56, flexDirection: 'row' },
});
