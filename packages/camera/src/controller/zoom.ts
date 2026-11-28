/**
 * Lens and zoom math. Everything here is a pure function of numbers, and the ones a gesture calls
 * on every frame carry a `'worklet'` directive so they run on the UI thread.
 *
 * Two scales meet here. Raw zoom is what the engine takes. Display zoom is what a person reads
 * ("0.5", "1×", "2"): raw zoom times the device's `displayRatio`.
 */

/** What the pills are built from. A subset of `CameraDeviceInfo`. */
export interface ZoomModel {
  minZoom: number;
  maxZoom: number;
  /** Raw zoom values at which a virtual device switches to its next lens. */
  zoomLensSwitchFactors: number[];
  displayRatio: number;
  position?: 'back' | 'front';
}

export interface ZoomStop {
  /** The label without its "×": ".5", "1", "2". */
  label: string;
  /** The number a person reads. */
  display: number;
  /** The raw zoom to ask the engine for. */
  zoom: number;
  /** `'lens'` is a real lens; `'crop'` is a digital stop the app adds. */
  kind: 'lens' | 'crop';
}

/** The farthest display zoom a pinch reaches, as the iPhone's own Camera does. */
export const MAX_PINCH_DISPLAY = 15;

const EPSILON = 0.01;

/** ".5", "1", "2.5": one decimal at most, no trailing zero, no leading zero below 1. */
export function formatZoom(display: number): string {
  'worklet';
  const rounded = Math.round(display * 10) / 10;
  const text = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  return text.startsWith('0.') ? text.slice(1) : text;
}

/** The label a pill shows: the chosen one gets a "×". */
export function pillText(stop: ZoomStop, selected: boolean): string {
  'worklet';
  return selected ? `${stop.label}×` : stop.label;
}

/**
 * The pills for one device.
 *
 * - Each lens is a stop: the first at `minZoom`, the rest at the switch-over factors.
 * - A 2× crop stop is added when the wide lens (1×) has no stop near 2: the next lens is 3× or
 *   more away, or there is none and the device zooms to 4× or beyond. A phone's sensor can't be
 *   asked whether it has a 48 MP crop, so any such gap gets the stop.
 * - The front camera has one stop, "1×".
 */
export function buildZoomStops(model: ZoomModel): ZoomStop[] {
  const { minZoom, maxZoom, displayRatio } = model;
  const stop = (zoom: number, kind: ZoomStop['kind'], display = zoom * displayRatio): ZoomStop => ({
    label: formatZoom(display),
    display,
    zoom,
    kind,
  });

  if (model.position === 'front') return [stop(minZoom, 'lens', 1)];

  const lensZooms = [
    minZoom,
    ...model.zoomLensSwitchFactors.filter((z) => z > minZoom + EPSILON && z <= maxZoom),
  ];
  const stops = lensZooms.map((zoom) => stop(zoom, 'lens'));

  const wide = stops.find((s) => Math.abs(s.display - 1) < EPSILON);
  if (wide && !stops.some((s) => Math.abs(s.display - 2) < EPSILON)) {
    const next = stops.find((s) => s.display > wide.display + EPSILON);
    const gap = next ? next.display / wide.display >= 3 : maxZoom * displayRatio >= 4;
    const zoom = 2 / displayRatio;
    if (gap && zoom <= maxZoom) {
      stops.push(stop(zoom, 'crop', 2));
      stops.sort((a, b) => a.zoom - b.zoom);
    }
  }
  return stops;
}

/** The last stop at or below `zoom`, or the first when `zoom` is below them all. */
export function selectedStop(stops: ZoomStop[], zoom: number): ZoomStop | undefined {
  'worklet';
  let found = stops[0];
  for (const stop of stops) if (stop.zoom <= zoom + EPSILON) found = stop;
  return found;
}

/** The highest raw zoom a pinch may reach: `MAX_PINCH_DISPLAY` on screen, or the device's limit. */
export function maxPinchZoom(model: Pick<ZoomModel, 'maxZoom' | 'displayRatio'>): number {
  return Math.min(model.maxZoom, MAX_PINCH_DISPLAY / model.displayRatio);
}

export function clampZoom(zoom: number, min: number, max: number): number {
  'worklet';
  return Math.min(Math.max(zoom, min), max);
}

/** Maps a raw zoom onto 0..1 along the dial, on a log scale: .5 to 1 and 1 to 2 take equal travel. */
export function zoomToDial(zoom: number, min: number, max: number): number {
  'worklet';
  if (max <= min) return 0;
  const t = Math.log(clampZoom(zoom, min, max) / min) / Math.log(max / min);
  return t;
}

/** The inverse of `zoomToDial`. */
export function dialToZoom(t: number, min: number, max: number): number {
  'worklet';
  const clamped = Math.min(Math.max(t, 0), 1);
  return min * (max / min) ** clamped;
}

/** The detent within `tolerance` (on the log scale, in ratio) of `zoom`, or null. */
export function detentNear(zoom: number, detents: number[], tolerance = 0.03): number | null {
  'worklet';
  for (const detent of detents) {
    if (Math.abs(Math.log(zoom / detent)) <= tolerance) return detent;
  }
  return null;
}

/**
 * The dial's detents in raw zoom: every stop, so a drag clicks at each pill value.
 * `stops` come from `buildZoomStops`.
 */
export function dialDetents(stops: ZoomStop[]): number[] {
  return stops.map((s) => s.zoom);
}

/** How far a rubber band stretches, in log-zoom units (about a 28 % overshoot). */
const BAND_LIMIT = 0.25;
const BAND_STIFFNESS = 0.55;

/** Apple's rubber band: grows with `over` but never passes `limit`. */
export function rubberBand(over: number, limit: number = BAND_LIMIT): number {
  'worklet';
  return (1 - 1 / ((over * BAND_STIFFNESS) / limit + 1)) * limit;
}

/**
 * The zoom for a pinch that started at `start` and has scaled by `scale`. Inside `[min, max]` it
 * follows the fingers exactly; past either end it stretches like a rubber band. The stretched
 * value is for the on-screen readout: the engine refuses a zoom outside its limits, so it gets
 * `clampZoom` of it, and the readout springs back to the limit on release.
 */
export function pinchZoom(start: number, scale: number, min: number, max: number): number {
  'worklet';
  const target = start * scale;
  if (target > max) return max * Math.exp(rubberBand(Math.log(target / max)));
  if (target < min) return min * Math.exp(-rubberBand(Math.log(min / target)));
  return target;
}
