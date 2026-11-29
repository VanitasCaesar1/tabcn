/**
 * Reader Dock's compact form: the round artwork at the bar's start and, over the accent capsule,
 * the pause or play button. The artwork fades and scales in over the second half of the collapse;
 * the glyph takes the active icon's place in a frame or two.
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import * as Haptics from 'expo-haptics';
import { Image, type ImageSourcePropType, StyleSheet, View } from 'react-native';
import Animated, { type SharedValue, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { PressableScale, useRestoreTabBar } from 'react-native-tabcn';
import { ColorFade } from './reader-dock-color';
import {
  BAR_HEIGHT,
  COMPACT_ARTWORK,
  COMPACT_ARTWORK_LEFT,
  PILL_HEIGHT,
  PILL_INSET,
  PILL_WIDTH,
  RING_GAP,
  RING_STROKE,
} from './reader-dock-geometry';
import { PauseGlyph, PlayGlyph } from './reader-dock-icons';

export function CompactControls({
  artwork,
  title,
  playing,
  progress,
  color,
  track,
  left,
  collapse,
  pressed,
  compact,
  onToggle,
  haptics,
}: {
  artwork: ImageSourcePropType;
  title: string;
  playing: boolean;
  /** How far through the item playback is, 0 to 1, for the ring around the artwork. */
  progress?: number;
  /** The glyph's colour and the ring's indicator (the theme's active-icon colour). */
  color: string;
  /** The ring's track (the theme's accent capsule colour). */
  track: string;
  /** The capsule's left edge, from the stage's left, as it moves. */
  left: SharedValue<number>;
  collapse: SharedValue<number>;
  /** Set to 1 while the button is held: the accent capsule under it squares its corners. */
  pressed: SharedValue<number>;
  compact: boolean;
  onToggle?: () => void;
  haptics: boolean;
}) {
  const art = useAnimatedStyle(() => {
    const shown = Math.min(1, Math.max(0, (collapse.value - 0.4) / 0.6));
    return { opacity: shown, transform: [{ scale: 0.6 + 0.4 * shown }] };
  });
  const place = useAnimatedStyle(() => ({ left: left.value }));
  // Clamped at 0: the expand's overshoot takes `collapse` below 0, and Android draws a negative
  // opacity wrongly.
  const glyph = useAnimatedStyle(() => ({
    opacity: Math.min(1, Math.max(0, collapse.value * 8)),
  }));
  const restore = useRestoreTabBar();
  const hidden = compact
    ? ({} as const)
    : ({
        'aria-hidden': true,
        accessibilityElementsHidden: true,
        importantForAccessibility: 'no-hide-descendants',
      } as const);
  return (
    <>
      <Animated.View pointerEvents={compact ? 'box-none' : 'none'} style={[styles.art, art]}>
        {/* Tapping the artwork brings the tabs back, as tapping a minimized bar does on iOS; it
            is also how a screen reader user, who may not scroll, reaches the tabs again. */}
        <PressableScale
          {...hidden}
          scale={1}
          role="button"
          accessibilityLabel={`Now playing: ${title}`}
          accessibilityHint="Shows the tabs"
          onPress={restore}
          style={styles.fill}
        >
          <RingedArtwork
            artwork={artwork}
            size={COMPACT_ARTWORK}
            progress={progress}
            indicator={color}
            track={track}
          />
        </PressableScale>
      </Animated.View>
      <Animated.View pointerEvents={compact ? 'box-none' : 'none'} style={[styles.pill, place]}>
        <PressableScale
          {...hidden}
          scale={1}
          accessibilityLabel={playing ? 'Pause' : 'Play'}
          onPress={onToggle}
          onPressIn={() => {
            pressed.value = 1;
            if (haptics) Haptics.selectionAsync();
          }}
          onPressOut={() => {
            pressed.value = 0;
          }}
          style={styles.fill}
        >
          <Animated.View style={glyph}>
            <ColorFade color={color} style={styles.glyph}>
              {(c) =>
                playing ? <PauseGlyph color={c} size={15} /> : <PlayGlyph color={c} size={15} />
              }
            </ColorFade>
          </Animated.View>
        </PressableScale>
      </Animated.View>
    </>
  );
}

/**
 * The artwork inside an M3 circular progress indicator: the indicator from the top, clockwise, a
 * gap of a stroke's width at each of its ends, then the track. Without `progress` it is the
 * artwork alone, as big as the ring would be.
 */
export function RingedArtwork({
  artwork,
  size,
  progress,
  indicator,
  track,
}: {
  artwork: ImageSourcePropType;
  size: number;
  progress?: number;
  indicator: string;
  track: string;
}) {
  if (progress == null) {
    return <Image source={artwork} style={{ width: size, height: size, borderRadius: size / 2 }} />;
  }
  const p = Math.min(1, Math.max(0, progress));
  const r = (size - RING_STROKE) / 2;
  const circumference = 2 * Math.PI * r;
  const gap = RING_STROKE * 2;
  const done = p * circumference;
  const rest = Math.max(0, circumference - done - gap * 2);
  const inner = size - (RING_STROKE + RING_GAP) * 2;
  const centre = size / 2;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Each arc crossfades on a theme change, as the icons do (the old colour fades out on
          top), so the ring changes with the bar rather than ahead of it. */}
      {rest > 0 ? (
        <ColorFade color={track} style={StyleSheet.absoluteFill}>
          {(c) => (
            <Svg width={size} height={size}>
              <Circle
                cx={centre}
                cy={centre}
                r={r}
                stroke={c}
                strokeWidth={RING_STROKE}
                strokeLinecap="round"
                fill="none"
                strokeDasharray={`${rest} ${circumference}`}
                strokeDashoffset={-(done + gap)}
                transform={`rotate(-90 ${centre} ${centre})`}
              />
            </Svg>
          )}
        </ColorFade>
      ) : null}
      <ColorFade color={indicator} style={StyleSheet.absoluteFill}>
        {(c) => (
          <Svg width={size} height={size}>
            <Circle
              cx={centre}
              cy={centre}
              r={r}
              stroke={c}
              strokeWidth={RING_STROKE}
              strokeLinecap="round"
              fill="none"
              strokeDasharray={`${done} ${circumference}`}
              transform={`rotate(-90 ${centre} ${centre})`}
            />
          </Svg>
        )}
      </ColorFade>
      <Image source={artwork} style={{ width: inner, height: inner, borderRadius: inner / 2 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  art: {
    position: 'absolute',
    bottom: (BAR_HEIGHT - COMPACT_ARTWORK) / 2,
    left: COMPACT_ARTWORK_LEFT,
    width: COMPACT_ARTWORK,
    height: COMPACT_ARTWORK,
  },
  pill: { position: 'absolute', bottom: PILL_INSET, width: PILL_WIDTH, height: PILL_HEIGHT },
  fill: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  glyph: { alignItems: 'center', justifyContent: 'center' },
});
