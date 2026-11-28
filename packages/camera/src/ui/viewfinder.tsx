import { type ComponentRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSequence } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { CameraMode } from '../controller/machine';
import { useCameraController } from '../controller/use-camera-controller';
import type { DemoSource } from '../engine/demo';
import type { EnginePreference, Shot } from '../engine/types';
import { CameraConfigProvider, useCameraConfig, useCameraMaterial } from '../surface/config';
import type { CameraMaterial } from '../surface/resolve';
import { useFlipTransition } from './flip';
import { FlyingShot, type Rect } from './flying-shot';
import { ModeDial } from './mode-dial';
import { motion, timing } from './motion';
import { haptic, useInsets } from './optional';
import { PreviewGestures } from './preview-gestures';
import { PreviewStage } from './preview-stage';
import { ErrorScreen, type PermissionCopy, PermissionScreen, ReviewScreen } from './screens';
import { SettingsTray, type TrayItem } from './settings-tray';
import { ShutterRow } from './shutter-row';
import { TopBar } from './top-bar';
import { ZoomControl } from './zoom-control';

export interface ViewfinderProps {
  modes?: CameraMode[];
  initialMode?: CameraMode;
  /** `'single'` ends in Retake / Use after one shot; `onDone` gets it. */
  flow?: 'multi' | 'single';
  material?: CameraMaterial;
  engine?: EnginePreference;
  /** Called with each finished shot. */
  onCapture?: (shot: Shot) => void;
  /** The single flow: the person chose Use. */
  onDone?: (shot: Shot) => void;
  /** The single flow: the person closed the camera without a shot. */
  onCancel?: () => void;
  onClose?: () => void;
  /** The clip the demo engine plays, where there is no camera (Expo Go, web, simulator). */
  demoSource?: DemoSource;
  /** The permission screen's words. */
  permissionCopy?: PermissionCopy;
  /** Circles the app adds to the end of the settings tray. */
  trayItems?: TrayItem[];
}

/**
 * The full-screen camera: top bar, preview, zoom pills, shutter row and mode dial, all dark UI
 * in Liquid Glass where the platform has it. Present it as a full-screen modal.
 */
export function Viewfinder(props: ViewfinderProps) {
  const config = useCameraConfig();
  return (
    <CameraConfigProvider
      material={props.material ?? config.material}
      engine={config.engine}
      demoSource={props.demoSource ?? config.demoSource}
    >
      <Screen {...props} />
    </CameraConfigProvider>
  );
}

function Screen(props: ViewfinderProps) {
  const { onCapture, onDone, onCancel, onClose, flow = 'multi' } = props;
  const insets = useInsets();
  const blink = useSharedValue(0);
  const [flying, setFlying] = useState<{ shot: Shot; from: Rect; to: Rect } | null>(null);
  const [reviewing, setReviewing] = useState(false);
  const [trayOpen, setTrayOpen] = useState(false);
  const tray = useSharedValue(0);
  const rootRef = useRef<ComponentRef<typeof View>>(null);
  const thumbRef = useRef<ComponentRef<typeof View>>(null);

  const controller = useCameraController({
    modes: props.modes,
    initialMode: props.initialMode,
    engine: props.engine,
    flow,
    onShot: onCapture,
    onWillCapture: () => {
      haptic.rigid();
      blink.value = withSequence(timing(1, motion.blinkMs / 2), timing(0, motion.blinkMs / 2));
    },
  });
  const { renderer } = useCameraMaterial(props.material);
  const flipper = useFlipTransition(controller);
  const { state, lastShot, modes, mode, actions } = controller;

  // Every control that flips goes through the turn, which swaps the camera at its halfway point.
  const ui = useMemo(
    () => ({ ...controller, actions: { ...controller.actions, flip: flipper.start } }),
    [controller, flipper.start],
  );

  // A new shot flies from the preview's centre to the thumbnail.
  const seen = useRef<Shot | null>(null);
  useEffect(() => {
    if (!lastShot || lastShot === seen.current) return;
    seen.current = lastShot;
    if (flow === 'single') return;
    const root = rootRef.current;
    const thumb = thumbRef.current;
    if (!root || !thumb) return;
    root.measureInWindow((rx, ry, rw, rh) => {
      thumb.measureInWindow((x, y, width) => {
        const size = Math.min(rw * 0.5, 220);
        setFlying({
          shot: lastShot,
          from: { x: (rw - size) / 2, y: (rh - size) / 2 - 40, width: size, height: size },
          to: { x: x - rx, y: y - ry, width, height: width },
        });
      });
    });
  }, [lastShot, flow]);
  const landed = useCallback(() => setFlying(null), []);

  const close = useCallback(async () => {
    await actions.shutDown();
    if (flow === 'single') onCancel?.();
    onClose?.();
  }, [actions, flow, onCancel, onClose]);

  const setTray = useCallback(
    (next: boolean) => {
      if (next && controller.recording) return;
      setTrayOpen(next);
      tray.value = timing(next ? 1 : 0, motion.trayMs);
    },
    [controller.recording, tray],
  );
  const openTray = useCallback(() => setTray(true), [setTray]);
  const closeTray = useCallback(() => setTray(false), [setTray]);
  const toggleTray = useCallback(() => setTray(!trayOpen), [setTray, trayOpen]);

  // Recording hides the settings, so a tray left open closes when one starts.
  useEffect(() => {
    if (controller.recording) {
      setTrayOpen(false);
      tray.value = timing(0, motion.trayMs);
    }
  }, [controller.recording, tray]);

  // A swipe down from the top bar closes the camera.
  const closeSwipe = useMemo(
    () =>
      Gesture.Pan()
        .activeOffsetY(16)
        .failOffsetX([-16, 16])
        .onEnd((e) => {
          'worklet';
          if (e.translationY > 60) scheduleOnRN(close);
        }),
    [close],
  );

  // The controls under the tray slip down and fade as it rises.
  const underTray = useAnimatedStyle(() => ({
    opacity: 1 - tray.value,
    transform: [{ translateY: tray.value * motion.traySlide }],
  }));

  const swipeMode = useCallback(
    (dir: 1 | -1) => {
      const next = modes[modes.indexOf(mode) + dir];
      if (next) {
        haptic.select();
        actions.setMode(next);
      }
    },
    [modes, mode, actions],
  );

  if (controller.permissions.camera !== 'granted') {
    return (
      <View style={styles.root}>
        <PermissionScreen
          state={controller.permissions.camera}
          copy={props.permissionCopy}
          onContinue={() => void actions.requestPermission()}
          onClose={close}
        />
      </View>
    );
  }

  const inReview = state.name === 'review';
  return (
    <View ref={rootRef} collapsable={false} style={styles.root}>
      <GestureDetector gesture={closeSwipe}>
        <View style={{ paddingTop: insets.top }}>
          <TopBar
            controller={ui}
            material={renderer}
            onClose={close}
            onToggleTray={toggleTray}
            trayOpen={trayOpen}
          />
        </View>
      </GestureDetector>

      <PreviewGestures
        controller={ui}
        onSwipeMode={swipeMode}
        onSwipeUp={openTray}
        onSwipeDown={trayOpen ? closeTray : undefined}
        onTap={trayOpen ? closeTray : undefined}
      >
        <PreviewStage
          controller={ui}
          blink={blink}
          turn={flipper.turn}
          blur={flipper.blur}
          onFirstFrame={flipper.clear}
        />
      </PreviewGestures>

      <View style={{ paddingBottom: Math.max(insets.bottom, 12) }}>
        <View style={styles.zoomSlot}>
          <Animated.View pointerEvents={trayOpen ? 'none' : 'box-none'} style={underTray}>
            <ZoomControl controller={ui} material={renderer} />
          </Animated.View>
          <SettingsTray
            controller={ui}
            material={renderer}
            open={trayOpen}
            progress={tray}
            items={props.trayItems}
            onClose={closeTray}
          />
        </View>
        <ShutterRow
          controller={ui}
          material={renderer}
          thumbRef={thumbRef}
          thumbHidden={!!flying}
          onOpenReview={() => setReviewing(true)}
        />
        <Animated.View pointerEvents={trayOpen ? 'none' : 'auto'} style={[styles.dial, underTray]}>
          <ModeDial controller={ui} material={renderer} onSwipeUp={openTray} />
        </Animated.View>
      </View>

      {flying ? <FlyingShot {...flying} onDone={landed} /> : null}
      {state.name === 'error' ? (
        <ErrorScreen reason={describe(state.reason)} onRetry={actions.recover} />
      ) : null}
      {inReview ? (
        <ReviewScreen
          shot={state.shot}
          onRetake={actions.dismissReview}
          onUse={() => {
            onDone?.(state.shot);
            actions.dismissReview();
          }}
        />
      ) : reviewing && lastShot ? (
        <ReviewScreen shot={lastShot} onClose={() => setReviewing(false)} />
      ) : null}
    </View>
  );
}

function describe(reason: string): string {
  switch (reason) {
    case 'permission-denied':
      return 'Camera access was turned off.';
    case 'no-device':
      return 'This device has no camera.';
    case 'capture-failed':
      return 'The photo could not be taken.';
    case 'recording-failed':
      return 'The recording could not be saved.';
    default:
      return 'Something went wrong with the camera session.';
  }
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  zoomSlot: { height: 44 },
  dial: { alignItems: 'center', paddingTop: 4, paddingBottom: 8 },
});
