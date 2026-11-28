import { type ComponentRef, useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { DemoSource } from '../engine/demo';
import type { EnginePreference, Shot } from '../engine/types';
import { CameraConfigProvider, useCameraConfig } from '../surface/config';
import type { CameraMaterial } from '../surface/resolve';
import { CardSession } from './card-session';
import { FlyingShot, type Rect } from './flying-shot';
import { easeOut } from './motion';
import { useInsets } from './optional';

export type Frame = Rect;

export interface CameraCardProps {
  /** The composer's frame in window coordinates: the card grows from it and shrinks back into it. */
  from: Frame;
  open: boolean;
  /** Called when a shot has landed in the tray, once per photo. */
  onShot: (shot: Shot) => void;
  /** The back chevron was pressed: set `open` to false. */
  onClose: () => void;
  /** Space between the card's bottom edge and the screen's. Defaults to 12. */
  bottomInset?: number;
  /** Where each shot lands, in window coordinates. Defaults to the top-left of `from`. */
  shotTarget?: Frame;
  material?: CameraMaterial;
  engine?: EnginePreference;
  /** The clip the demo engine plays, where there is no camera. */
  demoSource?: DemoSource;
}

function lerp(p: number, a: number, b: number) {
  'worklet';
  return a + (b - a) * p;
}

const RADIUS = 28;
const ENTER_MS = 350;
const EXIT_MS = 245;
const SHOT_SIZE = 56;

interface Flight {
  id: number;
  shot: Shot;
  from: Rect;
  to: Rect;
}

/**
 * The camera as a card that grows out of a composer (docs/designs/camera.md, flow 3). Draw it in
 * the app's own tree, over the screen: it is an absolute overlay, not a Modal. The app lowers the
 * keyboard while it is up: the card takes the keyboard's place. It holds a shutter, a back chevron and a more menu (flip, flash), and takes any
 * number of photos while open.
 */
export function CameraCard(props: CameraCardProps) {
  const config = useCameraConfig();
  return (
    <CameraConfigProvider
      material={props.material ?? config.material}
      engine={config.engine}
      demoSource={props.demoSource ?? config.demoSource}
    >
      <Card {...props} />
    </CameraConfigProvider>
  );
}

function Card(props: CameraCardProps) {
  const { from, open, onShot, onClose, bottomInset = 12 } = props;
  const window = useWindowDimensions();
  const insets = useInsets();
  const progress = useSharedValue(0);
  const [mounted, setMounted] = useState(open);
  const [flights, setFlights] = useState<Flight[]>([]);
  const nextId = useRef(0);
  const rootRef = useRef<ComponentRef<typeof View>>(null);

  // The open frame, measured on the reference: the composer's width, 56% of the screen, resting
  // near the screen's bottom. It covers the composer's own spot and the keyboard's.
  const width = from.width;
  const height = Math.max(0, Math.min(window.height * 0.56, window.height - insets.top - 64));
  const openFrame: Rect = { x: from.x, y: window.height - bottomInset - height, width, height };
  const target: Rect = props.shotTarget ?? {
    x: from.x + 12,
    y: from.y + 12,
    width: SHOT_SIZE,
    height: SHOT_SIZE,
  };

  const hide = useCallback(() => setMounted(false), []);
  useEffect(() => {
    if (open) {
      setMounted(true);
      progress.value = withTiming(1, { duration: ENTER_MS, easing: easeOut });
    } else {
      progress.value = withTiming(0, { duration: EXIT_MS, easing: easeOut }, (done) => {
        if (done) scheduleOnRN(hide);
      });
    }
  }, [open, progress, hide]);

  const { x: fx, y: fy, width: fw, height: fh } = from;
  const { x: ox, y: oy } = openFrame;
  const card = useAnimatedStyle(() => ({
    left: lerp(progress.value, fx, ox),
    top: lerp(progress.value, fy, oy),
    width: lerp(progress.value, fw, width),
    height: lerp(progress.value, fh, height),
    opacity: Math.min(1, progress.value * 6),
  }));
  const content = useAnimatedStyle(() => ({
    opacity: Math.min(1, Math.max(0, (progress.value - 0.3) / 0.5)),
  }));

  const frames = useRef({ openFrame, target });
  frames.current = { openFrame, target };
  const shotTaken = useCallback((shot: Shot) => {
    const { openFrame, target } = frames.current;
    const size = Math.min(openFrame.width * 0.6, 240);
    const id = nextId.current++;
    const place = (rx: number, ry: number) =>
      setFlights((all) => [
        ...all,
        {
          id,
          shot,
          from: {
            x: openFrame.x - rx + (openFrame.width - size) / 2,
            y: openFrame.y - ry + (openFrame.height - size) / 2,
            width: size,
            height: size,
          },
          to: { ...target, x: target.x - rx, y: target.y - ry },
        },
      ]);
    const root = rootRef.current;
    if (root) root.measureInWindow((rx, ry) => place(rx, ry));
    else place(0, 0);
  }, []);
  const landed = useCallback(
    (flight: Flight) => {
      setFlights((all) => all.filter((f) => f.id !== flight.id));
      onShot(flight.shot);
    },
    [onShot],
  );

  if (!mounted && flights.length === 0) return null;
  return (
    <View
      ref={rootRef}
      collapsable={false}
      pointerEvents="box-none"
      style={StyleSheet.absoluteFill}
    >
      <Animated.View style={[styles.card, card]} pointerEvents={open ? 'auto' : 'none'}>
        {mounted ? (
          <Animated.View style={[styles.content, { width, height }, content]}>
            <CardSession
              width={width}
              height={height}
              open={open}
              material={props.material}
              engine={props.engine}
              onShot={shotTaken}
              onClose={onClose}
            />
          </Animated.View>
        ) : null}
      </Animated.View>
      {flights.map((f) => (
        <FlyingShot key={f.id} shot={f.shot} from={f.from} to={f.to} onDone={() => landed(f)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    overflow: 'hidden',
    backgroundColor: '#000',
    borderRadius: RADIUS,
    borderCurve: 'continuous',
  },
  content: { position: 'absolute', left: 0, bottom: 0 },
});
