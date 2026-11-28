import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { CameraController } from '../controller/use-camera-controller';
import { Glyph } from './glyphs';
import { YELLOW } from './motion';
import { FLASH_GLYPH, NEXT_FLASH } from './top-bar';

/** An item an app adds to the controls sheet. It runs `onPress` and does not morph. */
export interface TrayItem {
  key: string;
  label: string;
  icon: ReactNode;
  /** What the item is set to, for screen readers. */
  value?: string;
  onPress: () => void;
}

/** One labelled circle of the sheet. */
export interface Cell {
  key: string;
  /** Apple's word, shown upper case under the circle. */
  label: string;
  /** Reads out as the circle's name and value. */
  hint: string;
  glyph: ReactNode;
  /** Runs on tap; none for a read-only cell. */
  press?: () => void;
  /** Opens the exposure slider in place of the grid. */
  slider?: boolean;
}

const NEXT_TIMER = { 0: 3, 3: 10, 10: 0 } as const;
const NEXT_ASPECT = { '4:3': '16:9', '16:9': '1:1', '1:1': '4:3' } as const;
const GLYPH = 30;

/** FLASH, TIMER, EXPOSURE, ASPECT, GRID, LEVEL and FORMAT: tapping one cycles its value. */
export function builtIns(controller: CameraController, exposureActive: boolean): Cell[] {
  const { settings, actions } = controller;
  const { flash, timer, aspect, grid, level } = settings;
  const on = (yes: boolean) => (yes ? YELLOW : '#fff');
  return [
    {
      key: 'flash',
      label: 'Flash',
      hint: `Flash ${flash}`,
      glyph: <Glyph name={FLASH_GLYPH[flash]} size={GLYPH} color={on(flash === 'on')} />,
      press: () => actions.setFlash(NEXT_FLASH[flash]),
    },
    {
      key: 'timer',
      label: 'Timer',
      hint: timer > 0 ? `Timer ${timer} seconds` : 'Timer off',
      glyph: (
        <View style={styles.pair}>
          <Glyph name="timer" size={timer > 0 ? 26 : GLYPH} color={on(timer > 0)} />
          {timer > 0 ? <Text style={[styles.value, { color: YELLOW }]}>{timer}</Text> : null}
        </View>
      ),
      press: () => actions.setTimer(NEXT_TIMER[timer]),
    },
    {
      key: 'exposure',
      label: 'Exposure',
      hint: 'Adjust exposure',
      glyph: <Glyph name="exposure" size={GLYPH} color={on(exposureActive)} />,
      slider: true,
    },
    {
      key: 'aspect',
      label: 'Aspect',
      hint: `Aspect ratio ${aspect}`,
      glyph: (
        <View style={styles.stack}>
          <Glyph name="aspect" size={GLYPH + 4} color={on(aspect !== '4:3')} />
          <Text style={[styles.ratio, { color: on(aspect !== '4:3') }]}>{aspect}</Text>
        </View>
      ),
      press: () => actions.setAspect(NEXT_ASPECT[aspect]),
    },
    {
      key: 'grid',
      label: 'Grid',
      hint: grid ? 'Grid on' : 'Grid off',
      glyph: <Glyph name="grid" size={GLYPH} color={on(grid)} />,
      press: () => actions.setGrid(!grid),
    },
    {
      key: 'level',
      label: 'Level',
      hint: level ? 'Level on' : 'Level off',
      glyph: <Glyph name="level" size={GLYPH} color={on(level)} />,
      press: () => actions.setLevel(!level),
    },
    {
      key: 'format',
      label: 'Format',
      hint: 'Format JPEG 12',
      glyph: (
        <View>
          <Text style={styles.formatTop}>JPEG</Text>
          <Text style={styles.formatBottom}>12</Text>
        </View>
      ),
    },
  ];
}

const styles = StyleSheet.create({
  pair: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  stack: { alignItems: 'center', justifyContent: 'center' },
  value: { fontSize: 18, fontWeight: '500', fontVariant: ['tabular-nums'] },
  ratio: { position: 'absolute', fontSize: 13, fontWeight: '500', fontVariant: ['tabular-nums'] },
  formatTop: { color: '#fff', fontSize: 16, fontWeight: '500', textAlign: 'center' },
  formatBottom: { color: '#fff', fontSize: 13, textAlign: 'center', fontVariant: ['tabular-nums'] },
});
