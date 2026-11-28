import { createContext, type ReactNode, use, useMemo, useSyncExternalStore } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';
import type { DemoSource } from '../engine/demo';
import type { EnginePreference } from '../engine/types';
import { systemAvailable } from '../ui/system/native';
import { androidGlassStatus } from './android-glass';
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

let glassFailed = false;
const failureListeners = new Set<() => void>();

/**
 * A glass surface failed to draw: every surface re-renders with the fill and keeps it for the
 * rest of the session.
 */
export function reportGlassFailure() {
  if (glassFailed) return;
  glassFailed = true;
  for (const listener of failureListeners) listener();
}

function subscribeGlassFailure(listener: () => void) {
  failureListeners.add(listener);
  return () => {
    failureListeners.delete(listener);
  };
}

// One shared store for Reduce Transparency: one listener however many surfaces ask, and the value
// is fetched when this module loads, so by the time a camera opens it is almost always known and
// the first render does not guess "off" and then remount to the fill.
let reduceTransparency: boolean | null = null;
const reduceListeners = new Set<() => void>();
let reduceSubscription: { remove: () => void } | null = null;

function setReduceTransparency(value: boolean) {
  if (value === reduceTransparency) return;
  reduceTransparency = value;
  for (const listener of reduceListeners) listener();
}

function refreshReduceTransparency() {
  AccessibilityInfo.isReduceTransparencyEnabled().then(setReduceTransparency, () => {});
}

if (Platform.OS === 'ios') refreshReduceTransparency();

function subscribeReduceTransparency(listener: () => void) {
  if (Platform.OS !== 'ios') return () => {};
  reduceListeners.add(listener);
  if (reduceListeners.size === 1) {
    reduceSubscription = AccessibilityInfo.addEventListener(
      'reduceTransparencyChanged',
      setReduceTransparency,
    );
    refreshReduceTransparency();
  }
  return () => {
    reduceListeners.delete(listener);
    if (reduceListeners.size === 0) {
      reduceSubscription?.remove();
      reduceSubscription = null;
    }
  };
}

/** Whether the system's Reduce Transparency setting is on, kept up to date. iOS only. */
export function useReduceTransparency(): boolean {
  return useSyncExternalStore(
    subscribeReduceTransparency,
    () => reduceTransparency ?? false,
    () => false,
  );
}

/**
 * The renderer a camera surface here would use, and why: the `material` given, else the
 * provider's, then what this device can draw, then Reduce Transparency.
 */
export function useCameraMaterial(own?: CameraMaterial): SurfaceChoice {
  const config = useCameraConfig();
  const reduceTransparency = useReduceTransparency();
  const failed = useSyncExternalStore(
    subscribeGlassFailure,
    () => glassFailed,
    () => glassFailed,
  );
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
        glassFailed: failed,
      }),
    [requested, reduceTransparency, failed],
  );
}
