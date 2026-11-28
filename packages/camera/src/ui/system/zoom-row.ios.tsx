import { useId, useState } from 'react';
import { useAnimatedReaction } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { formatZoom, selectedStop, type ZoomStop } from '../../controller/zoom';
import { YELLOW } from '../motion';
import { haptic } from '../optional';
import { useSwift, WHITE } from './parts.ios';
import type { SystemZoomRowProps } from './props';

const PILL = 38;

/**
 * Which stop is chosen and what its pill reads, as one string so it changes only when what is
 * drawn changes: "1|" on a stop, "1|1.4" between them. A pinch therefore reaches SwiftUI once per
 * rounded value, not once per frame.
 */
function useZoomKey({ zoom, stops, device }: SystemZoomRowProps['controller']) {
  const ratio = device?.displayRatio ?? 1;
  const read = () => {
    'worklet';
    const chosen = selectedStop(stops, zoom.value);
    const index = chosen ? stops.findIndex((s) => s.zoom === chosen.zoom) : -1;
    const onStop = chosen ? Math.abs(zoom.value - chosen.zoom) <= chosen.zoom * 0.02 : true;
    return `${index}|${onStop ? '' : formatZoom(zoom.value * ratio)}`;
  };
  const [key, setKey] = useState(() => '0|');
  useAnimatedReaction(
    read,
    (next, prev) => {
      if (next !== prev) scheduleOnRN(setKey, next);
    },
    [stops, ratio],
  );
  const [index, live] = key.split('|');
  return { selected: Number(index), live: live ?? '' };
}

/**
 * The lens pills as SwiftUI: bare numbers over the preview, the chosen one on a dark Liquid Glass
 * circle with yellow text. The circle is one `glassEffectId` inside one `GlassEffectContainer`,
 * so it slides from pill to pill when the stop changes.
 */
export function SystemZoomRow({ controller }: SystemZoomRowProps) {
  const { ui, mods } = useSwift();
  const namespace = useId();
  const { stops, actions } = controller;
  const { selected, live } = useZoomKey(controller);

  const text = (stop: ZoomStop, on: boolean) => {
    if (!on) return stop.label;
    return `${live || stop.label}×`;
  };

  return (
    <ui.Host matchContents colorScheme="dark" style={{ height: PILL + 2 }}>
      <ui.Namespace id={namespace}>
        <ui.GlassEffectContainer spacing={0}>
          <ui.HStack
            spacing={2}
            modifiers={[mods.animation(mods.Animation.smooth({ duration: 0.3 }), selected)]}
          >
            {stops.map((stop, i) => {
              const on = i === selected;
              return (
                <ui.Button
                  key={stop.label + stop.kind}
                  onPress={() => {
                    actions.setZoomTarget(stop.zoom);
                    haptic.select();
                  }}
                  modifiers={[
                    mods.buttonStyle('plain'),
                    mods.accessibilityLabel(`${stop.label} times zoom`),
                    ...(on ? [mods.accessibilityAddTraits(['isSelected'])] : []),
                  ]}
                >
                  <ui.Text
                    modifiers={[
                      mods.font({ size: 15, weight: 'semibold' }),
                      mods.foregroundStyle(on ? YELLOW : WHITE),
                      // A soft shadow keeps bare numbers readable over a bright scene, as Apple's.
                      mods.shadow({ radius: 3, y: 0.5, color: 'rgba(0,0,0,0.55)' }),
                      // Grows past the circle for "10.5×" instead of truncating it.
                      mods.frame({ minWidth: PILL }),
                      mods.frame({ height: PILL }),
                      ...(on
                        ? [
                            mods.glassEffect({
                              glass: { variant: 'regular', tint: 'rgba(0,0,0,0.45)' },
                              shape: 'capsule',
                            }),
                            mods.glassEffectId('zoom-selected', namespace),
                          ]
                        : []),
                    ]}
                  >
                    {text(stop, on)}
                  </ui.Text>
                </ui.Button>
              );
            })}
          </ui.HStack>
        </ui.GlassEffectContainer>
      </ui.Namespace>
    </ui.Host>
  );
}
