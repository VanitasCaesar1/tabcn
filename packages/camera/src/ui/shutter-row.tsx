import { type ComponentRef, type Ref, useEffect, useMemo, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  FadeIn,
  FadeOut,
  interpolate,
  interpolateColor,
  ReduceMotion,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import type { CameraController } from '../controller/use-camera-controller';
import type { SurfaceRenderer } from '../surface/resolve';
import { Surface } from '../surface/surface';
import { Glyph } from './glyphs';
import { motion, RED, timing } from './motion';
import { haptic, ShotImage, Upright } from './optional';

export interface ShutterRowProps {
  controller: CameraController;
  material: SurfaceRenderer;
  onOpenReview?: () => void;
  /** The thumbnail's frame, which the capture animation flies to. */
  thumbRef?: Ref<ComponentRef<typeof View>>;
  /** Hide the thumbnail's picture while a shot is flying toward it. */
  thumbHidden?: boolean;
}

/** A hold this long starts a QuickTake. */
const HOLD_MS = 300;
/** The lock target's centre sits this far right of the shutter's. */
const LOCK_DISTANCE = 90;
const LOCK_SIZE = 44;
const LOCK_REACH = 34;

export function ShutterRow({
  controller,
  material,
  onOpenReview,
  thumbRef,
  thumbHidden,
}: ShutterRowProps) {
  const { mode, state, lastShot, rotation, actions } = controller;
  const recording = controller.recording;
  const paused = state.name === 'video.recording' && state.paused;
  const videoMode = mode === 'video';

  return (
    <View style={styles.row}>
      <View style={styles.side}>
        {recording ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Take a photo while recording"
            onPress={() => void actions.captureStill()}
            hitSlop={8}
          >
            <Surface renderer={material} shape="circle" interactive style={styles.circle}>
              <View style={styles.still} />
            </Surface>
          </Pressable>
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Review last shot"
            disabled={!lastShot}
            onPress={onOpenReview}
            hitSlop={8}
          >
            <View ref={thumbRef} collapsable={false} style={styles.thumb}>
              {lastShot && !thumbHidden ? (
                <Animated.View style={StyleSheet.absoluteFill}>
                  <ShotImage shot={lastShot} style={StyleSheet.absoluteFill} />
                </Animated.View>
              ) : null}
            </View>
          </Pressable>
        )}
      </View>

      <Shutter
        videoMode={videoMode}
        recording={recording}
        counting={state.name === 'timer.counting'}
        quicktake={state.name === 'quicktake.recording'}
        locked={state.name === 'quicktake.recording' && state.locked}
        material={material}
        controller={controller}
      />

      <View style={[styles.side, styles.sideEnd]}>
        {recording ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={paused ? 'Resume recording' : 'Pause recording'}
            onPress={() => (paused ? actions.resume() : actions.pause())}
            hitSlop={8}
          >
            <Surface renderer={material} shape="circle" interactive style={styles.circle}>
              <Upright rotation={rotation}>
                <Glyph name="pause" size={20} />
              </Upright>
            </Surface>
          </Pressable>
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Flip camera"
            disabled={controller.devices.length < 2}
            onPress={actions.flip}
            hitSlop={8}
          >
            <Surface renderer={material} shape="circle" interactive style={styles.circle}>
              <Upright rotation={rotation}>
                <Glyph name="flip" size={22} />
              </Upright>
            </Surface>
          </Pressable>
        )}
      </View>
    </View>
  );
}

function Shutter({
  videoMode,
  recording,
  counting,
  quicktake,
  locked,
  material,
  controller,
}: {
  videoMode: boolean;
  recording: boolean;
  counting: boolean;
  quicktake: boolean;
  locked: boolean;
  material: SurfaceRenderer;
  controller: CameraController;
}) {
  const press = useSharedValue(1);
  const red = useSharedValue(videoMode ? 1 : 0);
  const square = useSharedValue(recording ? 1 : 0);
  // Whether the finger is over the lock target.
  const hover = useSharedValue(0);

  useEffect(() => {
    red.value = timing(videoMode || recording ? 1 : 0, motion.recordMorphMs);
    square.value = timing(recording ? 1 : 0, motion.recordMorphMs);
  }, [videoMode, recording, red, square]);

  const latest = useRef({ controller, counting });
  latest.current = { controller, counting };
  // Whether this hold started the recording, so that lifting stops only what it began.
  const held = useRef(false);
  const over = useRef(false);
  // A hold that cannot start a QuickTake (Video mode, a timer, a locked recording) acts as a tap on lift.
  const asTap = useRef(false);

  const gesture = useMemo(() => {
    const tap = () => {
      const { controller: c, counting: waiting } = latest.current;
      const { actions } = c;
      if (waiting) actions.cancelTimer();
      else if (c.recording) void actions.stopRecording();
      else if (c.mode === 'video') void actions.startRecording();
      else actions.capture();
    };
    const begin = () => {
      const { controller: c, counting: waiting } = latest.current;
      if (c.mode !== 'photo' || c.recording || waiting || c.state.name !== 'photo.ready') {
        asTap.current = true;
        return;
      }
      held.current = true;
      over.current = false;
      haptic.medium();
      void c.actions.startRecording();
    };
    const move = (x: number, y: number) => {
      if (!held.current) return;
      const inside = Math.abs(x - LOCK_DISTANCE) < LOCK_REACH && Math.abs(y) < LOCK_REACH;
      if (inside !== over.current) {
        over.current = inside;
        if (inside) haptic.select();
      }
    };
    const end = () => {
      if (asTap.current) {
        asTap.current = false;
        tap();
        return;
      }
      if (!held.current) return;
      held.current = false;
      const { actions } = latest.current.controller;
      if (over.current) {
        haptic.medium();
        actions.lockRecording();
      } else void actions.stopRecording();
      over.current = false;
    };
    const hold = Gesture.Pan()
      .runOnJS(true)
      .activateAfterLongPress(HOLD_MS)
      .onStart(begin)
      .onUpdate((e) => {
        move(e.translationX, e.translationY);
        hover.value = timing(over.current ? 1 : 0, 100);
      })
      .onFinalize(() => {
        hover.value = 0;
        end();
      });
    const press1 = Gesture.Tap()
      .runOnJS(true)
      .maxDuration(60_000)
      .onBegin(() => {
        press.value = motion.pressScale;
      })
      .onFinalize((_e, success) => {
        press.value = timing(1, 120);
        if (success) tap();
      });
    return Gesture.Race(hold, press1);
  }, [hover, press]);

  const disc = useAnimatedStyle(() => {
    const size = interpolate(square.value, [0, 1], [64, 30]);
    return {
      width: size,
      height: size,
      borderRadius: interpolate(square.value, [0, 1], [size / 2, 6]),
      backgroundColor: interpolateColor(red.value, [0, 1], ['#FFFFFF', RED]),
      transform: [{ scale: press.value }],
    };
  });

  return (
    <View style={styles.shutter}>
      {quicktake && !locked ? <LockTarget material={material} hover={hover} /> : null}
      <GestureDetector gesture={gesture}>
        <View
          accessible
          accessibilityRole="button"
          accessibilityLabel={
            counting
              ? 'Cancel timer'
              : recording
                ? 'Stop recording'
                : videoMode
                  ? 'Start recording'
                  : 'Take photo'
          }
          accessibilityActions={[{ name: 'activate' }]}
          onAccessibilityAction={() => {
            const { controller: c, counting: waiting } = latest.current;
            if (waiting) c.actions.cancelTimer();
            else if (c.recording) void c.actions.stopRecording();
            else if (c.mode === 'video') void c.actions.startRecording();
            else c.actions.capture();
          }}
          style={styles.ring}
        >
          <Animated.View style={disc} />
        </View>
      </GestureDetector>
    </View>
  );
}

/** Drag the held shutter here to lock the recording. It swells when the finger is over it. */
function LockTarget({
  material,
  hover,
}: {
  material: SurfaceRenderer;
  hover: SharedValue<number>;
}) {
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + hover.value * 0.18 }],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      entering={FadeIn.duration(motion.recordMorphMs).reduceMotion(ReduceMotion.System)}
      exiting={FadeOut.duration(140).reduceMotion(ReduceMotion.System)}
      style={styles.lock}
    >
      <Animated.View style={style}>
        <Surface renderer={material} shape="circle" style={styles.circle}>
          <Glyph name="lock" size={20} />
        </Surface>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    height: 92,
  },
  side: { width: 56, alignItems: 'flex-start' },
  sideEnd: { alignItems: 'flex-end' },
  thumb: {
    width: 48,
    height: 48,
    borderRadius: 8,
    borderCurve: 'continuous',
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  circle: { width: 44, height: 44 },
  still: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff' },
  shutter: { width: 78, height: 78 },
  lock: {
    position: 'absolute',
    top: (78 - LOCK_SIZE) / 2,
    left: 39 + LOCK_DISTANCE - LOCK_SIZE / 2,
  },
  ring: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 4,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
