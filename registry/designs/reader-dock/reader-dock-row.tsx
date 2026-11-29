/**
 * Reader Dock's now-playing row, the top of the card: round artwork, the title (its end fades
 * into the bar), pause or play, a close cross and a hairline under them. Its content fades in
 * after the card has mostly grown, and out first when it folds.
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import * as Haptics from 'expo-haptics';
import type { ReactNode } from 'react';
import { useId } from 'react';
import { I18nManager, StyleSheet, Text, View } from 'react-native';
import Animated, {
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  type WithSpringConfig,
  withSpring,
} from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { PressableScale } from 'react-native-tabcn';
import type { ReaderDockNowPlaying, ReaderDockTheme } from './reader-dock';
import { ColorFade } from './reader-dock-color';
import { RingedArtwork } from './reader-dock-compact';
import {
  CARD_WIDTH,
  ROW_ARTWORK,
  ROW_ARTWORK_LEFT,
  ROW_CLOSE_CENTER_FROM_END,
  ROW_DIVIDER_INSET,
  ROW_FADE,
  ROW_HEIGHT,
  ROW_PLAY_CENTER_FROM_END,
  ROW_TITLE_LEFT,
  ROW_TITLE_RIGHT,
} from './reader-dock-geometry';
import { CloseGlyph, PauseGlyph, PlayGlyph } from './reader-dock-icons';
import { CORNER, PRESSED_LAYER } from './reader-dock-motion';

const HIT = 44;
const CENTER_Y = 28;

export function NowPlayingRow({
  item,
  theme,
  content,
  shown,
  motion,
  onToggle,
  onClose,
  fontFamily,
  haptics,
}: {
  item: ReaderDockNowPlaying;
  theme: ReaderDockTheme;
  /** 0 to 1: how much of the row's content shows. */
  content: SharedValue<number>;
  /** False once the row is closed or folding away: it is not read and takes no touches. */
  shown: boolean;
  motion: { spatialFast: WithSpringConfig; effectsFast: WithSpringConfig };
  onToggle?: () => void;
  onClose?: () => void;
  fontFamily?: string;
  haptics: boolean;
}) {
  const fade = useAnimatedStyle(() => ({ opacity: content.value }));
  const hidden = shown
    ? ({} as const)
    : ({
        'aria-hidden': true,
        accessibilityElementsHidden: true,
        importantForAccessibility: 'no-hide-descendants',
      } as const);
  const tick = haptics ? () => Haptics.selectionAsync() : undefined;
  return (
    <Animated.View
      pointerEvents={shown ? 'box-none' : 'none'}
      {...hidden}
      style={[styles.row, fade]}
    >
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.artwork}
      >
        <RingedArtwork
          artwork={item.artwork}
          size={ROW_ARTWORK}
          progress={item.progress}
          indicator={theme.active}
          track={theme.pill}
        />
      </View>
      <View pointerEvents="none" style={styles.window}>
        <Text
          numberOfLines={1}
          ellipsizeMode="clip"
          maxFontSizeMultiplier={1.2}
          style={[styles.title, { fontFamily }]}
        >
          {item.title}
        </Text>
      </View>
      <ColorFade color={theme.bar} style={styles.mask}>
        {(color) => <Fader color={color} />}
      </ColorFade>
      <IconButton
        label={item.playing ? 'Pause' : 'Play'}
        onPress={onToggle}
        onPressIn={tick}
        layer={theme.active}
        motion={motion}
        left={CARD_WIDTH - ROW_PLAY_CENTER_FROM_END - HIT / 2}
      >
        <ColorFade color={theme.active}>
          {(color) => (item.playing ? <PauseGlyph color={color} /> : <PlayGlyph color={color} />)}
        </ColorFade>
      </IconButton>
      <IconButton
        label="Close player"
        onPress={onClose}
        onPressIn={tick}
        layer={theme.active}
        motion={motion}
        left={CARD_WIDTH - ROW_CLOSE_CENTER_FROM_END - HIT / 2}
      >
        <ColorFade color={theme.active}>{(color) => <CloseGlyph color={color} />}</ColorFade>
      </IconButton>
      <View pointerEvents="none" style={styles.divider} />
    </Animated.View>
  );
}

/**
 * An M3 icon button: a 40 pt round state layer that fades in and squares its corners to
 * `CornerSmall` while pressed. It doesn't shrink. The touch area is 44 pt.
 */
function IconButton({
  label,
  onPress,
  onPressIn,
  layer,
  motion,
  left,
  children,
}: {
  label: string;
  onPress?: () => void;
  onPressIn?: () => void;
  /** The state layer's colour (the glyph's). */
  layer: string;
  motion: { spatialFast: WithSpringConfig; effectsFast: WithSpringConfig };
  left: number;
  children: ReactNode;
}) {
  const shown = useSharedValue(0);
  const corner = useSharedValue(LAYER / 2);
  const press = (down: boolean) => {
    shown.value = withSpring(down ? 1 : 0, motion.effectsFast);
    corner.value = withSpring(down ? CORNER.small : LAYER / 2, motion.spatialFast);
  };
  const style = useAnimatedStyle(() => ({
    opacity: shown.value * PRESSED_LAYER,
    borderRadius: corner.value,
  }));
  return (
    <PressableScale
      scale={1}
      accessibilityLabel={label}
      onPress={onPress}
      onPressIn={() => {
        press(true);
        onPressIn?.();
      }}
      onPressOut={() => press(false)}
      style={[styles.button, { left }]}
    >
      <Animated.View
        pointerEvents="none"
        style={[styles.layer, { backgroundColor: layer }, style]}
      />
      {children}
    </PressableScale>
  );
}

/** The state layer's size: M3's icon button container. */
const LAYER = 40;

/** A gradient from clear to the bar's colour, laid over the title's last 25 pt. */
function Fader({ color }: { color: string }) {
  const id = `fade${useId().replace(/[^a-zA-Z0-9]/g, '')}${color.replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <Svg width={ROW_FADE} height={ROW_HEIGHT}>
      <Defs>
        {/* Right to left, React Native mirrors the mask's place (its `left` becomes `right`), so
            the fade runs the other way: clear toward the title, solid at its end. */}
        <LinearGradient
          id={id}
          x1={I18nManager.isRTL ? '1' : '0'}
          y1="0"
          x2={I18nManager.isRTL ? '0' : '1'}
          y2="0"
        >
          <Stop offset="0" stopColor={color} stopOpacity={0} />
          <Stop offset="1" stopColor={color} stopOpacity={1} />
        </LinearGradient>
      </Defs>
      <Rect width={ROW_FADE} height={ROW_HEIGHT} fill={`url(#${id})`} />
    </Svg>
  );
}

const styles = StyleSheet.create({
  layer: { position: 'absolute', width: LAYER, height: LAYER, borderCurve: 'continuous' },
  row: { position: 'absolute', top: 0, left: 0, width: CARD_WIDTH, height: ROW_HEIGHT + 1 },
  artwork: {
    position: 'absolute',
    left: ROW_ARTWORK_LEFT,
    top: CENTER_Y - ROW_ARTWORK / 2,
    width: ROW_ARTWORK,
    height: ROW_ARTWORK,
  },
  window: {
    position: 'absolute',
    left: ROW_TITLE_LEFT,
    width: ROW_TITLE_RIGHT - ROW_TITLE_LEFT,
    top: 0,
    height: CENTER_Y * 2,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  title: { fontSize: 13, lineHeight: 18, fontWeight: '400', color: '#ffffff' },
  mask: {
    position: 'absolute',
    left: ROW_TITLE_RIGHT - ROW_FADE,
    top: 0,
    width: ROW_FADE,
    height: ROW_HEIGHT,
    pointerEvents: 'none',
  },
  button: {
    position: 'absolute',
    top: CENTER_Y - HIT / 2,
    width: HIT,
    height: HIT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    position: 'absolute',
    left: ROW_DIVIDER_INSET,
    width: CARD_WIDTH - ROW_DIVIDER_INSET * 2,
    top: ROW_HEIGHT,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.13)',
  },
});
