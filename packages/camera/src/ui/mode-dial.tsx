import { useEffect, useState } from 'react';
import { type LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { CameraMode } from '../controller/machine';
import type { CameraController } from '../controller/use-camera-controller';
import type { SurfaceRenderer } from '../surface/resolve';
import { Surface } from '../surface/surface';
import { spring, YELLOW } from './motion';
import { haptic } from './optional';

const LABEL: Record<CameraMode, string> = { photo: 'PHOTO', video: 'VIDEO' };

export interface ModeDialProps {
  controller: CameraController;
  material: SurfaceRenderer;
  /** A swipe up on the dial opens the settings tray. */
  onSwipeUp?: () => void;
}

/**
 * The modes as labels under the shutter. The chosen one sits centred and yellow; a tap or a
 * horizontal swipe changes it, and the strip snaps on a spring.
 */
export function ModeDial({ controller, material, onSwipeUp }: ModeDialProps) {
  const { modes, mode, actions, recording } = controller;
  const [widths, setWidths] = useState<number[]>([]);
  const [box, setBox] = useState(0);
  const offset = useSharedValue(0);

  const index = Math.max(0, modes.indexOf(mode));
  const gap = 24;
  // Distance from the strip's left edge to the centre of label `index`.
  const centreOf = (i: number) => {
    let x = 0;
    for (let k = 0; k < i; k++) x += (widths[k] ?? 0) + gap;
    return x + (widths[i] ?? 0) / 2;
  };
  const ready = widths.length === modes.length && box > 0;
  const target = box / 2 - centreOf(index);

  useEffect(() => {
    if (ready) offset.value = spring(target);
  }, [ready, target, offset]);

  const strip = useAnimatedStyle(() => ({ transform: [{ translateX: offset.value }] }));

  const step = (dir: 1 | -1) => {
    const next = modes[index + dir];
    if (next && !recording) {
      haptic.select();
      actions.setMode(next);
    }
  };

  const pan = Gesture.Pan()
    .activeOffsetX([-12, 12])
    .activeOffsetY(onSwipeUp ? -12 : [-1e4, 1e4])
    .onEnd((e) => {
      if (Math.abs(e.translationX) > 24 && Math.abs(e.translationX) > Math.abs(e.translationY)) {
        scheduleOnRN(step, e.translationX < 0 ? 1 : -1);
      } else if (onSwipeUp && e.translationY < -24) scheduleOnRN(onSwipeUp);
    });

  return (
    <GestureDetector gesture={pan}>
      <Surface renderer={material} style={styles.capsule}>
        <View
          style={styles.clip}
          onLayout={(e: LayoutChangeEvent) => setBox(e.nativeEvent.layout.width)}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel="Camera mode"
          accessibilityValue={{ text: LABEL[mode] }}
          onAccessibilityAction={(e) => step(e.nativeEvent.actionName === 'increment' ? 1 : -1)}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        >
          <Animated.View style={[styles.strip, strip]}>
            {modes.map((m, i) => (
              <Pressable
                key={m}
                accessibilityElementsHidden
                importantForAccessibility="no"
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                onPress={() => {
                  if (recording || m === mode) return;
                  haptic.select();
                  actions.setMode(m);
                }}
                onLayout={(e) => {
                  const w = e.nativeEvent.layout.width;
                  setWidths((prev) => {
                    if (prev[i] === w) return prev;
                    const next = prev.slice();
                    next[i] = w;
                    return next;
                  });
                }}
              >
                <Text
                  style={[styles.label, { color: m === mode ? YELLOW : 'rgba(255,255,255,0.6)' }]}
                >
                  {LABEL[m]}
                </Text>
              </Pressable>
            ))}
          </Animated.View>
        </View>
      </Surface>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  capsule: { height: 36, width: 220, alignSelf: 'center' },
  clip: { alignSelf: 'stretch', height: 36, overflow: 'hidden', justifyContent: 'center' },
  strip: { flexDirection: 'row', gap: 24, alignSelf: 'flex-start' },
  label: { fontSize: 13, fontWeight: '600', letterSpacing: 1 },
});
