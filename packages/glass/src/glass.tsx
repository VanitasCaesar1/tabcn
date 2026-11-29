/**
 * PanelUI's `Glass` primitive, with real glass on Android too.
 *
 * - iOS 26: PanelUI's own `Glass`, which is Apple's material (`expo-glass-effect`).
 * - Android 13+: this package's glass engine draws the material behind the children, refracting
 *   the screen under it. `interactive` makes it swell and glow under the finger, as iOS's does.
 * - Everywhere else (and with Reduce Transparency on iOS): PanelUI's `fallbackClassName` surface.
 *
 * Same props as PanelUI's `Glass`. On Android a two-sided `radius` uses its top value: the engine
 * rounds all four corners alike.
 */
import {
  type GlassProps as PanelGlassProps,
  Glass as PanelUIGlass,
} from 'panelui-native/primitives/glass';
import { type ComponentType, type ReactNode, useState } from 'react';
import { Platform, type ViewProps } from 'react-native';
import Animated, { type SharedValue, useAnimatedProps } from 'react-native-reanimated';
import { useResolveClassNames } from 'uniwind';
import { nativeGlassAvailable, requireGlassView } from './native';
import { useGlassScheme } from './scheme';

export type GlassProps = PanelGlassProps;

const IOS_HOLD = { light: 'rgba(255, 255, 255, 0.25)', dark: 'rgba(0, 0, 0, 0.45)' } as const;

/**
 * How the Android material is mixed, for this package's own panels. A large panel needs more frost,
 * a gentler edge and a light tint to keep its text legible, as iOS 26's alerts are.
 */
export interface GlassMaterial {
  /** Frost, as a multiple of the default. */
  blur?: number;
  /** How strongly the edge bends what is behind, as a multiple of the default. */
  refraction?: number;
  tint?: { light: string; dark: string };
  tintOpacity?: number | { light: number; dark: number };
}

interface NativeGlassProps extends ViewProps {
  items: never[];
  colorScheme: 'light' | 'dark';
  glass: boolean;
  cornerRadius?: number;
  config: Record<string, unknown>;
  triggerConfig: Record<string, unknown>;
  onGlassUnavailable: () => void;
  children?: ReactNode;
}

// The menu's anchor view with no rows: a resting glass surface behind its children, drawn by the
// shared overlay from the screen behind. The children live inside it so the overlay can draw them
// over the glass.
const NativeGlass = requireGlassView<NativeGlassProps>('GlassMenuAndroidView');
// The same view under Reanimated, for a corner radius that follows a gesture frame by frame.
const AnimatedNativeGlass = NativeGlass
  ? (Animated.createAnimatedComponent(NativeGlass) as unknown as ComponentType<
      NativeGlassProps & { animatedProps?: unknown }
    >)
  : null;

/** This package's own extras for a glass panel. Not exported from the package. */
interface SurfaceExtras {
  material?: GlassMaterial;
  /** On Android, a corner radius driven on the UI thread (a sheet morphing as it is dragged). */
  animatedRadius?: SharedValue<number>;
}

export function Glass(props: GlassProps) {
  return <GlassSurface {...props} />;
}

/** `Glass` with a material for this package's own panels. Not exported from the package. */
export function GlassSurface(props: GlassProps & SurfaceExtras) {
  const [failed, setFailed] = useState(false);
  const scheme = useGlassScheme();
  if (Platform.OS === 'android' && NativeGlass && nativeGlassAvailable && !failed) {
    return <AndroidGlass {...props} onGlassUnavailable={() => setFailed(true)} />;
  }
  const { material: _material, animatedRadius: _animatedRadius, ...panel } = props;
  // Apple's glass adapts to what's behind it: over a bright photo it turns light even in dark mode,
  // and Apple's own symbols flip to stay readable. Text drawn here can't flip, so the glass is held
  // to the theme with a light tint (measured on iOS 26.5 over the demo photo, 29 Nov 2026).
  const tint = panel.tint ?? (Platform.OS === 'ios' ? IOS_HOLD[scheme] : undefined);
  return <PanelUIGlass {...panel} tint={tint} />;
}

function AndroidGlass({
  variant = 'regular',
  tint,
  radius,
  interactive = false,
  fallbackClassName: _fallbackClassName,
  className,
  style,
  children,
  onGlassUnavailable,
  material,
  animatedRadius,
  ...props
}: GlassProps & SurfaceExtras & { onGlassUnavailable: () => void }) {
  const scheme = useGlassScheme();
  const classStyle = useResolveClassNames(className ?? '');
  const radiusProps = useAnimatedProps(() =>
    animatedRadius ? { cornerRadius: animatedRadius.value } : {},
  );
  if (!NativeGlass) return null;
  const corner = typeof radius === 'number' ? radius : (radius?.top ?? radius?.bottom ?? 0);

  const triggerConfig: Record<string, unknown> = {
    // A panel stays still under the finger; only interactive glass swells and glows.
    jelly: interactive ? 1 : 0,
    shine: interactive ? 1 : 0,
    // `clear` is the thinner material, for glass over its own artwork.
    blur: material?.blur ?? (variant === 'clear' ? 0.4 : 1),
    // Apple's cards bend the edge only slightly; at full strength the rim pulls in dark pixels and
    // reads as a grey outline.
    refraction: material?.refraction ?? 0.4,
  };
  if (material?.tint) {
    triggerConfig.tintColor = material.tint[scheme];
    const opacity = material.tintOpacity ?? 0.5;
    triggerConfig.tintOpacity = typeof opacity === 'number' ? opacity : opacity[scheme];
  } else if (tint) {
    triggerConfig.tintColor = tint;
    triggerConfig.tintOpacity = 0.35;
  } else if (scheme === 'light' && variant === 'regular') {
    // Measured on iOS 26.5 over the same photo: Apple's regular glass lifts what's behind by about
    // 60 levels (166 to 226); untinted, the engine lifts it by 40.
    triggerConfig.tintColor = '#FFFFFF';
    triggerConfig.tintOpacity = 0.42;
  } else if (scheme === 'dark') {
    // iOS's regular glass in dark mode is near-black, not grey: over the demo photo it reads 57
    // (card) and 63 (search field); at 0.45 the engine gave 79 and 89.
    triggerConfig.tintColor = '#000000';
    triggerConfig.tintOpacity = 0.6;
  }

  const View = animatedRadius && AnimatedNativeGlass ? AnimatedNativeGlass : NativeGlass;
  return (
    <View
      {...props}
      items={[]}
      glass
      colorScheme={scheme}
      cornerRadius={corner}
      config={{}}
      triggerConfig={triggerConfig}
      onGlassUnavailable={onGlassUnavailable}
      style={[classStyle, style]}
      {...(animatedRadius ? { animatedProps: radiusProps } : null)}
    >
      {children}
    </View>
  );
}
