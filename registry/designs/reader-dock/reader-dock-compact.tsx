/**
 * Reader Dock's compact form: the round artwork at the bar's start and, over the accent capsule,
 * the pause or play button. The artwork fades and scales in over the second half of the collapse;
 * the glyph takes the active icon's place in a frame or two.
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import * as Haptics from 'expo-haptics';
import { Image, type ImageSourcePropType, StyleSheet } from 'react-native';
import Animated, { type SharedValue, useAnimatedStyle } from 'react-native-reanimated';
import { PressableScale } from 'react-native-tabcn';
import { ColorFade } from './reader-dock-color';
import {
  COMPACT_ARTWORK,
  COMPACT_ARTWORK_LEFT,
  PILL_HEIGHT,
  PILL_INSET,
  PILL_WIDTH,
} from './reader-dock-geometry';
import { PauseGlyph, PlayGlyph } from './reader-dock-icons';

export function CompactControls({
  artwork,
  title,
  playing,
  color,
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
  /** The glyph's colour (the theme's active-icon colour). */
  color: string;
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
  const glyph = useAnimatedStyle(() => ({ opacity: Math.min(1, collapse.value * 8) }));
  const hidden = compact
    ? ({} as const)
    : ({
        'aria-hidden': true,
        accessibilityElementsHidden: true,
        importantForAccessibility: 'no-hide-descendants',
      } as const);
  return (
    <>
      <Animated.View
        pointerEvents="none"
        {...hidden}
        accessible={compact}
        role="img"
        aria-label={`Now playing: ${title}`}
        style={[styles.art, art]}
      >
        <Image source={artwork} style={styles.image} />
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

const styles = StyleSheet.create({
  art: {
    position: 'absolute',
    bottom: PILL_INSET,
    left: COMPACT_ARTWORK_LEFT,
    width: COMPACT_ARTWORK,
    height: COMPACT_ARTWORK,
    borderRadius: COMPACT_ARTWORK / 2,
    overflow: 'hidden',
  },
  image: { width: '100%', height: '100%' },
  pill: { position: 'absolute', bottom: PILL_INSET, width: PILL_WIDTH, height: PILL_HEIGHT },
  fill: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  glyph: { alignItems: 'center', justifyContent: 'center' },
});
