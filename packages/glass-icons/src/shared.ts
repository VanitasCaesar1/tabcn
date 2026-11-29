import type { GradientStopSpec, IconSpec } from './types';

/** The glass layer's gradients are the ones that start from this light grey. */
const GLASS_STOP = '#e3e3e5';

/** Points a `url(#id)` reference at this instance's copy of the def. */
export function rewriteRef(value: string | undefined, uid: string): string | undefined {
  if (!value) return value;
  const m = value.match(/^url\(#([^)]+)\)$/);
  return m ? `url(#${uid}-${m[1]})` : value;
}

export function isGlassGradient(stops: readonly GradientStopSpec[]): boolean {
  return stops.some((s) => s.stopColor.toLowerCase() === GLASS_STOP);
}

/** Scales a glass stop's opacity by `glassOpacity`, clamped to 0..1. */
export function stopOpacity(stop: GradientStopSpec, glass: boolean, glassOpacity?: number) {
  if (!glass || glassOpacity === undefined) return stop.stopOpacity;
  const scale = Math.min(1, Math.max(0, glassOpacity));
  return (stop.stopOpacity ?? 1) * scale;
}

export function displayName(spec: IconSpec): string {
  return spec.name
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, c: string) => c.toUpperCase())
    .replace(/^./, (c) => c.toUpperCase());
}

/** `useId` returns colons, which SVG `url(#…)` references can't hold. */
export function toUid(id: string): string {
  return id.replace(/[^a-zA-Z0-9_-]/g, '');
}
