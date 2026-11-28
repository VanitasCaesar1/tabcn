import { createContext, type ReactNode, use, useEffect, useMemo, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';
import type { DemoSource } from '../engine/demo';
import type { EnginePreference } from '../engine/types';
import { systemAvailable } from '../ui/system/native';
import { type CameraMaterial, resolveSurface, type SurfaceChoice } from './resolve';

interface CameraConfig {
  material: CameraMaterial;
  engine: EnginePreference;
  demoSource?: DemoSource;
}

const CameraConfigContext = createContext<CameraConfig>({ material: 'auto', engine: 'auto' });

export interface CameraConfigProviderProps {
  /**
   * The material every camera control below asks for unless it sets its own. `'solid'` turns glass
   * and blur off app-wide, for example from remote config after a bad release.
   */
  material?: CameraMaterial;
  /** The capture engine below. `'auto'` is VisionCamera where it is linked, else the demo. */
  engine?: EnginePreference;
  /** The clip the demo engine plays (an asset from `require`, or a URL). */
  demoSource?: DemoSource;
  children?: ReactNode;
}

export function CameraConfigProvider({
  material = 'auto',
  engine = 'auto',
  demoSource,
  children,
}: CameraConfigProviderProps) {
  const value = useMemo(() => ({ material, engine, demoSource }), [material, engine, demoSource]);
  return <CameraConfigContext value={value}>{children}</CameraConfigContext>;
}

/** The provider's settings (defaults outside a provider). */
export function useCameraConfig(): CameraConfig {
  return use(CameraConfigContext);
}

function liquidGlassAvailable(): boolean {
  if (Platform.OS !== 'ios') return false;
  try {
    return require('expo-glass-effect').isLiquidGlassAvailable();
  } catch {
    return false;
  }
}

function blurAvailable(): boolean {
  try {
    return !!require('expo-blur').BlurView;
  } catch {
    return false;
  }
}

/**
 * The Android glass engine is `react-native-tabcn-controls`, which does not exist yet: this stays
 * unavailable until it does, so Android draws the fill.
 */
function androidGlassStatus(): { available: boolean; reason?: string } {
  try {
    require('react-native-tabcn-controls');
  } catch {
    return { available: false, reason: 'react-native-tabcn-controls is not installed.' };
  }
  return { available: false, reason: 'The Android glass engine is not wired up in this version.' };
}

let glassFailed = false;

/** A glass surface failed to draw: every surface uses the fill for the rest of the session. */
export function reportGlassFailure() {
  glassFailed = true;
}

/** Whether the system's Reduce Transparency setting is on, kept up to date. iOS only. */
export function useReduceTransparency(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (Platform.OS !== 'ios') return;
    let alive = true;
    AccessibilityInfo.isReduceTransparencyEnabled().then((value) => alive && setOn(value));
    const subscription = AccessibilityInfo.addEventListener('reduceTransparencyChanged', setOn);
    return () => {
      alive = false;
      subscription.remove();
    };
  }, []);
  return on;
}

/**
 * The renderer a camera surface here would use, and why: the `material` given, else the
 * provider's, then what this device can draw, then Reduce Transparency.
 */
export function useCameraMaterial(own?: CameraMaterial): SurfaceChoice {
  const config = useCameraConfig();
  const reduceTransparency = useReduceTransparency();
  const requested = own ?? config.material;
  return useMemo(
    () =>
      resolveSurface({
        requested,
        os: Platform.OS === 'ios' || Platform.OS === 'android' ? Platform.OS : 'other',
        osVersion: Number.parseInt(String(Platform.Version), 10) || 0,
        liquidGlass: liquidGlassAvailable(),
        system: systemAvailable(),
        blur: blurAvailable(),
        androidGlass: androidGlassStatus(),
        reduceTransparency,
        glassFailed,
      }),
    [requested, reduceTransparency],
  );
}
