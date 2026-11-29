/**
 * iOS 26's sheet, as both Android glass sheets draw it (`bottom-sheet.tsx`, its own; `true-sheet.tsx`,
 * on TrueSheet), and the dim every glass overlay of this package lays over the page.
 *
 * Measured on the iOS 26.5 simulator, iPhone 17 Pro (29 Nov 2026); see docs/designs/glass-controls.md.
 */
import { Platform, StyleSheet, type ViewStyle } from 'react-native';
import Animated, { type AnimatedStyle } from 'react-native-reanimated';
import { type GlassMaterial, GlassSurface } from './glass';
import { nativeGlassAvailable } from './native';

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
 * dimmed) in light mode and 30 over black in dark mode. The engine samples the page undimmed (the
 * dim is glass, in the same overlay), so the dim is folded into the tint; the greys were then set
 * by measuring the engine's result on the Android 16 emulator.
 */
export const FLOATING_MATERIAL: GlassMaterial = {
  blur: 3.5,
  refraction: 0.35,
  tint: { light: '#E0E0E2', dark: '#1E1E20' },
  tintOpacity: { light: 0.71, dark: 0.81 },
};

/**
 * At full height iOS's sheet is opaque: white, or #1C1C1E in dark mode. It is still the engine's
 * glass, fully tinted: the engine draws every glass view in an overlay above the app's own views,
 * so a plain view couldn't cover the glass controls on the page behind it.
 */
export const DOCKED_MATERIAL: GlassMaterial = {
  blur: 1,
  refraction: 0,
  tint: { light: '#FFFFFF', dark: '#1C1C1E' },
  tintOpacity: 1,
};

const DIM_MATERIAL: GlassMaterial = {
  blur: 1,
  refraction: 0,
  tint: { light: '#000000', dark: '#000000' },
  tintOpacity: 1,
};

/**
 * The dim under a sheet or an alert, drawn by the glass engine: solid black, faded by its opacity.
 *
 * An ordinary view can't be the dim on Android: the engine draws every glass view in one overlay
 * above the app, so the page's glass buttons stayed bright over it (iOS dims them with the rest).
 * As a glass surface it is drawn in that overlay, in the order it attached: mount it before the
 * panel's own glass, so it lands between the page and the panel. Elsewhere it is a plain black view.
 */
export function GlassDim({ style }: { style: AnimatedStyle<ViewStyle> }) {
  if (Platform.OS !== 'android' || !nativeGlassAvailable) {
    return <Animated.View pointerEvents="none" style={[styles.black, style]} />;
  }
  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, style]}>
      <GlassSurface
        radius={0}
        material={DIM_MATERIAL}
        fallbackClassName="bg-black"
        style={StyleSheet.absoluteFill}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  black: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: '#000000' },
});
