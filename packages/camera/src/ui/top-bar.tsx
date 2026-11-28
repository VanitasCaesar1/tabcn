import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CameraController } from '../controller/use-camera-controller';
import type { FlashMode } from '../engine/types';
import { Glyph, type GlyphName } from './glyphs';
import { RED, YELLOW } from './motion';
import { haptic, Upright } from './optional';

export const NEXT_FLASH: Record<FlashMode, FlashMode> = { auto: 'on', on: 'off', off: 'auto' };
export const FLASH_GLYPH: Record<FlashMode, GlyphName> = {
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
  onClose?: () => void;
}

export function mmss(seconds: number) {
  const s = Math.floor(seconds);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

/** Seconds since the recording started, ticking while it runs and not while it is paused. */
export function useRecordingSeconds(recording: boolean, paused: boolean) {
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

/**
 * The essentials: a row of bare glyphs, no circles. The close × sits at the left; the format,
 * flash and timer sit in the middle, yellow when on. While recording, a red timer replaces them.
 */
export function TopBar({ controller, onClose }: TopBarProps) {
  const { settings, mode, recording, state, rotation, actions } = controller;
  const paused = state.name === 'video.recording' && state.paused;
  const seconds = useRecordingSeconds(recording, paused);
  const { flash, timer } = settings;
  const video = mode === 'video';

  return (
    <View style={styles.row}>
      {recording ? null : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={onClose}
          style={styles.close}
        >
          <Upright rotation={rotation}>
            <Glyph name="close" size={20} />
          </Upright>
        </Pressable>
      )}
      <View style={styles.essentials}>
        {recording ? (
          <View style={styles.timer} accessibilityRole="timer">
            <View style={styles.dot} />
            <Text style={styles.timerText}>{mmss(seconds)}</Text>
          </View>
        ) : (
          <>
            <View style={styles.cell} accessible accessibilityLabel={video ? '4K 30' : 'JPEG 12'}>
              <Upright rotation={rotation}>
                {video ? (
                  <Text style={styles.format}>4K · 30</Text>
                ) : (
                  <>
                    <Text style={styles.format}>JPEG</Text>
                    <Text style={styles.formatSub}>12</Text>
                  </>
                )}
              </Upright>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={FLASH_LABEL[flash]}
              onPress={() => {
                haptic.select();
                actions.setFlash(NEXT_FLASH[flash]);
              }}
              style={styles.cell}
            >
              <Upright rotation={rotation}>
                <Glyph name={FLASH_GLYPH[flash]} color={flash === 'on' ? YELLOW : '#fff'} />
              </Upright>
            </Pressable>
            {video ? null : (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={timer > 0 ? `Timer ${timer} seconds` : 'Timer off'}
                onPress={() => {
                  haptic.select();
                  actions.setTimer(timer === 0 ? 3 : timer === 3 ? 10 : 0);
                }}
                style={styles.cell}
              >
                <Upright rotation={rotation}>
                  <Glyph name="timer" color={timer > 0 ? YELLOW : '#fff'} />
                </Upright>
              </Pressable>
            )}
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { height: 44, justifyContent: 'center' },
  close: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 40,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  essentials: { flexDirection: 'row', alignSelf: 'center', alignItems: 'center' },
  cell: { minWidth: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  format: { color: '#fff', fontSize: 15, fontWeight: '600', textAlign: 'center' },
  formatSub: { color: '#fff', fontSize: 11, textAlign: 'center', fontVariant: ['tabular-nums'] },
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
