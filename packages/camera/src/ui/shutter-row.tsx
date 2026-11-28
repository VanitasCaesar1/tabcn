import { useEffect, useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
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
import { useCameraMaterial } from '../surface/config';
import type { SurfaceRenderer } from '../surface/resolve';
import { Glyph } from './glyphs';
import { motion, RED, timing } from './motion';
import { haptic, Upright } from './optional';
import { ButtonSlot, GREY, RoundButton } from './round-button';
import { SystemControlsButton } from './system';

export interface ShutterRowProps {
  controller: CameraController;
  /** Unused here: the lock target is a plain dark circle. Kept so callers still compile. */
  material?: SurfaceRenderer;
  /** The controls button, at the right. */
  onToggleSheet?: () => void;
  sheetOpen?: boolean;
}

/** A hold this long starts a QuickTake. */
const HOLD_MS = 300;
/** The lock target's centre sits this far right of the shutter's. */
const LOCK_DISTANCE = 90;
const LOCK_SIZE = 44;
const LOCK_REACH = 34;
/** The shutter: a 66 pt disc, a 3 pt gap, a 4 pt ring, 80 pt across. */
const OUTER = 80;
const DISC = 66;
const RECORDING_SQUARE = 30;

/**
 * Shutter row: an empty slot (Apple's depth button, which we do not have), the shutter, and the
 * controls button that opens the sheet.
 */
export function ShutterRow({ controller, onToggleSheet, sheetOpen }: ShutterRowProps) {
  const { mode, state, rotation, recording } = controller;
  const videoMode = mode === 'video';
  const system = useCameraMaterial().renderer === 'system';

  return (
    <View style={styles.row}>
      <ButtonSlot />
      <Shutter
        videoMode={videoMode}
        recording={recording}
        counting={state.name === 'timer.counting'}
        quicktake={state.name === 'quicktake.recording'}
        locked={state.name === 'quicktake.recording' && state.locked}
        controller={controller}
      />
      {system ? (
        <SystemControlsButton controller={controller} open={sheetOpen} onPress={onToggleSheet} />
      ) : (
        <RoundButton
          label={sheetOpen ? 'Hide controls' : 'Show controls'}
          hidden={recording}
          onPress={onToggleSheet}
        >
          <Upright rotation={rotation}>
            <Glyph name="dots" size={24} />
          </Upright>
        </RoundButton>
      )}
    </View>
  );
}

function Shutter({
  videoMode,
  recording,
  counting,
  quicktake,
  locked,
  controller,
}: {
  videoMode: boolean;
  recording: boolean;
  counting: boolean;
  quicktake: boolean;
  locked: boolean;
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
    const size = interpolate(square.value, [0, 1], [DISC, RECORDING_SQUARE]);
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
      {quicktake && !locked ? <LockTarget hover={hover} /> : null}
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
function LockTarget({ hover }: { hover: SharedValue<number> }) {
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
        <View style={styles.circle}>
          <Glyph name="lock" size={20} />
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 34,
    height: OUTER,
  },
  circle: {
    width: LOCK_SIZE,
    height: LOCK_SIZE,
    borderRadius: LOCK_SIZE / 2,
    backgroundColor: GREY,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutter: { width: OUTER, height: OUTER },
  lock: {
    position: 'absolute',
    top: (OUTER - LOCK_SIZE) / 2,
    left: OUTER / 2 + LOCK_DISTANCE - LOCK_SIZE / 2,
  },
  ring: {
    width: OUTER,
    height: OUTER,
    borderRadius: OUTER / 2,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
