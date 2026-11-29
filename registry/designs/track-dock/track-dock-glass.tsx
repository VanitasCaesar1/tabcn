/**
 * Track Dock's glass: the surface behind the back button, the tab capsule and the now-playing
 * pill. Liquid Glass where the system has it (iOS 26 and later), a frosted blur on older iOS
 * and the web, and a denser fill on Android, which can't blur what is behind a tab bar.
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import { BlurView } from 'expo-blur';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { Platform, StyleSheet, View } from 'react-native';
import type { TrackDockColors } from './track-dock';

/** `glass`: Liquid Glass (iOS 26+). `blur`: frosted blur. `tint`: a denser fill, no blur. */
export type TrackDockMaterial = 'auto' | 'glass' | 'blur' | 'tint';
export type Surface = Exclude<TrackDockMaterial, 'auto'>;

export function resolveSurface(material: TrackDockMaterial): Surface {
  if (material !== 'auto') return material;
  if (isLiquidGlassAvailable()) return 'glass';
  return Platform.OS === 'android' ? 'tint' : 'blur';
}

/** A glass shape that fills its parent. The parent sets the size; the shape is always a capsule. */
export function Glass({
  surface,
  tint,
  colors,
  intensity,
}: {
  surface: Surface;
  tint: 'light' | 'dark';
  colors: TrackDockColors;
  intensity: number;
}) {
  if (surface === 'glass') {
    return (
      <GlassView
        pointerEvents="none"
        glassEffectStyle="regular"
        colorScheme={tint}
        // Liquid Glass takes the brightness of what is behind it, so a light dock over dark
        // artwork would turn dark under its dark text. The light tint keeps it light enough for
        // that text whatever scrolls behind. The dark dock needs none: it is the clip's look.
        tintColor={tint === 'light' ? LIGHT_GLASS_TINT : undefined}
        style={[StyleSheet.absoluteFill, styles.round]}
      />
    );
  }
  // expo-blur's web blur is a CSS blur of a fifth of the intensity in px: half as strong as the
  // same intensity on iOS, so the web gets twice the intensity.
  const strength = Platform.OS === 'web' ? intensity * 2 : intensity;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={[StyleSheet.absoluteFill, styles.round, styles.clip]}>
        {surface === 'blur' ? (
          <BlurView intensity={strength} tint={tint} style={StyleSheet.absoluteFill} />
        ) : null}
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: surface === 'blur' ? colors.glass : colors.fill },
          ]}
        />
      </View>
      <View
        style={[
          StyleSheet.absoluteFill,
          styles.round,
          { boxShadow: `inset 0 0 0 0.5px ${colors.edge}, inset 0 1px 0 ${colors.rim}` },
        ]}
      />
    </View>
  );
}

/** White enough that the light dock stays light over the darkest artwork. */
const LIGHT_GLASS_TINT = 'rgba(255, 255, 255, 0.72)';

const styles = StyleSheet.create({
  round: { borderRadius: 999, borderCurve: 'continuous' },
  clip: { overflow: 'hidden' },
});
