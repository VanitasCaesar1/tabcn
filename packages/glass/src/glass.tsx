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
import { type ReactNode, useState } from 'react';
import { Platform, type ViewProps } from 'react-native';
import { useResolveClassNames } from 'uniwind';
import { nativeGlassAvailable, requireGlassView } from './native';
import { useGlassScheme } from './scheme';

export type GlassProps = PanelGlassProps;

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
  tintOpacity?: number;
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

export function Glass(props: GlassProps) {
  return <GlassSurface {...props} />;
}

/** `Glass` with a material for this package's own panels. Not exported from the package. */
export function GlassSurface(props: GlassProps & { material?: GlassMaterial }) {
  const [failed, setFailed] = useState(false);
  if (Platform.OS === 'android' && NativeGlass && nativeGlassAvailable && !failed) {
    return <AndroidGlass {...props} onGlassUnavailable={() => setFailed(true)} />;
  }
  const { material: _material, ...panel } = props;
  return <PanelUIGlass {...panel} />;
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
  ...props
}: GlassProps & { onGlassUnavailable: () => void; material?: GlassMaterial }) {
  const scheme = useGlassScheme();
  const classStyle = useResolveClassNames(className ?? '');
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
    triggerConfig.tintOpacity = material.tintOpacity ?? 0.5;
  } else if (tint) {
    triggerConfig.tintColor = tint;
    triggerConfig.tintOpacity = 0.35;
  } else if (scheme === 'light' && variant === 'regular') {
    // Measured on iOS 26.5 over the same photo: Apple's regular glass lifts what's behind by about
    // 60 levels (166 to 226); untinted, the engine lifts it by 40.
    triggerConfig.tintColor = '#FFFFFF';
    triggerConfig.tintOpacity = 0.42;
  } else if (scheme === 'dark') {
    // iOS's regular glass in dark mode is near-black, not grey.
    triggerConfig.tintColor = '#000000';
    triggerConfig.tintOpacity = 0.45;
  }

  return (
    <NativeGlass
      {...props}
      items={[]}
      glass
      colorScheme={scheme}
      cornerRadius={corner}
      config={{}}
      triggerConfig={triggerConfig}
      onGlassUnavailable={onGlassUnavailable}
      style={[classStyle, style]}
    >
      {children}
    </NativeGlass>
  );
}
