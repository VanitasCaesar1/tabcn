import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { CameraController } from '../controller/use-camera-controller';
import { clampZoom } from '../controller/zoom';
import { YELLOW } from './motion';

/** The slider shows at most this many stops either side of neutral. */
const RANGE_EV = 2;
const TICKS = 17;
const PAD = 16;
export const EXPOSURE_WIDTH = 264;
const TRACK = EXPOSURE_WIDTH - PAD * 2;

/** A horizontal tick slider for exposure bias, −2…+2 EV within what the device allows. */
export function ExposureSlider({ controller }: { controller: CameraController }) {
  const { exposure, device } = controller;
  const lo = Math.max(-RANGE_EV, device?.minExposureBias ?? 0);
  const hi = Math.min(RANGE_EV, device?.maxExposureBias ?? 0);
  const span = hi - lo;

  const pan = Gesture.Pan()
    .minDistance(0)
    .onBegin((e) => {
      'worklet';
      if (span <= 0) return;
      exposure.value = clampZoom(lo + ((e.x - PAD) / TRACK) * span, lo, hi);
    })
    .onUpdate((e) => {
      'worklet';
      if (span <= 0) return;
      const ev = clampZoom(lo + ((e.x - PAD) / TRACK) * span, lo, hi);
      // A little magnet at neutral, so zero is easy to find again.
      exposure.value = Math.abs(ev) < 0.08 ? 0 : ev;
    });

  const thumb = useAnimatedStyle(() => ({
    transform: [{ translateX: span > 0 ? ((exposure.value - lo) / span) * TRACK : TRACK / 2 }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <View
        style={styles.root}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel="Exposure"
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => {
          const step = e.nativeEvent.actionName === 'increment' ? 0.5 : -0.5;
          controller.actions.setExposure(clampZoom(exposure.value + step, lo, hi));
        }}
      >
        <View style={styles.ticks}>
          {Array.from({ length: TICKS }, (_, i) => (
            <View
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed, never reordered.
              key={i}
              style={[styles.tick, i % 4 === 0 && styles.tickMajor]}
            />
          ))}
        </View>
        <Animated.View pointerEvents="none" style={[styles.thumb, thumb]} />
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  root: { width: EXPOSURE_WIDTH, height: 44, justifyContent: 'center' },
  ticks: {
    position: 'absolute',
    left: PAD,
    width: TRACK,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tick: { width: 1.5, height: 10, borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.45)' },
  tickMajor: { height: 16, backgroundColor: 'rgba(255,255,255,0.8)' },
  thumb: {
    position: 'absolute',
    left: PAD - 1.5,
    width: 3,
    height: 26,
    borderRadius: 1.5,
    backgroundColor: YELLOW,
  },
});
