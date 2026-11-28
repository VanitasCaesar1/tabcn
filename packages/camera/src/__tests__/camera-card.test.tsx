import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createDemoEngine } from '../engine/demo';
import { CameraCard } from '../ui/camera-card';

// The shared reanimated mock has no `interpolate`, which the countdown overlay uses.
jest.mock('../ui/countdown', () => ({ Countdown: () => null }));

const from = { x: 16, y: 420, width: 220, height: 250 };

function card(open: boolean, onClose = jest.fn()) {
  return (
    <GestureHandlerRootView>
      <SafeAreaProvider
        initialMetrics={{
          frame: { x: 0, y: 0, width: 390, height: 844 },
          insets: { top: 47, left: 0, right: 0, bottom: 34 },
        }}
      >
        <CameraCard
          from={from}
          open={open}
          onShot={jest.fn()}
          onClose={onClose}
          engine={createDemoEngine()}
        />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

describe('CameraCard', () => {
  it('renders nothing while closed', async () => {
    await render(card(false));
    expect(screen.queryByLabelText('Take photo')).toBeNull();
  });

  it('shows the shutter when open and calls onClose from the back button', async () => {
    const onClose = jest.fn();
    await render(card(true, onClose));
    expect(screen.getByLabelText('Take photo')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Close camera'));
    expect(onClose).toHaveBeenCalled();
  });

  it('opens the more menu with flip and flash', async () => {
    await render(card(true));
    await fireEvent.press(screen.getByLabelText('More'));
    expect(screen.getByText('Flip camera')).toBeTruthy();
    expect(screen.getByText('Flash: Auto')).toBeTruthy();
    await act(async () => fireEvent.press(screen.getByText('Flash: Auto')));
    expect(screen.queryByText('Flip camera')).toBeNull();
  });
});
