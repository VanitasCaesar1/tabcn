/**
 * PanelUI's `ToggleButton` and `ToggleButtonGroup`, in Liquid Glass where the platform can draw it.
 *
 * - iOS 26 with `@expo/ui`: Apple's own toggle button (`Toggle` with the button toggle style and
 *   glass button style), which tints itself while on.
 * - Android 13+: the glass button, tinted while selected (the same as a prominent glass button).
 * - Everywhere else: PanelUI's `ToggleButton`, unchanged.
 *
 * PanelUI keeps its group's state private, so with `glass` the group is this package's own, with
 * PanelUI's selection rules: in `single` mode pressing the selected button clears it; in `multiple`
 * each button is its own mark.
 */
import {
  type ToggleButtonGroupProps as PanelToggleButtonGroupProps,
  type ToggleButtonProps as PanelToggleButtonProps,
  ToggleButton as PanelUIToggleButton,
  ToggleButtonGroup as PanelUIToggleButtonGroup,
  type ToggleButtonSize,
} from 'panelui-native/components/toggle-button';
import { createContext, type ReactNode, use, useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GlassButton } from './button';
import { nativeGlassAvailable } from './native';
import { iosGlass, swiftUI } from './swiftui';

export interface ToggleButtonProps extends PanelToggleButtonProps {
  /** Draw it in Liquid Glass: Apple's toggle button on iOS 26, the glass button on Android 13+. */
  glass?: boolean;
  /** An SF Symbol for iOS's toggle button, which can't draw a React icon. */
  systemImage?: string;
}

export interface ToggleButtonGroupProps extends PanelToggleButtonGroupProps {
  /** Draw every button in the group in Liquid Glass. */
  glass?: boolean;
}

interface GlassGroup {
  isSelected: (id: string) => boolean;
  toggle: (id: string) => void;
  disabled: boolean;
  size?: ToggleButtonSize;
}

const GlassGroupContext = createContext<GlassGroup | null>(null);

const CONTROL_SIZE = {
  xs: 'mini',
  sm: 'small',
  md: 'regular',
  lg: 'large',
  xl: 'extraLarge',
} as const;

export function ToggleButtonGroup({ glass = false, ...props }: ToggleButtonGroupProps) {
  if (!glass) return <PanelUIToggleButtonGroup {...props} />;
  return <GlassToggleButtonGroup {...props} />;
}

function GlassToggleButtonGroup({
  selectionMode = 'single',
  value,
  defaultValue = [],
  onValueChange,
  disabled = false,
  size,
  children,
  style,
}: PanelToggleButtonGroupProps) {
  const controlled = value !== undefined;
  const [internal, setInternal] = useState<string[]>(defaultValue);
  const selection = controlled ? value : internal;

  const toggle = useCallback(
    (id: string) => {
      const has = selection.includes(id);
      const next =
        selectionMode === 'single'
          ? has
            ? []
            : [id]
          : has
            ? selection.filter((item) => item !== id)
            : [...selection, id];
      if (!controlled) setInternal(next);
      onValueChange?.(next);
    },
    [selection, selectionMode, controlled, onValueChange],
  );

  const group = useMemo<GlassGroup>(
    () => ({ isSelected: (id) => selection.includes(id), toggle, disabled, size }),
    [selection, toggle, disabled, size],
  );

  return (
    <GlassGroupContext value={group}>
      <View
        accessibilityRole={selectionMode === 'single' ? 'radiogroup' : 'toolbar'}
        style={[styles.group, style]}
      >
        {children}
      </View>
    </GlassGroupContext>
  );
}

export function ToggleButton({ glass, ...props }: ToggleButtonProps) {
  const group = use(GlassGroupContext);
  // Inside a glass group every button is glass; elsewhere only when asked.
  if (!(glass ?? group !== null)) {
    const { systemImage: _systemImage, ...panel } = props;
    return <PanelUIToggleButton {...panel} />;
  }
  return <GlassToggleButton {...props} group={group} />;
}

function GlassToggleButton({
  group,
  id,
  selected: selectedProp,
  defaultSelected = false,
  onSelectedChange,
  disabled: disabledProp,
  size: sizeProp,
  iconOnly,
  systemImage,
  children,
  accessibilityLabel,
}: ToggleButtonProps & { group: GlassGroup | null }) {
  const [internal, setInternal] = useState(defaultSelected);
  const selected = group && id ? group.isSelected(id) : (selectedProp ?? internal);
  const disabled = disabledProp || (group?.disabled ?? false);
  const size = sizeProp ?? group?.size ?? 'md';

  const flip = () => {
    const next = !selected;
    if (group && id) group.toggle(id);
    else if (selectedProp === undefined) setInternal(next);
    onSelectedChange?.(next);
  };

  const ui = swiftUI();
  const label = typeof children === 'string' ? children : undefined;
  if (ui && iosGlass() && (label || systemImage)) {
    const { Host, Toggle } = ui;
    return (
      <Host matchContents>
        <Toggle
          isOn={selected}
          label={label ?? accessibilityLabel ?? ''}
          systemImage={systemImage}
          onIsOnChange={() => flip()}
          modifiers={[
            ui.toggleStyle('button'),
            ui.buttonStyle('glass'),
            ui.controlSize(CONTROL_SIZE[size]),
            // An icon toggle shows its symbol only; the label still names it to VoiceOver.
            ...(label ? [] : [ui.labelStyle('iconOnly')]),
            ...(disabled ? [ui.disabled(true)] : []),
          ]}
        />
      </Host>
    );
  }

  // Android: the glass button, tinted while selected. (On iOS an icon with no SF Symbol takes the
  // same path, through Apple's glass button.)
  if (nativeGlassAvailable || (ui && iosGlass())) {
    return (
      <GlassButton
        variant={selected ? 'primary' : 'secondary'}
        // An icon toggle is a capsule at the regular control size, as iOS's is, not a circle.
        size={size}
        disabled={disabled}
        onPress={flip}
        accessibilityRole="togglebutton"
        accessibilityState={{ checked: selected }}
        accessibilityLabel={accessibilityLabel}
      >
        {children as ReactNode}
      </GlassButton>
    );
  }

  // No glass here: PanelUI's toggle button, held by this group's state.
  return (
    <PanelUIToggleButton
      selected={selected}
      onSelectedChange={flip}
      disabled={disabled}
      size={size}
      iconOnly={iconOnly}
      accessibilityLabel={accessibilityLabel}
    >
      {children}
    </PanelUIToggleButton>
  );
}

const styles = StyleSheet.create({
  group: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
