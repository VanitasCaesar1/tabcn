'use client';

import { createContext, useContext, useSyncExternalStore } from 'react';
import { darkPalette, type LocationSharePalette, lightPalette, MOTION } from '../core/theme';

export const PaletteContext = createContext<LocationSharePalette | null>(null);

const query = '(prefers-color-scheme: dark)';
function subscribe(onChange: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const list = window.matchMedia(query);
  list.addEventListener('change', onChange);
  return () => list.removeEventListener('change', onChange);
}
const systemDark = () => typeof window !== 'undefined' && !!window.matchMedia?.(query).matches;

/** 'system' follows prefers-color-scheme (light while rendering on the server). */
export function useScheme(scheme: 'light' | 'dark' | 'system' = 'system'): 'light' | 'dark' {
  const dark = useSyncExternalStore(subscribe, systemDark, () => false);
  if (scheme !== 'system') return scheme;
  return dark ? 'dark' : 'light';
}

export function resolvePalette(
  scheme: 'light' | 'dark',
  override?: Partial<LocationSharePalette>,
): LocationSharePalette {
  const base = scheme === 'dark' ? darkPalette : lightPalette;
  return override ? { ...base, ...override } : base;
}

/** The palette from the nearest composer, else the system's light or dark one. */
export function usePalette(override?: Partial<LocationSharePalette>): LocationSharePalette {
  const fromContext = useContext(PaletteContext);
  const scheme = useScheme('system');
  const base = fromContext ?? resolvePalette(scheme);
  return override ? { ...base, ...override } : base;
}

/** tabcn's springs in Motion's terms. */
export const spring = { type: 'spring', ...MOTION.spring, restDelta: 0.001 } as const;
export const morph = { type: 'spring', ...MOTION.morph } as const;
const EASE = [0.25, 0.1, 0.25, 1] as const;
export const fade = { duration: MOTION.fadeMs / 1000, ease: EASE };
export const exitFade = { duration: MOTION.exitMs / 1000, ease: EASE };

/** Shared text settings: the page's own font, tabular digits where numbers change. */
export const FONT = 'inherit';
