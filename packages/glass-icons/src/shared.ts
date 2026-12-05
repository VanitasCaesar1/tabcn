import type { DefNodeSpec, GlassIconColors, GradientStopSpec, IconSpec } from './spec-types';

type LinearGradientSpec = Extract<DefNodeSpec, { tag: 'linearGradient' }>;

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

/**
 * The base shapes' greys, and how far each sits from the tint: a positive amount mixes toward
 * white, a negative one toward black. The glass and rim stops (#e3e3e5, #bbbbc0, #fff) and the
 * light pair (#fbfbfc, #d9d9de) are left as drawn, so a tinted icon keeps its frost and its bright
 * edge.
 */
const BASE_SHADES: Readonly<Record<string, number>> = {
  '#5b5b5e': 0.18,
  '#161617': -0.42,
  '#6c6c72': 0.32,
  '#2d2d32': -0.18,
  '#7e7e84': 0.4,
  '#7c7c82': 0.4,
  '#78787e': 0.38,
};

type RGB = readonly [number, number, number];

const WHITE: RGB = [255, 255, 255];
const BLACK: RGB = [0, 0, 0];

/** Reads `#rgb`, `#rrggbb` or `#rrggbbaa` (alpha ignored); anything else is `undefined`. */
function parseHex(hex: string): RGB | undefined {
  const h = hex.trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i)?.[1];
  if (!h) return undefined;
  const full =
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h.slice(0, 6);
  const n = Number.parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mix(rgb: RGB, toward: RGB, amount: number): RGB {
  return [
    Math.round(rgb[0] + (toward[0] - rgb[0]) * amount),
    Math.round(rgb[1] + (toward[1] - rgb[1]) * amount),
    Math.round(rgb[2] + (toward[2] - rgb[2]) * amount),
  ];
}

/**
 * The stop colour to draw: a base grey re-coloured from `tint` when one is given, otherwise as
 * drawn. Glass, rim and light stops, and a `tint` that isn't a hex colour, leave the stop as is.
 */
export function tintStop(stopColor: string, tint?: string): string {
  if (!tint) return stopColor;
  const shade = BASE_SHADES[stopColor.toLowerCase()];
  if (shade === undefined) return stopColor;
  const base = parseHex(tint);
  if (!base) return stopColor;
  const out = shade >= 0 ? mix(base, WHITE, shade) : mix(base, BLACK, -shade);
  return `#${out.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
}

/**
 * Picks the colour for stop `index` of `def`. When `colors` sets a value for the gradient's role,
 * `rim` applies to every stop and pair roles apply to the first (0, including one-stop gradients)
 * and last (`stops.length - 1`) stops. Middle stops and unset roles fall back to `tintStop`.
 */
export function resolveStop(
  def: LinearGradientSpec,
  index: number,
  colors: GlassIconColors | undefined,
  tint: string | undefined,
): { color: string; fromColors: boolean } {
  const stop = def.stops[index];
  if (!stop) return { color: '', fromColors: false };
  const override = colors && def.role ? colors[def.role] : undefined;
  if (override !== undefined) {
    if (typeof override === 'string') return { color: override, fromColors: true };
    if (index === 0) return { color: override[0], fromColors: true };
    if (index === def.stops.length - 1) return { color: override[1], fromColors: true };
  }
  return { color: tintStop(stop.stopColor, tint), fromColors: false };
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
