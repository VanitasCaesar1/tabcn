// The system renderer is iOS-only (native.ios.ts). Everywhere else it is never available.

export function systemAvailable(): boolean {
  return false;
}

export function loadSwift(): null {
  return null;
}
