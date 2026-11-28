/**
 * `@expo/ui`'s SwiftUI, loaded the way the menu's system renderer loads it: lazily and
 * feature-checked, so an app without it (or with an older one) gets the React Native controls
 * instead of a crash.
 */
import type { Swift, SwiftUI } from './types';

let swift: Swift | null | undefined;

export function loadSwift(): Swift | null {
  if (swift !== undefined) return swift;
  try {
    const ui = require('@expo/ui/swift-ui') as Partial<SwiftUI>;
    const mods = require('@expo/ui/swift-ui/modifiers') as Swift['mods'];
    swift =
      ui.Host &&
      ui.RNHostView &&
      ui.Button &&
      ui.GlassEffectContainer &&
      ui.Namespace &&
      ui.Image &&
      ui.Text &&
      ui.HStack &&
      ui.VStack &&
      ui.ZStack &&
      ui.Spacer &&
      ui.Group &&
      ui.Grid?.Row &&
      ui.Slider &&
      ui.BottomSheet &&
      ui.Menu &&
      ui.Section &&
      ui.Toggle &&
      mods.Animation
        ? { ui: ui as SwiftUI, mods }
        : null;
  } catch {
    swift = null;
  }
  return swift;
}

export function systemAvailable(): boolean {
  return loadSwift() !== null;
}
