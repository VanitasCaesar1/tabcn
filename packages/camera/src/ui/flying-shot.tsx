import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { Shot } from '../engine/types';
import { motion } from './motion';
import { ShotImage } from './optional';

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** A shot that shrinks from the preview's centre into the thumbnail slot (350 ms). */
export function FlyingShot({
  shot,
  from,
  to,
  circle,
  onDone,
}: {
  shot: Shot;
  from: Rect;
  to: Rect;
  /** The slot is a circle, so the shot rounds off to one. */
  circle?: boolean;
  onDone: () => void;
}) {
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.value = withTiming(
      1,
      {
        duration: motion.flyMs,
        easing: Easing.inOut(Easing.cubic),
        reduceMotion: ReduceMotion.System,
      },
      (finished) => {
        if (finished) scheduleOnRN(onDone);
      },
    );
  }, [progress, onDone]);

  const style = useAnimatedStyle(() => {
    const p = progress.value;
    const scale = 1 + (to.width / from.width - 1) * p;
    return {
      opacity: p < 0.9 ? 1 : 1 - (p - 0.9) * 10,
      borderRadius: (circle ? from.width / 2 : 8) * p,
      transform: [
        { translateX: from.x + (to.x - from.x) * p },
        { translateY: from.y + (to.y - from.y) * p },
        { scale },
      ],
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.shot, { width: from.width, height: from.height }, style]}
    >
      <ShotImage shot={shot} style={StyleSheet.absoluteFill} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shot: { position: 'absolute', left: 0, top: 0, overflow: 'hidden', transformOrigin: 'top left' },
});
