/**
 * PanelUI's `Slider`, as iOS's slider wherever it can be drawn.
 *
 * - iOS with `@expo/ui`: SwiftUI's slider, through PanelUI's native path. On iOS 26 its thumb
 *   turns into glass while dragged.
 * - Android 13+: the same slider drawn natively, with iOS's track and fill and a thumb that turns
 *   into the lens while dragged.
 * - Everywhere else, and for a two-thumb `range`: PanelUI's `Slider`, unchanged.
 *
 * Glass mode draws iOS's slider only; PanelUI's header (`label` drawn, `showValue`) and class props
 * don't apply. `label` names it to assistive technology.
 */
import {
  type SliderProps as PanelSliderProps,
  Slider as PanelUISlider,
} from 'panelui-native/components/slider';
import { useRef, useState } from 'react';
import { Platform, StyleSheet, View, type ViewProps } from 'react-native';
import { SLIDER_FILL, SLIDER_METRICS } from './metrics';
import { nativeGlassAvailable, requireGlassView } from './native';
import { useGlassScheme } from './scheme';
import { swiftUI } from './swiftui';
import { warnOnce } from './warn';

export interface SliderProps extends PanelSliderProps {
  /**
   * Draw iOS's slider: Apple's own on iOS, the matching native slider on Android 13+, PanelUI's
   * slider anywhere else. Unlike PanelUI's `native`, Android gets iOS's look too.
   */
  glass?: boolean;
}

interface NativeSliderProps extends ViewProps {
  value: number;
  min: number;
  max: number;
  step: number;
  disabled: boolean;
  fillColor: string;
  colorScheme: 'light' | 'dark';
  metrics: typeof SLIDER_METRICS;
  onValueChange: (event: { nativeEvent: { value: number } }) => void;
  onSlidingComplete: (event: { nativeEvent: { value: number } }) => void;
  onGlassUnavailable: () => void;
}

const NativeSlider = requireGlassView<NativeSliderProps>('GlassSliderView');

/** The height the slider takes in layout, as SwiftUI's (31pt); the native view's overflow keeps
 * the touch area larger than that. */
const ROW_HEIGHT = 31;

export function Slider({ glass = false, ...props }: SliderProps) {
  const [glassFailed, setGlassFailed] = useState(false);
  const twoThumbs = props.range !== undefined || props.defaultRange !== undefined;

  if (!glass || twoThumbs) return <PanelUISlider {...props} />;
  if (__DEV__ && (props.showValue || props.className || props.trackClassName)) {
    warnOnce("Slider glass ignores `showValue` and the class props: it draws iOS's slider.");
  }
  if (Platform.OS === 'ios' && swiftUI()) return <IosSlider {...props} />;
  if (NativeSlider && nativeGlassAvailable && !glassFailed) {
    return <AndroidGlassSlider {...props} onGlassUnavailable={() => setGlassFailed(true)} />;
  }
  return <PanelUISlider {...props} />;
}

/**
 * SwiftUI's slider with its label hidden. PanelUI's native slider draws `label` as visible text
 * above the track; here it only names the slider to VoiceOver.
 */
function IosSlider({
  value: valueProp,
  defaultValue = 0,
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  onValueCommit,
  disabled = false,
  label,
}: PanelSliderProps) {
  const [internal, setInternal] = useState(defaultValue);
  const value = valueProp ?? internal;
  const latest = useRef(value);
  latest.current = value;
  const ui = swiftUI();
  if (!ui) return null;
  const { Host, Slider: SwiftSlider, Text: SwiftText } = ui;
  const coarse = step > 0 && (max - min) / step <= 20;
  return (
    <Host matchContents={{ vertical: true }} style={styles.iosHost}>
      <SwiftSlider
        value={value}
        min={min}
        max={max}
        // SwiftUI draws a tick per step; past 20 that is a dotted line, so the value is rounded
        // here instead.
        step={coarse ? step : undefined}
        // A view, not a string: @expo/ui puts it in a slot.
        label={label ? <SwiftText>{label}</SwiftText> : undefined}
        onValueChange={(raw: number) => {
          const next = step > 0 ? Math.min(max, min + Math.round((raw - min) / step) * step) : raw;
          if (next === latest.current) return;
          if (valueProp === undefined) setInternal(next);
          onValueChange?.(next);
        }}
        onEditingChanged={(editing: boolean) => {
          if (!editing) onValueCommit?.(latest.current);
        }}
        modifiers={[ui.labelsHidden(), ...(disabled ? [ui.disabled(true)] : [])]}
      />
    </Host>
  );
}

function AndroidGlassSlider({
  value: valueProp,
  defaultValue = 0,
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  onValueCommit,
  disabled = false,
  label,
  onGlassUnavailable,
}: PanelSliderProps & { onGlassUnavailable: () => void }) {
  const scheme = useGlassScheme();
  const [internal, setInternal] = useState(defaultValue);
  const value = valueProp ?? internal;
  if (!NativeSlider) return null;
  const { overflow } = SLIDER_METRICS;

  const change = (next: number) => {
    if (valueProp === undefined) setInternal(next);
    onValueChange?.(next);
  };
  const nudge = (direction: 1 | -1) => {
    const next = Math.min(max, Math.max(min, value + direction * (step || (max - min) / 10)));
    change(next);
    onValueCommit?.(next);
  };

  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{ min, max, now: value }}
      accessibilityState={{ disabled }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={({ nativeEvent }) => {
        if (disabled) return;
        if (nativeEvent.actionName === 'increment') nudge(1);
        if (nativeEvent.actionName === 'decrement') nudge(-1);
      }}
      style={styles.row}
    >
      <NativeSlider
        value={value}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        fillColor={SLIDER_FILL[scheme]}
        colorScheme={scheme}
        metrics={SLIDER_METRICS}
        onValueChange={({ nativeEvent }) => change(nativeEvent.value)}
        onSlidingComplete={({ nativeEvent }) => onValueCommit?.(nativeEvent.value)}
        onGlassUnavailable={onGlassUnavailable}
        style={[
          styles.native,
          { top: -overflow, bottom: -overflow, left: -overflow, right: -overflow },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { height: ROW_HEIGHT, alignSelf: 'stretch' },
  iosHost: { alignSelf: 'stretch' },
  // Larger than the row by `overflow` on every side, so the lens can grow past it.
  native: { position: 'absolute' },
});
