import { Easing, ReduceMotion, withSpring, withTiming } from 'react-native-reanimated';

/**
 * One crisp tone, as tokens (docs/designs/camera.md, "Motion and haptics"). Everything goes
 * through `timing` and `spring`, so the system's Reduce Motion setting makes it all instant.
 */
export const motion = {
  /** Aspect change: the preview goes through black for this long. */
  aspectMs: 150,
  blinkMs: 100,
  /** An exit takes about 70% of its enter. */
  recordMorphMs: 200,
  /** The tray's controls and the circles that morph in it. */
  trayMs: 220,
  traySlide: 24,
  /** The controls sheet: in 300 ms, out 210 ms (about 70%). */
  sheetInMs: 300,
  sheetOutMs: 210,
  countdownMs: 900,
  flipBlurMs: 120,
  flipTurnMs: 350,
  flipClearMs: 600,
  flyMs: 350,
  dialSpring: { damping: 30, stiffness: 400, mass: 1 },
  pressScale: 0.92,
} as const;

export const easeOut = Easing.out(Easing.cubic);

export function timing(to: number, duration: number) {
  'worklet';
  return withTiming(to, { duration, easing: easeOut, reduceMotion: ReduceMotion.System });
}

export function spring(to: number) {
  'worklet';
  return withSpring(to, { ...motion.dialSpring, reduceMotion: ReduceMotion.System });
}

export const YELLOW = '#FFD60A';
export const RED = '#FF3B30';
