import { RED, YELLOW } from '../motion';
import { haptic } from '../optional';
import { mmss, NEXT_FLASH, useRecordingSeconds } from '../top-bar';
import { useSwift, WHITE } from './parts.ios';
import type { SystemTopBarProps } from './props';
import type { SFSymbol } from './types';

const FLASH_SYMBOL = {
  auto: 'bolt.badge.automatic.fill',
  on: 'bolt.fill',
  off: 'bolt.slash.fill',
} as const satisfies Record<string, SFSymbol>;
const FLASH_LABEL = { auto: 'Flash auto', on: 'Flash on', off: 'Flash off' } as const;
const ROW = 44;
const FORMAT_SUB = '12';

/**
 * The essentials as SwiftUI: bare white SF Symbols on a plain button style, no backgrounds, as
 * in Apple's Camera. Close at the left; format, flash and timer in the middle, yellow when on.
 */
export function SystemTopBar({ controller, onClose }: SystemTopBarProps) {
  const { ui, mods } = useSwift();
  const { settings, mode, recording, state, actions } = controller;
  const paused = state.name === 'video.recording' && state.paused;
  const seconds = useRecordingSeconds(recording, paused);
  const { flash, timer } = settings;
  const video = mode === 'video';
  const plain = [mods.buttonStyle('plain'), mods.frame({ width: ROW, height: ROW })];

  return (
    <ui.Host
      matchContents={{ vertical: true }}
      colorScheme="dark"
      style={{ alignSelf: 'stretch', height: ROW }}
    >
      <ui.HStack spacing={0} modifiers={[mods.padding({ horizontal: 8 })]}>
        {recording ? (
          <ui.Spacer modifiers={[mods.frame({ width: ROW })]} />
        ) : (
          <ui.Button onPress={onClose} modifiers={[...plain, mods.accessibilityLabel('Close')]}>
            <ui.Image systemName="xmark" size={20} color={WHITE} />
          </ui.Button>
        )}
        <ui.Spacer />
        {recording ? (
          <ui.HStack
            spacing={6}
            modifiers={[
              mods.padding({ horizontal: 12, vertical: 5 }),
              mods.glassEffect({ glass: { variant: 'regular', tint: RED }, shape: 'capsule' }),
              mods.accessibilityLabel(`Recording ${mmss(seconds)}`),
            ]}
          >
            <ui.Image systemName="circle.fill" size={8} color={WHITE} />
            <ui.Text
              modifiers={[
                mods.font({ size: 15, weight: 'semibold' }),
                mods.monospacedDigit(),
                mods.foregroundStyle(WHITE),
              ]}
            >
              {mmss(seconds)}
            </ui.Text>
          </ui.HStack>
        ) : (
          <ui.HStack spacing={0}>
            <ui.VStack
              spacing={0}
              modifiers={[
                mods.frame({ width: ROW, height: ROW }),
                mods.accessibilityLabel(video ? '4K 30' : 'JPEG 12'),
              ]}
            >
              <ui.Text
                modifiers={[
                  mods.font({ size: 15, weight: 'semibold' }),
                  mods.foregroundStyle(WHITE),
                ]}
              >
                {video ? '4K · 30' : 'JPEG'}
              </ui.Text>
              {video ? null : (
                <ui.Text
                  modifiers={[
                    mods.font({ size: 11 }),
                    mods.monospacedDigit(),
                    mods.foregroundStyle(WHITE),
                  ]}
                >
                  {FORMAT_SUB}
                </ui.Text>
              )}
            </ui.VStack>
            <ui.Button
              onPress={() => {
                haptic.select();
                actions.setFlash(NEXT_FLASH[flash]);
              }}
              modifiers={[...plain, mods.accessibilityLabel(FLASH_LABEL[flash])]}
            >
              <ui.Image
                systemName={FLASH_SYMBOL[flash]}
                size={20}
                color={flash === 'on' ? YELLOW : WHITE}
              />
            </ui.Button>
            {video ? null : (
              <ui.Button
                onPress={() => {
                  haptic.select();
                  actions.setTimer(timer === 0 ? 3 : timer === 3 ? 10 : 0);
                }}
                modifiers={[
                  ...plain,
                  mods.accessibilityLabel(timer > 0 ? `Timer ${timer} seconds` : 'Timer off'),
                ]}
              >
                <ui.HStack spacing={3}>
                  <ui.Image systemName="timer" size={20} color={timer > 0 ? YELLOW : WHITE} />
                  {timer > 0 ? (
                    <ui.Text
                      modifiers={[
                        mods.font({ size: 15, weight: 'medium' }),
                        mods.monospacedDigit(),
                        mods.foregroundStyle(YELLOW),
                      ]}
                    >
                      {String(timer)}
                    </ui.Text>
                  ) : null}
                </ui.HStack>
              </ui.Button>
            )}
          </ui.HStack>
        )}
        <ui.Spacer />
        <ui.Spacer modifiers={[mods.frame({ width: ROW })]} />
      </ui.HStack>
    </ui.Host>
  );
}
