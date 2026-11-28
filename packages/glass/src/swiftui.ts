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
  pickerStyle: (style: 'segmented' | 'menu' | 'inline') => unknown;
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

interface SwiftUIExtras {
  Menu: View;
  Section: View;
  HStack: View;
  Image: View;
  Stepper: View;
  foregroundStyle: (style: { type: 'hierarchical'; style: 'primary' | 'secondary' }) => unknown;
  font: (params: { size?: number; weight?: 'regular' | 'medium' | 'semibold' }) => unknown;
}

let extras: SwiftUIExtras | null | undefined;

/**
 * The SwiftUI parts Select and NumberInput add on top of `swiftUI()`, loaded on their own so an
 * `@expo/ui` without one of them costs those two controls only.
 */
export function swiftUIExtras(): SwiftUIExtras | null {
  if (extras !== undefined) return extras;
  if (!swiftUI()) {
    extras = null;
    return extras;
  }
  try {
    const ui = require('@expo/ui/swift-ui') as Partial<SwiftUIExtras>;
    const mods = require('@expo/ui/swift-ui/modifiers') as Partial<SwiftUIExtras>;
    const parts = {
      Menu: ui.Menu,
      Section: ui.Section,
      HStack: ui.HStack,
      Image: ui.Image,
      Stepper: ui.Stepper,
      foregroundStyle: mods.foregroundStyle,
      font: mods.font,
    };
    extras = Object.values(parts).every(Boolean) ? (parts as SwiftUIExtras) : null;
  } catch {
    extras = null;
  }
  return extras;
}
