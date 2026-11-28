import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CameraController } from '../controller/use-camera-controller';
import type { FlashMode } from '../engine/types';
import type { SurfaceRenderer } from '../surface/resolve';
import { Surface } from '../surface/surface';
import { Glyph, type GlyphName } from './glyphs';
import { RED } from './motion';
import { haptic, Upright } from './optional';

const NEXT_FLASH: Record<FlashMode, FlashMode> = { auto: 'on', on: 'off', off: 'auto' };
const FLASH_GLYPH: Record<FlashMode, GlyphName> = {
  auto: 'flash-auto',
  on: 'flash-on',
  off: 'flash-off',
};
const FLASH_LABEL: Record<FlashMode, string> = {
  auto: 'Flash auto',
  on: 'Flash on',
  off: 'Flash off',
};

export interface TopBarProps {
  controller: CameraController;
  material: SurfaceRenderer;
  onClose?: () => void;
  onToggleTray?: () => void;
  trayOpen?: boolean;
}

function mmss(seconds: number) {
  const s = Math.floor(seconds);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

/** Seconds since the recording started, ticking while it runs and not while it is paused. */
function useRecordingSeconds(recording: boolean, paused: boolean) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!recording) {
      setSeconds(0);
      return;
    }
    if (paused) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [recording, paused]);
  return seconds;
}

export function TopBar({ controller, material, onClose, onToggleTray, trayOpen }: TopBarProps) {
  const { settings, mode, recording, state, rotation, actions } = controller;
  const paused = state.name === 'video.recording' && state.paused;
  const seconds = useRecordingSeconds(recording, paused);
  const flash = settings.flash;

  return (
    <View style={styles.row}>
      {recording ? (
        <View style={styles.side} />
      ) : (
        <Button
          label="Close"
          material={material}
          rotation={rotation}
          glyph="close"
          onPress={onClose}
        />
      )}
      <View style={styles.center}>
        {recording ? (
          <View style={styles.timer} accessibilityRole="timer">
            <View style={styles.dot} />
            <Text style={styles.timerText}>{mmss(seconds)}</Text>
          </View>
        ) : mode === 'video' ? (
          <Surface renderer={material} style={styles.chip}>
            <Text style={styles.chipText}>4K · 30</Text>
          </Surface>
        ) : null}
      </View>
      <View style={styles.right}>
        {recording ? null : (
          <>
            <Button
              label={FLASH_LABEL[flash]}
              material={material}
              rotation={rotation}
              glyph={FLASH_GLYPH[flash]}
              onPress={() => {
                haptic.select();
                actions.setFlash(NEXT_FLASH[flash]);
              }}
            />
            <Button
              label={trayOpen ? 'Hide settings' : 'Show settings'}
              material={material}
              rotation={rotation}
              glyph="chevron-up"
              flipped={trayOpen}
              onPress={onToggleTray}
            />
          </>
        )}
      </View>
    </View>
  );
}

function Button({
  label,
  glyph,
  material,
  rotation,
  flipped,
  onPress,
}: {
  label: string;
  glyph: GlyphName;
  material: SurfaceRenderer;
  rotation: CameraController['rotation'];
  flipped?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} hitSlop={6}>
      <Surface renderer={material} shape="circle" interactive style={styles.button}>
        <Upright rotation={rotation}>
          <View style={flipped ? styles.flipped : undefined}>
            <Glyph name={glyph} size={20} />
          </View>
        </Upright>
      </Surface>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, height: 52 },
  side: { width: 44 },
  center: { flex: 1, alignItems: 'center' },
  right: { flexDirection: 'row', gap: 10, minWidth: 44, justifyContent: 'flex-end' },
  button: { width: 44, height: 44 },
  flipped: { transform: [{ rotate: '180deg' }] },
  chip: { height: 32, paddingHorizontal: 12 },
  chipText: { color: '#fff', fontSize: 14, fontWeight: '600', fontVariant: ['tabular-nums'] },
  timer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: RED,
    borderRadius: 999,
    borderCurve: 'continuous',
    paddingHorizontal: 12,
    height: 30,
  },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff' },
  timerText: { color: '#fff', fontSize: 15, fontWeight: '600', fontVariant: ['tabular-nums'] },
});
