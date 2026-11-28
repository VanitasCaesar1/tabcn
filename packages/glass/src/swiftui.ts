import type { ComponentType } from 'react';
import { Platform } from 'react-native';

type View = ComponentType<Record<string, unknown>>;

interface SwiftUI {
  Host: View;
  Toggle: View;
  Picker: View;
  Text: View;
  Slider: View;
  Button: View;
  labelsHidden: () => unknown;
  disabled: (value: boolean) => unknown;
  toggleStyle: (style: 'automatic' | 'switch' | 'button') => unknown;
  buttonStyle: (style: 'glass' | 'glassProminent') => unknown;
  controlSize: (size: 'mini' | 'small' | 'regular' | 'large' | 'extraLarge') => unknown;
  pickerStyle: (style: 'segmented') => unknown;
  tag: (value: string) => unknown;
  labelStyle: (style: 'iconOnly' | 'titleAndIcon') => unknown;
  tint: (color: string) => unknown;
  buttonBorderShape: (shape: 'circle' | 'capsule') => unknown;
}

let loaded: SwiftUI | null | undefined;

/**
 * `@expo/ui`'s SwiftUI views and the modifiers this package uses, or null when they don't load
 * here. Checked once; an older or missing `@expo/ui` means PanelUI's own control rather than a
 * crash.
 */
export function swiftUI(): SwiftUI | null {
  if (loaded !== undefined) return loaded;
  try {
    const ui = require('@expo/ui/swift-ui') as Partial<SwiftUI>;
    const mods = require('@expo/ui/swift-ui/modifiers') as Partial<SwiftUI>;
    const parts = {
      Host: ui.Host,
      Toggle: ui.Toggle,
      Picker: ui.Picker,
      Text: ui.Text,
      Slider: ui.Slider,
      Button: ui.Button as View,
      labelsHidden: mods.labelsHidden,
      disabled: mods.disabled,
      toggleStyle: mods.toggleStyle,
      buttonStyle: mods.buttonStyle,
      controlSize: mods.controlSize,
      pickerStyle: mods.pickerStyle,
      tag: mods.tag,
      labelStyle: mods.labelStyle,
      tint: mods.tint,
      buttonBorderShape: mods.buttonBorderShape,
    };
    loaded = Object.values(parts).every(Boolean) ? (parts as SwiftUI) : null;
  } catch {
    loaded = null;
  }
  return loaded;
}

/** Whether PanelUI's native paths can run here. */
export function swiftUIAvailable(): boolean {
  return swiftUI() !== null;
}

/** iOS 26 or later, where Apple's controls are glass. */
export function iosGlass(): boolean {
  if (Platform.OS !== 'ios') return false;
  return Number.parseInt(String(Platform.Version), 10) >= 26 && swiftUIAvailable();
}
