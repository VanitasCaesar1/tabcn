/**
 * Sizes and motion for the Android glass controls, copied from iOS 26's own.
 *
 * Measured with `scripts/parity.py` from recordings of Apple's controls on the iOS simulator; see
 * `docs/designs/glass-controls.md`. Until a size is measured it holds PanelUI's own value, so the
 * glass button sits in the same box as PanelUI's button would.
 */
import type { ButtonSize } from 'panelui-native/components/button';

export interface ButtonMetrics {
  /** Height of the capsule, in points. */
  height: number;
  /** Space on each side of the label, in points. Ignored for `icon`, which is square. */
  paddingX: number;
  fontSize: number;
  fontWeight: '400' | '500' | '600';
}

export const BUTTON_METRICS: Record<ButtonSize, ButtonMetrics> = {
  // Apple's controlSize mini, small, regular, large, extraLarge (PanelUI's own mapping).
  // `md` (regular) measured on iOS 26.5, 29 Nov 2026: 33.7pt tall, 17pt regular label. The others
  // are scaled from it until measured.
  xs: { height: 24, paddingX: 10, fontSize: 13, fontWeight: '400' },
  sm: { height: 28, paddingX: 12, fontSize: 15, fontWeight: '400' },
  md: { height: 34, paddingX: 12, fontSize: 17, fontWeight: '400' },
  lg: { height: 44, paddingX: 18, fontSize: 17, fontWeight: '400' },
  xl: { height: 52, paddingX: 22, fontSize: 19, fontWeight: '400' },
  icon: { height: 44, paddingX: 0, fontSize: 17, fontWeight: '400' },
};

/**
 * iOS 26's accent under prominent glass: systemBlue (and systemRed for destructive). iOS 26 moved
 * systemBlue to #0088FF / #0091FF (measured on the slider's fill, 29 Nov 2026).
 */
export const PROMINENT_TINT = {
  primary: { light: '#0088FF', dark: '#0091FF' },
  destructive: { light: '#FF383C', dark: '#FF4245' },
} as const;

/** How far the glass swells under the finger; iOS's grows about 14%. */
export const BUTTON_JELLY = 1.25;

/**
 * The glow under the finger. iOS's stays local and keeps the tint deep; the engine's default lit
 * the whole capsule pale.
 */
export const BUTTON_SHINE = 0.45;

/** How much of the accent the prominent glass shows. */
export const PROMINENT_TINT_OPACITY = 0.9;

/** iOS 26's switch, in points. Passed to the native view as-is. */
export const SWITCH_METRICS = {
  // Measured on iOS 26.5, 29 Nov 2026: track about 63 x 28, thumb 37 x 24.
  trackWidth: 63,
  trackHeight: 28,
  thumbWidth: 38,
  thumbHeight: 24,
  // The lens measured on iOS 26.5: about 57 x 38, overhanging the track.
  lensWidth: 57,
  lensHeight: 38,
  /** Room around the track for the lens to grow into; given back to the layout. */
  overflow: 14,
  magnify: 1.25,
  travelResponse: 0.35,
  travelDamping: 0.75,
  pressResponse: 0.25,
  pressDamping: 0.8,
} as const;

/** iOS's default switch tint (systemGreen), light and dark. */
export const SWITCH_ON_COLOR = { light: '#34C759', dark: '#30D158' } as const;

/** iOS 26's slider, in points. Passed to the native view as-is. */
export const SLIDER_METRICS = {
  trackHeight: 6,
  thumbWidth: 37,
  thumbHeight: 24,
  lensWidth: 52,
  lensHeight: 36,
  overflow: 14,
  magnify: 1.25,
  pressResponse: 0.25,
  pressDamping: 0.8,
} as const;

/** The slider's fill: iOS's accent (systemBlue), light and dark. */
export const SLIDER_FILL = { light: '#0088FF', dark: '#0091FF' } as const;

/** iOS 26's segmented control, in points. Passed to the native view as-is. */
export const SEGMENTED_METRICS = {
  height: 32,
  inset: 3,
  fontSize: 13,
  lensGrow: 8,
  overflow: 12,
  // iOS magnifies the label under its segmented lens less than the switch's track.
  magnify: 1.1,
  travelResponse: 0.32,
  travelDamping: 0.8,
  pressResponse: 0.25,
  pressDamping: 0.8,
} as const;

/** iOS 26's stepper, in points (measured on iOS 26.5). */
export const STEPPER_METRICS = {
  width: 93,
  height: 32,
  /** The − and + are bars this long and this thick. */
  glyph: 12,
  stroke: 1.7,
  /** The hairline between the halves. */
  divider: 20,
  /** A half at its bound dims its sign to this. */
  offOpacity: 0.3,
} as const;
