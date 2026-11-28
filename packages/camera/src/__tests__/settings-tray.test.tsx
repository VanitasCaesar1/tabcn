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
    setLevel: jest.fn(),
    setExposure: jest.fn(),
  };
  const controller = {
    settings: { flash: 'off', timer: 0, aspect: '4:3', grid: false, level: false },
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
  it("labels the circles with Apple's words", async () => {
    await tray();
    for (const word of ['FLASH', 'TIMER', 'EXPOSURE', 'ASPECT', 'GRID', 'LEVEL', 'FORMAT']) {
      expect(screen.getByText(word)).toBeTruthy();
    }
  });

  it('cycles timer, flash and aspect, and toggles grid and level', async () => {
    const actions = await tray();
    await fireEvent.press(screen.getByLabelText('Timer off'));
    expect(actions.setTimer).toHaveBeenCalledWith(3);
    await fireEvent.press(screen.getByLabelText('Flash off'));
    expect(actions.setFlash).toHaveBeenCalledWith('auto');
    await fireEvent.press(screen.getByLabelText('Aspect ratio 4:3'));
    expect(actions.setAspect).toHaveBeenCalledWith('16:9');
    await fireEvent.press(screen.getByLabelText('Grid off'));
    expect(actions.setGrid).toHaveBeenCalledWith(true);
    await fireEvent.press(screen.getByLabelText('Level off'));
    expect(actions.setLevel).toHaveBeenCalledWith(true);
  });

  it('opens the exposure slider and goes back', async () => {
    await tray();
    await fireEvent.press(screen.getByLabelText('Adjust exposure'));
    await fireEvent.press(screen.getByLabelText('Back to controls'));
    expect(screen.getByText('EXPOSURE')).toBeTruthy();
  });

  it('runs an app item', async () => {
    const onPress = jest.fn();
    await tray({ onPress });
    await fireEvent.press(screen.getByLabelText('Mine'));
    expect(onPress).toHaveBeenCalled();
  });
});
