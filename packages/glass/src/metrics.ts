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
  fontWeight: '500' | '600';
}

export const BUTTON_METRICS: Record<ButtonSize, ButtonMetrics> = {
  xs: { height: 28, paddingX: 8, fontSize: 12, fontWeight: '600' },
  sm: { height: 36, paddingX: 10, fontSize: 14, fontWeight: '600' },
  md: { height: 44, paddingX: 16, fontSize: 16, fontWeight: '600' },
  lg: { height: 48, paddingX: 24, fontSize: 18, fontWeight: '600' },
  xl: { height: 56, paddingX: 32, fontSize: 18, fontWeight: '600' },
  icon: { height: 44, paddingX: 0, fontSize: 16, fontWeight: '600' },
};

/** How much of the accent the prominent glass shows. */
export const PROMINENT_TINT_OPACITY = 0.85;

/** iOS 26's switch, in points. Passed to the native view as-is. */
export const SWITCH_METRICS = {
  trackWidth: 64,
  trackHeight: 28,
  thumbWidth: 38,
  thumbHeight: 24,
  lensWidth: 52,
  lensHeight: 36,
  /** Room around the track for the lens to grow into; given back to the layout. */
  overflow: 8,
  magnify: 1.25,
  travelResponse: 0.35,
  travelDamping: 0.75,
  pressResponse: 0.25,
  pressDamping: 0.8,
} as const;

/** iOS's default switch tint (systemGreen), light and dark. */
export const SWITCH_ON_COLOR = { light: '#34C759', dark: '#30D158' } as const;
