import { type ComponentType, useCallback, useMemo } from 'react';
import { StyleSheet, TextInput, type TextInputProps, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import type { SharedValue } from 'react-native-reanimated';
import Animated, {
  cancelAnimation,
  runOnJS,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Line, Text as SvgText } from 'react-native-svg';
import type { CameraController } from '../controller/use-camera-controller';
import {
  clampZoom,
  detentNear,
  dialDetents,
  dialToZoom,
  formatZoom,
  maxPinchZoom,
  zoomToDial,
} from '../controller/zoom';
import type { SurfaceRenderer } from '../surface/resolve';
import { easeOut, timing, YELLOW } from './motion';
import { haptic, Upright } from './optional';

/** Degrees of arc from the lowest zoom to the highest. */
const SPAN_DEG = 130;
const SHOW_MS = 200;
const HIDE_MS = 140;
const LINGER_MS = 2000;
/** How far above the preview's bottom edge the pills' row sits. */
export const ZOOM_BOTTOM = 15;
const HEIGHT = 116;
const TOP = 40;
const PAD = 8;

/** A `TextInput` whose `text` is set by animated props (the one prop that updates without a render). */
export const AnimatedText = Animated.createAnimatedComponent(TextInput) as unknown as ComponentType<
  Omit<TextInputProps, 'style'> & { animatedProps?: unknown; style?: unknown }
>;

/** The live zoom, "1.4×", drawn on the UI thread: no React render per frame. */
export function LiveZoomText({
  zoom,
  ratio,
  color = YELLOW,
  size = 14,
}: {
  zoom: SharedValue<number>;
  ratio: number;
  color?: string;
  size?: number;
}) {
  const animatedProps = useAnimatedProps(() => {
    const text = `${formatZoom(zoom.value * ratio)}×`;
    return { text, defaultValue: text };
  });
  return (
    <AnimatedText
      editable={false}
      pointerEvents="none"
      defaultValue=""
      animatedProps={animatedProps}
      style={[styles.liveText, { color, fontSize: size }]}
    />
  );
}

interface DialRange {
  min: number;
  max: number;
  radius: number;
}

/**
 * Drives the zoom from a horizontal drag: the wheel turns with the finger, so a drag left moves
 * higher zoom under the top-centre pointer. Returns a configured pan; the caller adds activation
 * rules. Shows the dial on start and lets it fade `LINGER_MS` after the finger lifts.
 */
export function useDialPan(
  controller: CameraController,
  visible: SharedValue<number>,
  range: DialRange,
  onShow: () => void,
  onHidden: () => void,
) {
  const { zoom, stops } = controller;
  const startT = useSharedValue(0);
  const lastDetent = useSharedValue(-1);
  // One flag per pan: in a `Race` the loser is finalized without ever starting, and must not
  // schedule the hide of a dial the winner is still turning.
  const startedA = useSharedValue(0);
  const startedB = useSharedValue(0);
  const detents = useMemo(() => dialDetents(stops), [stops]);
  const { min, max, radius } = range;

  return useCallback(
    (slot: 0 | 1 = 0) => {
      const started = slot === 0 ? startedA : startedB;
      return Gesture.Pan()
        .onStart(() => {
          'worklet';
          cancelAnimation(zoom);
          cancelAnimation(visible);
          started.value = 1;
          startT.value = zoomToDial(zoom.value, min, max);
          lastDetent.value = detentNear(zoom.value, detents) ?? -1;
          visible.value = timing(1, SHOW_MS);
          runOnJS(onShow)();
        })
        .onUpdate((e) => {
          'worklet';
          const degrees = (e.translationX / radius) * (180 / Math.PI);
          zoom.value = clampZoom(dialToZoom(startT.value - degrees / SPAN_DEG, min, max), min, max);
          const detent = detentNear(zoom.value, detents);
          if (detent !== null && detent !== lastDetent.value) runOnJS(haptic.light)();
          lastDetent.value = detent ?? -1;
        })
        .onFinalize(() => {
          'worklet';
          if (started.value !== 1) return;
          started.value = 0;
          visible.value = withDelay(
            LINGER_MS,
            withTiming(0, { duration: HIDE_MS, easing: easeOut }, (finished) => {
              if (finished) runOnJS(onHidden)();
            }),
          );
        });
    },
    [
      zoom,
      visible,
      startT,
      lastDetent,
      startedA,
      startedB,
      detents,
      min,
      max,
      radius,
      onShow,
      onHidden,
    ],
  );
}

/** The dial's raw-zoom limits and radius for a screen `width`. */
export function dialRange(controller: CameraController, width: number): DialRange {
  const { device } = controller;
  return {
    min: device?.minZoom ?? 1,
    max: device ? Math.max(maxPinchZoom(device), device.minZoom * 1.01) : 2,
    radius: width * 0.8,
  };
}

/** Display values that get a tick: ten per octave, from the lowest zoom up. */
function tickValues(lo: number, hi: number): number[] {
  const out: number[] = [];
  for (let octave = lo; octave < hi; octave *= 2) {
    for (let i = 0; i < 10; i++) {
      const v = octave * (1 + i / 10);
      if (v >= lo - 1e-6 && v <= hi + 1e-6) out.push(v);
    }
  }
  return out;
}

export interface ZoomDialProps {
  controller: CameraController;
  /** Unused: the dial has no material. */
  material?: SurfaceRenderer;
  /** 0 hidden to 1 shown; `ZoomControl` owns it. */
  visible: SharedValue<number>;
  /** The screen's width: the arc is a slice of a circle a little under that wide. */
  width: number;
  /** The pan that turns the wheel. */
  pan: ReturnType<ReturnType<typeof useDialPan>>;
}

/**
 * Apple's zoom wheel: a wide arc peeking up from the shutter row, ticks every tenth, a label at
 * each pill's value, and the live zoom in a pill at the top. Ticks and labels turn with the
 * wheel (a rotating SVG), the value pill stays put.
 */
export function ZoomDial({ controller, visible, width, pan }: ZoomDialProps) {
  const { stops, zoom, rotation, device } = controller;
  const ratio = device?.displayRatio ?? 1;
  const { min, max, radius } = dialRange(controller, width);
  const size = 2 * (radius + PAD);
  const c = size / 2;

  const ticks = useMemo(() => {
    const angle = (display: number) => zoomToDial(display / ratio, min, max) * SPAN_DEG;
    const point = (deg: number, r: number) => {
      const a = (deg * Math.PI) / 180;
      return { x: c + Math.sin(a) * r, y: c - Math.cos(a) * r };
    };
    const majors = new Set(stops.map((s) => Math.round(s.display * 100)));
    const minors = tickValues(min * ratio, max * ratio)
      .filter((v) => !majors.has(Math.round(v * 100)))
      .map((v) => {
        const deg = angle(v);
        return { key: `t${v}`, a: point(deg, radius - 4), b: point(deg, radius - 12) };
      });
    const marks = stops.map((s) => {
      const deg = angle(s.display);
      return {
        key: s.label + s.kind,
        label: s.label,
        deg,
        a: point(deg, radius - 4),
        b: point(deg, radius - 20),
        at: point(deg, radius - 44),
      };
    });
    return { minors, marks };
  }, [stops, ratio, min, max, radius, c]);

  const container = useAnimatedStyle(() => ({
    opacity: visible.value,
    transform: [{ translateY: (1 - visible.value) * 16 }],
  }));
  const wheel = useAnimatedStyle(() => ({
    transform: [{ rotate: `${-zoomToDial(zoom.value, min, max) * SPAN_DEG}deg` }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.container, { width, marginLeft: -width / 2 }, container]}>
        <Animated.View
          pointerEvents="none"
          style={[
            styles.wheel,
            { width: size, height: size, left: width / 2 - c, top: TOP + radius - c },
            wheel,
          ]}
        >
          <Svg width={size} height={size}>
            {[...ticks.minors, ...ticks.marks].map((t) => (
              <Line
                key={`s${t.key}`}
                x1={t.a.x}
                y1={t.a.y + 1}
                x2={t.b.x}
                y2={t.b.y + 1}
                stroke="rgba(0,0,0,0.4)"
                strokeWidth={2.4}
              />
            ))}
            {ticks.minors.map((t) => (
              <Line
                key={t.key}
                x1={t.a.x}
                y1={t.a.y}
                x2={t.b.x}
                y2={t.b.y}
                stroke="rgba(255,255,255,0.7)"
                strokeWidth={1.2}
              />
            ))}
            {ticks.marks.map((m) => (
              <Line
                key={`l${m.key}`}
                x1={m.a.x}
                y1={m.a.y}
                x2={m.b.x}
                y2={m.b.y}
                stroke="#fff"
                strokeWidth={1.5}
              />
            ))}
            {ticks.marks.map((m) => (
              <SvgText
                key={`x${m.key}`}
                x={m.at.x}
                y={m.at.y}
                rotation={m.deg}
                origin={`${m.at.x}, ${m.at.y}`}
                fill="#fff"
                fontSize={15}
                fontWeight="600"
                textAnchor="middle"
              >
                {m.label}
              </SvgText>
            ))}
          </Svg>
        </Animated.View>
        <View pointerEvents="none" style={styles.pillRow}>
          <Upright rotation={rotation}>
            <View style={styles.pill}>
              <LiveZoomText zoom={zoom} ratio={ratio} size={15} />
            </View>
          </Upright>
        </View>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: '50%',
    // Flush with the preview's bottom edge, which is the pills' offset below them.
    bottom: -ZOOM_BOTTOM,
    height: HEIGHT,
    overflow: 'hidden',
  },
  wheel: { position: 'absolute' },
  pillRow: { position: 'absolute', top: 0, left: 0, right: 0, alignItems: 'center' },
  pill: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  liveText: {
    padding: 0,
    margin: 0,
    minWidth: 36,
    textAlign: 'center',
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
});
