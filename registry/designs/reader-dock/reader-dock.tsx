/**
 * Reader Dock: the small dark tab capsule of a reading and listening app, after a podcast
 * client's clip. Three outline icons (share, book, settings) in a floating capsule; the active
 * tab sits in a lighter accent capsule. The capsule takes its colours from the page you are on,
 * and it has two more states, each a different shape of the same dark surface:
 *
 * - Compact. While something is playing and the page scrolls down, the capsule shrinks evenly
 *   from both sides to a round artwork and the accent capsule holding a pause (or play) button.
 *   Scrolling up brings the tabs back.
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
 * Made for three tabs.
 *
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import { useEffect, useState } from 'react';
import { type ImageSourcePropType, Platform, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedReaction,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { TabBarRoot, tabcnSpring, useTabBar, useTabBarMinimized } from 'react-native-tabcn';
import { scheduleOnRN } from 'react-native-worklets';
import { useThemeColors } from './reader-dock-color';
import { CompactControls } from './reader-dock-compact';
import {
  BAR_HEIGHT,
  BAR_WIDTH,
  CARD_HEIGHT,
  CARD_WIDTH,
  COMPACT_PILL_LEFT,
  COMPACT_WIDTH,
  PILL_WIDTH,
  RADIUS,
  tabCenter,
} from './reader-dock-geometry';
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

/** What is playing. The app supplies all of it. */
export interface ReaderDockNowPlaying {
  /** Identifies the item. */
  id: string;
  title: string;
  artwork: ImageSourcePropType;
  /** Shows the pause glyph while true, the play glyph while false. */
  playing: boolean;
}

export interface ReaderDockProps {
  /** Colours for the page on screen. Default `readerGreen`. */
  theme?: ReaderDockTheme;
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
}

/** Slightly underdamped: about a point of overshoot on the card's width, as measured. */
const GROW = { duration: 300, dampingRatio: 0.82, reduceMotion: ReduceMotion.System };
const FOLD = {
  duration: 120,
  easing: Easing.out(Easing.cubic),
  reduceMotion: ReduceMotion.System,
};

export function ReaderDock({
  theme = readerGreen,
  nowPlaying,
  showNowPlaying = false,
  onTogglePlayback,
  onClose,
  fontFamily,
  haptics = true,
}: ReaderDockProps) {
  const { tabs, activeIndex, insets } = useTabBar();
  const minimized = useTabBarMinimized();
  const colors = useThemeColors(theme);

  const hasPlayer = nowPlaying != null;
  const rowOpen = hasPlayer && showNowPlaying;
  // The last item stays drawn while the card folds away after `nowPlaying` is cleared.
  const [last, setLast] = useState(nowPlaying);
  if (nowPlaying && nowPlaying !== last) setLast(nowPlaying);
  const item = nowPlaying ?? last;

  // 1 while something plays: the scroll only collapses a dock that has a player to show.
  const player = useSharedValue(hasPlayer ? 1 : 0);
  // The card's shape (0 bar, 1 card) and its row's content, which fades after it on the way out
  // and before it on the way in.
  const card = useSharedValue(rowOpen ? 1 : 0);
  const content = useSharedValue(rowOpen ? 1 : 0);
  useEffect(() => {
    player.value = hasPlayer ? 1 : 0;
  }, [hasPlayer, player]);
  useEffect(() => {
    if (rowOpen) {
      card.value = withSpring(1, GROW);
      content.value = withDelay(
        110,
        withTiming(1, { duration: 90, reduceMotion: ReduceMotion.System }),
        ReduceMotion.System,
      );
    } else {
      content.value = withTiming(0, { duration: 60, reduceMotion: ReduceMotion.System });
      card.value = withTiming(0, FOLD);
    }
  }, [rowOpen, card, content]);

  // 0 (full) to 1 (compact): the bar's minimize progress, held back while the card is open.
  const collapse = useDerivedValue(
    () => minimized.value * player.value * Math.max(0, 1 - card.value),
  );
  const [compact, setCompact] = useState(false);
  useAnimatedReaction(
    () => minimized.value * player.value * Math.max(0, 1 - card.value) > 0.5,
    (next, previous) => {
      if (next !== previous) scheduleOnRN(setCompact, next);
    },
  );

  // The accent capsule's centre: it glides to the active tab on tabcnSpring.
  const center = useSharedValue(tabCenter(activeIndex, tabs.length));
  useEffect(() => {
    center.value = withSpring(tabCenter(activeIndex, tabs.length), tabcnSpring);
  }, [activeIndex, tabs.length, center]);
  const pillLeft = useDerivedValue(() => {
    const rest = center.value - PILL_WIDTH / 2;
    return rest + collapse.value * (COMPACT_PILL_LEFT - rest);
  });

  const body = useAnimatedStyle(() => {
    const narrow = BAR_WIDTH - collapse.value * (BAR_WIDTH - COMPACT_WIDTH);
    const width = narrow + card.value * (CARD_WIDTH - narrow);
    return {
      width,
      height: BAR_HEIGHT + card.value * (CARD_HEIGHT - BAR_HEIGHT),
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
        <ActivePill left={pillLeft} color={colors.pill} />
        <ReaderTabs theme={theme} collapse={collapse} compact={compact} haptics={haptics} />
        {item ? (
          <>
            <CompactControls
              artwork={item.artwork}
              title={item.title}
              playing={item.playing}
              color={theme.active}
              left={pillLeft}
              collapse={collapse}
              compact={compact && hasPlayer}
              onToggle={onTogglePlayback}
              haptics={haptics}
            />
            <NowPlayingRow
              item={item}
              theme={theme}
              content={content}
              shown={rowOpen}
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
