/** How a control draws its background: a material, as the menu's renderers are. */
export type SurfaceRenderer = 'system' | 'ios-glass' | 'android-glass' | 'blur' | 'fill';

/** `'glass'` asks for glass where the platform has it; `'solid'` never uses glass or blur. */
export type CameraMaterial = 'auto' | 'glass' | 'solid';

export interface SurfaceChoice {
  renderer: SurfaceRenderer;
  /** Why this renderer, in a sentence a developer can act on. */
  reason: string;
}

export interface SurfaceInput {
  /** The `material` prop, else the `CameraConfigProvider` default. */
  requested: CameraMaterial;
  os: 'ios' | 'android' | 'other';
  /** iOS major version, or the Android API level. */
  osVersion: number;
  /** `isLiquidGlassAvailable()` from `expo-glass-effect`. */
  liquidGlass: boolean;
  /** `@expo/ui`'s SwiftUI has Host, Button and GlassEffectContainer (iOS only). */
  system?: boolean;
  /** Whether `expo-blur` can be used. */
  blur: boolean;
  /** Whether `react-native-tabcn-controls` is linked and its engine reports support. */
  androidGlass: { available: boolean; reason?: string };
  reduceTransparency: boolean;
  /** Set once glass drawing has failed in this session. */
  glassFailed?: boolean;
}

const ANDROID_GLASS_API = 33;

/**
 * Picks the renderer for one surface, in this order: the `material`, availability, then Reduce
 * Transparency. See `docs/designs/camera.md`, "Glass surfaces".
 */
export function resolveSurface(input: SurfaceInput): SurfaceChoice {
  const { requested, os, osVersion, reduceTransparency } = input;
  const fill = (reason: string): SurfaceChoice => ({ renderer: 'fill', reason });

  if (requested === 'solid') return fill('Asked for a solid material.');
  if (reduceTransparency) return fill('Reduce Transparency is on.');
  if (input.glassFailed) return fill('Glass drawing failed earlier in this session.');

  if (os === 'ios') {
    if (input.liquidGlass && input.system) {
      return {
        renderer: 'system',
        reason: "Apple's glass, drawn by SwiftUI through @expo/ui (iOS 26+).",
      };
    }
    if (input.liquidGlass) return { renderer: 'ios-glass', reason: 'Liquid Glass (iOS 26+).' };
    if (input.blur) {
      return {
        renderer: 'blur',
        reason: `Liquid Glass needs iOS 26; this is iOS ${osVersion}, so a dark blur.`,
      };
    }
    return fill('expo-blur is not installed.');
  }

  if (os === 'android') {
    if (osVersion < ANDROID_GLASS_API) {
      return fill(`Glass needs Android 13 (API 33); this is API ${osVersion}.`);
    }
    if (!input.androidGlass.available) {
      return fill(input.androidGlass.reason ?? 'The Android glass engine is not available.');
    }
    return { renderer: 'android-glass', reason: 'The Android glass engine (Android 13+).' };
  }

  return fill('No glass or blur on this platform.');
}
