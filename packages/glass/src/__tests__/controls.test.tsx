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
  options: { nativeGlass?: boolean; swiftUI?: boolean; trueSheet?: boolean },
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
        // Must equal GLASS_API_VERSION in src/native.ts, or every native-glass test silently falls back.
        options.nativeGlass ? { supportsGlass: true, apiVersion: 4 } : null,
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
          Menu: (props: Record<string, unknown>) =>
            createElement(View, { ...props, testID: 'swiftui-menu' }, props.children as never),
          Section: (props: Record<string, unknown>) =>
            createElement(View, { ...props, testID: 'swiftui-section' }, props.children as never),
          HStack: ({ children }: { children: never }) => createElement(View, null, children),
          Image: () => null,
          Stepper: (props: Record<string, unknown>) =>
            createElement(View, { ...props, testID: 'swiftui-stepper' }),
          BottomSheet: (props: Record<string, unknown>) =>
            createElement(View, { ...props, testID: 'swiftui-sheet' }, props.children as never),
          Group: (props: Record<string, unknown>) =>
            createElement(View, { ...props, testID: 'swiftui-group' }, props.children as never),
          RNHostView: (props: Record<string, unknown>) =>
            createElement(View, { ...props, testID: 'swiftui-host' }, props.children as never),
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
        foregroundStyle: () => 'foregroundStyle',
        font: () => 'font',
        presentationDetents: (v: unknown[]) => `detents:${JSON.stringify(v)}`,
        presentationDragIndicator: (v: string) => `dragIndicator:${v}`,
        interactiveDismissDisabled: (v: boolean) => `dismissDisabled:${v}`,
        frame: (v: Record<string, unknown>) => `frame:${JSON.stringify(v)}`,
      }),
      { virtual: true },
    );
    // TrueSheet's native module, linked or not. Read from a global: React Native's index keeps the
    // registry it first resolved, so a closure over this call's options would go stale.
    (globalThis as { __trueSheetLinked?: boolean }).__trueSheetLinked = !!options.trueSheet;
    jest.doMock('react-native/Libraries/TurboModule/TurboModuleRegistry', () => {
      const actual = jest.requireActual('react-native/Libraries/TurboModule/TurboModuleRegistry');
      return {
        ...actual,
        get: (name: string) =>
          name === 'TrueSheetModule'
            ? (globalThis as { __trueSheetLinked?: boolean }).__trueSheetLinked
              ? {}
              : null
            : actual.get(name),
      };
    });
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

describe('Select, Popover and NumberInput', () => {
  const options = (Select: Glass['Select']) => (
    <>
      <Select.Group label="Inside">
        <Select.Item value="indoor" label="Dining room" />
        <Select.Item value="bar" label="At the bar" />
      </Select.Group>
      <Select.Group label="Outside">
        <Select.Item value="rooftop" label="Rooftop" disabled />
      </Select.Group>
    </>
  );

  it('a glass select on Android is the engine’s menu, the chosen row checked', async () => {
    const { Select } = load('android', { nativeGlass: true });
    const onValueChange = jest.fn();
    await render(
      <Select glass value="bar" onValueChange={onValueChange}>
        {options(Select)}
      </Select>,
    );
    const native = screen.getByTestId('native-GlassMenuAndroidView');
    expect(native.props.items).toEqual([
      { id: 'heading:0', title: 'Inside', heading: true },
      { id: 'option:indoor', title: 'Dining room', checked: false, disabled: undefined },
      { id: 'option:bar', title: 'At the bar', checked: true, disabled: undefined },
      { id: 'separator:1', title: '', separator: true },
      { id: 'heading:1', title: 'Outside', heading: true },
      { id: 'option:rooftop', title: 'Rooftop', checked: false, disabled: true },
    ]);
    expect(screen.getByText('At the bar')).toBeTruthy();
    await act(() => native.props.onItemSelect({ nativeEvent: { id: 'option:indoor' } }));
    await act(() => native.props.onItemSelect({ nativeEvent: { id: 'heading:0' } }));
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith('indoor');
  });

  it('on iOS it is Apple’s glass menu, a toggle per option under its heading', async () => {
    const { Select } = load('ios', { swiftUI: true });
    const onValueChange = jest.fn();
    await render(
      <Select glass value="indoor" onValueChange={onValueChange}>
        {options(Select)}
      </Select>,
    );
    const menu = screen.getByTestId('swiftui-menu');
    expect(menu.props.modifiers).toEqual(expect.arrayContaining(['buttonStyle:glass']));
    const sections = screen.getAllByTestId('swiftui-section');
    expect(sections.map((section) => section.props.title)).toEqual(['Inside', 'Outside']);
    const toggles = screen.getAllByTestId('swiftui-toggle');
    expect(toggles.map((toggle) => [toggle.props.label, toggle.props.isOn])).toEqual([
      ['Dining room', true],
      ['At the bar', false],
      ['Rooftop', false],
    ]);
    expect(toggles[2]?.props.modifiers).toEqual(['disabled:true']);
    await act(() => toggles[1]?.props.onIsOnChange(true));
    expect(onValueChange).toHaveBeenCalledWith('bar');
  });

  it('keeps PanelUI’s select for searchable lists and where glass can’t draw', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { Select } = load('android', { nativeGlass: true });
    await render(
      <Select glass searchable value="bar" onValueChange={() => {}}>
        {options(Select)}
      </Select>,
    );
    expect(screen.getByTestId('panel-select')).toBeTruthy();
    expect(warn).toHaveBeenCalledTimes(1);
    const web = load('web', {});
    await render(
      <web.Select glass value="bar" onValueChange={() => {}}>
        {options(web.Select)}
      </web.Select>,
    );
    expect(screen.getByTestId('panel-select')).toBeTruthy();
  });

  it('a glass popover is Apple’s popover on iOS, with PanelUI’s content inset for glass', async () => {
    const { Popover } = load('ios', { swiftUI: true });
    await render(
      <Popover glass>
        <Popover.Content width={240}>
          <Popover.Title>Hours</Popover.Title>
        </Popover.Content>
      </Popover>,
    );
    expect(screen.getByTestId('panel-popover').props.native).toBe(true);
    expect(screen.getByTestId('panel-popover-content').props.className).toContain('px-5 py-4');
  });

  it('on Android the popover’s surface is the engine’s glass, with iOS’s arrow', async () => {
    const { Popover } = load('android', { nativeGlass: true });
    await render(
      <Popover glass>
        <Popover.Content>
          <Popover.Arrow />
          <Popover.Title>Hours</Popover.Title>
        </Popover.Content>
      </Popover>,
    );
    const content = screen.getByTestId('panel-popover-content');
    expect(content.props.unstyled).toBe(true);
    expect(content.props.offset).toBeCloseTo(13.7, 1);
    expect(screen.getByTestId('native-GlassMenuAndroidView').props.cornerRadius).toBe(32);
    // The content's own arrow, not the caller's second one.
    expect(screen.getAllByTestId('panel-popover-arrow')).toHaveLength(1);
  });

  it('a glass number input is Apple’s stepper on iOS', async () => {
    const { NumberInput } = load('ios', { swiftUI: true });
    const onValueChange = jest.fn();
    await render(
      <NumberInput glass label="Guests" min={1} max={12} value={2} onValueChange={onValueChange} />,
    );
    const stepper = screen.getByTestId('swiftui-stepper');
    expect(stepper.props).toMatchObject({ value: 2, min: 1, max: 12, step: 1, label: 'Guests: 2' });
    expect(screen.getByText('Guests')).toBeTruthy();
    expect(screen.getByText('2', { includeHiddenElements: true })).toBeTruthy();
    await act(() => stepper.props.onValueChange(3));
    expect(onValueChange).toHaveBeenCalledWith(3);
  });

  it('on Android it is the drawn stepper: steps, stops at its bounds, repeats when held', async () => {
    jest.useFakeTimers();
    try {
      const { NumberInput } = load('android', { nativeGlass: true });
      const onValueChange = jest.fn();
      await render(
        <NumberInput
          glass
          label="Guests"
          min={0}
          max={5}
          defaultValue={4}
          onValueChange={onValueChange}
        />,
      );
      const stepper = screen.getByRole('adjustable');
      expect(stepper.props.accessibilityValue).toMatchObject({ now: 4, min: 0, max: 5 });
      await act(() =>
        stepper.props.onAccessibilityAction({ nativeEvent: { actionName: 'increment' } }),
      );
      expect(onValueChange).toHaveBeenLastCalledWith(5);
      // One step from a bound both halves work; at the bound only the way back does.
      const off = (id: string) =>
        !!screen.getByTestId(id, { includeHiddenElements: true }).props.accessibilityState
          ?.disabled;
      expect([off('tabcn-stepper-decrement'), off('tabcn-stepper-increment')]).toEqual([
        false,
        true,
      ]);
      // At the maximum another step does nothing.
      await act(() =>
        stepper.props.onAccessibilityAction({ nativeEvent: { actionName: 'increment' } }),
      );
      expect(onValueChange).toHaveBeenCalledTimes(1);
      expect(screen.getByText('5', { includeHiddenElements: true })).toBeTruthy();
    } finally {
      jest.useRealTimers();
    }
  });

  it('settles typed values onto the step and inside the bounds', () => {
    const { settle } = require('../number-input') as typeof import('../number-input');
    expect(settle(0.30000000000000004, 0, 1, 0.1)).toBe(0.3);
    expect(settle(7, 1, 5, 1)).toBe(5);
    expect(settle(2.6, -Infinity, Infinity, 1)).toBe(3);
  });
});

describe('BottomSheet', () => {
  const sheet = (BottomSheet: Glass['BottomSheet'], content: Record<string, unknown> = {}) => (
    <BottomSheet glass>
      <BottomSheet.Trigger>
        <ReactNative.Pressable accessibilityRole="button">
          <Text>Open</Text>
        </ReactNative.Pressable>
      </BottomSheet.Trigger>
      <BottomSheet.Content {...content}>
        <BottomSheet.Header title="Menu" />
        <BottomSheet.Body>
          <Text>Shakshuka</Text>
        </BottomSheet.Body>
      </BottomSheet.Content>
    </BottomSheet>
  );

  it('is Apple’s sheet on iOS 26, its material left alone', async () => {
    const { BottomSheet } = load('ios', { swiftUI: true });
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    await render(
      <BottomSheet glass nativeBackground>
        <BottomSheet.Content />
      </BottomSheet>,
    );
    expect(screen.getByTestId('swiftui-sheet').props.isPresented).toBe(false);
    expect(screen.queryByTestId('panel-sheet')).toBeNull();
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it('on iOS 26 a sheet with heights hands its content the sheet’s height, from the top', async () => {
    const { BottomSheet } = load('ios', { swiftUI: true });
    await render(
      <BottomSheet glass snapPoints={['half', 'full']}>
        <BottomSheet.Trigger>
          <ReactNative.Pressable accessibilityRole="button">
            <Text>Open</Text>
          </ReactNative.Pressable>
        </BottomSheet.Trigger>
        <BottomSheet.Content>
          <BottomSheet.Body>
            <Text>Shakshuka</Text>
          </BottomSheet.Body>
        </BottomSheet.Content>
      </BottomSheet>,
    );
    await fireEvent.press(screen.getByRole('button'));
    const sheet = screen.getByTestId('swiftui-sheet');
    expect(sheet.props).toMatchObject({ isPresented: true, fitToContents: false });
    expect(screen.getByTestId('swiftui-group').props.modifiers).toEqual([
      // JSON writes Infinity as null.
      'frame:{"maxWidth":null,"maxHeight":null,"alignment":"top"}',
      'dragIndicator:visible',
      'detents:["medium","large"]',
    ]);
    // Not sized by its content, so it takes the sheet's height at each detent.
    expect(screen.getByTestId('swiftui-host').props.matchContents).toBe(false);
    expect(screen.getByText('Shakshuka')).toBeTruthy();
  });

  it('on iOS 26 a sheet without heights fits its content, and a swipe away closes it', async () => {
    const { BottomSheet } = load('ios', { swiftUI: true });
    const onOpenChange = jest.fn();
    await render(
      <BottomSheet glass defaultOpen onOpenChange={onOpenChange}>
        <BottomSheet.Content dismissible={false} showGrabber={false}>
          <BottomSheet.Header title="House rules" />
        </BottomSheet.Content>
      </BottomSheet>,
    );
    const sheet = screen.getByTestId('swiftui-sheet');
    expect(sheet.props).toMatchObject({ isPresented: true, fitToContents: true });
    expect(screen.getByTestId('swiftui-group').props.modifiers).toEqual([
      'frame:{"maxWidth":null,"alignment":"top"}',
      'dragIndicator:hidden',
      'dismissDisabled:true',
    ]);
    expect(screen.getByTestId('swiftui-host').props.matchContents).toBe(true);
    await act(async () => sheet.props.onIsPresentedChange(false));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByTestId('swiftui-sheet').props.isPresented).toBe(false);
  });

  it('on Android it opens a floating glass sheet with a grabber, and Back closes it', async () => {
    const { BottomSheet } = load('android', { nativeGlass: true });
    const listeners: (() => boolean)[] = [];
    const back = jest
      .spyOn(ReactNative.BackHandler, 'addEventListener')
      .mockImplementation((_event, handler) => {
        listeners.push(handler as () => boolean);
        return { remove: () => listeners.splice(listeners.indexOf(handler as never), 1) };
      });
    await render(sheet(BottomSheet));
    expect(screen.queryByText('Shakshuka')).toBeNull();
    await fireEvent.press(screen.getByRole('button'));
    const glass = screen.getByTestId('native-GlassMenuAndroidView');
    // Partial height: floats 8pt in, corners concentric with the screen's.
    expect(glass.props.cornerRadius).toBe(52);
    expect(screen.getByText('Shakshuka')).toBeTruthy();
    expect(screen.queryByTestId('panel-sheet-body')).toBeNull();
    await act(async () => {
      listeners.at(-1)?.();
    });
    expect(screen.queryByText('Shakshuka')).toBeNull();
    back.mockRestore();
  });

  it('at full height the Android sheet docks, opaque as iOS’s is, with smaller corners', async () => {
    const { BottomSheet } = load('android', { nativeGlass: true });
    await render(sheet(BottomSheet, { size: 'full', showClose: true }));
    await fireEvent.press(screen.getByRole('button'));
    // Still the engine's glass, fully tinted: it blends from the floating material as it docks.
    const glass = screen.getByTestId('native-GlassMenuAndroidView');
    expect(glass.props.cornerRadius).toBe(38);
    expect(glass.props.triggerConfig).toMatchObject({ tintColor: '#FFFFFF', tintOpacity: 1 });
    // A close button only when asked for, as iOS's sheet draws none.
    await fireEvent.press(screen.getByLabelText('Close'));
    expect(screen.queryByText('Shakshuka')).toBeNull();
  });

  it('is PanelUI’s sheet without glass and where glass can’t draw', async () => {
    const { BottomSheet } = load('android', {});
    await render(sheet(BottomSheet));
    expect(screen.getByTestId('panel-sheet').props.native).toBeUndefined();
    expect(screen.getByTestId('panel-sheet-body')).toBeTruthy();
  });

  describe('on TrueSheet', () => {
    beforeEach(() => {
      (globalThis as { __trueSheetCalls?: string[] }).__trueSheetCalls = [];
    });

    it('on Android it presents TrueSheet with its own surface off and the glass inside', async () => {
      const { BottomSheet } = load('android', { nativeGlass: true, trueSheet: true });
      await render(sheet(BottomSheet));
      await fireEvent.press(screen.getByRole('button'));
      await act(async () => {});
      const trueSheet = screen.getByTestId('true-sheet');
      expect(trueSheet.props).toMatchObject({
        detents: ['auto'],
        backgroundColor: 'transparent',
        grabber: false,
        dimmed: true,
        dimOpacity: 0,
      });
      // The sheet's floating glass is the only glass view; the dim is a plain view under it.
      const glass = screen.getAllByTestId('native-GlassMenuAndroidView');
      expect(glass.map((view) => view.props.cornerRadius)).toEqual([52]);
      expect(screen.getByTestId('tabcn-glass-dim')).toBeTruthy();
      expect(screen.getByText('Shakshuka')).toBeTruthy();
      expect((globalThis as { __trueSheetCalls?: string[] }).__trueSheetCalls).toEqual(['present']);
    });

    it('maps PanelUI’s heights onto TrueSheet’s detents, and fills them', async () => {
      const { BottomSheet } = load('android', { nativeGlass: true, trueSheet: true });
      await render(
        <BottomSheet glass snapPoints={['half', 'full']} defaultOpen>
          <BottomSheet.Content>
            <BottomSheet.Body>
              <Text>Shakshuka</Text>
            </BottomSheet.Body>
          </BottomSheet.Content>
        </BottomSheet>,
      );
      const trueSheet = screen.getByTestId('true-sheet');
      expect(trueSheet.props.detents).toEqual([0.5, 1]);
      expect(trueSheet.props.style).toMatchObject({ flex: 1 });
    });

    it('on iOS 26 it is TrueSheet’s own sheet, which is Apple’s glass', async () => {
      const { BottomSheet } = load('ios', { swiftUI: true, trueSheet: true });
      await render(sheet(BottomSheet, { size: 'half' }));
      const trueSheet = screen.getByTestId('true-sheet');
      expect(trueSheet.props).toMatchObject({ detents: [0.5], grabber: true });
      expect(trueSheet.props.backgroundColor).toBeUndefined();
      expect(screen.queryByTestId('panel-sheet')).toBeNull();
    });
  });
});
