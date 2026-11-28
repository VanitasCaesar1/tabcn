import type { ComponentRef, Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import type { CameraController } from '../controller/use-camera-controller';
import type { SurfaceRenderer } from '../surface/resolve';
import { Glyph } from './glyphs';
import { ModeDial } from './mode-dial';
import { ShotImage, Upright } from './optional';
import { BUTTON, GREY, RoundButton } from './round-button';

export interface BottomRowProps {
  controller: CameraController;
  /** Unused: the controls are solid. Kept so a caller's props still compile. */
  material?: SurfaceRenderer;
  onOpenReview?: () => void;
  /** A swipe up on the mode capsule. */
  onSwipeUp?: () => void;
  /** The thumbnail's frame, which the capture animation flies to. */
  thumbRef?: Ref<ComponentRef<typeof View>>;
  /** Hide the thumbnail's picture while a shot is flying toward it. */
  thumbHidden?: boolean;
}

/**
 * Last shot (a circle), the mode capsule, and flip. While recording the thumbnail is a
 * still-capture button and flip is pause.
 */
export function BottomRow({
  controller,
  onOpenReview,
  onSwipeUp,
  thumbRef,
  thumbHidden,
}: BottomRowProps) {
  const { state, lastShot, rotation, actions, recording } = controller;
  const paused = state.name === 'video.recording' && state.paused;

  return (
    <View style={styles.row}>
      {recording ? (
        <RoundButton
          label="Take a photo while recording"
          onPress={() => void actions.captureStill()}
        >
          <View style={styles.still} />
        </RoundButton>
      ) : (
        <RoundButton label="Review last shot" disabled={!lastShot} onPress={onOpenReview}>
          <View ref={thumbRef} collapsable={false} style={styles.thumb}>
            {lastShot && !thumbHidden ? (
              <ShotImage shot={lastShot} style={StyleSheet.absoluteFill} />
            ) : null}
          </View>
        </RoundButton>
      )}

      <ModeDial controller={controller} onSwipeUp={onSwipeUp} />

      {recording ? (
        <RoundButton
          label={paused ? 'Resume recording' : 'Pause recording'}
          onPress={() => (paused ? actions.resume() : actions.pause())}
        >
          <Upright rotation={rotation}>
            <Glyph name="pause" size={20} />
          </Upright>
        </RoundButton>
      ) : (
        <RoundButton
          label="Flip camera"
          disabled={controller.devices.length < 2}
          onPress={actions.flip}
        >
          <Upright rotation={rotation}>
            <Glyph name="flip" size={26} />
          </Upright>
        </RoundButton>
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
  thumb: {
    width: BUTTON,
    height: BUTTON,
    borderRadius: BUTTON / 2,
    overflow: 'hidden',
    backgroundColor: GREY,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  still: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#fff' },
});
