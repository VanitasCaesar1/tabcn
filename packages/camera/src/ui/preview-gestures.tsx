import { type ReactNode, useCallback, useEffect, useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { cancelAnimation, runOnJS, useSharedValue } from 'react-native-reanimated';
import type { CameraController } from '../controller/use-camera-controller';
import { clampZoom, maxPinchZoom, pinchZoom } from '../controller/zoom';
import { EXPOSURE_WINDOW_MS, exposurePerPoint, FocusReticle } from './focus-reticle';
import { timing } from './motion';
import { haptic } from './optional';

const SWIPE_PT = 60;
const LOCK_MS = 500;
const EXPOSURE_RANGE_EV = 2;

/** Where the pills' band is measured from: the frame's bottom, or the view's if no frame is known. */
function edge(viewHeight: number, frame: number): number {
  'worklet';
  return frame > 0 ? Math.min(frame, viewHeight) : viewHeight;
}
const SETTLE_MS = 250;

export interface PreviewGesturesProps {
  controller: CameraController;
  /** +1 to the next mode (swipe left), -1 to the previous (swipe right). */
  onSwipeMode: (dir: 1 | -1) => void;
  onSwipeUp: () => void;
  onSwipeDown?: () => void;
  /**
   * A band this tall along the bottom where taps and holds don't focus: the zoom pills sit there,
   * and a tap on a pill must not also move the focus.
   */
  ignoreBottom?: number;
  /**
   * The visible preview frame's height, when it is shorter than this view (a letterboxed photo
   * frame, aligned to the top). The `ignoreBottom` band is measured from the frame's bottom.
   */
  frameHeight?: number;
  /** Replaces the tap-to-focus: the tray is open and a tap closes it. */
  onTap?: () => void;
  children: ReactNode;
}

/**
 * Pinch, tap, long-press and swipes on the preview, with the focus reticle drawn over it.
 *
 * One pan serves two jobs: within three seconds of a focus a vertical drag sets exposure,
 * otherwise a drag past 60 pt is a swipe. Pinch runs beside the rest; the pan, long press and
 * tap race each other. Pinch writes `controller.zoom` on the UI thread.
 */
export function PreviewGestures({
  controller,
  onSwipeMode,
  onSwipeUp,
  onSwipeDown,
  onTap,
  ignoreBottom = 0,
  frameHeight = 0,
  children,
}: PreviewGesturesProps) {
  const { zoom, exposure, device, focusTarget } = controller;
  const exposureUntil = useSharedValue(0);
  const height = useSharedValue(0);
  const band = useSharedValue(ignoreBottom);
  useEffect(() => {
    band.value = ignoreBottom;
  }, [band, ignoreBottom]);
  const frameBottom = useSharedValue(frameHeight);
  useEffect(() => {
    frameBottom.value = frameHeight;
  }, [frameBottom, frameHeight]);
  const pinchStart = useSharedValue(1);
  const panMode = useSharedValue(0);
  const exposureStart = useSharedValue(0);

  // The gestures are rebuilt only with the device; props they call live in a ref.
  const latest = useRef({ controller, onSwipeMode, onSwipeUp, onSwipeDown, onTap });
  latest.current = { controller, onSwipeMode, onSwipeUp, onSwipeDown, onTap };
  const focus = useCallback((p: { x: number; y: number }) => {
    if (latest.current.onTap) latest.current.onTap();
    else latest.current.controller.actions.focus(p);
  }, []);
  const lock = useCallback(
    (p: { x: number; y: number }) => latest.current.controller.actions.lock(p),
    [],
  );
  const swipeMode = useCallback((d: 1 | -1) => latest.current.onSwipeMode(d), []);
  const swipeUp = useCallback(() => latest.current.onSwipeUp(), []);
  const swipeDown = useCallback(() => latest.current.onSwipeDown?.(), []);

  const focusKey = focusTarget?.key;
  useEffect(() => {
    if (focusKey !== undefined) exposureUntil.value = Date.now() + EXPOSURE_WINDOW_MS;
  }, [focusKey, exposureUntil]);

  const minZoom = device?.minZoom ?? 1;
  const maxZoom = device?.maxZoom ?? 1;
  const pinchMax = device ? maxPinchZoom(device) : 1;
  const minEv = device?.minExposureBias ?? 0;
  const maxEv = device?.maxExposureBias ?? 0;
  // The same window as the sliders: at most +-2 EV, within what the device allows.
  const loEv = Math.max(-EXPOSURE_RANGE_EV, minEv);
  const hiEv = Math.min(EXPOSURE_RANGE_EV, maxEv);

  const gesture = useMemo(() => {
    const pinch = Gesture.Pinch()
      .onStart(() => {
        'worklet';
        cancelAnimation(zoom);
        pinchStart.value = zoom.value;
      })
      .onUpdate((e) => {
        'worklet';
        // Past the ends the value stretches like a rubber band; the engine's own limits still hold.
        zoom.value = clampZoom(
          pinchZoom(pinchStart.value, e.scale, minZoom, pinchMax),
          minZoom,
          maxZoom,
        );
      })
      .onFinalize(() => {
        'worklet';
        const settled = clampZoom(zoom.value, minZoom, pinchMax);
        if (settled !== zoom.value) zoom.value = timing(settled, SETTLE_MS);
      });

    const pan = Gesture.Pan()
      .maxPointers(1)
      .minDistance(10)
      .onStart(() => {
        'worklet';
        panMode.value = Date.now() < exposureUntil.value ? 1 : 0;
        exposureStart.value = exposure.value;
      })
      .onUpdate((e) => {
        'worklet';
        if (panMode.value !== 1) return;
        const ev = exposureStart.value - e.translationY * exposurePerPoint(minEv, maxEv);
        exposure.value = clampZoom(ev, loEv, hiEv);
        // Keep the slider open while the finger is down.
        if (exposureUntil.value - Date.now() < EXPOSURE_WINDOW_MS - 1000) {
          exposureUntil.value = Date.now() + EXPOSURE_WINDOW_MS;
        }
      })
      .onEnd((e) => {
        'worklet';
        if (panMode.value === 1) return;
        const { translationX: dx, translationY: dy } = e;
        if (Math.abs(dx) > SWIPE_PT && Math.abs(dx) > Math.abs(dy)) {
          runOnJS(swipeMode)(dx < 0 ? 1 : -1);
        } else if (dy < -SWIPE_PT && Math.abs(dy) > Math.abs(dx)) {
          runOnJS(swipeUp)();
        } else if (dy > SWIPE_PT && Math.abs(dy) > Math.abs(dx)) {
          runOnJS(swipeDown)();
        }
      });

    const hold = Gesture.LongPress()
      .minDuration(LOCK_MS)
      .onStart((e) => {
        'worklet';
        if (e.y > edge(height.value, frameBottom.value) - band.value) return;
        runOnJS(lock)({ x: e.x, y: e.y });
        runOnJS(haptic.medium)();
      });

    const tap = Gesture.Tap()
      .maxDistance(10)
      .onEnd((e, success) => {
        'worklet';
        if (success && e.y <= edge(height.value, frameBottom.value) - band.value)
          runOnJS(focus)({ x: e.x, y: e.y });
      });

    return Gesture.Simultaneous(pinch, Gesture.Race(pan, hold, tap));
  }, [
    zoom,
    exposure,
    exposureUntil,
    pinchStart,
    panMode,
    exposureStart,
    minZoom,
    maxZoom,
    pinchMax,
    minEv,
    maxEv,
    loEv,
    hiEv,
    frameBottom,
    focus,
    lock,
    swipeMode,
    swipeUp,
    swipeDown,
    height,
    band,
  ]);

  return (
    <GestureDetector gesture={gesture}>
      <View
        collapsable={false}
        style={styles.fill}
        onLayout={(e) => {
          height.value = e.nativeEvent.layout.height;
        }}
      >
        {children}
        <FocusReticle controller={controller} exposureUntil={exposureUntil} />
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
