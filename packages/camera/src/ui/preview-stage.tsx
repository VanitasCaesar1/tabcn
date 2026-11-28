import { BlurView } from 'expo-blur';
import { type ReactNode, useEffect, useState } from 'react';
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
import { LevelOverlay } from './level';
import { motion, timing } from './motion';
import { ZOOM_BOTTOM } from './zoom-dial';

const RATIO = { '4:3': 4 / 3, '16:9': 16 / 9, '1:1': 1 } as const;
const AnimatedBlur = Animated.createAnimatedComponent(BlurView);

export interface PreviewStageProps {
  controller: CameraController;
  /** Dims the preview to black for the shutter blink. */
  blink: SharedValue<number>;
  turn: SharedValue<number>;
  blur: SharedValue<number>;
  onFirstFrame: () => void;
  /** Where a photo frame sits in the space it is given. The card centres it. */
  align?: 'top' | 'center';
  /** The frame's corner radius. */
  radius?: number;
  /** Drawn over the bottom of the frame, above the grid (the zoom pills). */
  overlay?: ReactNode;
  /** Called with the frame's height whenever it changes (the pills sit at its bottom edge). */
  onFrameHeight?: (height: number) => void;
  /** Glass is drawn over the preview on Android: see `PreviewProps.layered`. */
  layered?: boolean;
}

/**
 * The live preview in its frame: 4:3 (or the chosen aspect) letterboxed for photo, full height
 * for video. A change of aspect goes through 150 ms of black; the blink and the flip draw over it.
 */
export function PreviewStage({
  controller,
  blink,
  turn,
  blur,
  onFirstFrame,
  align = 'center',
  radius = 4,
  overlay,
  onFrameHeight,
  layered,
}: PreviewStageProps) {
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

  const frameHeight = frame.height;
  useEffect(() => {
    onFrameHeight?.(frameHeight);
  }, [frameHeight, onFrameHeight]);

  const card = useAnimatedStyle(() => ({
    transform: [{ perspective: 800 }, { rotateY: `${turn.value}deg` }],
  }));
  const blackStyle = useAnimatedStyle(() => ({ opacity: Math.max(black.value, blink.value) }));
  const blurStyle = useAnimatedStyle(() => ({ opacity: blur.value }));
  const blurProps = useAnimatedProps(() => ({ intensity: 90 * blur.value }));

  const Preview = engine.Preview;
  return (
    <View
      style={[styles.area, align === 'top' && styles.top]}
      onLayout={(e: LayoutChangeEvent) => setArea(e.nativeEvent.layout)}
      pointerEvents="box-none"
    >
      <View style={frame} pointerEvents="box-none">
        <Animated.View style={[styles.card, { borderRadius: radius }, card]}>
          {previewProps ? (
            <Preview {...previewProps} layered={layered} onPreviewStarted={onFirstFrame} />
          ) : null}
          <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, blurStyle]}>
            <AnimatedBlur tint="dark" animatedProps={blurProps} style={StyleSheet.absoluteFill} />
          </Animated.View>
          {settings.grid ? <GridOverlay /> : null}
          <Animated.View
            pointerEvents="none"
            style={[StyleSheet.absoluteFill, styles.black, blackStyle]}
          />
        </Animated.View>
        {settings.level ? <LevelOverlay /> : null}
        {overlay ? (
          <View pointerEvents="box-none" style={styles.overlay}>
            {overlay}
          </View>
        ) : null}
      </View>
      <Countdown controller={controller} />
    </View>
  );
}

const styles = StyleSheet.create({
  area: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  top: { justifyContent: 'flex-start' },
  card: { ...StyleSheet.absoluteFill, overflow: 'hidden', backgroundColor: '#000' },
  overlay: { position: 'absolute', left: 0, right: 0, bottom: ZOOM_BOTTOM },
  black: { backgroundColor: '#000' },
});
