import { BlurView } from 'expo-blur';
import { useEffect, useState } from 'react';
import { type LayoutChangeEvent, StyleSheet, View } from 'react-native';
import Animated, {
  type SharedValue,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import type { CameraController } from '../controller/use-camera-controller';
import { Countdown } from './countdown';
import { GridOverlay } from './grid-overlay';
import { motion, timing } from './motion';

const RATIO = { '4:3': 4 / 3, '16:9': 16 / 9, '1:1': 1 } as const;
const AnimatedBlur = Animated.createAnimatedComponent(BlurView);

export interface PreviewStageProps {
  controller: CameraController;
  /** Dims the preview to black for the shutter blink. */
  blink: SharedValue<number>;
  turn: SharedValue<number>;
  blur: SharedValue<number>;
  onFirstFrame: () => void;
}

/**
 * The live preview in its frame: 4:3 (or the chosen aspect) letterboxed for photo, full height
 * for video. A change of aspect goes through 150 ms of black; the blink and the flip draw over it.
 */
export function PreviewStage({ controller, blink, turn, blur, onFirstFrame }: PreviewStageProps) {
  const { mode, settings, engine, previewProps } = controller;
  const [area, setArea] = useState({ width: 0, height: 0 });
  const black = useSharedValue(0);

  const key = mode === 'video' ? 'full' : settings.aspect;
  // biome-ignore lint/correctness/useExhaustiveDependencies: restart the fade when the frame changes.
  useEffect(() => {
    black.value = 1;
    black.value = timing(0, motion.aspectMs);
  }, [key, black]);

  const frame =
    mode === 'video' || area.width === 0
      ? { width: area.width, height: area.height }
      : {
          width: area.width,
          height: Math.min(area.height, area.width * RATIO[settings.aspect]),
        };

  const card = useAnimatedStyle(() => ({
    transform: [{ perspective: 800 }, { rotateY: `${turn.value}deg` }],
  }));
  const blackStyle = useAnimatedStyle(() => ({ opacity: Math.max(black.value, blink.value) }));
  const blurStyle = useAnimatedStyle(() => ({ opacity: blur.value }));
  const blurProps = useAnimatedProps(() => ({ intensity: 90 * blur.value }));

  const Preview = engine.Preview;
  return (
    <View
      style={styles.area}
      onLayout={(e: LayoutChangeEvent) => setArea(e.nativeEvent.layout)}
      pointerEvents="box-none"
    >
      <Animated.View style={[styles.card, frame, card]}>
        {previewProps ? <Preview {...previewProps} onPreviewStarted={onFirstFrame} /> : null}
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, blurStyle]}>
          <AnimatedBlur tint="dark" animatedProps={blurProps} style={StyleSheet.absoluteFill} />
        </Animated.View>
        {settings.grid ? <GridOverlay /> : null}
        <Animated.View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, styles.black, blackStyle]}
        />
      </Animated.View>
      <Countdown controller={controller} />
    </View>
  );
}

const styles = StyleSheet.create({
  area: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { overflow: 'hidden', backgroundColor: '#000', borderRadius: 4 },
  black: { backgroundColor: '#000' },
});
