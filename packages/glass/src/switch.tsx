/**
 * PanelUI's `Switch`, as iOS's switch wherever it can be drawn.
 *
 * - iOS with `@expo/ui`: Apple's own toggle, through PanelUI's native path. On iOS 26 its thumb
 *   turns into glass while dragged.
 * - Android 13+ with this package's native module: the same switch drawn natively, sized, coloured
 *   and timed like iOS's, with the thumb turning into a lens over the track while touched.
 * - Everywhere else, and after any glass failure: PanelUI's `Switch`, unchanged.
 *
 * Glass mode draws iOS's size and colours; `size` and `className` don't apply.
 */
import {
  type SwitchProps as PanelSwitchProps,
  Switch as PanelUISwitch,
} from 'panelui-native/components/switch';
import type { ViewRef } from 'panelui-native/primitives/refs';
import { type Ref, useState } from 'react';
import { Platform, StyleSheet, View, type ViewProps } from 'react-native';
import { SWITCH_METRICS, SWITCH_ON_COLOR } from './metrics';
import { nativeGlassAvailable, requireGlassView } from './native';
import { useGlassScheme } from './scheme';
import { swiftUI } from './swiftui';
import { warnOnce } from './warn';

export interface SwitchProps extends PanelSwitchProps {
  /**
   * Draw iOS's switch: Apple's own on iOS, the matching native switch on Android 13+, PanelUI's
   * switch anywhere else. Unlike PanelUI's `native`, Android gets iOS's look too.
   */
  glass?: boolean;
}

interface NativeSwitchProps extends ViewProps {
  value: boolean;
  disabled: boolean;
  onColor: string;
  colorScheme: 'light' | 'dark';
  metrics: typeof SWITCH_METRICS;
  onValueChange: (event: { nativeEvent: { value: boolean } }) => void;
  onGlassUnavailable: () => void;
}

const NativeSwitch = requireGlassView<NativeSwitchProps>('GlassSwitchView');

export function Switch({ glass = false, ref, ...props }: SwitchProps & { ref?: Ref<ViewRef> }) {
  const [glassFailed, setGlassFailed] = useState(false);

  if (!glass) return <PanelUISwitch ref={ref} {...props} />;
  if (__DEV__ && (props.size !== undefined || props.className !== undefined)) {
    warnOnce("Switch glass ignores `size` and `className`: it draws iOS's switch.");
  }

  if (Platform.OS === 'ios' && swiftUI()) return <IosSwitch {...props} />;
  if (NativeSwitch && nativeGlassAvailable && !glassFailed && props.interactive !== false) {
    return <AndroidGlassSwitch {...props} onGlassUnavailable={() => setGlassFailed(true)} />;
  }
  return <PanelUISwitch ref={ref} {...props} />;
}

/**
 * Apple's toggle with its label hidden. PanelUI's native switch draws `label` (and
 * `accessibilityLabel`) as visible text beside the toggle; here the label only names it to
 * VoiceOver, so the switch sits in its row like iOS's own.
 */
function IosSwitch({
  value,
  onValueChange,
  disabled = false,
  label,
  accessibilityLabel,
}: PanelSwitchProps) {
  const ui = swiftUI();
  if (!ui) return null;
  const { Host, Toggle } = ui;
  return (
    <Host matchContents>
      <Toggle
        isOn={value}
        label={accessibilityLabel ?? label ?? ''}
        onIsOnChange={(next: boolean) => onValueChange?.(next)}
        modifiers={[ui.labelsHidden(), ...(disabled ? [ui.disabled(true)] : [])]}
      />
    </Host>
  );
}

function AndroidGlassSwitch({
  value,
  onValueChange,
  disabled = false,
  label,
  accessibilityLabel,
  accessibilityHint,
  accessibilityLabelledBy,
  onGlassUnavailable,
}: PanelSwitchProps & { onGlassUnavailable: () => void }) {
  const scheme = useGlassScheme();
  if (!NativeSwitch) return null;
  const { trackWidth, trackHeight, overflow } = SWITCH_METRICS;

  return (
    // The switch's role, state and label live here; the native view is hidden from accessibility.
    // TalkBack's double tap arrives as the `activate` action, since there is no press handler.
    <View
      accessible
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityLabelledBy={accessibilityLabelledBy}
      accessibilityState={{ checked: value, disabled }}
      accessibilityActions={[{ name: 'activate' }]}
      onAccessibilityAction={({ nativeEvent }) => {
        if (nativeEvent.actionName === 'activate' && !disabled) onValueChange?.(!value);
      }}
      hitSlop={{ top: (48 - trackHeight) / 2, bottom: (48 - trackHeight) / 2 }}
      style={{ width: trackWidth, height: trackHeight }}
    >
      <NativeSwitch
        value={value}
        disabled={disabled}
        onColor={SWITCH_ON_COLOR[scheme]}
        colorScheme={scheme}
        metrics={SWITCH_METRICS}
        onValueChange={({ nativeEvent }) => onValueChange?.(nativeEvent.value)}
        onGlassUnavailable={onGlassUnavailable}
        style={[
          styles.native,
          {
            top: -overflow,
            left: -overflow,
            width: trackWidth + overflow * 2,
            height: trackHeight + overflow * 2,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  // Larger than its box by `overflow` on every side, so the lens can grow past the track.
  native: { position: 'absolute' },
});
