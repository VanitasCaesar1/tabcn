import { type ReactElement, useEffect, useState } from 'react';
import { View } from 'react-native';
import type { CameraController } from '../../controller/use-camera-controller';
import { YELLOW } from '../motion';
import { haptic } from '../optional';
import { NEXT_FLASH } from '../top-bar';
import { useExposureActive } from '../use-exposure-active';
import { useSwift, WHITE } from './parts.ios';
import type { SystemSheetProps } from './props';
import type { SFSymbol } from './types';

const COLUMNS = 3;
const CIRCLE = 69;

type CellLabel =
  | { symbol: SFSymbol; text?: string }
  | { stack: [string, string] }
  | { text: string }
  | { custom: ReactElement };

interface SystemCell {
  key: string;
  label: string;
  hint: string;
  face: CellLabel;
  active: boolean;
  press?: () => void;
  slider?: boolean;
}

const FLASH_SYMBOL = {
  auto: 'bolt.badge.automatic',
  on: 'bolt.fill',
  off: 'bolt.slash',
} as const satisfies Record<string, SFSymbol>;
const NEXT_TIMER = { 0: 3, 3: 10, 10: 0 } as const;
const NEXT_ASPECT = { '4:3': '16:9', '16:9': '1:1', '1:1': '4:3' } as const;

/** FLASH, TIMER, EXPOSURE, ASPECT, GRID, LEVEL, FORMAT: the same cells, values and order as the RN sheet. */
function cells(
  controller: CameraController,
  exposureActive: boolean,
  items: SystemSheetProps['items'] = [],
): SystemCell[] {
  const { settings, actions } = controller;
  const { flash, timer, aspect, grid, level } = settings;
  return [
    {
      key: 'flash',
      label: 'Flash',
      hint: `Flash ${flash}`,
      face: { symbol: FLASH_SYMBOL[flash] },
      active: flash === 'on',
      press: () => actions.setFlash(NEXT_FLASH[flash]),
    },
    {
      key: 'timer',
      label: 'Timer',
      hint: timer > 0 ? `Timer ${timer} seconds` : 'Timer off',
      face: { symbol: 'timer', text: timer > 0 ? String(timer) : undefined },
      active: timer > 0,
      press: () => actions.setTimer(NEXT_TIMER[timer]),
    },
    {
      key: 'exposure',
      label: 'Exposure',
      hint: 'Adjust exposure',
      face: { symbol: 'plusminus' },
      active: exposureActive,
      slider: true,
    },
    {
      key: 'aspect',
      label: 'Aspect',
      hint: `Aspect ratio ${aspect}`,
      face: { text: aspect },
      active: aspect !== '4:3',
      press: () => actions.setAspect(NEXT_ASPECT[aspect]),
    },
    {
      key: 'grid',
      label: 'Grid',
      hint: grid ? 'Grid on' : 'Grid off',
      face: { symbol: 'number' },
      active: grid,
      press: () => actions.setGrid(!grid),
    },
    {
      key: 'level',
      label: 'Level',
      hint: level ? 'Level on' : 'Level off',
      face: { symbol: 'circle.and.line.horizontal' },
      active: level,
      press: () => actions.setLevel(!level),
    },
    {
      key: 'format',
      label: 'Format',
      hint: 'Format JPEG 12',
      face: { stack: ['JPEG', '12'] },
      active: false,
      // Display-only for now, but a live button so SwiftUI draws its glass circle like the rest.
      press: () => {},
    },
    ...items.map(
      (item): SystemCell => ({
        key: item.key,
        label: item.label,
        hint: item.value ? `${item.label} ${item.value}` : item.label,
        face: { custom: item.icon as ReactElement },
        active: false,
        press: item.onPress,
      }),
    ),
  ];
}

/**
 * The controls sheet as Apple's own: a SwiftUI `BottomSheet` (Liquid Glass on iOS 26) at the medium
 * detent with a drag indicator, swipe to dismiss, and the preview still touchable behind it. A
 * three-column Grid of glass circle buttons, each with an upper-case label; EXPOSURE swaps the grid
 * for a Slider.
 */
export function SystemSheet({ controller, open, items, onClose }: SystemSheetProps) {
  const { ui, mods } = useSwift();
  const [slider, setSlider] = useState(false);
  const [ev, setEv] = useState(0);
  const exposureActive = useExposureActive(controller.exposure);
  const { exposure, device } = controller;
  const lo = Math.max(-2, device?.minExposureBias ?? 0);
  const hi = Math.min(2, device?.maxExposureBias ?? 0);

  useEffect(() => {
    if (!open) setSlider(false);
  }, [open]);

  const readout = `${ev > 0.04 ? '+' : ''}${Math.abs(ev) < 0.05 ? '0.0' : ev.toFixed(1)} EV`;
  const list = cells(controller, exposureActive, items);
  const rows: SystemCell[][] = [];
  for (let i = 0; i < list.length; i += COLUMNS) rows.push(list.slice(i, i + COLUMNS));

  const face = (cell: SystemCell) => {
    const color = cell.active ? YELLOW : WHITE;
    const f = cell.face;
    const text = [mods.font({ size: 17, weight: 'medium' }), mods.foregroundStyle(color)];
    if ('symbol' in f) {
      return f.text ? (
        <ui.HStack spacing={3}>
          <ui.Image systemName={f.symbol} size={26} color={color} />
          <ui.Text modifiers={[...text, mods.monospacedDigit()]}>{f.text}</ui.Text>
        </ui.HStack>
      ) : (
        <ui.Image systemName={f.symbol} size={28} color={color} />
      );
    }
    if ('stack' in f) {
      return (
        <ui.VStack spacing={0}>
          <ui.Text
            modifiers={[mods.font({ size: 16, weight: 'medium' }), mods.foregroundStyle(color)]}
          >
            {f.stack[0]}
          </ui.Text>
          <ui.Text
            modifiers={[
              mods.font({ size: 13 }),
              mods.monospacedDigit(),
              mods.foregroundStyle(color),
            ]}
          >
            {f.stack[1]}
          </ui.Text>
        </ui.VStack>
      );
    }
    if ('custom' in f) {
      return (
        <ui.RNHostView matchContents>
          <View pointerEvents="none">{f.custom}</View>
        </ui.RNHostView>
      );
    }
    return <ui.Text modifiers={text}>{f.text}</ui.Text>;
  };

  const cell = (c: SystemCell) => (
    <ui.VStack key={c.key} spacing={8} modifiers={[mods.frame({ width: 110 })]}>
      <ui.Button
        onPress={() => {
          haptic.select();
          if (c.slider) {
            setEv(exposure.value);
            setSlider(true);
          } else c.press?.();
        }}
        modifiers={[
          // Glass alone reads as black where the sheet sits over black; Apple's circles read as
          // a soft grey there, so the glass carries a faint grey tint.
          mods.buttonStyle('plain'),
          mods.frame({ width: CIRCLE, height: CIRCLE }),
          mods.glassEffect({
            glass: { variant: 'regular', interactive: true, tint: 'rgba(120,120,128,0.28)' },
            shape: 'circle',
          }),
          mods.accessibilityLabel(c.hint),
          ...(!c.press && !c.slider ? [mods.disabled(false)] : []),
        ]}
      >
        <ui.ZStack modifiers={[mods.frame({ width: CIRCLE - 6, height: CIRCLE - 6 })]}>
          {face(c)}
        </ui.ZStack>
      </ui.Button>
      <ui.Text
        modifiers={[
          mods.font({ size: 15, weight: 'medium' }),
          mods.kerning(1.2),
          mods.textCase('uppercase'),
          mods.foregroundStyle('rgba(255,255,255,0.9)'),
        ]}
      >
        {c.label}
      </ui.Text>
    </ui.VStack>
  );

  return (
    <ui.Host
      colorScheme="dark"
      style={{ position: 'absolute', left: 0, top: 0, width: 1, height: 1 }}
    >
      <ui.BottomSheet isPresented={open} onIsPresentedChange={(next) => !next && onClose()}>
        <ui.Group
          modifiers={[
            mods.presentationDetents(['medium']),
            mods.presentationDragIndicator('visible'),
            mods.preferredColorScheme('dark'),
            mods.presentationBackgroundInteraction('enabled'),
          ]}
        >
          {slider ? (
            <ui.VStack spacing={18} modifiers={[mods.padding({ top: 40, horizontal: 28 })]}>
              <ui.Text
                modifiers={[
                  mods.font({ size: 22, weight: 'medium' }),
                  mods.monospacedDigit(),
                  mods.foregroundStyle(WHITE),
                ]}
              >
                {readout}
              </ui.Text>
              <ui.Slider
                value={ev}
                min={lo}
                max={hi}
                onValueChange={(v) => {
                  const next = Math.abs(v) < 0.08 ? 0 : v;
                  exposure.value = next;
                  setEv(next);
                }}
                modifiers={[
                  mods.tint(YELLOW),
                  mods.accessibilityLabel('Exposure'),
                  mods.accessibilityValue(readout),
                ]}
              />
              <ui.Button
                label="Back"
                systemImage="chevron.backward"
                onPress={() => {
                  haptic.select();
                  setSlider(false);
                }}
                modifiers={[mods.buttonStyle('plain'), mods.foregroundStyle(WHITE)]}
              />
            </ui.VStack>
          ) : (
            <ui.Grid
              horizontalSpacing={16}
              verticalSpacing={22}
              modifiers={[mods.padding({ top: 24, horizontal: 20 })]}
            >
              {rows.map((row) => (
                <ui.Grid.Row key={row[0]?.key}>{row.map(cell)}</ui.Grid.Row>
              ))}
            </ui.Grid>
          )}
        </ui.Group>
      </ui.BottomSheet>
    </ui.Host>
  );
}
