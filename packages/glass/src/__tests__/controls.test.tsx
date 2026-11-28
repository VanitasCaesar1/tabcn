import { act, fireEvent, render, screen } from '@testing-library/react-native';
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
        options.nativeGlass ? { supportsGlass: true, apiVersion: 3 } : null,
      requireNativeView: (_module: string, name: string) => (props: Record<string, unknown>) =>
        createElement(View, { ...props, testID: `native-${name}` }, props.children as never),
    }));
    jest.doMock(
      '@expo/ui/swift-ui',
      () => {
        if (!options.swiftUI) throw new Error('not installed');
        return {
          Host: ({ children }: { children: never }) => createElement(View, null, children),
          Button: (props: Record<string, unknown>) =>
            createElement(View, { ...props, testID: 'swiftui-button' }),
          Toggle: (props: Record<string, unknown>) =>
            createElement(View, { ...props, testID: 'swiftui-toggle' }),
          Picker: (props: Record<string, unknown>) =>
            createElement(View, { ...props, testID: 'swiftui-picker' }, props.children as never),
          Text: (props: Record<string, unknown>) => createElement(Text, props),
          Slider: (props: Record<string, unknown>) =>
            createElement(View, { ...props, testID: 'swiftui-slider' }),
        };
      },
      { virtual: true },
    );
    jest.doMock(
      '@expo/ui/swift-ui/modifiers',
      () => ({
        labelsHidden: () => 'labelsHidden',
        disabled: (v: boolean) => `disabled:${v}`,
        toggleStyle: (v: string) => `toggleStyle:${v}`,
        buttonStyle: (v: string) => `buttonStyle:${v}`,
        controlSize: (v: string) => `controlSize:${v}`,
        pickerStyle: (v: string) => `pickerStyle:${v}`,
        tag: (v: string) => `tag:${v}`,
        labelStyle: (v: string) => `labelStyle:${v}`,
        tint: (v: string) => `tint:${v}`,
        buttonBorderShape: (v: string) => `shape:${v}`,
      }),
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
    expect(native.props.triggerConfig.tintColor).toBe('#0088FF');
    await fireEvent.press(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('is Apple’s red tinted glass for destructive on iOS 26', async () => {
    const { Button } = load('ios', { swiftUI: true });
    await render(
      <Button glass variant="destructive">
        Delete
      </Button>,
    );
    const button = screen.getByTestId('swiftui-button');
    expect(button.props.label).toBe('Delete');
    expect(button.props.modifiers).toEqual(
      expect.arrayContaining(['buttonStyle:glassProminent', 'tint:#FF383C']),
    );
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

describe('ToggleButton', () => {
  it('is Apple’s glass toggle button on iOS 26', async () => {
    const { ToggleButton } = load('ios', { swiftUI: true });
    await render(
      <ToggleButton glass selected onSelectedChange={() => {}}>
        Bold
      </ToggleButton>,
    );
    const toggle = screen.getByTestId('swiftui-toggle');
    expect(toggle.props.isOn).toBe(true);
    expect(toggle.props.modifiers).toEqual(
      expect.arrayContaining(['toggleStyle:button', 'buttonStyle:glass']),
    );
  });

  it('is the glass button on Android, tinted while selected, in a glass group', async () => {
    const { ToggleButton, ToggleButtonGroup } = load('android', { nativeGlass: true });
    const onValueChange = jest.fn();
    await render(
      <ToggleButtonGroup glass selectionMode="single" value={['b']} onValueChange={onValueChange}>
        <ToggleButton id="a">A</ToggleButton>
        <ToggleButton id="b">B</ToggleButton>
      </ToggleButtonGroup>,
    );
    const [a, b] = screen.getAllByRole('togglebutton');
    expect(a?.props.accessibilityState).toMatchObject({ checked: false });
    expect(b?.props.accessibilityState).toMatchObject({ checked: true });
    await fireEvent.press(a as never);
    expect(onValueChange).toHaveBeenCalledWith(['a']);
    // Pressing the selected one in single mode clears it, as PanelUI's group does.
    await fireEvent.press(b as never);
    expect(onValueChange).toHaveBeenLastCalledWith([]);
  });

  it('is PanelUI’s toggle button where glass can’t draw', async () => {
    const { ToggleButton } = load('web', {});
    await render(
      <ToggleButton glass selected>
        Bold
      </ToggleButton>,
    );
    expect(screen.getByTestId('panel-toggle').props.selected).toBe(true);
  });
});

describe('Slider', () => {
  it('is SwiftUI’s slider on iOS with its label hidden', async () => {
    const { Slider } = load('ios', { swiftUI: true });
    await render(<Slider glass value={5} label="Volume" />);
    const slider = screen.getByTestId('swiftui-slider');
    expect(slider.props.value).toBe(5);
    expect(slider.props.label.props.children).toBe('Volume');
    expect(slider.props.modifiers).toEqual(['labelsHidden']);
  });

  it('is the native slider on Android, adjustable for assistive technology', async () => {
    const { Slider } = load('android', { nativeGlass: true });
    const onValueChange = jest.fn();
    await render(
      <Slider
        glass
        label="Volume"
        min={0}
        max={10}
        step={1}
        value={4}
        onValueChange={onValueChange}
      />,
    );
    const native = screen.getByTestId('native-GlassSliderView');
    native.props.onValueChange({ nativeEvent: { value: 7 } });
    expect(onValueChange).toHaveBeenCalledWith(7);
    const row = screen.getByRole('adjustable');
    expect(row.props.accessibilityValue).toEqual({ min: 0, max: 10, now: 4 });
    row.props.onAccessibilityAction({ nativeEvent: { actionName: 'increment' } });
    expect(onValueChange).toHaveBeenLastCalledWith(5);
  });
});

describe('Tabs', () => {
  const tabs = (Tabs: Glass['Tabs'], onValueChange = () => {}) => (
    <Tabs glass variant="segmented" defaultValue="a" onValueChange={onValueChange}>
      <Tabs.List>
        <Tabs.Trigger value="a">First</Tabs.Trigger>
        <Tabs.Trigger value="b">Second</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="a">
        <Text>Panel A</Text>
      </Tabs.Content>
      <Tabs.Content value="b">
        <Text>Panel B</Text>
      </Tabs.Content>
    </Tabs>
  );

  it('draws the native segmented control on Android and shows the selected panel', async () => {
    const { Tabs } = load('android', { nativeGlass: true });
    const onValueChange = jest.fn();
    await render(tabs(Tabs, onValueChange));
    const native = screen.getByTestId('native-GlassSegmentedView');
    expect(native.props.segments).toEqual(['First', 'Second']);
    expect(screen.getByText('Panel A')).toBeTruthy();
    native.props.onSegmentSelect({ nativeEvent: { index: 1 } });
    expect(onValueChange).toHaveBeenCalledWith('b');
    expect(await screen.findByText('Panel B')).toBeTruthy();
  });

  it('is SwiftUI’s segmented picker on iOS', async () => {
    const { Tabs } = load('ios', { swiftUI: true });
    await render(tabs(Tabs));
    expect(screen.getByTestId('swiftui-picker').props.modifiers).toEqual(['pickerStyle:segmented']);
  });

  it('is PanelUI’s Tabs on the web', async () => {
    const { Tabs } = load('web', {});
    await render(tabs(Tabs));
    expect(screen.getByTestId('panel-tabs')).toBeTruthy();
  });
});

describe('Glass, Dialog and SearchBar', () => {
  it('Glass is the engine’s surface on Android, holding its children, still unless interactive', async () => {
    const { Glass } = load('android', { nativeGlass: true });
    await render(
      <Glass radius={20}>
        <Text>Inside</Text>
      </Glass>,
    );
    const native = screen.getByTestId('native-GlassMenuAndroidView');
    expect(native.props.cornerRadius).toBe(20);
    expect(native.props.triggerConfig.jelly).toBe(0);
    expect(screen.getByText('Inside')).toBeTruthy();
  });

  it('Glass is PanelUI’s (Apple’s material) on iOS', async () => {
    const { Glass } = load('ios', { swiftUI: true });
    await render(<Glass radius={20} />);
    expect(screen.getByTestId('panel-glass').props.radius).toBe(20);
  });

  it('a glass dialog on Android is Apple’s alert shape in the engine’s glass', async () => {
    const { Dialog } = load('android', { nativeGlass: true });
    const onOpenChange = jest.fn();
    await render(
      <Dialog open onOpenChange={onOpenChange}>
        <Dialog.Content glass>
          <Dialog.Title>Delete?</Dialog.Title>
          <Dialog.Actions>
            <Dialog.Action>Keep</Dialog.Action>
            <Dialog.Action variant="destructive">Delete</Dialog.Action>
          </Dialog.Actions>
        </Dialog.Content>
      </Dialog>,
    );
    expect(screen.queryByTestId('panel-dialog-content')).toBeNull();
    expect(screen.getByTestId('native-GlassMenuAndroidView').props.cornerRadius).toBe(35);
    expect(screen.getByRole('header')).toBeTruthy();
    await fireEvent.press(screen.getByText('Delete'));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('on iOS the glass dialog draws its own overlay, and Close closes it', async () => {
    const { Dialog } = load('ios', { swiftUI: true });
    const onOpenChange = jest.fn();
    await render(
      <Dialog open onOpenChange={onOpenChange}>
        <Dialog.Content glass>
          <Dialog.Close>
            <Text onPress={() => {}}>Keep it</Text>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog>,
    );
    expect(screen.queryByTestId('panel-dialog-content')).toBeNull();
    expect(screen.getByTestId('panel-glass').props.radius).toBe(35);
    await fireEvent.press(screen.getByText('Keep it'));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('a glass dialog stays drawn while it fades out, then unmounts', async () => {
    jest.useFakeTimers();
    try {
      const { Dialog } = load('android', { nativeGlass: true });
      const tree = (open: boolean) => (
        <Dialog open={open}>
          <Dialog.Content glass>
            <Dialog.Title>Leaving</Dialog.Title>
          </Dialog.Content>
        </Dialog>
      );
      const view = await render(tree(true));
      await view.rerender(tree(false));
      expect(screen.getByText('Leaving')).toBeTruthy();
      await act(() => jest.advanceTimersByTime(300));
      expect(screen.queryByText('Leaving')).toBeNull();
    } finally {
      jest.useRealTimers();
    }
  });

  it('a glass search bar is a pill field alone, in a glass capsule', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { SearchBar } = load('android', { nativeGlass: true });
    await render(<SearchBar glass panel="focus" />);
    const field = screen.getByTestId('panel-search-bar');
    expect(field.props.shape).toBe('pill');
    expect(field.props.panel).toBe('never');
    expect(field.props.cancel).toBe('never');
    expect(screen.getByTestId('native-GlassMenuAndroidView')).toBeTruthy();
    expect(warn).toHaveBeenCalledTimes(1);
  });
});
