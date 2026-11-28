import { BlurView } from 'expo-blur';
import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { DemoSource } from '../engine/demo';
import type { EnginePreference, Shot } from '../engine/types';
import { CameraConfigProvider, useCameraConfig } from '../surface/config';
import type { CameraMaterial } from '../surface/resolve';
import { CardSession } from './card-session';
import type { Rect } from './flying-shot';
import { easeOut } from './motion';
import { ShotImage } from './optional';

export type Frame = Rect;

export interface CameraCardProps {
  /** The frame the card grows out of and shrinks back into (window coordinates): the + menu's. */
  from: Frame;
  open: boolean;
  /** Where the frozen shot lands (window coordinates). Defaults to the top-left of `from`. */
  shotTarget?: Frame;
  /** The shot has landed in `shotTarget`. One shot per open: open the card again for another. */
  onShot: (shot: Shot) => void;
  /** The shutter was pressed and the card is flying: reveal what is under `shotTarget`. */
  onFlightStart?: () => void;
  /** The back chevron was pressed: set `open` to false. */
  onClose: () => void;
  /** Space between the card's bottom edge and the screen's. Defaults to 6. */
  bottomInset?: number;
  /** Where the black screen over the app starts. Defaults to 0: the top of the window. */
  scrimTop?: number;
  material?: CameraMaterial;
  engine?: EnginePreference;
  /** The clip the demo engine plays, where there is no camera. */
  demoSource?: DemoSource;
}

function lerp(p: number, a: number, b: number) {
  'worklet';
  return a + (b - a) * p;
}

// Measured on the reference (docs/designs/camera.md, flow 3): the open card is 6 pt from the
// sides and bottom, starts 43% down the screen, and its corners are the device's (about 40 pt).
const SIDE = 6;
const TOP = 0.43;
const RADIUS = 40;
const FROM_RADIUS = 24;
const THUMB_RADIUS = 12;
const ENTER_MS = 300;
const EXIT_MS = 220;
const FLY_MS = 380;
const HOLD_MS = 60;
const GLOW = 96;
const STRIPES = 24;

/**
 * The camera as a card that grows out of the + menu (docs/designs/camera.md, flow 3). Draw it in
 * the app's own tree, over the screen, at the window's origin: it is an absolute overlay, not a
 * Modal. The app keeps the keyboard up: the card covers it. One tap on the shutter freezes the
 * card on the shot and it flies into `shotTarget`. The back chevron shrinks it into `from`.
 */
export function CameraCard(props: CameraCardProps) {
  const config = useCameraConfig();
  return (
    <CameraConfigProvider
      material={props.material ?? config.material}
      engine={config.engine}
      demoSource={props.demoSource ?? config.demoSource}
    >
      <Card {...props} />
    </CameraConfigProvider>
  );
}

function Card(props: CameraCardProps) {
  const { from, open, onShot, onClose, onFlightStart, bottomInset = 6, scrimTop = 0 } = props;
  const window = useWindowDimensions();
  const progress = useSharedValue(0);
  const fly = useSharedValue(0);
  const [mounted, setMounted] = useState(open);
  const [shot, setShot] = useState<Shot | null>(null);
  const sent = useRef(false);
  // Read from callbacks that outlive a render: whether the card is open, and who gets the shot.
  const openRef = useRef(open);
  openRef.current = open;
  const onShotRef = useRef(onShot);
  onShotRef.current = onShot;

  const width = window.width - SIDE * 2;
  const top = window.height * TOP;
  const height = Math.max(0, window.height - bottomInset - top);
  const target: Rect = props.shotTarget ?? {
    x: from.x + 12,
    y: from.y + 12,
    width: 56,
    height: 56,
  };

  const hide = useCallback(() => setMounted(false), []);
  useEffect(() => {
    if (open) {
      sent.current = false;
      fly.value = 0;
      setShot(null);
      setMounted(true);
      progress.value = withTiming(1, {
        duration: ENTER_MS,
        easing: easeOut,
        reduceMotion: ReduceMotion.System,
      });
    } else if (sent.current) {
      // The shot already flew away and the card is gone: nothing to shrink.
      progress.value = 0;
      setMounted(false);
    } else {
      progress.value = withTiming(
        0,
        { duration: EXIT_MS, easing: easeOut, reduceMotion: ReduceMotion.System },
        (done) => {
          if (done) scheduleOnRN(hide);
        },
      );
    }
  }, [open, progress, fly, hide]);

  // The shot stays on the JS thread: a native handle (the demo's frame) cannot cross into a worklet.
  const flying = useRef<Shot | null>(null);
  const landed = useCallback(() => {
    const taken = flying.current;
    flying.current = null;
    setMounted(false);
    if (taken) onShot(taken);
  }, [onShot]);
  // If the whole card unmounts mid-flight the landing callback never runs: deliver the shot anyway.
  useEffect(
    () => () => {
      const taken = flying.current;
      flying.current = null;
      if (taken) onShotRef.current(taken);
    },
    [],
  );
  const shotTaken = useCallback(
    (taken: Shot) => {
      // A capture that resolves after the card was closed is not wanted any more.
      if (sent.current || !openRef.current) return;
      sent.current = true;
      flying.current = taken;
      setShot(taken);
      onFlightStart?.();
      fly.value = withDelay(
        HOLD_MS,
        withTiming(
          1,
          { duration: FLY_MS, easing: easeOut, reduceMotion: ReduceMotion.System },
          (done) => {
            if (done) scheduleOnRN(landed);
          },
        ),
      );
    },
    [fly, landed, onFlightStart],
  );

  const { x: fx, y: fy, width: fw, height: fh } = from;
  const { x: tx, y: ty, width: tw, height: th } = target;
  const cardTop = useAnimatedStyle(() => ({
    left: lerp(fly.value, lerp(progress.value, fx, SIDE), tx),
    top: lerp(fly.value, lerp(progress.value, fy, top), ty),
    width: lerp(fly.value, lerp(progress.value, fw, width), tw),
    height: lerp(fly.value, lerp(progress.value, fh, height), th),
    borderRadius: lerp(fly.value, lerp(progress.value, FROM_RADIUS, RADIUS), THUMB_RADIUS),
    opacity: Math.min(1, progress.value * 8),
  }));
  const content = useAnimatedStyle(() => ({
    opacity: Math.min(1, Math.max(0, (progress.value - 0.1) / 0.4)),
  }));
  // The menu's glass sits over the growing card and blurs away as the card takes its place.
  const veil = useAnimatedStyle(() => ({
    opacity: Math.max(0, 1 - progress.value / 0.55),
  }));
  const scrim = useAnimatedStyle(() => ({
    opacity: progress.value * (1 - Math.min(1, fly.value * 2)),
  }));
  const glow = useAnimatedStyle(() => ({
    top: lerp(progress.value, fy, top) - scrimTop - GLOW,
  }));

  if (!mounted) return null;
  return (
    <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
      <Animated.View
        pointerEvents={open && !shot ? 'auto' : 'none'}
        style={[styles.scrim, { top: scrimTop }, scrim]}
      >
        <Animated.View style={[styles.glow, glow]}>
          {/* Up to the card's top edge and back down behind it, so the corners sit in the glow. */}
          {Array.from({ length: STRIPES * 2 }, (_, i) => (
            <View
              // biome-ignore lint/suspicious/noArrayIndexKey: a fixed ramp that never reorders.
              key={i}
              style={{
                height: GLOW / STRIPES,
                backgroundColor: `rgba(255,255,255,${(0.12 * ((i < STRIPES ? i + 1 : STRIPES * 2 - i) / STRIPES) ** 2).toFixed(3)})`,
              }}
            />
          ))}
        </Animated.View>
      </Animated.View>
      <Animated.View style={[styles.card, cardTop]} pointerEvents={open && !shot ? 'auto' : 'none'}>
        <Animated.View style={[styles.content, { width, height }, content]}>
          <CardSession
            width={width}
            height={height}
            open={open}
            fly={fly}
            frozen={shot !== null}
            material={props.material}
            engine={props.engine}
            onShot={shotTaken}
            onClose={onClose}
          />
        </Animated.View>
        {shot ? <ShotImage shot={shot} style={StyleSheet.absoluteFill} /> : null}
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, veil]}>
          <BlurView tint="dark" intensity={60} style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, styles.veilFill]} />
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  scrim: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#000' },
  glow: { position: 'absolute', left: 0, right: 0 },
  card: {
    position: 'absolute',
    overflow: 'hidden',
    backgroundColor: '#000',
    borderCurve: 'continuous',
  },
  content: { position: 'absolute', left: 0, bottom: 0 },
  veilFill: { backgroundColor: 'rgba(44,44,46,0.55)' },
});
