/**
 * Track Dock's pill text: a page of title over artist, one per track, that slides in the
 * pill's text window; the title and artist are buttons when the app gives them something to
 * open; and the glyph that reads lighter while the pill is held.
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { type SharedValue, useAnimatedStyle } from 'react-native-reanimated';
import type { TrackDockColors, TrackDockTrack } from './track-dock';

/** The pill's screen reader actions ("Next track", "Previous track"), shared by its buttons. */
/** The title starts 5 pt inside the window. */
const TEXT_PAD = 5;

/**
 * A glyph that reads lighter while the pill is held: a copy in the lift colour fades in over it
 * as the finger lands (the clip's glyphs go pale while it is touched).
 */
export function Lit({
  press,
  color,
  lift,
  children,
}: {
  press: SharedValue<number>;
  color: string;
  lift: string;
  children: (color: string) => ReactNode;
}) {
  const over = useAnimatedStyle(() => ({ opacity: Math.max(0, press.value) * 0.45 }));
  return (
    <View>
      {children(color)}
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, over]}>
        {children(lift)}
      </Animated.View>
    </View>
  );
}

export function Page({
  item,
  slot,
  clip,
  page,
  sign,
  offset,
  colors,
  onTitlePress,
  onArtistPress,
}: {
  item: TrackDockTrack;
  slot: number;
  clip: number;
  page: number;
  sign: number;
  offset: SharedValue<number>;
  colors: TrackDockColors;
  onTitlePress?: () => void;
  onArtistPress?: () => void;
}) {
  const current = slot === 0;
  const move = useAnimatedStyle(() => ({
    transform: [{ translateX: sign * (offset.value + slot * page) }],
  }));
  return (
    <Animated.View
      pointerEvents={current ? 'box-none' : 'none'}
      aria-hidden={!current}
      accessibilityElementsHidden={!current}
      importantForAccessibility={current ? 'auto' : 'no-hide-descendants'}
      style={[styles.page, { width: clip }, move]}
    >
      <View pointerEvents="box-none" style={styles.texts}>
        <TextLine
          text={item.title}
          style={[styles.title, { color: item.accent }]}
          onPress={current ? onTitlePress : undefined}
        />
        <TextLine
          text={item.artist}
          style={[styles.artist, { color: colors.muted }]}
          onPress={current ? onArtistPress : undefined}
        />
      </View>
    </Animated.View>
  );
}

/** A line of text, a button when it has something to open. */
function TextLine({ text, style, onPress }: { text: string; style: object; onPress?: () => void }) {
  const line = (
    <Text numberOfLines={1} maxFontSizeMultiplier={1.2} style={style}>
      {text}
    </Text>
  );
  // Plain text is read by the artwork's label ("title, artist"), so it isn't read again here.
  if (!onPress) {
    return (
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.line}
      >
        {line}
      </View>
    );
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={text}
      onPress={onPress}
      hitSlop={{ top: 2, bottom: 2, left: 4, right: 4 }}
      style={({ pressed }) => [styles.line, pressed && styles.dim]}
    >
      {line}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { position: 'absolute', start: 0, top: 0, bottom: 0, justifyContent: 'center' },
  texts: { paddingStart: TEXT_PAD, alignItems: 'flex-start' },
  line: { maxWidth: '100%' },
  title: { fontSize: 18, lineHeight: 22, fontWeight: '700' },
  artist: { fontSize: 15, lineHeight: 18, fontWeight: '500' },
  dim: { opacity: 0.6 },
});
