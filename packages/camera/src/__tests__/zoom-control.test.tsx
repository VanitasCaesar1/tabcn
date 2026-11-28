import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import type { CameraController } from '../controller/use-camera-controller';
import { buildZoomStops } from '../controller/zoom';
import type { CameraDeviceInfo } from '../engine/types';
import { PreviewGestures } from '../ui/preview-gestures';
import { ZoomControl } from '../ui/zoom-control';

const triple: CameraDeviceInfo = {
  id: 'back',
  position: 'back',
  lenses: ['ultra-wide', 'wide', 'telephoto'],
  minZoom: 1,
  maxZoom: 30,
  zoomLensSwitchFactors: [2, 6],
  displayRatio: 0.5,
  hasFlash: true,
  hasTorch: true,
  minExposureBias: -4,
  maxExposureBias: 4,
  supportsFocusLock: true,
  supportsSpeedQuality: true,
};

function fakeController(zoom = 2) {
  const actions = { setZoomTarget: jest.fn(), focus: jest.fn(), lock: jest.fn() };
  const controller = {
    device: triple,
    stops: buildZoomStops(triple),
    zoom: { value: zoom },
    exposure: { value: 0 },
    rotation: { value: 0 },
    focusTarget: null,
    actions,
  } as unknown as CameraController;
  return { controller, actions };
}

const root = (node: ReactNode) => <GestureHandlerRootView>{node}</GestureHandlerRootView>;
const labels = () => screen.getAllByTestId('zoom-pill').map((input) => input.props.text);

describe('ZoomControl', () => {
  it('shows .5, 1×, 2 and 3 for a triple camera at 1×', async () => {
    const { controller } = fakeController(2);
    await render(root(<ZoomControl controller={controller} material="fill" />));
    expect(labels()).toEqual(['.5', '1×', '2', '3']);
  });

  it('shows the live value on the pill while between stops', async () => {
    const { controller } = fakeController(2.8);
    await render(root(<ZoomControl controller={controller} material="fill" />));
    expect(labels()).toEqual(['.5', '1.4×', '2', '3']);
  });

  it('zooms to a pill when it is tapped', async () => {
    const { controller, actions } = fakeController(2);
    await render(root(<ZoomControl controller={controller} material="fill" />));
    await fireEvent.press(screen.getByLabelText('3 times zoom'));
    expect(actions.setZoomTarget).toHaveBeenCalledWith(6);
  });
});

describe('PreviewGestures', () => {
  it('draws its children', async () => {
    const { controller } = fakeController();
    await render(
      root(
        <PreviewGestures controller={controller} onSwipeMode={jest.fn()} onSwipeUp={jest.fn()}>
          <Text>preview</Text>
        </PreviewGestures>,
      ),
    );
    expect(screen.getByText('preview')).toBeTruthy();
  });
});
