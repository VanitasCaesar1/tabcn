import { useEffect, useState } from 'react';
import { type StyleProp, StyleSheet, type TextStyle, View, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { MOTION } from '../core/theme';

export interface BlurTextProps {
  /** The text to show. Characters that change blur out while their replacements blur in. */
  text: string;
  /** Text style. Use `fontVariant: ['tabular-nums']` for numbers, so digits keep their width. */
  style?: StyleProp<TextStyle>;
  /** The row's style. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Blur radius at the start and end of a swap, in points. Default 8. */
  blur?: number;
  /** Length of a swap in milliseconds. Default 260. */
  duration?: number;
}

/**
 * Text whose changed characters swap with a blur, as the reference's clock does ("3:30 PM" →
 * "3:45 PM" blurs only the 3 and the 0). Characters are matched from the end, so "9:45 AM" →
 * "10:45 AM" keeps ":45 AM" still.
 */
export function BlurText({
  text,
  style,
  containerStyle,
  blur = MOTION.blurRadius,
  duration = MOTION.blurMs,
}: BlurTextProps) {
  const chars = Array.from(text);
  return (
    <View
      style={[styles.row, containerStyle]}
      accessible
      accessibilityRole="text"
      accessibilityLabel={text}
    >
      {chars.map((char, i) => (
        <Glyph
          // biome-ignore lint/suspicious/noArrayIndexKey: a slot is its place counted from the end, so "9:45" → "10:45" keeps ":45" still.
          key={chars.length - i}
          char={char}
          style={style}
          blur={blur}
          duration={duration}
        />
      ))}
    </View>
  );
}

function Glyph({
  char,
  style,
  blur,
  duration,
}: {
  char: string;
  style?: StyleProp<TextStyle>;
  blur: number;
  duration: number;
}) {
  const reduced = useReducedMotion();
  const [state, setState] = useState({ curr: char, prev: null as string | null, n: 0 });
  // Adjust during render, so the new character never shows unblurred for a frame.
  if (state.curr !== char) setState({ curr: char, prev: state.curr, n: state.n + 1 });

  const progress = useSharedValue(1);
  useEffect(() => {
    if (state.n === 0) return;
    progress.value = 0;
    progress.value = withTiming(1, {
      duration: reduced ? 0 : duration,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, [state.n, duration, reduced, progress]);

  const incoming = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 3 }],
    filter: [{ blur: (1 - progress.value) * blur }],
  }));
  const outgoing = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
    transform: [{ translateY: progress.value * -3 }],
    filter: [{ blur: progress.value * blur }],
  }));

  return (
    <View>
      <Animated.Text style={[style, incoming]}>{state.curr}</Animated.Text>
      {state.prev !== null ? (
        <Animated.Text style={[style, styles.ghost, outgoing]} importantForAccessibility="no">
          {state.prev}
        </Animated.Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'baseline' },
  ghost: { position: 'absolute', left: 0, right: 0, textAlign: 'center' },
});
