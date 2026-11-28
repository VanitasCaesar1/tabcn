let available: boolean | undefined;

/**
 * Whether `@expo/ui`'s SwiftUI views load here, which PanelUI's native paths need. Checked once;
 * an older or missing `@expo/ui` means PanelUI's own control rather than a crash.
 */
export function swiftUIAvailable(): boolean {
  if (available !== undefined) return available;
  try {
    const ui = require('@expo/ui/swift-ui') as { Host?: unknown; Button?: unknown };
    available = !!ui.Host && !!ui.Button;
  } catch {
    available = false;
  }
  return available;
}
