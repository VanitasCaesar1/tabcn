/**
 * PanelUI's `Button`, in Liquid Glass where the platform can draw it.
 *
 * - iOS 26 with `@expo/ui`: Apple's own glass button, through PanelUI's native path.
 * - Android 13+ with this package's native module: the shared glass engine draws a capsule of
 *   glass behind the label that swells and follows the finger, sized and timed like iOS's.
 * - Everywhere else, and after any glass failure: PanelUI's `Button`, unchanged.
 *
 * Glass mode follows Apple's button: a text label (or an icon when `size="icon"`), sized to its
 * label. `className`, `fullWidth`, `loading`, `startContent` and `endContent` don't apply.
 */
import {
  type ButtonProps as PanelButtonProps,
  Button as PanelUIButton,
} from 'panelui-native/components/button';
import { IconColorProvider } from 'panelui-native/icons';
import type { ViewRef } from 'panelui-native/primitives/refs';
import { type ReactNode, type Ref, useState } from 'react';
import { Pressable, StyleSheet, Text, View, type ViewProps } from 'react-native';
import { useCSSVariable } from 'uniwind';
import {
  BUTTON_JELLY,
  BUTTON_METRICS,
  BUTTON_SHINE,
  PROMINENT_TINT,
  PROMINENT_TINT_OPACITY,
} from './metrics';
import { nativeGlassAvailable, requireGlassView } from './native';
import { useGlassScheme } from './scheme';
import { iosGlass, swiftUI } from './swiftui';
import { warnOnce } from './warn';

export interface ButtonProps extends PanelButtonProps {
  /**
   * Draw the button in Liquid Glass: Apple's own on iOS 26, the matching native glass on Android
   * 13+, PanelUI's button anywhere glass can't be drawn. `primary` and `destructive` get the tinted
   * (prominent) glass. Unlike PanelUI's own `glass`, this doesn't need `native`.
   */
  glass?: boolean;
}

interface NativeGlassProps extends ViewProps {
  items: never[];
  colorScheme: 'light' | 'dark';
  glass: boolean;
  config: Record<string, unknown>;
  triggerConfig: Record<string, unknown>;
  onGlassUnavailable: () => void;
  children?: ReactNode;
}

// The menu's anchor view with no rows: a resting glass capsule behind its children that swells,
// glows and stretches under the finger. It draws its glass in the page, from what the window draws
// before it (docs/designs/android-glass-in-page.md).
const NativeGlass = requireGlassView<NativeGlassProps>('GlassMenuAndroidView');

const IGNORED: (keyof PanelButtonProps)[] = [
  'className',
  'fullWidth',
  'loading',
  'startContent',
  'endContent',
];

function warnIgnored(props: PanelButtonProps) {
  if (!__DEV__) return;
  const used = IGNORED.filter((key) => props[key] !== undefined && props[key] !== false);
  if (used.length > 0) {
    warnOnce(
      `Button glass ignores ${used.map((key) => `\`${key}\``).join(', ')}: glass follows Apple's button, which draws a label only.`,
    );
  }
  if (typeof props.children !== 'string' && props.size !== 'icon') {
    warnOnce(
      'Button glass needs a string label, or `size="icon"` for an icon: Apple\'s button sizes itself to its text.',
    );
  }
}

export function Button({ glass = false, ref, ...props }: ButtonProps & { ref?: Ref<ViewRef> }) {
  if (!glass) return <PanelUIButton ref={ref} {...props} />;
  warnIgnored(props);
  return <GlassButton ref={ref} {...props} />;
}

/**
 * The glass button without the glass-mode warnings, for this package's own controls. An icon toggle
 * button is an icon at a regular control size, which `Button` would warn about.
 */
export function GlassButton({ ref, ...props }: PanelButtonProps & { ref?: Ref<ViewRef> }) {
  const [glassFailed, setGlassFailed] = useState(false);

  if (iosGlass()) {
    // PanelUI maps `destructive` to Apple's tinted glass without the red; draw that one directly.
    if (props.variant === 'destructive' && typeof props.children === 'string') {
      return <IosDestructiveButton {...props} />;
    }
    // An icon button with an SF Symbol: Apple draws the symbol, so it flips light or dark with the
    // glass under it (a React icon keeps the theme's colour and can vanish on adaptive glass).
    if (props.size === 'icon' && props.systemImage) return <IosSymbolButton {...props} />;
    return <PanelUIButton ref={ref} {...props} native glass />;
  }
  if (NativeGlass && nativeGlassAvailable && !glassFailed) {
    return <AndroidGlassButton {...props} onGlassUnavailable={() => setGlassFailed(true)} />;
  }
  return <PanelUIButton ref={ref} {...props} />;
}

const IOS_CONTROL_SIZE = {
  xs: 'mini',
  sm: 'small',
  md: 'regular',
  lg: 'large',
  xl: 'extraLarge',
  icon: 'regular',
} as const;

/** Apple's tinted glass button in systemRed, for `destructive`. */
function IosDestructiveButton({ children, size = 'md', disabled, onPress }: PanelButtonProps) {
  const ui = swiftUI();
  const scheme = useGlassScheme();
  if (!ui) return null;
  const { Host, Button: SwiftButton } = ui;
  return (
    <Host matchContents>
      <SwiftButton
        label={String(children)}
        onPress={() => onPress?.(undefined as never)}
        modifiers={[
          ui.buttonStyle('glassProminent'),
          ui.tint(PROMINENT_TINT.destructive[scheme]),
          ui.controlSize(IOS_CONTROL_SIZE[size]),
          ...(disabled ? [ui.disabled(true)] : []),
        ]}
      />
    </Host>
  );
}

/** Apple's round glass icon button, drawing an SF Symbol. */
function IosSymbolButton({
  systemImage,
  variant,
  disabled,
  onPress,
  accessibilityLabel,
}: PanelButtonProps) {
  const ui = swiftUI();
  if (!ui || !systemImage) return null;
  const { Host, Button: SwiftButton } = ui;
  const prominent = variant === 'primary' || variant === 'destructive';
  return (
    <Host matchContents>
      <SwiftButton
        label={accessibilityLabel ?? ''}
        systemImage={systemImage}
        onPress={() => onPress?.(undefined as never)}
        modifiers={[
          ui.buttonStyle(prominent ? 'glassProminent' : 'glass'),
          ui.buttonBorderShape('circle'),
          ui.labelStyle('iconOnly'),
          ui.controlSize('large'),
          ...(disabled ? [ui.disabled(true)] : []),
        ]}
      />
    </Host>
  );
}

function AndroidGlassButton({
  children,
  variant = 'primary',
  size = 'md',
  disabled,
  onPress,
  onGlassUnavailable,
  accessibilityLabel,
  accessibilityHint,
  accessibilityRole = 'button',
  accessibilityState,
  testID,
  style,
}: PanelButtonProps & { onGlassUnavailable: () => void }) {
  const scheme = useGlassScheme();
  const prominent = variant === 'primary' || variant === 'destructive';
  const foreground = useCSSVariable('--color-foreground');
  const metrics = BUTTON_METRICS[size];
  // Sized to its label, as Apple's button is (SwiftUI's `matchContents`): measured once, then held
  // at that width so it doesn't stretch in a column and still follows a row's `alignItems`.
  // Until then, and whenever the caller sizes it, `flex-start` keeps it from stretching.
  const flat = StyleSheet.flatten(style as ViewProps['style']) ?? {};
  const callerSized =
    flat.width !== undefined ||
    flat.flex !== undefined ||
    flat.flexGrow !== undefined ||
    flat.alignSelf !== undefined;
  const label = typeof children === 'string' ? children : null;
  const [measured, setMeasured] = useState<{ label: string | null; size: string; width: number }>();
  // Rounded up with 1dp to spare: held at exactly the measured width, Android's pixel rounding can
  // leave the label a pixel short on a later render (a press, a theme switch) and cut it off.
  const width =
    !callerSized && measured?.label === label && measured.size === size
      ? Math.ceil(measured.width) + 1
      : undefined;
  // On tinted glass the label is white, as on Apple's prominent button; on clear glass it is the
  // page's own foreground, which the material leaves legible.
  const labelColor = prominent
    ? '#ffffff'
    : typeof foreground === 'string'
      ? foreground
      : undefined;
  // iOS tints prominent glass with the system accent, not the app theme; so does this.
  const triggerConfig = prominent
    ? {
        tintColor: PROMINENT_TINT[variant === 'destructive' ? 'destructive' : 'primary'][scheme],
        tintOpacity: PROMINENT_TINT_OPACITY,
        jelly: BUTTON_JELLY,
        shine: BUTTON_SHINE,
      }
    : scheme === 'dark'
      ? // iOS's clear glass in dark mode is near-black with a faint light edge, not grey.
        { tintColor: '#000000', tintOpacity: 0.45, jelly: BUTTON_JELLY, shine: BUTTON_SHINE }
      : { jelly: BUTTON_JELLY, shine: BUTTON_SHINE };

  if (!NativeGlass) return null;
  const square = size === 'icon';
  const slop = Math.max(0, (44 - metrics.height) / 2);

  return (
    <NativeGlass
      items={[]}
      colorScheme={scheme}
      glass
      config={{}}
      triggerConfig={triggerConfig}
      onGlassUnavailable={onGlassUnavailable}
      style={[
        width === undefined ? styles.host : { width, height: metrics.height },
        // iOS's clear glass casts a soft shadow, which keeps it visible on a white page; the
        // tinted glass doesn't need one.
        // (In dark mode iOS shows no shadow; the glass's light edge does that job.)
        !prominent &&
          scheme === 'light' && { borderRadius: metrics.height / 2, boxShadow: CLEAR_SHADOW },
        disabled && styles.disabled,
        style as ViewProps['style'],
      ]}
    >
      <Pressable
        accessibilityRole={accessibilityRole}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ ...accessibilityState, disabled: !!disabled }}
        disabled={disabled}
        onPress={onPress}
        testID={testID}
        onLayout={
          callerSized || width !== undefined
            ? undefined
            : (event) => {
                setMeasured({ label, size, width: event.nativeEvent.layout.width });
              }
        }
        // iOS draws the glass smaller than its touch target; the slop gives back 44pt.
        hitSlop={{ top: slop, bottom: slop, left: square ? slop : 0, right: square ? slop : 0 }}
        style={[
          styles.content,
          { height: metrics.height, minWidth: metrics.height },
          square ? { width: metrics.height } : { paddingHorizontal: metrics.paddingX },
        ]}
      >
        {({ pressed }) =>
          // iOS's label goes translucent while the glass swells under the finger.
          typeof children === 'string' ? (
            <Text
              numberOfLines={1}
              style={{
                fontSize: metrics.fontSize,
                fontWeight: metrics.fontWeight,
                color: labelColor,
                opacity: pressed ? 0.7 : 1,
              }}
            >
              {children}
            </Text>
          ) : (
            <View style={{ opacity: pressed ? 0.7 : 1 }}>
              <IconColorProvider color={labelColor ?? '#000000'}>{children}</IconColorProvider>
            </View>
          )
        }
      </Pressable>
    </NativeGlass>
  );
}

const CLEAR_SHADOW = '0px 2px 8px rgba(0, 0, 0, 0.12)';

const styles = StyleSheet.create({
  host: { alignSelf: 'flex-start' },
  content: { alignItems: 'center', justifyContent: 'center' },
  disabled: { opacity: 0.5 },
});
