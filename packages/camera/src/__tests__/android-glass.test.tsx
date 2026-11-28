import { act, render, renderHook } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import * as React from 'react';
import * as ReactNative from 'react-native';
import { Text, View } from 'react-native';
import { reportGlassFailure, useCameraMaterial } from '../surface/config';

type AndroidGlassModule = typeof import('../surface/android-glass');

const mockNativeProps: Record<string, unknown>[] = [];
function mockGlassView(props: Record<string, unknown> & { children?: ReactNode }) {
  mockNativeProps.push(props);
  return <View testID="native-glass">{props.children}</View>;
}

// What the glass package looks like in the next `load`: missing, or present and able to draw or not.
const mockGlass = { installed: true, available: true };
jest.mock(
  'react-native-tabcn-glass',
  () => {
    if (!mockGlass.installed) throw new Error("Cannot find module 'react-native-tabcn-glass'");
    return {
      // Read on each load: jest may hand a later load the same mocked module.
      get nativeGlassAvailable() {
        return mockGlass.available;
      },
      requireGlassView: (name: string) => (name === 'GlassMenuAndroidView' ? mockGlassView : null),
    };
  },
  { virtual: true },
);

/** Loads `android-glass.tsx` fresh, on `os`, with the glass package as given (or missing). */
function load(
  os: 'ios' | 'android',
  glass?: { nativeGlassAvailable: boolean },
): AndroidGlassModule {
  mockGlass.installed = glass !== undefined;
  mockGlass.available = glass?.nativeGlassAvailable ?? false;
  let loaded!: AndroidGlassModule;
  jest.isolateModules(() => {
    // One React for the test and the module under test. Only `Platform.OS` differs in React
    // Native; the rest reads through, unevaluated (spreading it would load every lazy module).
    jest.doMock('react', () => React);
    jest.doMock('react-native', () =>
      Object.create(ReactNative, {
        Platform: { value: { ...ReactNative.Platform, OS: os } },
      }),
    );
    loaded = require('../surface/android-glass');
  });
  return loaded;
}

afterEach(() => {
  jest.restoreAllMocks();
  jest.dontMock('react');
  jest.dontMock('react-native');
  mockNativeProps.length = 0;
});

describe('Android glass', () => {
  it('is never used off Android', () => {
    expect(load('ios', { nativeGlassAvailable: true }).androidGlassStatus()).toEqual({
      available: false,
      reason: 'Android glass draws only on Android.',
    });
  });

  it('names the missing package', () => {
    const status = load('android').androidGlassStatus();
    expect(status.available).toBe(false);
    expect(status.reason).toMatch(/react-native-tabcn-glass is not installed/);
  });

  it('is unavailable when the engine says it cannot draw', () => {
    const status = load('android', { nativeGlassAvailable: false }).androidGlassStatus();
    expect(status.available).toBe(false);
    expect(status.reason).toMatch(/cannot draw here/);
  });

  it('draws the engine view with no menu items and the children inside it', async () => {
    const { AndroidGlass, androidGlassStatus } = load('android', { nativeGlassAvailable: true });
    expect(androidGlassStatus()).toEqual({ available: true });
    const screen = await render(
      <AndroidGlass radius={12} onUnavailable={() => {}}>
        <Text>glyph</Text>
      </AndroidGlass>,
    );
    // The glyph is a child of the glass view, so the engine's overlay draws it over the glass.
    expect(screen.getByTestId('native-glass')).toContainElement(screen.getByText('glyph'));
    expect(mockNativeProps[0]).toMatchObject({
      items: [],
      glass: true,
      colorScheme: 'dark',
      cornerRadius: 12,
      triggerConfig: { tintColor: '#000000', tintOpacity: 0.32 },
    });
  });

  it('leaves the tint off a sheet that is not darkened', async () => {
    const { AndroidGlass } = load('android', { nativeGlassAvailable: true });
    await render(<AndroidGlass darken={false} onUnavailable={() => {}} />);
    expect(mockNativeProps[0]?.triggerConfig).toEqual({});
  });

  it('reports a drawing failure to the caller', async () => {
    const { AndroidGlass } = load('android', { nativeGlassAvailable: true });
    const onUnavailable = jest.fn();
    await render(<AndroidGlass onUnavailable={onUnavailable} />);
    const fire = mockNativeProps[0]?.onGlassUnavailable as () => void;
    fire();
    expect(onUnavailable).toHaveBeenCalledTimes(1);
  });
});

describe('a glass failure', () => {
  it('turns every surface to the fill, live', async () => {
    const { result } = await renderHook(() => useCameraMaterial('glass'));
    expect(result.current.renderer).not.toBe('fill');
    await act(async () => reportGlassFailure());
    expect(result.current.renderer).toBe('fill');
    expect(result.current.reason).toMatch(/failed/);
  });
});
