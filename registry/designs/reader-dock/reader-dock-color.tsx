/**
 * Reader Dock's colour changes. The bar and the pill crossfade on the UI thread
 * (`interpolateColor`); an icon is drawn by the app's own component with a plain colour, so it
 * crossfades by holding the old colour's copy on top for the same time while it fades out.
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  interpolateColor,
  ReduceMotion,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  type WithSpringConfig,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { ReaderDockPageThemes, ReaderDockTheme } from './reader-dock';

/** How long a theme change takes, as measured. */
export const CROSSFADE_MS = 130;

const timing = {
  duration: CROSSFADE_MS,
  easing: Easing.out(Easing.quad),
  reduceMotion: ReduceMotion.System,
};

/**
 * The bar's and the pill's colours, moving to the theme's whenever it changes on `spring` (M3's
 * default effects spring: critically damped, about 0.15 s).
 */
export function useThemeColors(
  theme: ReaderDockTheme,
  spring: WithSpringConfig,
  pages?: ReaderDockPageThemes,
) {
  const from = useSharedValue(theme);
  const to = useSharedValue(theme);
  const progress = useSharedValue(1);
  const last = useRef(theme);
  // With a pager's position, the surfaces blend between its pages' themes as it moves, frame by
  // frame on the UI thread, so the colour follows the finger.
  const idle = useSharedValue(0);
  const position = pages?.position ?? idle;
  const stops = pages ? pages.themes.map((_, i) => i) : null;
  const bars = pages ? pages.themes.map((t) => t.bar) : null;
  const pills = pages ? pages.themes.map((t) => t.pill) : null;
  const bar = useDerivedValue(() =>
    stops && bars && stops.length > 1
      ? interpolateColor(position.value, stops, bars)
      : interpolateColor(progress.value, [0, 1], [from.value.bar, to.value.bar]),
  );
  const pill = useDerivedValue(() =>
    stops && pills && stops.length > 1
      ? interpolateColor(position.value, stops, pills)
      : interpolateColor(progress.value, [0, 1], [from.value.pill, to.value.pill]),
  );
  useEffect(() => {
    const before = last.current;
    if (before.bar === theme.bar && before.pill === theme.pill) return;
    last.current = theme;
    // Start from where the colours are now, so a change in the middle of a crossfade doesn't
    // snap back to the theme it was heading for.
    from.value = { ...before, bar: bar.value, pill: pill.value };
    to.value = theme;
    progress.value = 0;
    progress.value = withSpring(1, spring);
  }, [theme, from, to, progress, spring, bar, pill]);
  return { bar, pill };
}

/**
 * Draws `children(color)`; when `color` changes, the previous colour's copy stays laid over it
 * and fades out in 130 ms.
 */
export function ColorFade({
  color,
  style,
  children,
}: {
  color: string;
  style?: StyleProp<ViewStyle>;
  children: (color: string) => ReactNode;
}) {
  const [state, setState] = useState<{ color: string; before: string | null; n: number }>({
    color,
    before: null,
    n: 0,
  });
  if (state.color !== color) setState({ color, before: state.color, n: state.n + 1 });
  const { n } = state;
  const done = useCallback(
    () => setState((now) => (now.n === n ? { ...now, before: null } : now)),
    [n],
  );
  return (
    <View style={style}>
      {children(state.color)}
      {state.before ? (
        <FadeOut key={n} onDone={done}>
          {children(state.before)}
        </FadeOut>
      ) : null}
    </View>
  );
}

function FadeOut({ onDone, children }: { onDone: () => void; children: ReactNode }) {
  const opacity = useSharedValue(1);
  useEffect(() => {
    opacity.value = withTiming(0, timing, (finished) => {
      'worklet';
      if (finished) scheduleOnRN(onDone);
    });
  }, [opacity, onDone]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return (
    <Animated.View
      pointerEvents="none"
      aria-hidden
      style={[StyleSheet.absoluteFill, styles.center, style]}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({ center: { alignItems: 'center', justifyContent: 'center' } });
