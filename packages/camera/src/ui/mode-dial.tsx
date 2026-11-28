import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { CameraMode } from '../controller/machine';
import type { CameraController } from '../controller/use-camera-controller';
import { AndroidGlass } from '../surface/android-glass';
import { reportGlassFailure, useCameraMaterial } from '../surface/config';
import type { SurfaceRenderer } from '../surface/resolve';
import { GlassBacking } from '../surface/surface';
import { spring, YELLOW } from './motion';
import { haptic } from './optional';
import { BUTTON, GREY } from './round-button';

const LABEL: Record<CameraMode, string> = { photo: 'PHOTO', video: 'VIDEO' };
const INNER = 40;
const PAD = (BUTTON - INNER) / 2;
const SELECTED_FILL = '#2C2C2E';

export interface ModeDialProps {
  controller: CameraController;
  /** Unused: the capsule is solid. Kept so existing callers still compile. */
  material?: SurfaceRenderer;
  /** A swipe up on the dial opens the controls sheet. */
  onSwipeUp?: () => void;
}

/**
 * The modes in a dark capsule under the shutter. The chosen one sits in an inner capsule, in
 * yellow, that slides to it on a spring; a tap or a horizontal swipe changes it.
 */
export function ModeDial({ controller, onSwipeUp }: ModeDialProps) {
  const { modes, mode, actions, recording } = controller;
  const { renderer } = useCameraMaterial();
  const glass = renderer === 'ios-glass';
  const android = renderer === 'android-glass';
  const onGlass = glass || android;
  const [widths, setWidths] = useState<number[]>([]);
  const x = useSharedValue(0);
  const w = useSharedValue(0);

  const index = Math.max(0, modes.indexOf(mode));
  const ready = widths.length === modes.length && widths.every((v) => v > 0);
  const left = widths.slice(0, index).reduce((sum, v) => sum + v, 0);
  const width = widths[index] ?? 0;

  useEffect(() => {
    if (!ready) return;
    // The first measure places it; after that it slides.
    if (w.value === 0) {
      x.value = left;
      w.value = width;
    } else {
      x.value = spring(left);
      w.value = spring(width);
    }
  }, [ready, left, width, x, w]);

  const inner = useAnimatedStyle(() => ({ width: w.value, transform: [{ translateX: x.value }] }));

  const step = useCallback(
    (dir: 1 | -1) => {
      const next = modes[index + dir];
      if (next && !recording) {
        haptic.select();
        actions.setMode(next);
      }
    },
    [modes, index, recording, actions],
  );

  const pan = useMemo(
    () =>
      Gesture.Pan()
        .activeOffsetX([-12, 12])
        .activeOffsetY(onSwipeUp ? -12 : [-1e4, 1e4])
        .onEnd((e) => {
          if (
            Math.abs(e.translationX) > 24 &&
            Math.abs(e.translationX) > Math.abs(e.translationY)
          ) {
            scheduleOnRN(step, e.translationX < 0 ? 1 : -1);
          } else if (onSwipeUp && e.translationY < -24) scheduleOnRN(onSwipeUp);
        }),
    [step, onSwipeUp],
  );

  const items = (
    <>
      <Animated.View
        pointerEvents="none"
        style={[styles.inner, onGlass && styles.innerOnGlass, inner]}
      />
      {modes.map((m, i) => (
        <Pressable
          key={m}
          accessibilityElementsHidden
          importantForAccessibility="no"
          style={styles.item}
          onPress={() => {
            if (recording || m === mode) return;
            haptic.select();
            actions.setMode(m);
          }}
          onLayout={(e) => {
            const measured = e.nativeEvent.layout.width;
            setWidths((prev) => {
              if (prev[i] === measured) return prev;
              const next = prev.slice();
              next[i] = measured;
              return next;
            });
          }}
        >
          <Text style={[styles.label, { color: m === mode ? YELLOW : 'rgba(255,255,255,0.85)' }]}>
            {LABEL[m]}
          </Text>
        </Pressable>
      ))}
    </>
  );

  return (
    <GestureDetector gesture={pan}>
      <View
        style={android ? styles.wrap : [styles.capsule, glass && styles.clear]}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel="Camera mode"
        accessibilityValue={{ text: LABEL[mode] }}
        onAccessibilityAction={(e) => step(e.nativeEvent.actionName === 'increment' ? 1 : -1)}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      >
        {android ? (
          // The labels are children of the glass, so the glass overlay draws them on top.
          <AndroidGlass style={[styles.capsule, styles.clear]} onUnavailable={reportGlassFailure}>
            {items}
          </AndroidGlass>
        ) : (
          <>
            <GlassBacking renderer={glass ? 'ios-glass' : 'fill'} radius={BUTTON / 2} />
            {items}
          </>
        )}
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  capsule: {
    height: BUTTON,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: PAD,
    borderRadius: BUTTON / 2,
    borderCurve: 'continuous',
    backgroundColor: GREY,
  },
  clear: { backgroundColor: 'transparent' },
  wrap: { alignSelf: 'center' },
  // On glass the chosen mode sits in a lighter lozenge, as on iOS 27.
  innerOnGlass: { backgroundColor: 'rgba(255,255,255,0.14)' },
  inner: {
    position: 'absolute',
    left: PAD,
    top: PAD,
    height: INNER,
    borderRadius: INNER / 2,
    borderCurve: 'continuous',
    backgroundColor: SELECTED_FILL,
  },
  item: { height: INNER, paddingHorizontal: 20, justifyContent: 'center' },
  label: { fontSize: 14, fontWeight: '500', letterSpacing: 0.6 },
});
