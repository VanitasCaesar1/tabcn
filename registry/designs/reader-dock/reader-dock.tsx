/**
 * Reader Dock: the small dark tab capsule of a reading and listening app, after a podcast
 * client's clip. Three outline icons (share, book, settings) in a floating capsule; the active
 * tab sits in a lighter accent capsule. The capsule takes its colours from the page you are on,
 * and it has two more states, each a different shape of the same dark surface:
 *
 * - Compact. While something is playing and the page scrolls down, the capsule shrinks evenly
 *   from both sides to a round artwork and the accent capsule holding a pause (or play) button.
 *   Scrolling up brings the tabs back, and so does tapping the artwork (its screen reader
 *   label says so), as tapping a minimized bar does on iOS.
 * - Card. When the page shows a different episode than the one playing (`showNowPlaying`), the
 *   capsule grows up and out into a card with a now-playing row on top: artwork, the title with
 *   its end faded out, pause or play, close, and a hairline above the same tabs. Folding back is
 *   faster than growing.
 *
 * ```tsx
 * <Tabs
 *   tabBar={tabBar(
 *     <ReaderDock
 *       theme={episode.dark ? readerPurple : readerGreen}
 *       nowPlaying={playing ? { id, title, artwork, playing: isPlaying } : undefined}
 *       showNowPlaying={pageEpisode !== playing.id}
 *       onTogglePlayback={toggle}
 *       onClose={() => setPlaying(undefined)}
 *     />,
 *   )}
 * />
 * ```
 *
 * The screens that scroll call `useMinimizeOnScroll()` and pass its handler to an
 * `Animated.ScrollView` (the bar needs a `TabBarProvider`); the dock only collapses when there is
 * a `nowPlaying` item. The app owns playback: the dock plays nothing, it calls `onTogglePlayback`
 * and `onClose` and draws what `nowPlaying` says.
 *
 * `theme` is a prop: the bar and pill colours crossfade on the UI thread in 130 ms when it
 * changes (icons and glyphs crossfade too). `readerGreen` and `readerPurple` are the two themes
 * of the clip. The dock is dark on a light page in both.
 *
 * Motion (crisp): collapse and expand follow the bar's minimize progress (`tabcnTiming`, 200 ms,
 * no overshoot). The card grows in about 0.18 s with a point of overshoot and folds in 0.12 s,
 * its row's content fading first. With "reduce motion" on, the states change with no travel.
 * Made for three tabs, as measured; two to four fit (the bar's width follows the count).
 * Right to left, React Native mirrors every placement, so the dock mirrors with it.
 *
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import { useEffect, useState } from 'react';
import { type ImageSourcePropType, Platform, StyleSheet, View } from 'react-native';
import Animated, {
  ReduceMotion,
  type SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import { TabBarRoot, useTabBar, useTabBarMinimized } from 'react-native-tabcn';
import { scheduleOnRN } from 'react-native-worklets';
import { useThemeColors } from './reader-dock-color';
import { CompactControls } from './reader-dock-compact';
import {
  BAR_HEIGHT,
  barWidth,
  CARD_HEIGHT,
  CARD_WIDTH,
  COMPACT_PILL_LEFT,
  COMPACT_WIDTH,
  MAX_TABS,
  MIN_TABS,
  PILL_HEIGHT,
  pillLeftFor,
  RADIUS,
} from './reader-dock-geometry';
import { CORNER, MOTION, type ReaderDockMotion } from './reader-dock-motion';
import { NowPlayingRow } from './reader-dock-row';
import { ActivePill, ReaderTabs } from './reader-dock-tabs';

/** The dock's colours for one page. */
export interface ReaderDockTheme {
  /** The bar, the card and the compact pill's body. */
  bar: string;
  /** The capsule behind the active tab (and the pause button when compact). */
  pill: string;
  /** The active tab's icon, and the pause, play and close glyphs. */
  active: string;
  /** The other tabs' icons. */
  idle: string;
}

/** The green episode of the clip. */
export const readerGreen: ReaderDockTheme = {
  bar: '#0e1400',
  pill: '#3f5206',
  active: '#f2ffb9',
  idle: '#e2e8d3',
};

/** The purple episode of the clip. */
export const readerPurple: ReaderDockTheme = {
  bar: '#12003c',
  pill: '#463a71',
  active: '#fcf0ff',
  idle: '#dfd0ff',
};

/** A pager's pages' themes and where it is between them, for colours that follow a swipe. */
export interface ReaderDockPageThemes {
  /** Each page's theme, in page order. */
  themes: ReaderDockTheme[];
  /**
   * The pager's position in pages: 0 on the first, 1.5 halfway from the second to the third.
   * Write it from the pager's scroll handler (`contentOffset.x / width`) on the UI thread.
   */
  position: SharedValue<number>;
}

/** What is playing. The app supplies all of it. */
export interface ReaderDockNowPlaying {
  /** Identifies the item. */
  id: string;
  title: string;
  artwork: ImageSourcePropType;
  /** Shows the pause glyph while true, the play glyph while false. */
  playing: boolean;
  /**
   * How far through the item playback is, 0 to 1: drawn as an M3 circular progress ring around
   * the artwork, as in the clip. Leave out for the artwork alone.
   */
  progress?: number;
}

export interface ReaderDockProps {
  /** Colours for the page on screen. Default `readerGreen`. */
  theme?: ReaderDockTheme;
  /**
   * When the pages swipe sideways, their themes and the pager's position: the bar and the
   * accent capsule then blend between neighbouring pages' colours as the finger moves, as the
   * clip's do. `theme` still names the page on screen (the icons take its colours).
   */
  pageThemes?: ReaderDockPageThemes;
  /** What is playing. Without it the dock is only the tabs: it never collapses or grows. */
  nowPlaying?: ReaderDockNowPlaying;
  /**
   * Shows the now-playing row: true while the page is about something other than what plays.
   * Needs `nowPlaying`. Default false.
   */
  showNowPlaying?: boolean;
  /** Runs when a pause or play button is pressed: start or stop the sound. */
  onTogglePlayback?: () => void;
  /** Runs when the row's close button is pressed: clear `nowPlaying`. */
  onClose?: () => void;
  /** Font of the row's title. Default: the system font. */
  fontFamily?: string;
  /** A selection tick on presses. Default true. */
  haptics?: boolean;
  /**
   * Which Material 3 motion scheme the dock moves with. `'expressive'` (the M3 Expressive
   * default) overshoots visibly; `'standard'` barely overshoots, as the reference clip does.
   * Default `'expressive'`.
   */
  motion?: ReaderDockMotion;
}

export function ReaderDock({
  theme = readerGreen,
  pageThemes,
  nowPlaying,
  showNowPlaying = false,
  onTogglePlayback,
  onClose,
  fontFamily,
  haptics = true,
  motion = 'expressive',
}: ReaderDockProps) {
  const { tabs, activeIndex, insets } = useTabBar();
  const minimized = useTabBarMinimized();
  const colors = useThemeColors(theme, MOTION[motion].effectsDefault, pageThemes);

  const hasPlayer = nowPlaying != null;
  const rowOpen = hasPlayer && showNowPlaying;
  // The last item stays drawn while the card folds away after `nowPlaying` is cleared.
  const [last, setLast] = useState(nowPlaying);
  if (nowPlaying && nowPlaying !== last) setLast(nowPlaying);
  const item = nowPlaying ?? last;

  const m = MOTION[motion];
  // 1 while something plays: the scroll only collapses a dock that has a player to show.
  const player = useSharedValue(hasPlayer ? 1 : 0);
  const open = useSharedValue(rowOpen ? 1 : 0);
  // The card's shape (0 bar, 1 card) and its row's content, which fades in after the shape has
  // mostly grown and fades out before it folds.
  const card = useSharedValue(rowOpen ? 1 : 0);
  const content = useSharedValue(rowOpen ? 1 : 0);
  useEffect(() => {
    player.value = hasPlayer ? 1 : 0;
  }, [hasPlayer, player]);
  useEffect(() => {
    open.value = rowOpen ? 1 : 0;
    if (rowOpen) {
      card.value = withSpring(1, m.spatialFast);
      content.value = withDelay(110, withSpring(1, m.effectsFast), ReduceMotion.System);
    } else {
      // The row's content goes first (the effects spring is done in about 60 ms) while the card
      // starts folding at once, on the stiffer fold spring: the exit is quicker than the grow.
      content.value = withSpring(0, m.effectsFast);
      card.value = withSpring(0, m.spatialFold);
    }
  }, [rowOpen, open, card, content, m]);

  // 0 (full) to 1 (compact), on M3's fast spatial spring: compact while the bar is minimized,
  // something plays and the card is closed.
  const collapse = useSharedValue(0);
  const [compact, setCompact] = useState(false);
  useAnimatedReaction(
    () => minimized.value > 0.5 && player.value === 1 && open.value === 0,
    (next, previous) => {
      if (next === previous) return;
      collapse.value = withSpring(next ? 1 : 0, m.spatialFast);
      scheduleOnRN(setCompact, next);
    },
  );

  // The accent capsule's left edge: it glides to the active tab on the fast spatial spring.
  const rest = useSharedValue(pillLeftFor(activeIndex, tabs.length));
  useEffect(() => {
    rest.value = withSpring(pillLeftFor(activeIndex, tabs.length), m.spatialFast);
  }, [activeIndex, tabs.length, rest, m]);
  // An overshoot past compact would squeeze the bar narrower than its artwork and button, so the
  // shape stops at compact; the overshoot shows on the way back out, as a bulge.
  const shut = useDerivedValue(() => Math.min(1, collapse.value));
  const pillLeft = useDerivedValue(
    () => rest.value + shut.value * (COMPACT_PILL_LEFT - rest.value),
  );

  // The accent capsule's corners (M3 shape morph): round at rest, `CornerSmall` while pressed,
  // `CornerMedium` while it is the play button of a paused player.
  const pillPressed = useSharedValue(0);
  const paused = useSharedValue(0);
  useEffect(() => {
    paused.value = compact && item != null && !item.playing ? 1 : 0;
  }, [compact, item, paused]);
  const pillCorner = useSharedValue(PILL_HEIGHT / 2);
  useAnimatedReaction(
    () =>
      pillPressed.value === 1 ? CORNER.small : paused.value === 1 ? CORNER.medium : PILL_HEIGHT / 2,
    (next, previous) => {
      if (next !== previous) pillCorner.value = withSpring(next, m.spatialFast);
    },
  );

  const restWidth = barWidth(tabs.length);
  if (__DEV__ && (tabs.length < MIN_TABS || tabs.length > MAX_TABS)) {
    console.warn(`ReaderDock is drawn for ${MIN_TABS} to ${MAX_TABS} tabs; it has ${tabs.length}.`);
  }
  const body = useAnimatedStyle(() => {
    // The card may overshoot as it grows, but folding stops at the bar: it never gets shorter.
    const grown = Math.max(0, card.value);
    const narrow = restWidth - shut.value * (restWidth - COMPACT_WIDTH);
    const width = narrow + grown * (CARD_WIDTH - narrow);
    return {
      width,
      height: BAR_HEIGHT + grown * (CARD_HEIGHT - BAR_HEIGHT),
      left: (CARD_WIDTH - width) / 2,
      backgroundColor: colors.bar.value,
    };
  });

  // The bar's bottom edge is 22 pt above the screen's, inside a home indicator's inset; where
  // there is no inset (Android's navigation bar) it keeps clear of the system area.
  const bottom = Platform.OS === 'ios' ? BOTTOM : Math.max(BOTTOM, insets.bottom + 8);
  return (
    // The offset is from the safe area, so subtract the inset to measure from the screen edge.
    <TabBarRoot
      placement="floating"
      minimizeBehavior="onScrollDown"
      offset={bottom - insets.bottom}
    >
      <View pointerEvents="box-none" style={styles.stage}>
        <Animated.View pointerEvents="none" style={[styles.body, body]} />
        <ActivePill left={pillLeft} corner={pillCorner} color={colors.pill} />
        <ReaderTabs
          theme={theme}
          collapse={shut}
          compact={compact}
          pillPressed={pillPressed}
          motion={m}
          haptics={haptics}
        />
        {item ? (
          <>
            <CompactControls
              artwork={item.artwork}
              title={item.title}
              playing={item.playing}
              progress={item.progress}
              color={theme.active}
              track={theme.pill}
              left={pillLeft}
              collapse={shut}
              pressed={pillPressed}
              compact={compact && hasPlayer}
              onToggle={onTogglePlayback}
              haptics={haptics}
            />
            <NowPlayingRow
              item={item}
              theme={theme}
              content={content}
              shown={rowOpen}
              motion={m}
              onToggle={onTogglePlayback}
              onClose={onClose}
              fontFamily={fontFamily}
              haptics={haptics}
            />
          </>
        ) : null}
      </View>
    </TabBarRoot>
  );
}

/** The bar's bottom edge above the screen's edge, as measured. */
const BOTTOM = 22;

const styles = StyleSheet.create({
  stage: { width: CARD_WIDTH, height: CARD_HEIGHT },
  body: {
    position: 'absolute',
    bottom: 0,
    borderRadius: RADIUS,
    borderCurve: 'continuous',
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)',
  },
});
