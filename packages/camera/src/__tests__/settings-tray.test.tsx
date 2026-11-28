import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import type { CameraController } from '../controller/use-camera-controller';
import { SettingsTray } from '../ui/settings-tray';

function fakeController() {
  const actions = {
    setFlash: jest.fn(),
    setTimer: jest.fn(),
    setAspect: jest.fn(),
    setGrid: jest.fn(),
    setExposure: jest.fn(),
  };
  const controller = {
    settings: { flash: 'off', timer: 0, aspect: '4:3', grid: false },
    device: { minExposureBias: -4, maxExposureBias: 4 },
    exposure: { value: 0 },
    actions,
  } as unknown as CameraController;
  return { controller, actions };
}

async function tray(extra?: { onPress: () => void }) {
  const { controller, actions } = fakeController();
  await render(
    <GestureHandlerRootView>
      <SettingsTray
        controller={controller}
        material="fill"
        open
        progress={{ value: 1 } as never}
        onClose={() => {}}
        items={
          extra
            ? [{ key: 'mine', label: 'Mine', icon: <Text>M</Text>, onPress: extra.onPress }]
            : []
        }
      />
    </GestureHandlerRootView>,
  );
  return actions;
}

describe('SettingsTray', () => {
  it('opens Timer into its choices and sets one', async () => {
    const actions = await tray();
    await fireEvent.press(screen.getByLabelText('Timer'));
    await fireEvent.press(screen.getByText('10s'));
    expect(actions.setTimer).toHaveBeenCalledWith(10);
  });

  it('sets the grid and the aspect ratio', async () => {
    const actions = await tray();
    await fireEvent.press(screen.getByLabelText('Grid'));
    await fireEvent.press(screen.getByText('On'));
    expect(actions.setGrid).toHaveBeenCalledWith(true);
    await fireEvent.press(screen.getByLabelText('Back to settings'));
    await fireEvent.press(screen.getByLabelText('Aspect ratio'));
    await fireEvent.press(screen.getByText('16:9'));
    expect(actions.setAspect).toHaveBeenCalledWith('16:9');
  });

  it('runs an app item', async () => {
    const onPress = jest.fn();
    await tray({ onPress });
    await fireEvent.press(screen.getByLabelText('Mine'));
    expect(onPress).toHaveBeenCalled();
  });
});
