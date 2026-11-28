import { useCallback, useEffect, useRef } from 'react';
import { ReduceMotion, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import type { CameraController } from '../controller/use-camera-controller';
import { easeOut, motion, timing } from './motion';

/**
 * The flip: a blur fades in over the preview (120 ms) and the card turns about its Y axis
 * (perspective 800, 350 ms). The device swaps at the halfway point, when the card is edge-on, and
 * the blur clears on the first frame, or after 600 ms at most.
 */
export function useFlipTransition(controller: CameraController) {
  const turn = useSharedValue(0);
  const blur = useSharedValue(0);
  const busy = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const { flip } = controller.actions;

  const clear = useCallback(() => {
    blur.value = timing(0, motion.flipBlurMs);
  }, [blur]);

  useEffect(
    () => () => {
      for (const t of timers.current) clearTimeout(t);
    },
    [],
  );

  const start = useCallback(() => {
    if (busy.current || controller.devices.length < 2 || controller.recording) return;
    busy.current = true;
    const half = motion.flipTurnMs / 2;
    const opts = { easing: easeOut, reduceMotion: ReduceMotion.System };
    blur.value = timing(1, motion.flipBlurMs);
    turn.value = withSequence(
      withTiming(90, { duration: half, ...opts }),
      withTiming(-90, { duration: 0 }),
      withTiming(0, { duration: half, ...opts }),
    );
    timers.current.push(
      setTimeout(flip, half),
      setTimeout(() => {
        busy.current = false;
      }, motion.flipTurnMs),
      setTimeout(clear, motion.flipClearMs),
    );
  }, [blur, turn, flip, clear, controller.devices.length, controller.recording]);

  return { turn, blur, start, clear };
}
