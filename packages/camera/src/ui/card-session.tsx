import { BlurView } from 'expo-blur';
import { useCallback, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  type SharedValue,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
} from 'react-native-reanimated';
import { useCameraController } from '../controller/use-camera-controller';
import type { EnginePreference, Shot } from '../engine/types';
import { useCameraMaterial } from '../surface/config';
import type { CameraMaterial } from '../surface/resolve';
import { BackGlyph, CardButton, CardMenu, CardShutter, MoreGlyph, SHUTTER } from './card-controls';
import { useFlipTransition } from './flip';
import { motion, timing } from './motion';
import { haptic } from './optional';
import { PreviewGestures } from './preview-gestures';
import { ErrorScreen, PermissionScreen } from './screens';
import { SystemCardButton, SystemCardMenu } from './system';

const AnimatedBlur = Animated.createAnimatedComponent(BlurView);

export interface CardSessionProps {
  /** The card's open size: the camera is laid out at it and the growing card reveals it. */
  width: number;
  height: number;
  open: boolean;
  /** 0 to 1 while the frozen shot flies away: the controls fade with it. */
  fly: SharedValue<number>;
  /** A shot is on its way: one shot per open, so the shutter stops. */
  frozen: boolean;
  material?: CameraMaterial;
  engine?: EnginePreference;
  /** The photo was taken. */
  onShot: (shot: Shot) => void;
  onClose: () => void;
}

// Where the controls sit, measured on the reference (card 384 pt wide, 480 pt high): the three
// centres are 51 pt above the card's bottom, the buttons 31 pt in from its sides.
const SIDE = 31;
const BOTTOM = 51 - SHUTTER / 2;

/** The camera inside the card, preview filling it (cover). Mounted only while the card is up. */
export function CardSession(props: CardSessionProps) {
  const { width, height, open, fly, frozen, onShot, onClose } = props;
  const blink = useSharedValue(0);
  const [menu, setMenu] = useState(false);
  const taken = useRef(false);

  const controller = useCameraController({
    modes: ['photo'],
    engine: props.engine,
    focused: true,
    onWillCapture: () => {
      haptic.rigid();
      blink.value = withSequence(timing(1, motion.blinkMs / 2), timing(0, motion.blinkMs / 2));
    },
    onShot: (shot) => {
      taken.current = true;
      onShot(shot);
    },
  });
  const { renderer } = useCameraMaterial(props.material);
  const system = renderer === 'system';
  const flipper = useFlipTransition(controller);
  const { actions, engine, previewProps } = controller;
  const noop = useCallback(() => {}, []);

  const turn = useAnimatedStyle(() => ({
    transform: [{ perspective: 800 }, { rotateY: `${flipper.turn.value}deg` }],
  }));
  const blurStyle = useAnimatedStyle(() => ({ opacity: flipper.blur.value }));
  const blurProps = useAnimatedProps(() => ({ intensity: 90 * flipper.blur.value }));
  const blinkStyle = useAnimatedStyle(() => ({ opacity: blink.value }));
  const controls = useAnimatedStyle(() => ({ opacity: Math.max(0, 1 - fly.value * 5) }));

  const capture = () => {
    if (taken.current || frozen) return;
    void actions.capture();
  };

  const Preview = engine.Preview;
  const granted = controller.permissions.camera === 'granted';
  return (
    <View
      style={[styles.card, { width, height }]}
      pointerEvents={open && !frozen ? 'auto' : 'none'}
    >
      {granted ? (
        <>
          <PreviewGestures controller={controller} onSwipeMode={noop} onSwipeUp={noop}>
            <Animated.View style={[StyleSheet.absoluteFill, turn]}>
              {previewProps ? (
                <Preview
                  {...previewProps}
                  fit="cover"
                  layered={renderer === 'android-glass'}
                  onPreviewStarted={flipper.clear}
                />
              ) : null}
              <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, blurStyle]}>
                <AnimatedBlur
                  tint="dark"
                  animatedProps={blurProps}
                  style={StyleSheet.absoluteFill}
                />
              </Animated.View>
            </Animated.View>
          </PreviewGestures>
          <Animated.View
            pointerEvents="none"
            style={[StyleSheet.absoluteFill, styles.black, blinkStyle]}
          />
          <Animated.View style={[StyleSheet.absoluteFill, controls]} pointerEvents="box-none">
            {menu ? <Backdrop onPress={() => setMenu(false)} /> : null}
            <View style={styles.row} pointerEvents="box-none">
              {system ? (
                <SystemCardButton
                  label="Close camera"
                  symbol="chevron.backward"
                  onPress={onClose}
                />
              ) : (
                <CardButton label="Close camera" onPress={onClose} material={renderer}>
                  <BackGlyph />
                </CardButton>
              )}
              <CardShutter onPress={capture} disabled={frozen} />
              {system ? (
                <SystemCardMenu
                  flash={controller.settings.flash}
                  canFlip={controller.devices.length > 1}
                  onFlip={flipper.start}
                  onFlash={actions.setFlash}
                />
              ) : (
                <CardButton label="More" onPress={() => setMenu((m) => !m)} material={renderer}>
                  <MoreGlyph />
                </CardButton>
              )}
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
          </Animated.View>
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
  black: { backgroundColor: '#000' },
  row: {
    position: 'absolute',
    left: SIDE,
    right: SIDE,
    bottom: BOTTOM,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuAnchor: {
    position: 'absolute',
    right: SIDE - 8,
    bottom: 51 + 16 + 10,
    alignItems: 'flex-end',
  },
});
