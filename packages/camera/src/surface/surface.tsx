import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { AndroidGlass } from './android-glass';
import { reportGlassFailure } from './config';
import type { SurfaceRenderer } from './resolve';

export interface SurfaceProps {
  renderer: SurfaceRenderer;
  shape?: 'circle' | 'capsule';
  /** A rounded rectangle with this corner radius, in place of the capsule. */
  radius?: number;
  /** Liquid Glass: `clear` lets the preview read through. Default `regular`. */
  glass?: 'regular' | 'clear';
  /** Small controls keep a dark tint so they stay dark over bright scenes. A large sheet doesn't. */
  darken?: boolean;
  style?: ViewStyle | ViewStyle[];
  /** The blur renderer's strength (0–100) and material. Default 80, `systemChromeMaterialDark`. */
  intensity?: number;
  tint?:
    | 'systemChromeMaterialDark'
    | 'systemThinMaterialDark'
    | 'systemUltraThinMaterialDark'
    | 'dark';
  /** Buttons: Liquid Glass swells under the finger. */
  interactive?: boolean;
  children?: ReactNode;
}

type Glass = typeof import('expo-glass-effect');

/** A dark tint on every camera glass: Apple's camera controls stay dark over bright scenes. */
const DARK_TINT = 'rgba(0,0,0,0.32)';
type Blur = typeof import('expo-blur');

// Loaded lazily, so a build without these modules draws the fill instead of failing to import.
let glass: Glass | null | undefined;
let blur: Blur | null | undefined;
function glassModule(): Glass | null {
  if (glass === undefined) {
    try {
      glass = require('expo-glass-effect') as Glass;
    } catch {
      glass = null;
    }
  }
  return glass;
}
function blurModule(): Blur | null {
  if (blur === undefined) {
    try {
      blur = require('expo-blur') as Blur;
    } catch {
      blur = null;
    }
  }
  return blur;
}

/**
 * One control's background, drawn by the renderer `useCameraMaterial` chose. The camera is always
 * dark UI, so glass and blur are dark whatever the app's theme. On Android the glass is
 * `react-native-tabcn-glass`'s, and the children sit inside it (see `android-glass.tsx`).
 */
export function Surface({
  renderer,
  shape = 'capsule',
  radius,
  glass: glassStyle = 'regular',
  darken = true,
  style,
  interactive,
  intensity = 80,
  tint = 'systemChromeMaterialDark',
  children,
}: SurfaceProps) {
  const round = radius === undefined ? null : { borderRadius: radius };
  const base = [styles.base, shape === 'circle' ? styles.circle : styles.capsule, round, style];
  const G = renderer === 'ios-glass' || renderer === 'system' ? glassModule() : null;
  const B = renderer === 'blur' ? blurModule() : null;

  if (renderer === 'android-glass') {
    return (
      <AndroidGlass
        radius={radius}
        darken={darken}
        style={[styles.base, style]}
        onUnavailable={reportGlassFailure}
      >
        {children}
      </AndroidGlass>
    );
  }
  if (G) {
    return (
      <View style={base}>
        <G.GlassView
          glassEffectStyle={glassStyle}
          colorScheme="dark"
          // Keeps the glass dark over a bright scene, so white glyphs stay readable.
          tintColor={darken ? DARK_TINT : undefined}
          isInteractive={interactive}
          style={[StyleSheet.absoluteFill, styles.glassShape, round]}
        />
        {children}
      </View>
    );
  }
  if (B) {
    return (
      <View style={base}>
        <B.BlurView tint={tint} intensity={intensity} style={[StyleSheet.absoluteFill, round]} />
        {children}
      </View>
    );
  }
  return <View style={[base, styles.fill]}>{children}</View>;
}

/**
 * Groups glass pills so iOS 26 merges and morphs them. Elsewhere it is a plain `View`.
 */
export function GlassGroup({
  renderer,
  spacing = 12,
  style,
  children,
}: {
  renderer: SurfaceRenderer;
  spacing?: number;
  style?: ViewStyle | ViewStyle[];
  children?: ReactNode;
}) {
  const G = renderer === 'ios-glass' || renderer === 'system' ? glassModule() : null;
  if (G) {
    return (
      <G.GlassContainer spacing={spacing} style={style}>
        {children}
      </G.GlassContainer>
    );
  }
  return <View style={style}>{children}</View>;
}

const styles = StyleSheet.create({
  base: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  circle: { borderRadius: 999, borderCurve: 'continuous' },
  capsule: { borderRadius: 999, borderCurve: 'continuous' },
  // A glass view inside a `GlassContainer` is not clipped by its parent, so it carries its own shape.
  glassShape: { borderRadius: 999, borderCurve: 'continuous' },
  fill: {
    backgroundColor: 'rgba(0,0,0,0.45)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.18)',
  },
});

/**
 * Liquid Glass behind a control that draws its own shape (a round button, the mode capsule, the
 * chosen zoom pill). Renders nothing unless `renderer` is iOS glass, so the control's own fill
 * stays the fallback everywhere else.
 */
export function GlassBacking({
  renderer,
  radius,
  interactive,
}: {
  renderer: SurfaceRenderer;
  radius: number;
  interactive?: boolean;
}) {
  const G = renderer === 'ios-glass' || renderer === 'system' ? glassModule() : null;
  if (!G) return null;
  return (
    <G.GlassView
      pointerEvents="none"
      glassEffectStyle="regular"
      colorScheme="dark"
      // Keeps the glass dark over a bright scene, so white glyphs stay readable.
      tintColor={DARK_TINT}
      isInteractive={interactive}
      style={[StyleSheet.absoluteFill, { borderRadius: radius }]}
    />
  );
}
