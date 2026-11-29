/**
 * Reader Dock's demo: a listening app's show-notes page. A small player row sits above long
 * notes in a pager of three episodes, each with its own colours; swiping changes the page and the
 * dock's theme together. Episode one is playing. On the other two the dock grows into a card with
 * a now-playing row for it (its pause button toggles playback, its cross closes the player).
 * The shows and people are made up; the artwork is the app's own abstract covers.
 */
import {
  ReaderDock,
  type ReaderDockNowPlaying,
  type ReaderDockTheme,
} from '@registry/reader-dock/reader-dock';
import { useBottomTabBarHeight } from 'expo-router/js-tabs';
import { useIsFocused } from 'expo-router/react-navigation';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useSyncExternalStore } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, {
  makeMutable,
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import Svg, { Path, Text as SvgText } from 'react-native-svg';
import { useMinimizeOnScroll, useRestoreTabBar } from 'react-native-tabcn';
import { scheduleOnRN } from 'react-native-worklets';

import { useSceneTop } from '@/scenes/kit';

interface Episode {
  id: string;
  title: string;
  heading: string;
  artwork: number;
  theme: ReaderDockTheme;
  /** The page's colours: background, the player's button and the links. */
  page: { bg: string; accent: string; link: string };
  notes: string[];
  links: [string, string][];
}

const EPISODES: Episode[] = [
  {
    id: 'slow-tide',
    title: 'Can the harbour afford to put its lights out?',
    heading: 'The harbour that stopped sleeping',
    artwork: require('../assets/covers/slow-tide.jpg'),
    theme: { bar: '#0e1400', pill: '#3f5206', active: '#f2ffb9', idle: '#e2e8d3' },
    page: { bg: '#f3f2e5', accent: '#e3f5a0', link: '#4a5d0b' },
    notes: [
      'Marit Olsen is the harbour master behind some of the quietest ferry crossings on the coast, from the morning boats to the last night run. Now she is back, with a new plan called Lanterns.',
      'He built the first season on a single idea: a port is a clock that everyone sets their day by. In this episode we ask what happens when the clock is rewound, and why the people who keep it say they have never worked harder.',
      'We talk about tides, timetables and the long argument over whether the lights should stay on all night. Marit explains the three rules she gives every new deckhand, and the one she wishes she had never written down.',
      'Along the way: a story about a ferry that arrived twenty minutes early and what it did to a village, why salt air eats brass faster than steel, and the best way to learn a coastline you have never seen.',
      'Later, we get into the money. Keeping a harbour lit costs more than most towns admit, and the people paying are not always the people who sail. Marit has a spreadsheet for this, and she walks us through it line by line.',
      'We close with the question she asks every visitor: if the water went out tomorrow, what would you miss first? Her answer, and ours, are at the end of the episode.',
    ],
    links: [
      ['The quiet cost of keeping a port lit', 'The Ledger'],
      ['Why the last ferry always runs late', 'Coastline'],
      ['I spent a winter on a lighthouse. Here is what I learned', 'The Ledger'],
      ['The harbour master who keeps two clocks', 'Dispatch'],
    ],
  },
  {
    id: 'paper-planes',
    title: 'Why paper planes still teach us how to fly',
    heading: 'Folding a better wing',
    artwork: require('../assets/covers/paper-planes.jpg'),
    theme: { bar: '#12003c', pill: '#463a71', active: '#fcf0ff', idle: '#dfd0ff' },
    page: { bg: '#f4eef7', accent: '#e5dbfe', link: '#4a2a8c' },
    notes: [
      'Juniper Fields is the engineer behind some of the great paper aeroplanes, from the glider that crossed a gymnasium to the dart that won three national contests. Now she is back with a book called Folds.',
      'Her first chapter starts with a mistake: the crease that is a millimetre off. She shows how a tiny error in the wing becomes a big one in the air, and why the best folders keep a ruler in their pocket.',
      'We talk about lift, drag and the surprising role of the nose weight. Juniper explains why the plane everyone throws hardest is almost never the one that goes farthest.',
      'Plus: the trick for folding with cold hands, what a wind tunnel built from a cardboard box can teach you, and the one sheet of paper she says is better than all the others.',
      'Near the end we get to the part she nearly cut from the book: a chapter about the planes that never flew, and what a pile of failures taught her about patience.',
    ],
    links: [
      ['A short history of the dart', 'Paper Weekly'],
      ['The physics of a gymnasium glider', 'Field Notes'],
      ['Folds: the book, the plans and the errata', 'Juniper Fields'],
    ],
  },
  {
    id: 'night-bus',
    title: 'The night bus and the people who ride it',
    heading: 'Last stop, first light',
    artwork: require('../assets/covers/night-bus.jpg'),
    theme: { bar: '#2b0c06', pill: '#6b3a22', active: '#ffe6cf', idle: '#f2d6c2' },
    page: { bg: '#f7ede6', accent: '#fbd9bf', link: '#8a3d12' },
    notes: [
      'Idris Hale drives the last bus of the night, a route that crosses the city from the docks to the hills and back. He is also the writer of a small, beloved newsletter about the people who ride it.',
      'This week we ride the whole route with him, stop by stop: the nurse who sleeps from the third stop to the ninth, the baker who boards at four, and the man who has never once got off at the end.',
      'We ask why a bus at night feels so different from the same bus at noon, and what a driver learns about a city by looking at it in the mirror.',
      'There is also a story about a lost umbrella, a very long detour and the passenger who made it all worth it.',
    ],
    links: [
      ['Route 9, stop by stop', 'The Newsletter'],
      ['What the city sounds like at 3 a.m.', 'Dispatch'],
    ],
  },
];

// The demo's state, shared by the dock and the screen.

/** The pager's position in pages, written on the UI thread as it scrolls: the dock's colours follow it. */
const pagePosition = makeMutable(0);
const PAGE_THEMES = { themes: EPISODES.map((e) => e.theme), position: pagePosition };

interface State {
  /** The episode the page shows. */
  page: number;
  /** The episode that plays, or null once the player is closed. */
  playing: number | null;
  isPlaying: boolean;
  /** How far through the playing episode, 0 to 1 (a ten-minute episode, for the demo). */
  progress: number;
}

let state: State = { page: 0, playing: 0, isPlaying: true, progress: 0.04 };
const listeners = new Set<() => void>();
const set = (next: Partial<State>) => {
  state = { ...state, ...next };
  for (const listener of listeners) listener();
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const useDemoState = () => useSyncExternalStore(subscribe, () => state);

/** The dock: the theme follows the page, and the row shows while another episode plays. */
export function ReaderDockDemo() {
  const { page, playing, isPlaying, progress } = useDemoState();
  // A second of playback every second, while it plays.
  useEffect(() => {
    if (!isPlaying || playing == null) return;
    const tick = setInterval(() => set({ progress: Math.min(1, state.progress + 1 / 600) }), 1000);
    return () => clearInterval(tick);
  }, [isPlaying, playing]);
  const episode = EPISODES[page] as Episode;
  const current = playing == null ? undefined : (EPISODES[playing] as Episode);
  const nowPlaying: ReaderDockNowPlaying | undefined = current && {
    id: current.id,
    title: current.title,
    artwork: current.artwork,
    playing: isPlaying,
    progress,
  };
  return (
    <ReaderDock
      theme={episode.theme}
      pageThemes={PAGE_THEMES}
      nowPlaying={nowPlaying}
      showNowPlaying={playing != null && playing !== page}
      onTogglePlayback={() => set({ isPlaying: !state.isPlaying })}
      onClose={() => set({ playing: null, isPlaying: false })}
      fontFamily={FONT.regular}
    />
  );
}

/** The screen: three episode pages side by side. */
export function ReaderDockScreen() {
  const { width } = useWindowDimensions();
  const { page } = useDemoState();
  const restore = useRestoreTabBar();
  // Every page is light, so the clock and icons are always dark (the screen before may be dark).
  const focused = useIsFocused();
  const onPage = (next: number) => {
    if (next === state.page || next < 0 || next >= EPISODES.length) return;
    set({ page: next });
    // A new page starts at its own scroll position: bring the full bar back.
    restore();
  };
  const shown = useSharedValue(state.page);
  // The position goes to the dock every frame (its colours follow the finger); the page number,
  // which picks the icons' colours and the now-playing row, changes at the halfway point.
  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      const position = event.contentOffset.x / width;
      pagePosition.value = position;
      const next = Math.round(position);
      if (next !== shown.value) {
        shown.value = next;
        scheduleOnRN(onPage, next);
      }
    },
  });
  return (
    <Animated.ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      onScroll={onScroll}
      scrollEventThrottle={16}
      style={{ backgroundColor: (EPISODES[page] as Episode).page.bg }}
    >
      {focused ? <StatusBar style="dark" /> : null}
      {EPISODES.map((episode, index) => (
        <Page key={episode.id} episode={episode} index={index} width={width} />
      ))}
    </Animated.ScrollView>
  );
}

function Page({ episode, index, width }: { episode: Episode; index: number; width: number }) {
  const top = useSceneTop();
  const bar = useBottomTabBarHeight();
  const onScroll = useMinimizeOnScroll();
  const { playing, isPlaying } = useDemoState();
  const ink = '#1b1d12';
  const here = playing === index;
  return (
    <View style={{ width, backgroundColor: episode.page.bg }}>
      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingTop: top + 12, paddingBottom: bar + 24 }]}
      >
        <View style={styles.player}>
          <Text style={[styles.speed, { color: ink }]}>1.0x</Text>
          <Skip color={ink} back />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={here && isPlaying ? 'Pause episode' : 'Play episode'}
            onPress={() =>
              here
                ? set({ isPlaying: !isPlaying })
                : set({ playing: index, isPlaying: true, page: index })
            }
            style={[styles.play, { backgroundColor: episode.page.accent }]}
          >
            <Svg width={22} height={22} viewBox="0 0 22 22">
              {here && isPlaying ? (
                <Path
                  d="M6 4v14M16 4v14"
                  stroke={episode.theme.pill}
                  strokeWidth={3.6}
                  strokeLinecap="round"
                />
              ) : (
                <Path
                  d="M6.5 4.6v12.8c0 .8.9 1.3 1.6.9l10.2-6.4c.7-.4.7-1.4 0-1.8L8.1 3.7c-.7-.4-1.6.1-1.6.9Z"
                  fill={episode.theme.pill}
                />
              )}
            </Svg>
          </Pressable>
          <Skip color={ink} />
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path
              d="M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM12 9v4l2.5 1.5M10 2.5h4M17.8 6l1.4-1.4"
              stroke={ink}
              strokeWidth={1.7}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </View>
        <Text style={[styles.heading, { color: ink }]}>{episode.heading}</Text>
        {episode.notes.map((text) => (
          <Text key={text} style={[styles.body, { color: ink }]}>
            {text}
          </Text>
        ))}
        {episode.links.map(([title, source]) => (
          <Text key={title} style={[styles.bullet, { color: ink }]}>
            {'•  '}
            {title} | <Text style={[styles.link, { color: episode.page.link }]}>{source}</Text>
          </Text>
        ))}
        {episode.notes.slice(0, 3).map((text) => (
          <Text key={`more-${text}`} style={[styles.body, { color: ink }]}>
            {text}
          </Text>
        ))}
      </Animated.ScrollView>
    </View>
  );
}

const SKIP_SECONDS = '30';

/** A 30 second skip button: a circular arrow with 30 in it. */
function Skip({ color, back }: { color: string; back?: boolean }) {
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
      <Path
        d={back ? 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4' : 'M20 12a8 8 0 1 1-2.4-5.7M20 4v4h-4'}
        stroke={color}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <SvgText x={12} y={15.2} fontSize={7.5} fontWeight="700" fill={color} textAnchor="middle">
        {SKIP_SECONDS}
      </SvgText>
    </Svg>
  );
}

/** The clip's page is set in Outfit (loaded in the app's root layout). */
const FONT = {
  regular: 'Outfit_400Regular',
  medium: 'Outfit_500Medium',
  semibold: 'Outfit_600SemiBold',
  bold: 'Outfit_700Bold',
} as const;

const styles = StyleSheet.create({
  content: { paddingHorizontal: 22 },
  player: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    marginBottom: 30,
  },
  speed: { fontSize: 17, fontFamily: FONT.medium, width: 44 },
  play: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  heading: { fontSize: 24, lineHeight: 30, fontFamily: FONT.semibold, marginBottom: 16 },
  body: { fontSize: 18, lineHeight: 26, fontFamily: FONT.regular, marginBottom: 18 },
  bullet: {
    fontSize: 18,
    lineHeight: 26,
    fontFamily: FONT.regular,
    marginBottom: 14,
    paddingLeft: 4,
  },
  link: { fontFamily: FONT.semibold, textDecorationLine: 'underline' },
});
