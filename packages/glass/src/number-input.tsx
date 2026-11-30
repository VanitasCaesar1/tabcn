/**
 * PanelUI's `NumberInput`, as iOS's stepper.
 *
 * With `glass` the control is laid out as an iOS settings row: the `label` leading, the value and
 * Apple's − | + stepper trailing.
 *
 * - iOS 26: Apple's own `Stepper` (`@expo/ui`).
 * - Android: the same stepper drawn here, to iOS 26's measurements: a grey capsule split by a
 *   hairline, the pressed half darkening, a held half repeating, an end dimming at its bound.
 * - Everywhere else (iOS without `@expo/ui`, web): the Android drawing too, as it needs nothing
 *   native.
 *
 * The stepper has no text field: `editable`, `placeholder`, `returnKeyType`, `onFocus`, `onBlur`
 * and PanelUI's `variant` and `size` aren't used (a development warning names them).
 */
import {
  type NumberInputProps as PanelNumberInputProps,
  NumberInput as PanelUINumberInput,
} from 'panelui-native/components/number-input';
import { type ComponentRef, forwardRef, useEffect, useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCSSVariable, useResolveClassNames } from 'uniwind';
import { STEPPER_METRICS } from './metrics';
import { useGlassScheme } from './scheme';
import { iosGlass, swiftUI, swiftUIExtras } from './swiftui';
import { warnOnce } from './warn';

export interface NumberInputProps extends PanelNumberInputProps {
  /** Draw the control as iOS's stepper. */
  glass?: boolean;
}

const IGNORED = [
  'editable',
  'placeholder',
  'returnKeyType',
  'onFocus',
  'onBlur',
  'variant',
  'size',
] as const;

/**
 * A held half's repeat, timed against iOS 26.5's stepper: one step on touch, none more before
 * about a second, then steps 350ms apart that quicken by 50ms each, to 100ms.
 */
const REPEAT_DELAY = 1000;
const repeatInterval = (count: number) => Math.max(100, 350 - 50 * (count - 1));

export const NumberInput = forwardRef<ComponentRef<typeof PanelUINumberInput>, NumberInputProps>(
  function NumberInput({ glass = false, ...props }, ref) {
    if (!glass) return <PanelUINumberInput ref={ref} {...props} />;
    if (__DEV__) {
      const ignored = IGNORED.filter((name) => props[name] !== undefined);
      if (ignored.length > 0) {
        warnOnce(
          `NumberInput glass is a stepper with no text field: ${ignored.join(', ')} unused.`,
        );
      }
    }
    return <GlassStepper {...props} />;
  },
);

/** Snaps to the step (counted from `min`, or from 0 without one) and clamps to the bounds. */
export function settle(value: number, min: number, max: number, step: number): number {
  const base = Number.isFinite(min) ? min : 0;
  const snapped = step > 0 ? base + Math.round((value - base) / step) * step : value;
  // Steps like 0.1 drift in binary; round to the step's own precision.
  const decimals = decimalsOf(step);
  const rounded = Number(snapped.toFixed(decimals));
  return Math.min(max, Math.max(min, rounded));
}

function decimalsOf(step: number): number {
  const text = String(step);
  const dot = text.indexOf('.');
  return dot === -1 ? 0 : text.length - dot - 1;
}

function GlassStepper({
  value: controlled,
  defaultValue,
  min = -Infinity,
  max = Infinity,
  step = 1,
  onValueChange,
  formatValue,
  disabled,
  label,
  description,
  errorMessage,
  isRequired,
  haptics,
  className,
  containerClassName,
}: PanelNumberInputProps) {
  const [own, setOwn] = useState(() =>
    settle(defaultValue ?? (Number.isFinite(min) ? min : 0), min, max, step),
  );
  const value = controlled ?? own;
  const latest = useRef(value);
  latest.current = value;
  const foreground = useCSSVariable('--color-foreground');
  const muted = useCSSVariable('--color-muted-foreground');
  const destructive = useCSSVariable('--color-destructive');
  const containerStyle = useResolveClassNames(containerClassName ?? '');
  const rowStyle = useResolveClassNames(className ?? '');

  const commit = (next: number) => {
    const settled = settle(next, min, max, step);
    if (settled === latest.current) return false;
    latest.current = settled;
    if (controlled === undefined) setOwn(settled);
    onValueChange?.(settled);
    if (haptics) selectionTick();
    return true;
  };

  const shown = formatValue ? formatValue(value) : value.toFixed(decimalsOf(step));
  const text = typeof foreground === 'string' ? foreground : undefined;
  const secondary = typeof muted === 'string' ? muted : undefined;

  const ui = Platform.OS === 'ios' && iosGlass() ? swiftUI() : null;
  const native = ui && swiftUIExtras();

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={[styles.row, disabled && styles.disabled, rowStyle]}>
        {label ? (
          <Text style={[styles.label, { color: text }]} numberOfLines={2}>
            {label}
            {isRequired ? <Text style={{ color: secondary }}> *</Text> : null}
          </Text>
        ) : null}
        <Text
          // Read with the stepper, whose label or value carries the number.
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={[styles.value, { color: label ? secondary : text }, !label && styles.valueAlone]}
        >
          {shown}
        </Text>
        {ui && native ? (
          <ui.Host matchContents>
            <native.Stepper
              // Hidden on screen, read by VoiceOver: SwiftUI's stepper says no value of its own, so
              // the label carries it, as Apple's `Stepper("Guests: 2")` does.
              label={label ? `${label}: ${shown}` : shown}
              value={value}
              step={step}
              {...(Number.isFinite(min) ? { min } : {})}
              {...(Number.isFinite(max) ? { max } : {})}
              onValueChange={(next: number) => commit(next)}
              modifiers={[ui.labelsHidden(), ...(disabled ? [ui.disabled(true)] : [])]}
            />
          </ui.Host>
        ) : (
          <DrawnStepper
            value={value}
            min={min}
            max={max}
            step={step}
            disabled={!!disabled}
            label={label}
            shown={shown}
            onStep={(direction) => commit(latest.current + direction * step)}
          />
        )}
      </View>
      {errorMessage ? (
        <Text style={[styles.helper, { color: destructive as string | undefined }]}>
          {errorMessage}
        </Text>
      ) : description ? (
        <Text style={[styles.helper, { color: secondary }]}>{description}</Text>
      ) : null}
    </View>
  );
}

/** iOS 26's stepper, drawn: two halves of a grey capsule. */
function DrawnStepper({
  value,
  min,
  max,
  step,
  disabled,
  label,
  shown,
  onStep,
}: {
  value: number;
  min: number;
  max: number;
  step: number;
  disabled: boolean;
  label?: string;
  shown: string;
  onStep: (direction: -1 | 1) => boolean;
}) {
  const scheme = useGlassScheme();
  const colors = STEPPER_COLORS[scheme];
  // A half is off only when its step would leave the bounds; landing on one is fine.
  const atMin = value - step < min - 1e-9;
  const atMax = value + step > max + 1e-9;
  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{
        text: shown,
        ...(Number.isFinite(min) ? { min } : {}),
        ...(Number.isFinite(max) ? { max } : {}),
        now: value,
      }}
      accessibilityState={{ disabled }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={({ nativeEvent }) => {
        if (nativeEvent.actionName === 'increment') onStep(1);
        if (nativeEvent.actionName === 'decrement') onStep(-1);
      }}
      style={[
        styles.capsule,
        {
          width: STEPPER_METRICS.width,
          height: STEPPER_METRICS.height,
          borderRadius: STEPPER_METRICS.height / 2,
          backgroundColor: colors.fill,
        },
      ]}
    >
      <Half direction={-1} off={disabled || atMin} colors={colors} onStep={onStep} />
      <View style={[styles.divider, { backgroundColor: colors.divider }]} />
      <Half direction={1} off={disabled || atMax} colors={colors} onStep={onStep} />
    </View>
  );
}

function Half({
  direction,
  off,
  colors,
  onStep,
}: {
  direction: -1 | 1;
  off: boolean;
  colors: StepperColors;
  onStep: (direction: -1 | 1) => boolean;
}) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stop = () => clearRepeat(timer);
  useEffect(() => () => clearRepeat(timer), []);
  // A stepper at its bound stops repeating on its own; a disabled half may never see a release.
  useEffect(() => {
    if (off) clearRepeat(timer);
  }, [off]);

  const repeat = (count: number) => {
    timer.current = setTimeout(() => {
      if (onStep(direction)) repeat(count + 1);
      else stop();
    }, repeatInterval(count));
  };

  return (
    <Pressable
      testID={direction < 0 ? 'tabcn-stepper-decrement' : 'tabcn-stepper-increment'}
      disabled={off}
      onPressIn={() => {
        if (!onStep(direction)) return;
        timer.current = setTimeout(() => {
          if (onStep(direction)) repeat(1);
        }, REPEAT_DELAY);
      }}
      onPressOut={stop}
      // The whole half is the target; with the capsule's 32pt height the slop gives back 44pt.
      hitSlop={{ top: 6, bottom: 6, [direction < 0 ? 'left' : 'right']: 6 }}
      style={({ pressed }) => [styles.half, pressed && { backgroundColor: colors.pressed }]}
    >
      {/* Drawn, not typed: SF's − and + are 12pt bars with a 1.7pt stroke, which no font
          on Android matches. */}
      <View style={[styles.sign, { opacity: off ? STEPPER_METRICS.offOpacity : 1 }]}>
        <View style={[styles.bar, { backgroundColor: colors.sign }]} />
        {direction > 0 ? (
          <View style={[styles.bar, styles.barUp, { backgroundColor: colors.sign }]} />
        ) : null}
      </View>
    </Pressable>
  );
}

interface StepperColors {
  fill: string;
  pressed: string;
  divider: string;
  sign: string;
}

/** Measured on iOS 26.5's stepper, on a white card (255) and on a dark one (#1C1C1E). */
const STEPPER_COLORS: Record<'light' | 'dark', StepperColors> = {
  light: {
    fill: 'rgba(120, 120, 128, 0.12)',
    pressed: 'rgba(120, 120, 128, 0.16)',
    divider: 'rgba(60, 60, 67, 0.3)',
    sign: '#000000',
  },
  dark: {
    fill: 'rgba(118, 118, 128, 0.18)',
    pressed: 'rgba(118, 118, 128, 0.28)',
    divider: 'rgba(235, 235, 245, 0.3)',
    sign: '#FFFFFF',
  },
};

let haptics: { selectionAsync: () => Promise<void> } | null | undefined;

function selectionTick() {
  if (haptics === undefined) {
    try {
      haptics = require('expo-haptics') as { selectionAsync: () => Promise<void> };
    } catch {
      haptics = null;
    }
  }
  void haptics?.selectionAsync().catch(() => {});
}

const styles = StyleSheet.create({
  container: { alignSelf: 'stretch', gap: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44 },
  label: { flex: 1, fontSize: 17 },
  value: { fontSize: 17, fontVariant: ['tabular-nums'] },
  valueAlone: { flex: 1 },
  disabled: { opacity: 0.5 },
  helper: { fontSize: 13 },
  capsule: { flexDirection: 'row', alignItems: 'center', overflow: 'hidden' },
  half: { flex: 1, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' },
  divider: { width: 1, height: STEPPER_METRICS.divider },
  sign: {
    width: STEPPER_METRICS.glyph,
    height: STEPPER_METRICS.glyph,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bar: {
    position: 'absolute',
    width: STEPPER_METRICS.glyph,
    height: STEPPER_METRICS.stroke,
    borderRadius: STEPPER_METRICS.stroke / 2,
  },
  barUp: { transform: [{ rotate: '90deg' }] },
});

function clearRepeat(timer: { current: ReturnType<typeof setTimeout> | null }) {
  if (timer.current) clearTimeout(timer.current);
  timer.current = null;
}
