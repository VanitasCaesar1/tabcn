/**
 * Track Dock: a tab bar with its own now-playing pill, after the JoiTunes music app. A round
 * glass back button sits at the start of the top row and a glass capsule of icon tabs at the
 * end; the active tab sits in a dark inner capsule. Under them, full width, a glass pill holds
 * the playing track: artwork, title over artist, play and next. The back chevron, the active
 * tab's icon, the title and the buttons take the track's accent colour.
 *
 * Swipe the pill sideways to change track. The title and artist slide with the finger, clipped
 * between the artwork and the buttons, and the next track's text comes in from the side. A swipe
 * toward the start of the layout (left, or right in a right-to-left layout) asks for the next
 * track and one toward the end for the previous. Let go past a third of a page, or flick, and it
 * calls `onNext` or `onPrevious`; the app passes the new `track`, `previous` and `next` in, and
 * the slide finishes by itself. Let go short of that and it springs back. Without a `previous`
 * (or `next`) the pill resists at that edge. Tapping next, or a screen reader's "Next track"
 * and "Previous track" actions, make the same change without a swipe. Made for two to four tabs.
 *
 * The app owns the queue and the colours: React Native can't read a colour out of an image
 * without a native module, so each track brings its own `accent`. The component keeps no queue.
 *
 * ```tsx
 * <Tabs
 *   tabBar={tabBar(
 *     <TrackDock
 *       track={queue[i]}
 *       previous={queue[i - 1]}
 *       next={queue[i + 1]}
 *       playing={playing}
 *       onPlayPause={() => setPlaying(!playing)}
 *       onNext={() => setI(i + 1)}
 *       onPrevious={() => setI(i - 1)}
 *       onBack={router.back}
 *     />,
 *   )}
 * />
 * ```
 *
 * Without `track` there is no pill; without `onBack` no back button. The glass is Liquid Glass
 * on iOS 26 and later, a frosted blur on older iOS and the web, and a denser fill on Android
 * (it can't blur what is behind a tab bar). It follows the system's light or dark appearance
 * unless `tint` is set.
 *
 * Motion (crisp): under the finger the pill swells to 104.5% in 110 ms and the text follows the
 * finger 1:1; on release the pill springs back (slightly underdamped, about 0.28 s) and the text
 * finishes on tabcnSpring. The artwork, the accent colours and the glyphs change at the moment
 * the track does, with no fade. A haptic ticks when a swipe commits. With "reduce motion" on,
 * nothing slides or swells: the swipe still counts, and the new track appears at once.
 *
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import { useMemo } from 'react';
import {
  type ImageSourcePropType,
  Platform,
  StyleSheet,
  useColorScheme,
  useWindowDimensions,
  View,
} from 'react-native';
import { TabBarRoot, useTabBar } from 'react-native-tabcn';
import { resolveSurface, type TrackDockMaterial } from './track-dock-glass';
import { NowPlayingPill, PILL_HEIGHT } from './track-dock-pill';
import { BackButton, ROW_HEIGHT, TabCapsule } from './track-dock-tabs';

export type { TrackDockMaterial } from './track-dock-glass';

/** A track in the queue. The app supplies all of it, including the accent. */
export interface TrackDockTrack {
  /** Identifies the track. Unique among the current, previous and next track. */
  id: string;
  artwork: ImageSourcePropType;
  title: string;
  artist: string;
  /** The title, the play and next glyphs, the back chevron and the active tab's icon. */
  accent: string;
}

const darkColors = {
  /** Laid over the blur (older iOS, the web): how much the glass lifts what is behind it. */
  glass: 'rgba(255, 255, 255, 0.10)',
  /** The whole surface where nothing can be blurred (Android). */
  fill: 'rgba(50, 56, 60, 0.94)',
  /** A hairline around each shape, and the brighter line along its top (blur and fill only). */
  edge: 'rgba(255, 255, 255, 0.12)',
  rim: 'rgba(255, 255, 255, 0.22)',
  shadow: 'rgba(0, 0, 0, 0.32)',
  /** The dark inner capsule behind the active tab. */
  circle: 'rgba(6, 8, 10, 0.74)',
  /** Idle tab icons. */
  foreground: 'rgba(255, 255, 255, 0.34)',
  /** The artist. */
  muted: 'rgba(236, 238, 240, 0.62)',
  /** What the glyphs lighten toward while the pill is held. */
  lift: '#ffffff',
  /** The back chevron and the active tab's icon when there is no track. */
  accent: '#f7b4a4',
};

const lightColors: TrackDockColors = {
  glass: 'rgba(255, 255, 255, 0.55)',
  fill: 'rgba(246, 246, 248, 0.96)',
  edge: 'rgba(0, 0, 0, 0.06)',
  rim: 'rgba(255, 255, 255, 0.95)',
  shadow: 'rgba(0, 0, 0, 0.14)',
  circle: 'rgba(0, 0, 0, 0.08)',
  foreground: 'rgba(0, 0, 0, 0.36)',
  muted: 'rgba(60, 60, 67, 0.68)',
  lift: '#ffffff',
  accent: '#d9604a',
};

export type TrackDockColors = typeof darkColors;

export interface TrackDockProps {
  /** The playing track. Without it the bar is just the back button and the tabs. */
  track?: TrackDockTrack;
  /** The track a swipe toward the end brings; without it the pill resists that way. */
  previous?: TrackDockTrack;
  /** The track a swipe toward the start brings; without it the pill resists that way. */
  next?: TrackDockTrack;
  /** Shows the pause glyph instead of play. Default false. */
  playing?: boolean;
  /** Runs when the play or pause button is pressed: start or stop the sound. */
  onPlayPause?: () => void;
  /** A swipe, the next button or the screen reader's "Next track" asks for the next track. */
  onNext?: () => void;
  /** A swipe or the screen reader's "Previous track" asks for the previous track. */
  onPrevious?: () => void;
  /** The title is a button when this is set. */
  onTitlePress?: () => void;
  /** The artist is a button when this is set. */
  onArtistPress?: () => void;
  /** Shows the round back button when set. */
  onBack?: () => void;
  /** Screen-reader label for the back button. Default "Back". */
  backLabel?: string;
  /** `light` or `dark` glass. Default: the system's appearance. */
  tint?: 'light' | 'dark';
  colors?: Partial<TrackDockColors>;
  /** Default `auto`: Liquid Glass where available, blur on older iOS and the web, fill on Android. */
  material?: TrackDockMaterial;
  /** Blur strength (older iOS and the web). Default 40. */
  intensity?: number;
  /** A tick when a swipe commits, and a selection tick on tabs and buttons. Default true. */
  haptics?: boolean;
}

export function TrackDock({
  track,
  previous,
  next,
  playing = false,
  onPlayPause,
  onNext,
  onPrevious,
  onTitlePress,
  onArtistPress,
  onBack,
  backLabel = 'Back',
  tint: tintProp,
  colors: custom,
  material = 'auto',
  intensity = 40,
  haptics = true,
}: TrackDockProps) {
  const system = useColorScheme();
  const tint = tintProp ?? (system === 'light' ? 'light' : 'dark');
  const colors = { ...(tint === 'dark' ? darkColors : lightColors), ...custom };
  const surface = resolveSurface(material);
  const look = { surface, tint, colors, intensity } as const;
  const { insets } = useTabBar();
  const window = useWindowDimensions();
  const width = Math.max(PILL_HEIGHT * 2, window.width - insets.left - insets.right - SIDE * 2);
  // The bar sits 23.7 pt above the screen's edge, inside a home indicator's inset; where there
  // is no inset (Android's navigation bar) it keeps clear of the system area.
  const bottom = Math.max(
    BOTTOM,
    Platform.OS === 'ios' ? insets.bottom - INSIDE_HOME_INDICATOR : insets.bottom + 8,
  );
  // An accent is the app's choice for a dark dock (the clip's). On the light dock a light accent
  // fades out, so each track's accent is darkened there, keeping its hue, until it reads.
  const shown = useMemo(() => forTint(track, tint), [track, tint]);
  const shownPrevious = useMemo(() => forTint(previous, tint), [previous, tint]);
  const shownNext = useMemo(() => forTint(next, tint), [next, tint]);
  const accent = shown?.accent ?? colors.accent;

  return (
    // The offset is from the safe area, so subtract the inset to measure from the screen edge.
    <TabBarRoot placement="floating" offset={bottom - insets.bottom}>
      <View pointerEvents="box-none" style={[styles.column, { width }]}>
        <View pointerEvents="box-none" style={styles.row}>
          {onBack ? (
            <BackButton
              look={look}
              accent={accent}
              label={backLabel}
              onPress={onBack}
              haptics={haptics}
            />
          ) : (
            <View />
          )}
          <TabCapsule
            look={look}
            accent={accent}
            haptics={haptics}
            room={onBack ? width - ROW_HEIGHT - GAP : width}
          />
        </View>
        {shown ? (
          <NowPlayingPill
            track={shown}
            previous={shownPrevious}
            next={shownNext}
            playing={playing}
            width={width}
            {...look}
            haptics={haptics}
            onPlayPause={onPlayPause}
            onNext={onNext}
            onPrevious={onPrevious}
            onTitlePress={onTitlePress}
            onArtistPress={onArtistPress}
          />
        ) : null}
      </View>
    </TabBarRoot>
  );
}

// Measured on the JoiTunes clip (an iPhone 17 Pro screen, 402 pt wide, at 2.8 px per pt).
/** The pill's gap to the screen's sides. */
const SIDE = 22;
/** Between the top row and the pill. */
const GAP = 14;
const BOTTOM = 23.7;
const INSIDE_HOME_INDICATOR = 10.3;

const styles = StyleSheet.create({
  column: { gap: GAP },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});

/** `track` as drawn on a dock of `tint`: on a light dock, its accent darkened to read there. */
function forTint(track: TrackDockTrack | undefined, tint: 'light' | 'dark') {
  if (!track || tint === 'dark') return track;
  const accent = darkenForLight(track.accent);
  return accent === track.accent ? track : { ...track, accent };
}

/**
 * A colour, its lightness lowered (hue and saturation kept) until it has at least 3:1 contrast
 * against the light dock at its darkest: WCAG's minimum for large text and glyphs. Colours it
 * cannot parse (names, rgb()) come back unchanged.
 */
function darkenForLight(color: string) {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim());
  if (!m) return color;
  const hex = m[1] as string;
  const full = hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex;
  const [r, g, b] = [0, 2, 4].map((i) => Number.parseInt(full.slice(i, i + 2), 16) / 255) as [
    number,
    number,
    number,
  ];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  const d = max - min;
  if (d > 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  let l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  // The light dock's relative luminance where it is darkest: its tinted glass over black artwork
  // measures about #b9b9b9. Over a light page it is lighter, and the colour reads better still.
  const DOCK = 0.48;
  for (let i = 0; i < 50; i++) {
    const rgb = hslToRgb(h, s, l);
    if ((DOCK + 0.05) / (luminance(rgb) + 0.05) >= 3) return i === 0 ? color : toHex(rgb);
    l = Math.max(0, l - 0.02);
  }
  return toHex(hslToRgb(h, s, 0));
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x];
  return [r + m, g + m, b + m];
}

function luminance([r, g, b]: [number, number, number]) {
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function toHex(rgb: [number, number, number]) {
  return `#${rgb
    .map((v) =>
      Math.round(Math.min(1, Math.max(0, v)) * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}
