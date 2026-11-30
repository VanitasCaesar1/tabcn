/**
 * The Android glass module (`android/`, a fork of rit3zh/expo-glass-custom-menu, MIT, see NOTICE)
 * and whether it can draw here. Shared by every glass component in this package and by
 * `react-native-tabcn-menu`, so an app has one native module. Glass views draw their own glass in
 * the page; one overlay per window records what is behind each of them and draws open menus
 * (docs/designs/android-glass-in-page.md).
 */
import { requireNativeView, requireOptionalNativeModule } from 'expo';
import type { ComponentType } from 'react';

/** Must match `GlassCapability.ApiVersion` in the Kotlin module. Bump both together. */
export const GLASS_API_VERSION = 4;

/** The native module's name, as registered by `TabcnGlassModule.kt`. */
export const GLASS_MODULE = 'TabcnGlass';

interface GlassModule {
  supportsGlass: boolean;
  apiVersion: number;
}

// `requireOptionalNativeModule` returns null wherever the module isn't linked (any build without
// this package's native code, and every platform but Android).
const module = requireOptionalNativeModule<GlassModule>(GLASS_MODULE);

/**
 * True when this device can draw native glass: Android 13+, not a low-RAM phone, the shaders
 * compile, and the native code matches this JavaScript. Fixed for the life of the process; a
 * failure while drawing is reported per view through `onGlassUnavailable`.
 */
export const nativeGlassAvailable: boolean =
  module?.supportsGlass === true && module.apiVersion === GLASS_API_VERSION;

/**
 * One of the module's views, or null when glass can't draw here. Looked up only when the module
 * is available: `requireNativeView` would otherwise return a component that renders nothing.
 */
export function requireGlassView<P>(name: string): ComponentType<P> | null {
  return nativeGlassAvailable ? requireNativeView<P>(GLASS_MODULE, name) : null;
}
