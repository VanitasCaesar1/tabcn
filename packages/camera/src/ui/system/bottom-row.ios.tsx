import { useCallback, useId, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { scheduleOnRN } from 'react-native-worklets';
import type { CameraMode } from '../../controller/machine';
import { YELLOW } from '../motion';
import { haptic, ShotImage } from '../optional';
import { GlassCircle, useSwift, WHITE } from './parts.ios';
import type { SystemBottomRowProps } from './props';

const BUTTON = 47;
const LABEL: Record<CameraMode, string> = { photo: 'PHOTO', video: 'VIDEO' };

/** The mode capsule: one glass lozenge under the chosen mode, morphing to the next on a change. */
function Modes({ controller, onSwipeUp }: Pick<SystemBottomRowProps, 'controller' | 'onSwipeUp'>) {
  const { ui, mods } = useSwift();
  const namespace = useId();
  const { modes, mode, actions, recording } = controller;
  const index = Math.max(0, modes.indexOf(mode));

  const step = useCallback(
    (dir: 1 | -1) => {
      const next = modes[index + dir];
      if (next && !recording) {
        haptic.select();
        actions.setMode(next);
      }
    },
    [modes, index, recording, actions],
  );
  const pan = useMemo(
    () =>
      Gesture.Pan()
        .activeOffsetX([-12, 12])
        .activeOffsetY(onSwipeUp ? -12 : [-1e4, 1e4])
        .onEnd((e) => {
          if (
            Math.abs(e.translationX) > 24 &&
            Math.abs(e.translationX) > Math.abs(e.translationY)
          ) {
            scheduleOnRN(step, e.translationX < 0 ? 1 : -1);
          } else if (onSwipeUp && e.translationY < -24) scheduleOnRN(onSwipeUp);
        }),
    [step, onSwipeUp],
  );

  return (
    <GestureDetector gesture={pan}>
      <View
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel="Camera mode"
        accessibilityValue={{ text: LABEL[mode] }}
        onAccessibilityAction={(e) => step(e.nativeEvent.actionName === 'increment' ? 1 : -1)}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      >
        <ui.Host matchContents colorScheme="dark" style={{ height: BUTTON }}>
          <ui.Namespace id={namespace}>
            <ui.GlassEffectContainer spacing={0}>
              <ui.HStack
                spacing={0}
                modifiers={[
                  mods.padding({ all: 3.5 }),
                  mods.glassEffect({
                    glass: { variant: 'regular', tint: 'rgba(0,0,0,0.32)' },
                    shape: 'capsule',
                  }),
                  mods.animation(mods.Animation.smooth({ duration: 0.3 }), index),
                ]}
              >
                {modes.map((m) => {
                  const on = m === mode;
                  return (
                    <ui.Button
                      key={m}
                      onPress={() => {
                        if (recording || on) return;
                        haptic.select();
                        actions.setMode(m);
                      }}
                      modifiers={[mods.buttonStyle('plain')]}
                    >
                      <ui.Text
                        modifiers={[
                          mods.font({ size: 14, weight: 'medium' }),
                          mods.kerning(0.6),
                          mods.textCase('uppercase'),
                          mods.foregroundStyle(on ? YELLOW : 'rgba(255,255,255,0.85)'),
                          mods.padding({ horizontal: 16 }),
                          mods.frame({ height: 40 }),
                          ...(on
                            ? [
                                mods.glassEffect({
                                  glass: { variant: 'regular', tint: 'rgba(255,255,255,0.10)' },
                                  shape: 'capsule',
                                }),
                                mods.glassEffectId('mode', namespace),
                              ]
                            : []),
                        ]}
                      >
                        {LABEL[m]}
                      </ui.Text>
                    </ui.Button>
                  );
                })}
              </ui.HStack>
            </ui.GlassEffectContainer>
          </ui.Namespace>
        </ui.Host>
      </View>
    </GestureDetector>
  );
}

/** Last shot, the mode capsule and flip, as SwiftUI glass. Still capture and pause while recording. */
export function SystemBottomRow({
  controller,
  onOpenReview,
  onSwipeUp,
  thumbRef,
  thumbHidden,
}: SystemBottomRowProps) {
  const { ui, mods } = useSwift();
  const { state, lastShot, rotation, actions, recording } = controller;
  const paused = state.name === 'video.recording' && state.paused;

  return (
    <View style={styles.row}>
      {recording ? (
        <GlassCircle
          label="Take a photo while recording"
          symbol="circle.fill"
          glyph={22}
          onPress={() => void actions.captureStill()}
        />
      ) : (
        <View ref={thumbRef} collapsable={false} style={styles.thumb}>
          <ui.Host matchContents colorScheme="dark" style={{ width: BUTTON, height: BUTTON }}>
            <ui.ZStack
              modifiers={[
                mods.frame({ width: BUTTON, height: BUTTON }),
                mods.glassEffect({
                  glass: { variant: 'regular', interactive: true },
                  shape: 'circle',
                }),
                mods.accessibilityLabel('Review last shot'),
                ...(lastShot
                  ? [
                      mods.accessibilityAddTraits(['isButton']),
                      mods.onTapGesture(() => onOpenReview?.()),
                    ]
                  : []),
              ]}
            >
              <ui.RNHostView matchContents>
                <View style={styles.photo} pointerEvents="none">
                  {lastShot && !thumbHidden ? (
                    <ShotImage shot={lastShot} style={StyleSheet.absoluteFill} />
                  ) : null}
                </View>
              </ui.RNHostView>
            </ui.ZStack>
          </ui.Host>
        </View>
      )}

      <Modes controller={controller} onSwipeUp={onSwipeUp} />

      {recording ? (
        <GlassCircle
          label={paused ? 'Resume recording' : 'Pause recording'}
          symbol={paused ? 'play.fill' : 'pause.fill'}
          rotation={rotation}
          onPress={() => (paused ? actions.resume() : actions.pause())}
        />
      ) : (
        <GlassCircle
          label="Flip camera"
          symbol="arrow.triangle.2.circlepath"
          color={WHITE}
          glyph={22}
          disabled={controller.devices.length < 2}
          rotation={rotation}
          onPress={actions.flip}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 34,
    height: BUTTON,
  },
  thumb: { width: BUTTON, height: BUTTON },
  photo: {
    width: BUTTON - 6,
    height: BUTTON - 6,
    borderRadius: (BUTTON - 6) / 2,
    overflow: 'hidden',
  },
});
