import { type ReactNode, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { CameraController } from '../controller/use-camera-controller';
import type { SurfaceRenderer } from '../surface/resolve';
import { GlassGroup, Surface } from '../surface/surface';
import { EXPOSURE_WIDTH, ExposureSlider } from './exposure-slider';
import { Glyph, type GlyphName } from './glyphs';
import { motion, timing, YELLOW } from './motion';
import { haptic } from './optional';

/** An item an app adds to the tray. It runs `onPress` and does not morph. */
export interface TrayItem {
  key: string;
  label: string;
  icon: ReactNode;
  /** What the item is set to, for screen readers. */
  value?: string;
  onPress: () => void;
}

const SIZE = 44;
const GAP = 6;
const OPTION_WIDTH = 64;

type Option = { label: string; selected: boolean; set: () => void };
type Cell = {
  key: string;
  label: string;
  glyph: GlyphName;
  /** Not at its default, so the glyph is yellow. */
  changed: boolean;
  /** Options for a capsule, or null for the exposure slider. */
  options: Option[] | null;
};

function builtIns(controller: CameraController): Cell[] {
  const { settings, actions, exposure } = controller;
  const pick = <T,>(values: [T, string][], current: T, set: (v: T) => void): Option[] =>
    values.map(([value, label]) => ({
      label,
      selected: value === current,
      set: () => set(value),
    }));
  return [
    {
      key: 'flash',
      label: 'Flash',
      glyph:
        settings.flash === 'on'
          ? 'flash-on'
          : settings.flash === 'auto'
            ? 'flash-auto'
            : 'flash-off',
      changed: settings.flash !== 'off',
      options: pick(
        [
          ['auto', 'Auto'],
          ['on', 'On'],
          ['off', 'Off'],
        ],
        settings.flash,
        actions.setFlash,
      ),
    },
    {
      key: 'timer',
      label: 'Timer',
      glyph: 'timer',
      changed: settings.timer > 0,
      options: pick(
        [
          [0, 'Off'],
          [3, '3s'],
          [10, '10s'],
        ],
        settings.timer,
        actions.setTimer,
      ),
    },
    {
      key: 'exposure',
      label: 'Exposure',
      glyph: 'exposure',
      changed: exposure.value !== 0,
      options: null,
    },
    {
      key: 'aspect',
      label: 'Aspect ratio',
      glyph: 'aspect',
      changed: settings.aspect !== '4:3',
      options: pick(
        [
          ['4:3', '4:3'],
          ['16:9', '16:9'],
          ['1:1', '1:1'],
        ],
        settings.aspect,
        actions.setAspect,
      ),
    },
    {
      key: 'grid',
      label: 'Grid',
      glyph: 'grid',
      changed: settings.grid,
      options: pick(
        [
          [false, 'Off'],
          [true, 'On'],
        ],
        settings.grid,
        actions.setGrid,
      ),
    },
  ];
}

export interface SettingsTrayProps {
  controller: CameraController;
  material: SurfaceRenderer;
  open: boolean;
  /** 0 closed, 1 open. The viewfinder owns it, so the controls under the tray fade together. */
  progress: SharedValue<number>;
  items?: TrayItem[];
  /** Swiped down on the tray. */
  onClose: () => void;
}

/**
 * The row of glass circles under the preview. Tapping one grows it into its own control (a
 * capsule of choices, or the exposure slider) while the others slip away; the back circle undoes
 * it. All of it sits in one glass container, so on iOS 26 the shapes merge as they move.
 */
export function SettingsTray({
  controller,
  material,
  open,
  progress,
  items = [],
  onClose,
}: SettingsTrayProps) {
  const [active, setActive] = useState<string | null>(null);
  // The cell that is growing or shrinking keeps its controls until it is a circle again.
  const [shown, setShown] = useState<string | null>(null);
  const morph = useSharedValue(0);
  const cells = builtIns(controller);

  useEffect(() => {
    if (!open) setActive(null);
  }, [open]);
  useEffect(() => {
    if (active) setShown(active);
    morph.value = timing(active ? 1 : 0, motion.trayMs);
  }, [active, morph]);

  const style = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * motion.traySlide }],
  }));

  // Swipe down closes. A sideways start belongs to the slider.
  const swipe = Gesture.Pan()
    .activeOffsetY(14)
    .failOffsetX([-14, 14])
    .onEnd((e) => {
      'worklet';
      if (e.translationY > 30) scheduleOnRN(onClose);
    });

  return (
    <GestureDetector gesture={swipe}>
      <Animated.View pointerEvents={open ? 'box-none' : 'none'} style={[styles.root, style]}>
        <GlassGroup renderer={material} spacing={2} style={styles.row}>
          <Frame morph={morph} kind="back" open={active !== null}>
            <Surface renderer={material} shape="circle" interactive style={styles.fill}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Back to settings"
                disabled={active === null}
                onPress={() => {
                  haptic.select();
                  setActive(null);
                }}
                style={styles.press}
              >
                <Glyph name="chevron-left" size={20} />
              </Pressable>
            </Surface>
          </Frame>

          {cells.map((cell) => (
            <Frame
              key={cell.key}
              morph={morph}
              kind={cell.key === shown ? 'active' : 'other'}
              open={active !== null}
              width={cell.options ? cell.options.length * OPTION_WIDTH + 8 : EXPOSURE_WIDTH}
            >
              <Surface renderer={material} shape="circle" interactive style={styles.fill}>
                <Face morph={morph} visible={cell.key === shown}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={cell.label}
                    accessibilityState={{ expanded: active === cell.key }}
                    disabled={active !== null}
                    onPress={() => {
                      haptic.select();
                      setActive(cell.key);
                    }}
                    style={styles.press}
                  >
                    <Glyph name={cell.glyph} size={20} color={cell.changed ? YELLOW : '#fff'} />
                  </Pressable>
                  {cell.options ? (
                    <Control morph={morph} enabled={active === cell.key}>
                      <OptionRow options={cell.options} />
                    </Control>
                  ) : (
                    <Control morph={morph} enabled={active === cell.key}>
                      <ExposureSlider controller={controller} />
                    </Control>
                  )}
                </Face>
              </Surface>
            </Frame>
          ))}

          {items.map((item) => (
            <Frame key={item.key} morph={morph} kind="other" open={active !== null}>
              <Surface renderer={material} shape="circle" interactive style={styles.fill}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={item.label}
                  accessibilityValue={item.value ? { text: item.value } : undefined}
                  disabled={active !== null}
                  onPress={() => {
                    haptic.select();
                    item.onPress();
                  }}
                  style={styles.press}
                >
                  {item.icon}
                </Pressable>
              </Surface>
            </Frame>
          ))}
        </GlassGroup>
      </Animated.View>
    </GestureDetector>
  );
}

/** One cell's width, opacity and margin as the tray morphs. */
function Frame({
  morph,
  kind,
  open,
  width = SIZE,
  children,
}: {
  morph: SharedValue<number>;
  kind: 'back' | 'active' | 'other';
  open: boolean;
  width?: number;
  children: ReactNode;
}) {
  const style = useAnimatedStyle(() => {
    const m = morph.value;
    if (kind === 'back') {
      return { width: SIZE * m, opacity: m, marginHorizontal: (GAP / 2) * m };
    }
    if (kind === 'active') {
      return {
        width: interpolate(m, [0, 1], [SIZE, width]),
        opacity: 1,
        marginHorizontal: GAP / 2,
      };
    }
    return { width: SIZE * (1 - m), opacity: 1 - m, marginHorizontal: (GAP / 2) * (1 - m) };
  });
  return (
    <Animated.View
      pointerEvents={kind === 'back' && !open ? 'none' : 'auto'}
      style={[styles.frame, style]}
    >
      {children}
    </Animated.View>
  );
}

/** The glyph fades out as the controls fade in. Only the shown cell has controls. */
function Face({
  morph,
  visible,
  children,
}: {
  morph: SharedValue<number>;
  visible: boolean;
  children: ReactNode[];
}) {
  const glyph = useAnimatedStyle(() => ({ opacity: visible ? 1 - morph.value : 1 }));
  return (
    <>
      <Animated.View style={[StyleSheet.absoluteFill, styles.centre, glyph]}>
        {children[0]}
      </Animated.View>
      {visible ? children[1] : null}
    </>
  );
}

function Control({
  morph,
  enabled,
  children,
}: {
  morph: SharedValue<number>;
  enabled: boolean;
  children: ReactNode;
}) {
  const style = useAnimatedStyle(() => ({ opacity: morph.value }));
  return (
    <Animated.View
      pointerEvents={enabled ? 'auto' : 'none'}
      style={[StyleSheet.absoluteFill, styles.centre, style]}
    >
      {children}
    </Animated.View>
  );
}

function OptionRow({ options }: { options: Option[] }) {
  return (
    <View style={styles.options}>
      {options.map((o) => (
        <Pressable
          key={o.label}
          accessibilityRole="button"
          accessibilityState={{ selected: o.selected }}
          onPress={() => {
            haptic.select();
            o.set();
          }}
          style={styles.option}
        >
          <Text style={[styles.optionText, o.selected && styles.optionOn]}>{o.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { position: 'absolute', left: 0, right: 0, bottom: 0, height: SIZE },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: SIZE },
  frame: { height: SIZE, overflow: 'hidden', borderRadius: SIZE / 2 },
  fill: { width: '100%', height: SIZE },
  press: { width: '100%', height: SIZE, alignItems: 'center', justifyContent: 'center' },
  centre: { alignItems: 'center', justifyContent: 'center' },
  options: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  option: { width: OPTION_WIDTH, height: SIZE, alignItems: 'center', justifyContent: 'center' },
  optionText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  optionOn: { color: YELLOW },
});
