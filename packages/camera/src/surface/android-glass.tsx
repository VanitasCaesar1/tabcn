/**
 * Android's glass: the engine in `react-native-tabcn-glass` (the one `react-native-tabcn-menu` and
 * the glass Button draw with), used the way its own Button uses it: its native glass view with no
 * menu items is a resting glass surface that swells under the finger.
 *
 * Two facts about that engine shape everything here:
 * - It draws every glass surface in one overlay above the window, from a recording of the window.
 *   Whatever must show on top of the glass (a glyph, a label) has to be a child of the glass view,
 *   which the overlay draws over the glass. A sibling behind it in React order would be covered.
 * - The recording only sees views that draw through the view tree. A camera or video preview in a
 *   `SurfaceView` (Android's default for both) is invisible to it, so the preview has to be a
 *   `TextureView` wherever this glass is drawn (`PreviewProps.layered`).
 */
import type { ComponentType, ReactNode } from 'react';
import { Platform, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';

/** What this file uses of `react-native-tabcn-glass`, typed here so it stays an optional peer. */
interface GlassPackage {
  nativeGlassAvailable: boolean;
  requireGlassView<P>(name: string): ComponentType<P> | null;
}

interface NativeGlassProps extends ViewProps {
  items: never[];
  glass: boolean;
  colorScheme: 'light' | 'dark';
  /** In dp. Leave out for a capsule (half the shorter side). */
  cornerRadius?: number;
  config: Record<string, unknown>;
  triggerConfig: Record<string, unknown>;
  onGlassUnavailable: () => void;
  children?: ReactNode;
}

/** The same dark tint as iOS (`DARK_TINT`): the controls stay dark over a bright scene. */
const TINT = { tintColor: '#000000', tintOpacity: 0.32 } as const;
const NO_CONFIG = {};

let loaded: { view: ComponentType<NativeGlassProps> | null; reason?: string } | undefined;

function load() {
  if (loaded) return loaded;
  if (Platform.OS !== 'android') {
    loaded = { view: null, reason: 'Android glass draws only on Android.' };
    return loaded;
  }
  let glass: GlassPackage;
  try {
    glass = require('react-native-tabcn-glass') as GlassPackage;
  } catch {
    loaded = { view: null, reason: 'react-native-tabcn-glass is not installed.' };
    return loaded;
  }
  if (!glass.nativeGlassAvailable) {
    loaded = {
      view: null,
      reason:
        'react-native-tabcn-glass cannot draw here (below Android 13, a low-RAM phone, shaders that do not compile, or native code that does not match its JavaScript).',
    };
    return loaded;
  }
  const view = glass.requireGlassView<NativeGlassProps>('GlassMenuAndroidView');
  loaded = view ? { view } : { view: null, reason: 'The glass view is not registered.' };
  return loaded;
}

/** Whether Android glass can draw in this process, and why not. */
export function androidGlassStatus(): { available: boolean; reason?: string } {
  const { view, reason } = load();
  return view ? { available: true } : { available: false, reason };
}

/**
 * A glass box with `children` drawn on top of the glass. `onUnavailable` runs once if the engine
 * fails while drawing (it then turns glass off for the process); the caller re-renders as a fill.
 */
export function AndroidGlass({
  radius,
  darken = true,
  style,
  onUnavailable,
  children,
  ...rest
}: Omit<ViewProps, 'style'> & {
  /** Corner radius in points; leave out for a capsule or circle. */
  radius?: number;
  /** Small controls keep a dark tint over bright scenes; a large sheet doesn't. Default true. */
  darken?: boolean;
  style?: StyleProp<ViewStyle>;
  onUnavailable: () => void;
  children?: ReactNode;
}) {
  const View = load().view;
  if (!View) return null;
  return (
    <View
      {...rest}
      items={[]}
      glass
      colorScheme="dark"
      cornerRadius={radius}
      config={NO_CONFIG}
      triggerConfig={darken ? TINT : NO_CONFIG}
      onGlassUnavailable={onUnavailable}
      style={style}
    >
      {children}
    </View>
  );
}
