import { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import type { SharedValue } from 'react-native-reanimated';
import Animated, {
  useAnimatedProps,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { CameraController } from '../controller/use-camera-controller';
import { formatZoom, pillText, selectedStop, type ZoomStop } from '../controller/zoom';
import { AndroidGlass } from '../surface/android-glass';
import { reportGlassFailure, useCameraMaterial } from '../surface/config';
import type { SurfaceRenderer } from '../surface/resolve';
import { GlassBacking } from '../surface/surface';
import { timing, YELLOW } from './motion';
import { haptic, Upright } from './optional';
import { SystemZoomRow } from './system';
import { AnimatedText, dialRange, useDialPan, ZoomDial } from './zoom-dial';

const PILL = 38;
const HOLD_MS = 300;

interface PillProps {
  stop: ZoomStop;
  stops: ZoomStop[];
  zoom: SharedValue<number>;
  ratio: number;
  rotation: SharedValue<number>;
  onPress: () => void;
}

/** One lens. Its size, colour and text follow the live zoom on the UI thread. */
function Pill({ stop, stops, zoom, ratio, rotation, onPress }: PillProps) {
  const { renderer } = useCameraMaterial();
  const glass = renderer === 'ios-glass';
  const android = renderer === 'android-glass';
  // Each worklet reads `zoom.value` itself: Reanimated re-runs a style only for shared values in
  // its own closure, not ones read inside a helper it calls.
  const chosen = (z: number) => {
    'worklet';
    return selectedStop(stops, z)?.zoom === stop.zoom;
  };
  const [selected, setSelected] = useState(false);
  useAnimatedReaction(
    () => chosen(zoom.value),
    (now, prev) => {
      if (now !== prev) scheduleOnRN(setSelected, now);
    },
    [stops, stop],
  );
  const circle = useAnimatedStyle(() => {
    const on = chosen(zoom.value);
    return {
      opacity: timing(on ? 1 : 0, 150),
      transform: [{ scale: timing(on ? 1 : 0.8, 150) }],
    };
  });
  const textProps = useAnimatedProps(() => {
    // On the stop it reads "1×"; between stops, the live value ("1.4×"). The new architecture
    // draws `defaultValue`, so both are set (as in the zoom dial).
    const onStop = Math.abs(zoom.value - stop.zoom) <= stop.zoom * 0.02;
    const text = !chosen(zoom.value)
      ? stop.label
      : onStop
        ? pillText(stop, true)
        : `${formatZoom(zoom.value * ratio)}×`;
    return { text, defaultValue: text };
  });
  const textStyle = useAnimatedStyle(() => ({
    color: chosen(zoom.value) ? YELLOW : '#fff',
  }));
  // Android: the glass circle only fades (a scale would move the glass off its box), and the bare
  // number fades the other way, so the copy inside the glass is the only one showing when chosen.
  const androidCircle = useAnimatedStyle(() => ({
    opacity: timing(chosen(zoom.value) ? 1 : 0, 150),
  }));
  const bare = useAnimatedStyle(() => ({
    opacity: timing(chosen(zoom.value) ? 0 : 1, 150),
  }));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${stop.label} times zoom`}
      accessibilityState={{ selected }}
      onPress={onPress}
      hitSlop={4}
    >
      <View style={styles.pill}>
        {android ? (
          <Animated.View style={[styles.glassCircle, androidCircle]}>
            {/* The number is a child of the glass, so the glass overlay draws it on top. */}
            <AndroidGlass style={styles.glassBox} onUnavailable={reportGlassFailure}>
              <Upright rotation={rotation}>
                <AnimatedText
                  editable={false}
                  pointerEvents="none"
                  defaultValue={stop.label}
                  animatedProps={textProps}
                  style={[styles.pillText, textStyle]}
                />
              </Upright>
            </AndroidGlass>
          </Animated.View>
        ) : (
          <Animated.View style={[styles.circle, glass && styles.clear, circle]}>
            <GlassBacking renderer={glass ? 'ios-glass' : 'fill'} radius={PILL / 2} />
          </Animated.View>
        )}
        <Animated.View style={android ? bare : undefined}>
          <Upright rotation={rotation}>
            <AnimatedText
              testID="zoom-pill"
              editable={false}
              pointerEvents="none"
              defaultValue={stop.label}
              animatedProps={textProps}
              style={[styles.pillText, textStyle]}
            />
          </Upright>
        </Animated.View>
      </View>
    </Pressable>
  );
}

/**
 * The lens pills: bare numbers on the preview, the chosen one in a dark circle with yellow text.
 * Tap one to zoom to it in 300 ms; hold or drag along the row to open the zoom dial.
 */
export function ZoomControl({
  controller,
}: {
  controller: CameraController;
  /** Unused: the pills have no material. Kept so existing callers still compile. */
  material?: SurfaceRenderer;
}) {
  const { stops, zoom, rotation, device, actions } = controller;
  const ratio = device?.displayRatio ?? 1;
  const { width } = useWindowDimensions();
  const visible = useSharedValue(0);
  const [open, setOpen] = useState(false);

  const range = dialRange(controller, width);
  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);
  const makePan = useDialPan(controller, visible, range, show, hide);
  // On the row: a drag along it, or a hold, turns the wheel. Both end up in the same handlers.
  const rowGesture = useMemo(
    () =>
      Gesture.Race(
        makePan().activeOffsetX([-8, 8]).failOffsetY([-16, 16]),
        makePan(1).activateAfterLongPress(HOLD_MS),
      ),
    [makePan],
  );
  const dialPan = useMemo(() => makePan().activeOffsetX([-6, 6]), [makePan]);
  const rowStyle = useAnimatedStyle(() => ({ opacity: 1 - visible.value }));
  const system = useCameraMaterial().renderer === 'system';

  if (stops.length === 0) return null;

  return (
    <View style={styles.root}>
      <GestureDetector gesture={rowGesture}>
        <Animated.View
          style={rowStyle}
          accessibilityElementsHidden={open}
          importantForAccessibility={open ? 'no-hide-descendants' : 'auto'}
        >
          {system ? (
            <SystemZoomRow controller={controller} />
          ) : (
            <View style={styles.row}>
              {stops.map((stop) => (
                <Pill
                  key={stop.label + stop.kind}
                  stop={stop}
                  stops={stops}
                  zoom={zoom}
                  ratio={ratio}
                  rotation={rotation}
                  onPress={() => {
                    actions.setZoomTarget(stop.zoom);
                    haptic.select();
                  }}
                />
              ))}
            </View>
          )}
        </Animated.View>
      </GestureDetector>
      {open ? (
        <ZoomDial controller={controller} visible={visible} width={width} pan={dialPan} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { height: PILL + 2, alignItems: 'center' },
  row: { height: PILL + 2, flexDirection: 'row', alignItems: 'center', gap: 2 },
  clear: { backgroundColor: 'transparent' },
  circle: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
    borderRadius: PILL / 2,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  glassCircle: { ...StyleSheet.absoluteFill },
  glassBox: { width: PILL, height: PILL, alignItems: 'center', justifyContent: 'center' },
  pill: {
    width: PILL,
    height: PILL,
    borderRadius: PILL / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillText: {
    padding: 0,
    margin: 0,
    minWidth: 30,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowRadius: 3,
    textShadowOffset: { width: 0, height: 1 },
  },
});
