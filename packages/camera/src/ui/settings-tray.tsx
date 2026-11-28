import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  type SharedValue,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { CameraController } from '../controller/use-camera-controller';
import type { SurfaceRenderer } from '../surface/resolve';
import { Surface } from '../surface/surface';
import { ExposureSlider } from './exposure-slider';
import { Glyph } from './glyphs';
import { motion, timing } from './motion';
import { haptic } from './optional';
import { builtIns, type Cell, type TrayItem } from './tray-cells';
import { useExposureActive } from './use-exposure-active';
import { AnimatedText } from './zoom-dial';

export type { TrayItem } from './tray-cells';

const INSET = 8;
const RADIUS = 52;
const COLUMNS = 3;
const CIRCLE = 69;
const LABEL_LINE = 18;
const LABEL_GAP = 8.5;
const CELL_HEIGHT = CIRCLE + LABEL_GAP + LABEL_LINE;
const ROW_STEP = 133;
/** The first circle's centre is 77 pt below the sheet's top. */
const TOP_PAD = 77 - CIRCLE / 2;
const BOTTOM_PAD = 34;
const SIDE_PAD = 19.5;

export interface SettingsTrayProps {
  controller: CameraController;
  material: SurfaceRenderer;
  open: boolean;
  /** 0 closed, 1 open. The viewfinder owns it, so the controls under the sheet fade with it. */
  progress: SharedValue<number>;
  items?: TrayItem[];
  /** Swiped down on the sheet. */
  onClose: () => void;
}

/** The sheet's height for `count` controls in three columns. */
export function sheetHeight(count: number): number {
  const rows = Math.max(1, Math.ceil(count / COLUMNS));
  return TOP_PAD + CELL_HEIGHT + (rows - 1) * ROW_STEP + BOTTOM_PAD;
}

/**
 * The controls sheet: a glass panel over the bottom of the screen with a grid of labelled
 * circles. Tapping one cycles its value; EXPOSURE swaps the grid for a tick slider.
 */
export function SettingsTray({
  controller,
  material,
  open,
  progress,
  items = [],
  onClose,
}: SettingsTrayProps) {
  const { width } = useWindowDimensions();
  const [slider, setSlider] = useState(false);
  const morph = useSharedValue(0);
  const { exposure } = controller;
  const exposureActive = useExposureActive(exposure);

  const cells: Cell[] = [
    ...builtIns(controller, exposureActive),
    ...items.map((item) => ({
      key: item.key,
      label: item.label,
      hint: item.value ? `${item.label} ${item.value}` : item.label,
      glyph: item.icon,
      press: item.onPress,
    })),
  ];
  const height = sheetHeight(cells.length);

  useEffect(() => {
    if (!open) setSlider(false);
  }, [open]);
  useEffect(() => {
    morph.value = timing(slider ? 1 : 0, slider ? motion.sheetInMs : motion.sheetOutMs);
  }, [slider, morph]);

  const sheet = useAnimatedStyle(() => ({
    opacity: Math.min(1, progress.value * 3),
    transform: [{ translateY: (1 - progress.value) * (height + INSET) }],
  }));
  const grid = useAnimatedStyle(() => ({
    opacity: 1 - morph.value,
    transform: [{ scale: 1 - morph.value * 0.04 }],
  }));
  const exposurePanel = useAnimatedStyle(() => ({ opacity: morph.value }));
  const readout = useAnimatedProps(() => {
    const ev = exposure.value;
    const text = `${ev > 0.04 ? '+' : ''}${Math.abs(ev) < 0.05 ? '0.0' : ev.toFixed(1)} EV`;
    return { text, defaultValue: text };
  });

  // Swipe down closes. A sideways start belongs to the slider.
  const swipe = useMemo(
    () =>
      Gesture.Pan()
        .activeOffsetY(14)
        .failOffsetX([-14, 14])
        .onEnd((e) => {
          'worklet';
          if (e.translationY > 30) scheduleOnRN(onClose);
        }),
    [onClose],
  );

  return (
    <GestureDetector gesture={swipe}>
      <Animated.View
        pointerEvents={open ? 'auto' : 'none'}
        style={[styles.root, { height }, sheet]}
      >
        <Surface
          // Apple's controls sheet is Liquid Glass; the cells' darker circles sit on it.
          renderer={material}
          radius={RADIUS}
          glass="regular"
          darken={false}
          style={styles.fill}
        >
          <View
            style={[
              styles.backing,
              material === 'ios-glass' || material === 'android-glass' ? null : styles.backingSolid,
            ]}
          />
          <View style={styles.grabber} />

          <Animated.View
            pointerEvents={slider ? 'none' : 'auto'}
            style={[styles.grid, { width: width - INSET * 2 }, grid]}
          >
            {cells.map((cell) => (
              <Pressable
                key={cell.key}
                accessibilityRole="button"
                accessibilityLabel={cell.hint}
                disabled={!cell.press && !cell.slider}
                onPress={() => {
                  haptic.select();
                  if (cell.slider) setSlider(true);
                  else cell.press?.();
                }}
                style={styles.cell}
              >
                <View style={styles.circle}>{cell.glyph}</View>
                <Text style={styles.label}>{cell.label.toUpperCase()}</Text>
              </Pressable>
            ))}
          </Animated.View>

          <Animated.View
            pointerEvents={slider ? 'auto' : 'none'}
            style={[StyleSheet.absoluteFill, styles.exposure, exposurePanel]}
          >
            <AnimatedText
              editable={false}
              pointerEvents="none"
              defaultValue="0.0 EV"
              animatedProps={readout}
              style={styles.readout}
            />
            <ExposureSlider controller={controller} width={width - INSET * 2 - SIDE_PAD * 2} />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back to controls"
              onPress={() => {
                haptic.select();
                setSlider(false);
              }}
              style={styles.back}
            >
              <Glyph name="chevron-left" size={16} />
              <Text style={styles.backText}>Back</Text>
            </Pressable>
          </Animated.View>
        </Surface>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  root: { position: 'absolute', left: INSET, right: INSET, bottom: INSET },
  fill: { flex: 1, alignSelf: 'stretch', alignItems: 'stretch', justifyContent: 'flex-start' },
  backing: { ...StyleSheet.absoluteFill },
  tint: { backgroundColor: 'rgba(58,58,62,0.32)' },
  edge: { borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(255,255,255,0.16)' },
  backingSolid: { backgroundColor: 'rgba(44,44,46,0.92)' },
  grabber: {
    position: 'absolute',
    top: 10,
    alignSelf: 'center',
    width: 36,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingTop: TOP_PAD,
    paddingHorizontal: SIDE_PAD,
    rowGap: ROW_STEP - CELL_HEIGHT,
  },
  cell: { width: `${100 / COLUMNS}%`, height: CELL_HEIGHT, alignItems: 'center' },
  circle: {
    width: CIRCLE,
    height: CIRCLE,
    borderRadius: CIRCLE / 2,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginTop: LABEL_GAP,
    height: LABEL_LINE,
    lineHeight: LABEL_LINE,
    color: 'rgba(255,255,255,0.9)',
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 1.2,
  },
  exposure: { alignItems: 'center', justifyContent: 'center', gap: 18 },
  readout: {
    padding: 0,
    margin: 0,
    color: '#fff',
    fontSize: 22,
    fontWeight: '500',
    textAlign: 'center',
    minWidth: 120,
    fontVariant: ['tabular-nums'],
  },
  back: { flexDirection: 'row', alignItems: 'center', gap: 2, height: 44, paddingHorizontal: 12 },
  backText: { color: '#fff', fontSize: 17, fontWeight: '500' },
});
