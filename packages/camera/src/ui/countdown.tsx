import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import type { CameraController } from '../controller/use-camera-controller';
import { motion, timing } from './motion';
import { haptic } from './optional';

/** The timer's number, big and centred over the preview. It fades out within each second. */
export function Countdown({ controller }: { controller: CameraController }) {
  const { state } = controller;
  const remaining = state.name === 'timer.counting' ? state.remaining : 0;
  const fade = useSharedValue(1);

  useEffect(() => {
    if (remaining <= 0) return;
    haptic.light();
    fade.value = 1;
    fade.value = timing(0, motion.countdownMs);
  }, [remaining, fade]);

  const style = useAnimatedStyle(() => ({
    opacity: interpolate(fade.value, [0, 1], [0.15, 1]),
    transform: [{ scale: interpolate(fade.value, [0, 1], [0.92, 1]) }],
  }));

  if (remaining <= 0) return null;
  return (
    <Animated.Text
      pointerEvents="none"
      accessibilityRole="timer"
      accessibilityLiveRegion="polite"
      style={[styles.number, style]}
    >
      {remaining}
    </Animated.Text>
  );
}

const styles = StyleSheet.create({
  number: {
    position: 'absolute',
    alignSelf: 'center',
    color: '#fff',
    fontSize: 140,
    fontWeight: '200',
    fontVariant: ['tabular-nums'],
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowRadius: 12,
  },
});
