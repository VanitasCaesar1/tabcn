import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSharedValue, withSequence } from 'react-native-reanimated';
import { useCameraController } from '../controller/use-camera-controller';
import type { EnginePreference, Shot } from '../engine/types';
import { useCameraMaterial } from '../surface/config';
import type { CameraMaterial } from '../surface/resolve';
import { BackGlyph, CardButton, CardMenu, CardShutter, MoreGlyph } from './card-controls';
import { useFlipTransition } from './flip';
import { motion, timing } from './motion';
import { haptic } from './optional';
import { PreviewGestures } from './preview-gestures';
import { PreviewStage } from './preview-stage';
import { ErrorScreen, PermissionScreen } from './screens';

export interface CardSessionProps {
  /** The card's open size: the camera is laid out at it and the growing card reveals it. */
  width: number;
  height: number;
  open: boolean;
  material?: CameraMaterial;
  engine?: EnginePreference;
  /** A photo was taken. */
  onShot: (shot: Shot) => void;
  onClose: () => void;
}

/** The camera inside the card. Mounted only while the card is up, so it stops with the card. */
export function CardSession(props: CardSessionProps) {
  const { width, height, open, onShot, onClose } = props;
  const blink = useSharedValue(0);
  const [menu, setMenu] = useState(false);

  const controller = useCameraController({
    modes: ['photo'],
    engine: props.engine,
    focused: true,
    onWillCapture: () => {
      haptic.rigid();
      blink.value = withSequence(timing(1, motion.blinkMs / 2), timing(0, motion.blinkMs / 2));
    },
    onShot,
  });
  const { renderer } = useCameraMaterial(props.material);
  const flipper = useFlipTransition(controller);
  const { actions } = controller;

  const noop = useCallback(() => {}, []);

  const granted = controller.permissions.camera === 'granted';
  return (
    <View style={[styles.card, { width, height }]} pointerEvents={open ? 'auto' : 'none'}>
      {granted ? (
        <>
          <PreviewGestures controller={controller} onSwipeMode={noop} onSwipeUp={noop}>
            <PreviewStage
              controller={controller}
              blink={blink}
              turn={flipper.turn}
              blur={flipper.blur}
              onFirstFrame={flipper.clear}
            />
          </PreviewGestures>
          {menu ? <Backdrop onPress={() => setMenu(false)} /> : null}
          <View style={styles.row} pointerEvents="box-none">
            <CardButton material={renderer} label="Close camera" onPress={onClose}>
              <BackGlyph />
            </CardButton>
            <CardShutter onPress={actions.capture} />
            <CardButton material={renderer} label="More" onPress={() => setMenu((m) => !m)}>
              <MoreGlyph />
            </CardButton>
          </View>
          {menu ? (
            <View style={styles.menuAnchor} pointerEvents="box-none">
              <CardMenu
                material={renderer}
                flash={controller.settings.flash}
                canFlip={controller.devices.length > 1}
                onFlip={() => {
                  setMenu(false);
                  flipper.start();
                }}
                onFlash={(mode) => {
                  actions.setFlash(mode);
                  setMenu(false);
                }}
              />
            </View>
          ) : null}
        </>
      ) : (
        <PermissionScreen
          state={controller.permissions.camera}
          onContinue={() => void actions.requestPermission()}
          onClose={onClose}
        />
      )}
      {controller.state.name === 'error' ? (
        <ErrorScreen reason="The camera stopped." onRetry={actions.recover} />
      ) : null}
    </View>
  );
}

function Backdrop({ onPress }: { onPress: () => void }) {
  return (
    <View style={StyleSheet.absoluteFill}>
      <View style={StyleSheet.absoluteFill} onTouchEnd={onPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#000' },
  row: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuAnchor: { position: 'absolute', right: 16, bottom: 16 + 40 + 10, alignItems: 'flex-end' },
});
