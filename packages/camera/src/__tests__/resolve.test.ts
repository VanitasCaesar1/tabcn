import { resolveEngine } from '../engine/resolve';
import type { CameraEngine } from '../engine/types';
import { resolveSurface, type SurfaceInput } from '../surface/resolve';

describe('resolveEngine', () => {
  it('uses VisionCamera when it is linked', () => {
    expect(resolveEngine({ visionLinked: true }).engine.id).toBe('vision');
    expect(resolveEngine({ requested: 'vision', visionLinked: true }).engine.id).toBe('vision');
  });

  it('falls back to the demo engine when the native module is missing', () => {
    const auto = resolveEngine({ visionLinked: false });
    expect(auto.engine.id).toBe('demo');
    expect(auto.reason).toMatch(/not linked/);
    const asked = resolveEngine({ requested: 'vision', visionLinked: false });
    expect(asked.engine.id).toBe('demo');
    expect(asked.reason).toMatch(/Expo Go/);
  });

  it('honours an explicit demo engine even where VisionCamera is linked', () => {
    expect(resolveEngine({ requested: 'demo', visionLinked: true }).engine.id).toBe('demo');
  });

  it('uses an engine it is given as it is', () => {
    const own = { id: 'demo' } as CameraEngine;
    expect(resolveEngine({ requested: own, visionLinked: true }).engine).toBe(own);
  });

  it('finds no VisionCamera under jest, with no native module', () => {
    expect(resolveEngine().engine.id).toBe('demo');
  });

  it('gives the demo engine three lenses to play with', () => {
    const devices = resolveEngine({ requested: 'demo' }).engine.devices();
    expect(devices.map((d) => d.position)).toEqual(['back', 'front']);
    expect(devices[0]?.lenses).toEqual(['ultra-wide', 'wide', 'telephoto']);
  });
});

const ios26: SurfaceInput = {
  requested: 'auto',
  os: 'ios',
  osVersion: 26,
  liquidGlass: true,
  blur: true,
  androidGlass: { available: false, reason: 'react-native-tabcn-controls is not installed.' },
  reduceTransparency: false,
};

describe('resolveSurface', () => {
  it('draws with SwiftUI on iOS 26 when @expo/ui is present', () => {
    const choice = resolveSurface({ ...ios26, system: true });
    expect(choice.renderer).toBe('system');
    expect(resolveSurface({ ...ios26, system: true, requested: 'glass' }).renderer).toBe('system');
  });

  it('keeps the React Native glass when @expo/ui is missing', () => {
    expect(resolveSurface({ ...ios26, system: false }).renderer).toBe('ios-glass');
  });

  it('needs iOS 26 for the system renderer', () => {
    const choice = resolveSurface({ ...ios26, system: true, osVersion: 18, liquidGlass: false });
    expect(choice.renderer).toBe('blur');
  });

  it('leaves the system renderer for solid and Reduce Transparency', () => {
    expect(resolveSurface({ ...ios26, system: true, requested: 'solid' }).renderer).toBe('fill');
    expect(resolveSurface({ ...ios26, system: true, reduceTransparency: true }).renderer).toBe(
      'fill',
    );
  });

  it('never picks it on Android', () => {
    const choice = resolveSurface({ ...ios26, system: true, os: 'android', osVersion: 34 });
    expect(choice.renderer).not.toBe('system');
  });

  it('uses Liquid Glass on iOS 26', () => {
    expect(resolveSurface(ios26).renderer).toBe('ios-glass');
    expect(resolveSurface({ ...ios26, requested: 'glass' }).renderer).toBe('ios-glass');
  });

  it('uses a dark blur on iOS before 26', () => {
    const choice = resolveSurface({ ...ios26, osVersion: 18, liquidGlass: false });
    expect(choice.renderer).toBe('blur');
    expect(choice.reason).toMatch(/iOS 18/);
  });

  it('fills when expo-blur is missing on iOS before 26', () => {
    expect(resolveSurface({ ...ios26, liquidGlass: false, blur: false }).renderer).toBe('fill');
  });

  it('uses the fill when asked for a solid material', () => {
    const choice = resolveSurface({ ...ios26, requested: 'solid' });
    expect(choice.renderer).toBe('fill');
    expect(choice.reason).toMatch(/solid/);
  });

  it('uses the fill under Reduce Transparency, whatever was asked for', () => {
    for (const requested of ['auto', 'glass'] as const) {
      const choice = resolveSurface({ ...ios26, requested, reduceTransparency: true });
      expect(choice.renderer).toBe('fill');
      expect(choice.reason).toMatch(/Reduce Transparency/);
    }
  });

  it('uses the fill for the rest of the session after a glass failure', () => {
    expect(resolveSurface({ ...ios26, glassFailed: true }).renderer).toBe('fill');
  });

  const android: SurfaceInput = { ...ios26, os: 'android', osVersion: 34, liquidGlass: false };

  it('uses Android glass on API 33+ only when the controls engine is available', () => {
    const missing = resolveSurface(android);
    expect(missing.renderer).toBe('fill');
    expect(missing.reason).toMatch(/react-native-tabcn-controls/);
    expect(resolveSurface({ ...android, androidGlass: { available: true } }).renderer).toBe(
      'android-glass',
    );
  });

  it('fills on Android below API 33, even with the engine', () => {
    const choice = resolveSurface({
      ...android,
      osVersion: 32,
      androidGlass: { available: true },
    });
    expect(choice.renderer).toBe('fill');
    expect(choice.reason).toMatch(/Android 13/);
  });

  it('fills on the web', () => {
    expect(resolveSurface({ ...ios26, os: 'other', liquidGlass: false }).renderer).toBe('fill');
  });
});
