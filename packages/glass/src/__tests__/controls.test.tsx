import { fireEvent, render, screen } from '@testing-library/react-native';
import * as React from 'react';
import { createElement } from 'react';
import * as ReactNative from 'react-native';
import { Platform, Text, View } from 'react-native';

type Glass = typeof import('../index');

/**
 * Loads the package fresh for one platform. `nativeGlass` stands in for the Android module being
 * linked and able to draw; `swiftUI` for `@expo/ui` loading on iOS.
 */
function load(
  os: 'ios' | 'android' | 'web',
  options: { nativeGlass?: boolean; swiftUI?: boolean },
) {
  Object.defineProperty(Platform, 'OS', { value: os, configurable: true });
  Object.defineProperty(Platform, 'Version', {
    value: os === 'ios' ? '26.5' : 36,
    configurable: true,
  });
  let glass!: Glass;
  jest.isolateModules(() => {
    // One React and one React Native for the test and the package, or hooks and Platform split.
    jest.doMock('react', () => React);
    jest.doMock('react-native', () => ReactNative);
    jest.doMock('expo', () => ({
      requireOptionalNativeModule: () =>
        options.nativeGlass ? { supportsGlass: true, apiVersion: 2 } : null,
      requireNativeView: (_module: string, name: string) => (props: Record<string, unknown>) =>
        createElement(View, { ...props, testID: `native-${name}` }, props.children as never),
    }));
    jest.doMock(
      '@expo/ui/swift-ui',
      () => {
        if (!options.swiftUI) throw new Error('not installed');
        return {
          Host: ({ children }: { children: never }) => createElement(View, null, children),
          Button: () => null,
          Toggle: (props: Record<string, unknown>) =>
            createElement(View, { ...props, testID: 'swiftui-toggle' }),
        };
      },
      { virtual: true },
    );
    jest.doMock(
      '@expo/ui/swift-ui/modifiers',
      () => ({ labelsHidden: () => 'labelsHidden', disabled: (v: boolean) => `disabled:${v}` }),
      { virtual: true },
    );
    glass = require('../index');
  });
  return glass;
}

afterEach(() => {
  jest.restoreAllMocks();
});

describe('Button', () => {
  it('is PanelUI’s button, untouched, without glass', async () => {
    const { Button } = load('android', { nativeGlass: true });
    await render(<Button variant="secondary">Details</Button>);
    expect(screen.getByTestId('panel-button').props.native).toBeUndefined();
    expect(screen.queryByTestId('native-GlassMenuAndroidView')).toBeNull();
  });

  it('is Apple’s glass button on iOS 26', async () => {
    const { Button } = load('ios', { swiftUI: true });
    await render(<Button glass>Book</Button>);
    const button = screen.getByTestId('panel-button');
    expect(button.props.native).toBe(true);
    expect(button.props.glass).toBe(true);
  });

  it('draws the engine’s glass on Android, tinted for prominent buttons', async () => {
    const { Button } = load('android', { nativeGlass: true });
    const onPress = jest.fn();
    await render(
      <Button glass variant="primary" onPress={onPress}>
        Book
      </Button>,
    );
    const native = screen.getByTestId('native-GlassMenuAndroidView');
    expect(native.props.glass).toBe(true);
    expect(native.props.items).toEqual([]);
    expect(native.props.triggerConfig.tintColor).toBe('#007AFF');
    await fireEvent.press(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('falls back to PanelUI’s button where glass can’t draw', async () => {
    const { Button } = load('android', { nativeGlass: false });
    await render(<Button glass>Book</Button>);
    expect(screen.getByTestId('panel-button').props.native).toBeUndefined();
  });

  it('warns once about props glass ignores', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { Button } = load('android', { nativeGlass: true });
    await render(
      <>
        <Button glass loading>
          Book
        </Button>
        <Button glass loading>
          Book
        </Button>
      </>,
    );
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0]?.[0]).toContain('`loading`');
  });

  it('asks for a string label unless it is an icon button', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { Button } = load('android', { nativeGlass: true });
    await render(
      <Button glass size="icon" accessibilityLabel="Like">
        <Text>♥</Text>
      </Button>,
    );
    expect(warn).not.toHaveBeenCalled();
  });
});

describe('Switch', () => {
  it('is Apple’s toggle on iOS, with its label hidden', async () => {
    const { Switch } = load('ios', { swiftUI: true });
    await render(<Switch glass value label="Wi-Fi" onValueChange={() => {}} />);
    const toggle = screen.getByTestId('swiftui-toggle');
    expect(toggle.props.isOn).toBe(true);
    expect(toggle.props.label).toBe('Wi-Fi');
    expect(toggle.props.modifiers).toEqual(['labelsHidden']);
  });

  it('is the native switch on Android, controlled and read as a switch', async () => {
    const { Switch } = load('android', { nativeGlass: true });
    const onValueChange = jest.fn();
    await render(<Switch glass value={false} label="Bluetooth" onValueChange={onValueChange} />);
    const native = screen.getByTestId('native-GlassSwitchView');
    expect(native.props.value).toBe(false);
    native.props.onValueChange({ nativeEvent: { value: true } });
    expect(onValueChange).toHaveBeenCalledWith(true);

    const wrapper = screen.getByRole('switch');
    expect(wrapper.props.accessibilityLabel).toBe('Bluetooth');
    expect(wrapper.props.accessibilityState).toEqual({ checked: false, disabled: false });
    wrapper.props.onAccessibilityAction({ nativeEvent: { actionName: 'activate' } });
    expect(onValueChange).toHaveBeenLastCalledWith(true);
  });

  it('is PanelUI’s switch on the web', async () => {
    const { Switch } = load('web', {});
    await render(<Switch glass value onValueChange={() => {}} />);
    expect(screen.getByTestId('panel-switch').props.native).toBeUndefined();
  });
});
