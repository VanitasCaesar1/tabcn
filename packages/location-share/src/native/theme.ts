import { createContext, useContext } from 'react';
import { useColorScheme } from 'react-native';
import {
  Easing,
  ReduceMotion,
  type WithSpringConfig,
  type WithTimingConfig,
} from 'react-native-reanimated';
import { darkPalette, type LocationSharePalette, lightPalette, MOTION } from '../core/theme';

export const PaletteContext = createContext<LocationSharePalette | null>(null);

/** The palette from the nearest `LocationShareComposer`, else the system's light or dark one. */
export function usePalette(override?: Partial<LocationSharePalette>): LocationSharePalette {
  const fromContext = useContext(PaletteContext);
  const scheme = useColorScheme();
  const base = fromContext ?? (scheme === 'dark' ? darkPalette : lightPalette);
  return override ? { ...base, ...override } : base;
}

export function resolvePalette(
  scheme: 'light' | 'dark' | null | undefined,
  override?: Partial<LocationSharePalette>,
): LocationSharePalette {
  const base = scheme === 'dark' ? darkPalette : lightPalette;
  return override ? { ...base, ...override } : base;
}

export const spring: WithSpringConfig = {
  ...MOTION.spring,
  overshootClamping: true,
  reduceMotion: ReduceMotion.System,
};

export const morphSpring: WithSpringConfig = {
  ...MOTION.morph,
  reduceMotion: ReduceMotion.System,
};

/** Ease-out: things that respond to a touch never ease in. */
export const fade: WithTimingConfig = {
  duration: MOTION.fadeMs,
  easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  reduceMotion: ReduceMotion.System,
};

export const exitFade: WithTimingConfig = {
  duration: MOTION.exitMs,
  easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  reduceMotion: ReduceMotion.System,
};
