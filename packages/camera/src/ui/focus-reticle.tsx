import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import Animated, {
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Line } from 'react-native-svg';
import type { CameraController } from '../controller/use-camera-controller';
import { timing, YELLOW } from './motion';
import { Upright } from './optional';

const SIZE = 72;
/** The exposure slider's line, in points. A drag of this length spans the device's whole range. */
export const EXPOSURE_LINE = 120;
/** How long after a focus a vertical drag still adjusts exposure. */
export const EXPOSURE_WINDOW_MS = 3000;
const HOLD_MS = 1500;
const SUN = 18;

/** Exposure bias per point of drag, so one `EXPOSURE_LINE` covers min..max. */
export function exposurePerPoint(min: number, max: number): number {
  'worklet';
  return (max - min) / EXPOSURE_LINE;
}

function Sun() {
  const rays = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);
  return (
    <Svg width={SUN} height={SUN} viewBox="0 0 18 18">
      <Circle cx={9} cy={9} r={3.2} stroke={YELLOW} strokeWidth={1.2} fill="none" />
      {rays.map((a) => (
        <Line
          key={a}
          x1={9 + Math.cos(a) * 5.4}
          y1={9 + Math.sin(a) * 5.4}
          x2={9 + Math.cos(a) * 7.6}
          y2={9 + Math.sin(a) * 7.6}
          stroke={YELLOW}
          strokeWidth={1.2}
          strokeLinecap="round"
        />
      ))}
    </Svg>
  );
}

export interface FocusReticleProps {
  controller: CameraController;
  /** `Date.now()` until which a vertical drag adjusts exposure. `PreviewGestures` owns it. */
  exposureUntil: SharedValue<number>;
}

/**
 * The yellow focus square with its exposure sun, and the "AE/AF LOCK" pill after a long press.
 * It draws over the whole preview and takes no touches: `PreviewGestures` does.
 */
export function FocusReticle({ controller, exposureUntil }: FocusReticleProps) {
  const { focusTarget, exposure, rotation, device } = controller;
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0);
  const slider = useSharedValue(0);
  const range = device ? device.maxExposureBias - device.minExposureBias : 0;
  const key = focusTarget?.key;
  const locked = focusTarget?.locked ?? false;

  useEffect(() => {
    if (key === undefined) return;
    scale.value = 1.4;
    scale.value = timing(1, 250);
    opacity.value = 1;
    if (!locked) opacity.value = withDelay(250 + HOLD_MS, timing(0, 300));
  }, [key, locked, scale, opacity]);

  // The sun's slider shows while the window is open, and fades when it closes.
  useAnimatedReaction(
    () => exposureUntil.value,
    (until) => {
      const remaining = until - Date.now();
      if (remaining <= 0) return;
      slider.value = 1;
      slider.value = withDelay(Math.max(0, remaining - 300), withTiming(0, { duration: 300 }));
    },
  );

  const squareStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));
  const sliderStyle = useAnimatedStyle(() => ({ opacity: slider.value * opacity.value }));
  const sunStyle = useAnimatedStyle(() => {
    const offset = range > 0 ? -(exposure.value / range) * EXPOSURE_LINE : 0;
    const limit = EXPOSURE_LINE / 2;
    return { transform: [{ translateY: Math.min(Math.max(offset, -limit), limit) }] };
  });

  if (!focusTarget) return null;
  const { x, y } = focusTarget.point;

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Animated.View
        style={[styles.square, { left: x - SIZE / 2, top: y - SIZE / 2 }, squareStyle]}
      />
      <Animated.View
        style={[
          styles.slider,
          { left: x + SIZE / 2 + 10, top: y - EXPOSURE_LINE / 2 },
          sliderStyle,
        ]}
      >
        <View style={styles.line} />
        <Animated.View style={[styles.sun, sunStyle]}>
          <Upright rotation={rotation}>
            <Sun />
          </Upright>
        </Animated.View>
      </Animated.View>
      {locked ? (
        <View style={styles.pillRow}>
          <Upright rotation={rotation}>
            <View style={styles.pill}>
              <Text style={styles.pillText}>AE/AF LOCK</Text>
            </View>
          </Upright>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  square: {
    position: 'absolute',
    width: SIZE,
    height: SIZE,
    borderWidth: 1,
    borderColor: YELLOW,
  },
  slider: { position: 'absolute', width: SUN, height: EXPOSURE_LINE, alignItems: 'center' },
  line: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: YELLOW,
    opacity: 0.8,
  },
  sun: {
    position: 'absolute',
    top: EXPOSURE_LINE / 2 - SUN / 2,
    width: SUN,
    height: SUN,
    borderRadius: SUN / 2,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillRow: { position: 'absolute', top: 12, left: 0, right: 0, alignItems: 'center' },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderCurve: 'continuous',
    backgroundColor: YELLOW,
  },
  pillText: { color: '#000', fontSize: 12, fontWeight: '600', letterSpacing: 0.4 },
});
