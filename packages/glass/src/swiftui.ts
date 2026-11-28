import type { ComponentType } from 'react';

interface SwiftUI {
  Host: ComponentType<Record<string, unknown>>;
  Toggle: ComponentType<Record<string, unknown>>;
  labelsHidden: () => unknown;
  disabled: (value: boolean) => unknown;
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
    const ui = require('@expo/ui/swift-ui') as Partial<SwiftUI> & { Button?: unknown };
    const mods = require('@expo/ui/swift-ui/modifiers') as Partial<SwiftUI>;
    loaded =
      ui.Host && ui.Toggle && ui.Button && mods.labelsHidden && mods.disabled
        ? {
            Host: ui.Host,
            Toggle: ui.Toggle,
            labelsHidden: mods.labelsHidden,
            disabled: mods.disabled,
          }
        : null;
  } catch {
    loaded = null;
  }
  return loaded;
}

/** Whether PanelUI's native paths can run here. */
export function swiftUIAvailable(): boolean {
  return swiftUI() !== null;
}
