import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import type { SurfaceRenderer } from './resolve';

export interface SurfaceProps {
  renderer: SurfaceRenderer;
  shape?: 'circle' | 'capsule';
  /** A rounded rectangle with this corner radius, in place of the capsule. */
  radius?: number;
  /** Liquid Glass: `clear` lets the preview read through. Default `regular`. */
  glass?: 'regular' | 'clear';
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
 * dark UI, so glass and blur are dark whatever the app's theme. Android glass draws the fill until
 * its engine exists.
 */
export function Surface({
  renderer,
  shape = 'capsule',
  radius,
  glass: glassStyle = 'regular',
  style,
  interactive,
  intensity = 80,
  tint = 'systemChromeMaterialDark',
  children,
}: SurfaceProps) {
  const round = radius === undefined ? null : { borderRadius: radius };
  const base = [styles.base, shape === 'circle' ? styles.circle : styles.capsule, round, style];
  const G = renderer === 'ios-glass' ? glassModule() : null;
  const B = renderer === 'blur' ? blurModule() : null;

  if (G) {
    return (
      <View style={base}>
        <G.GlassView
          glassEffectStyle={glassStyle}
          colorScheme="dark"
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
  const G = renderer === 'ios-glass' ? glassModule() : null;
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
