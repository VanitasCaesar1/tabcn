import { type ComponentRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSequence } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { CameraMode } from '../controller/machine';
import { useCameraController } from '../controller/use-camera-controller';
import type { DemoSource } from '../engine/demo';
import type { EnginePreference, Shot } from '../engine/types';
import { CameraConfigProvider, useCameraConfig, useCameraMaterial } from '../surface/config';
import type { CameraMaterial } from '../surface/resolve';
import { BottomRow } from './bottom-row';
import { useFlipTransition } from './flip';
import { FlyingShot, type Rect } from './flying-shot';
import { motion, timing } from './motion';
import { haptic, useInsets } from './optional';
import { PreviewGestures } from './preview-gestures';
import { PreviewStage } from './preview-stage';
import { ErrorScreen, type PermissionCopy, PermissionScreen, ReviewScreen } from './screens';
import { SettingsTray, type TrayItem } from './settings-tray';
import { ShutterRow } from './shutter-row';
import { SystemBottomRow, SystemSheet, SystemTopBar } from './system';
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
  /** Controls the app adds to the end of the controls sheet. */
  trayItems?: TrayItem[];
}

/**
 * The full-screen camera, laid out like iOS 27's: essentials, a 4:3 preview with the zoom pills
 * on it, the shutter row, and last shot / mode capsule / flip, with a glass controls sheet. Present it as a full-screen modal.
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
  const [frameHeight, setFrameHeight] = useState(0);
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
  const system = renderer === 'system';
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
      tray.value = timing(next ? 1 : 0, next ? motion.sheetInMs : motion.sheetOutMs);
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
      tray.value = timing(0, motion.sheetOutMs);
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
        })
        // Apple's Camera can't be dismissed mid-recording.
        .enabled(!controller.recording),
    [close, controller.recording],
  );

  // The controls under the sheet fade as it rises.
  const underTray = useAnimatedStyle(() => ({ opacity: 1 - tray.value }));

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
        <StatusBar hidden />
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
      <StatusBar hidden />
      <GestureDetector gesture={closeSwipe}>
        <View style={{ paddingTop: insets.top + 8 }}>
          {system ? (
            <SystemTopBar controller={ui} onClose={close} />
          ) : (
            <TopBar controller={ui} onClose={close} />
          )}
        </View>
      </GestureDetector>

      <View style={styles.gap} />
      <PreviewGestures
        controller={ui}
        onSwipeMode={swipeMode}
        onSwipeUp={openTray}
        onSwipeDown={trayOpen ? closeTray : undefined}
        onTap={trayOpen ? closeTray : undefined}
        // The zoom pills: 35 pt above the preview's bottom, about 44 pt tall.
        ignoreBottom={trayOpen ? 0 : 64}
        frameHeight={frameHeight}
      >
        <PreviewStage
          controller={ui}
          blink={blink}
          turn={flipper.turn}
          blur={flipper.blur}
          onFirstFrame={flipper.clear}
          align="top"
          radius={0}
          onFrameHeight={setFrameHeight}
          layered={renderer === 'android-glass'}
          overlay={
            <Animated.View
              pointerEvents={trayOpen ? 'none' : 'box-none'}
              accessibilityElementsHidden={trayOpen}
              importantForAccessibility={trayOpen ? 'no-hide-descendants' : 'auto'}
              style={underTray}
            >
              <ZoomControl controller={ui} />
            </Animated.View>
          }
        />
      </PreviewGestures>

      <Animated.View
        pointerEvents={trayOpen ? 'none' : 'auto'}
        accessibilityElementsHidden={trayOpen}
        importantForAccessibility={trayOpen ? 'no-hide-descendants' : 'auto'}
        style={[{ paddingBottom: Math.max(insets.bottom - 10, 12) }, underTray]}
      >
        <ShutterRow controller={ui} onToggleSheet={toggleTray} sheetOpen={trayOpen} />
        <View style={styles.bottomGap} />
        {system ? (
          <SystemBottomRow
            controller={ui}
            thumbRef={thumbRef}
            thumbHidden={!!flying}
            onOpenReview={() => setReviewing(true)}
            onSwipeUp={openTray}
          />
        ) : (
          <BottomRow
            controller={ui}
            thumbRef={thumbRef}
            thumbHidden={!!flying}
            onOpenReview={() => setReviewing(true)}
            onSwipeUp={openTray}
          />
        )}
      </Animated.View>

      {system ? (
        <SystemSheet controller={ui} open={trayOpen} items={props.trayItems} onClose={closeTray} />
      ) : (
        <SettingsTray
          controller={ui}
          material={renderer}
          open={trayOpen}
          progress={tray}
          items={props.trayItems}
          onClose={closeTray}
        />
      )}

      {flying ? <FlyingShot {...flying} circle onDone={landed} /> : null}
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
  /** The 23 pt between the essentials and the preview's top edge. */
  gap: { height: 23 },
  /** Between the shutter row and the bottom row. */
  bottomGap: { height: 33.5 },
});
