/**
 * iOS 26's sheet, as both Android glass sheets draw it (`bottom-sheet.tsx`, its own; `true-sheet.tsx`,
 * on TrueSheet), and the dim every glass sheet and alert of this package lays over the page.
 *
 * Measured on the iOS 26.5 simulator, iPhone 17 Pro (29 Nov 2026); see docs/designs/glass-controls.md.
 */
import { StyleSheet, type ViewStyle } from 'react-native';
import Animated, { type AnimatedStyle } from 'react-native-reanimated';
import type { GlassMaterial } from './glass';

export const SHEET = {
  /** A partial-height sheet floats this far in from the sides and the bottom of the screen. */
  inset: 8,
  /** Its corners, concentric with the screen's: about 52pt, top and bottom. */
  floatingRadius: 52,
  /**
   * A full-height sheet docks to the sides and the bottom, under the status bar, with these top
   * corners. Its bottom corners follow the screen's own, which on a phone the display rounds.
   */
  dockedRadius: 38,
  /** The grabber: 36 × 5, 5pt from the top. */
  grabberWidth: 36,
  grabberHeight: 5,
  grabberTop: 5,
} as const;

/** The dim behind a sheet or an alert, at rest: a white card reads 204 under it, #1C1C1E 15. */
export const DIM_OPACITY = { light: 0.2, dark: 0.48 } as const;

/** The grabber's colour: 198 on the white docked sheet, 97 on the dark one. */
export const GRABBER = {
  light: 'rgba(60, 60, 67, 0.3)',
  dark: 'rgba(235, 235, 245, 0.3)',
} as const;

/**
 * How the Android glass is mixed for a floating sheet. iOS's reads 233 over a page of 242 (194
 * dimmed) in light mode and 30 over black in dark mode. The glass samples the page under the dim
 * (it is drawn in the page, after the dim); the greys are set by measuring the engine's result on
 * the Android 16 emulator.
 */
export const FLOATING_MATERIAL: GlassMaterial = {
  // The menu's blur: at less, the page's text stays legible through the sheet and reads as if it
  // were in the sheet's own fields.
  blur: 16,
  refraction: 0.35,
  tint: { light: '#E8E8EA', dark: '#1A1A1C' },
  tintOpacity: { light: 0.71, dark: 0.81 },
};

/**
 * At full height iOS's sheet is opaque: white, or #1C1C1E in dark mode. It is still the engine's
 * glass, fully tinted, because the sheet blends from the floating material into this one as it is
 * dragged up.
 */
export const DOCKED_MATERIAL: GlassMaterial = {
  blur: 1,
  refraction: 0,
  tint: { light: '#FFFFFF', dark: '#1C1C1E' },
  tintOpacity: 1,
};

/** The dim under a sheet or an alert: solid black, faded by its opacity, drawn under the panel. */
export function GlassDim({ style }: { style: AnimatedStyle<ViewStyle> }) {
  return (
    <Animated.View testID="tabcn-glass-dim" pointerEvents="none" style={[styles.black, style]} />
  );
}

const styles = StyleSheet.create({
  black: { ...StyleSheet.absoluteFill, backgroundColor: '#000000' },
});
