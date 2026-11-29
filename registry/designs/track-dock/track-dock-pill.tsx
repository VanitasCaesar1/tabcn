/**
 * Track Dock's now-playing pill: the artwork, the title over the artist, and play and next.
 * Swipe it sideways to change track: the title and artist slide with the finger, clipped
 * between the artwork and the buttons, and the neighbouring track's text comes in from the side;
 * the pill swells a little under the finger and settles when it lets go. A swipe that goes far
 * enough or fast enough calls `onNext` or `onPrevious`; the app then passes the new tracks in,
 * and the rest of the slide finishes on its own. Otherwise it springs back.
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import * as Haptics from 'expo-haptics';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { type AccessibilityActionEvent, I18nManager, Image, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { PressableScale, tabcnSpring } from 'react-native-tabcn';
import type { TrackDockColors, TrackDockTrack } from './track-dock';
import { Glass, type Surface } from './track-dock-glass';
import { NextIcon, PauseIcon, PlayIcon } from './track-dock-icons';
import { Lit, Page } from './track-dock-text';

export interface PillProps {
  track: TrackDockTrack;
  previous?: TrackDockTrack;
  next?: TrackDockTrack;
  playing: boolean;
  width: number;
  surface: Surface;
  tint: 'light' | 'dark';
  colors: TrackDockColors;
  intensity: number;
  haptics: boolean;
  onPlayPause?: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  onTitlePress?: () => void;
  onArtistPress?: () => void;
}

// Measured on the JoiTunes clip, an iPhone screen 402 pt wide shown at 2.8 px per pt.
export const PILL_HEIGHT = 62;
const ART = 47;
const ART_START = 22.5;
const ART_RADIUS = 10;
/** The text window: 7 pt after the artwork, and 114.6 pt before the pill's end. */
const TEXT_START = ART_START + ART + 7;
const TEXT_END = 114.6;
/** A page of text is the window's width plus this: the gap between one title and the next. */
const PAGE_GAP = 11;
/** Glyph centres, measured from the pill's end. */
const PLAY_FROM_END = 79.8;
const NEXT_FROM_END = 36.4;
/** Each button's touch width, centred on its glyph. */
const BUTTON = 42;
const PLAY_SIZE = 22;
const NEXT_SIZE = 20;
/** The pill swells to this scale under the finger. */
const GIVE = 0.045;
/** A drag past this share of a page commits; so does a flick faster than FLICK points a second. */
const COMMIT_SHARE = 0.3;
const FLICK = 600;
const FLICK_MIN_TRAVEL = 16;
/**
 * How long a change waits for the app to pass the new track before the slide springs back. A
 * player can take a few hundred milliseconds to report it, so this is generous.
 */
const REJECT_MS = 1200;

/** The swell: 110 ms, fast at first, as the clip's. */
const GROW = { duration: 110 };
/**
 * The release: a slightly underdamped spring (damping ratio 0.7, about 8 Hz), which carries the
 * pill 0.5% under its resting size 0.12 s after the finger lifts and settles by 0.28 s.
 */
const RELEASE = { stiffness: 1300, damping: 50, mass: 1 };

/** A drag past the edge with nothing to go to: a third of the way, easing to a stop. */
function rubber(t: number, page: number) {
  'worklet';
  const sign = t < 0 ? -1 : 1;
  return sign * (1 - 1 / ((Math.abs(t) * 0.55) / page + 1)) * page;
}

export function NowPlayingPill(props: PillProps) {
  const { track, previous, next, playing, width, colors, haptics } = props;
  const rtl = Boolean(I18nManager.isRTL);
  const sign = rtl ? -1 : 1;
  const reduce = useReducedMotion();
  const clip = Math.max(0, width - TEXT_START - TEXT_END);
  const page = clip + PAGE_GAP;
  // How far the pages are from rest, in the swipe's own direction: negative is toward the next
  // track (leftward in a left-to-right layout, rightward in a right-to-left one).
  const offset = useSharedValue(0);
  const origin = useSharedValue(0);
  const press = useSharedValue(0);
  // 1 while a finger is on the pill, and while a commit waits for the app's new track.
  const dragging = useSharedValue(0);
  const waiting = useSharedValue(0);
  const canNext = next !== undefined && props.onNext !== undefined;
  const canPrevious = previous !== undefined && props.onPrevious !== undefined;

  // What the gesture and the effects call back into, kept current without rebuilding the gesture.
  const latest = useRef(props);
  latest.current = props;
  const reduceRef = useRef(reduce);
  reduceRef.current = reduce;
  const pageRef = useRef(page);
  pageRef.current = page;
  const reject = useRef<ReturnType<typeof setTimeout> | null>(null);
  // A commit waits for the app: until its new track arrives (or the wait runs out), another
  // swipe, the next button and the screen reader's actions ask for nothing more.
  const pending = useRef(false);
  const clearReject = useRef(() => {
    if (reject.current !== null) clearTimeout(reject.current);
    reject.current = null;
    pending.current = false;
    waiting.value = 0;
  }).current;
  useEffect(() => clearReject, [clearReject]);

  // One object for the pill's life, so the gesture's callbacks never go stale.
  const actions = useRef({
    go: (direction: 1 | -1) => {
      if (pending.current) return false;
      const { onNext, onPrevious } = latest.current;
      const handler = direction === 1 ? onNext : onPrevious;
      if (!handler) return false;
      handler();
      clearReject();
      pending.current = true;
      waiting.value = 1;
      // If the app doesn't pass the new track in, the slide goes back to where it was (unless a
      // finger holds the pill: the drag owns it then).
      reject.current = setTimeout(() => {
        reject.current = null;
        pending.current = false;
        waiting.value = 0;
        if (dragging.value === 0) offset.value = withSpring(0, tabcnSpring);
      }, REJECT_MS);
      return true;
    },
    commit: (direction: 1 | -1) => {
      if (pending.current) {
        if (dragging.value === 0) offset.value = withSpring(0, tabcnSpring);
        return;
      }
      if (latest.current.haptics) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      // The swipe finishes now, whatever the player's latency: the neighbouring page slides
      // into place, and the new track's props swap it in where it already is. With reduce
      // motion nothing slides: the new track simply replaces the old one when it comes.
      offset.value = reduceRef.current ? 0 : withSpring(-direction * pageRef.current, tabcnSpring);
      actions.go(direction);
    },
  }).current;
  const { go, commit } = actions;

  // A new track slides in from the side it was next to; any other change is a plain swap.
  const shown = useRef({ track, previous, next });
  useLayoutEffect(() => {
    const was = shown.current;
    shown.current = { track, previous, next };
    if (was.track.id === track.id) return;
    clearReject();
    // A finger on the pill owns the offset: the next drag frame starts from the new track.
    if (dragging.value === 1) {
      offset.value = 0;
      origin.value = 0;
      return;
    }
    const direction = was.next?.id === track.id ? 1 : was.previous?.id === track.id ? -1 : 0;
    if (direction === 0 || reduce) {
      offset.value = 0;
      return;
    }
    // The new page takes the place the neighbouring one was in, then the slide finishes.
    offset.value = offset.value + direction * page;
    offset.value = withSpring(0, tabcnSpring);
  }, [track, previous, next, page, reduce, offset, origin, dragging, clearReject]);

  const gesture = useMemo(
    () =>
      Gesture.Pan()
        .activeOffsetX([-10, 10])
        .failOffsetY([-14, 14])
        .withTestId('track-dock-swipe')
        .onStart(() => {
          'worklet';
          dragging.value = 1;
          origin.value = offset.value;
          // The swell is motion too: with reduce motion the pill keeps its size.
          if (!reduce) press.value = withTiming(1, GROW);
        })
        .onUpdate((e) => {
          'worklet';
          // The finger moves the text 1:1; with reduced motion it moves nothing, and the swipe
          // still counts when it ends.
          if (reduce) return;
          const t = origin.value + e.translationX * sign;
          const blocked = (t < 0 && !canNext) || (t > 0 && !canPrevious);
          offset.value = blocked ? rubber(t, page) : Math.max(-page, Math.min(page, t));
        })
        .onEnd((e, success) => {
          'worklet';
          dragging.value = 0;
          const t = e.translationX * sign;
          const v = e.velocityX * sign;
          const direction = t < 0 ? 1 : -1;
          const allowed = direction === 1 ? canNext : canPrevious;
          const far = Math.abs(t) > page * COMMIT_SHARE;
          const flick = Math.abs(v) > FLICK && Math.abs(t) > FLICK_MIN_TRAVEL && v < 0 === t < 0;
          // A touch the system took away (an alert, a system gesture) never changes the track,
          // and neither does a swipe while a change already waits for the app.
          if (success && allowed && waiting.value === 0 && (far || flick)) {
            runOnJS(commit)(direction);
          } else {
            offset.value = withSpring(0, { ...tabcnSpring, velocity: v });
          }
        })
        .onFinalize(() => {
          'worklet';
          dragging.value = 0;
          press.value = withSpring(0, RELEASE);
        }),
    [canNext, canPrevious, page, sign, reduce, offset, origin, press, dragging, waiting, commit],
  );

  const swell = useAnimatedStyle(() => ({ transform: [{ scale: 1 + GIVE * press.value }] }));

  // The screen reader's way to swipe: the artwork is one adjustable element that reads the
  // track ("title, artist"); swiping up or down on it (VoiceOver), or its actions (TalkBack),
  // change the track. It is the only place these live, so nothing offers them twice.
  const swipeActions = [
    ...(canNext ? [{ name: 'increment' }, { name: 'next', label: 'Next track' }] : []),
    ...(canPrevious ? [{ name: 'decrement' }, { name: 'previous', label: 'Previous track' }] : []),
  ];
  const onAction = (e: AccessibilityActionEvent) => {
    const name = e.nativeEvent.actionName;
    if (name === 'next' || name === 'increment') go(1);
    if (name === 'previous' || name === 'decrement') go(-1);
  };

  return (
    <Animated.View
      accessibilityRole="toolbar"
      accessibilityLabel="Now playing"
      style={[
        { width, height: PILL_HEIGHT },
        styles.pill,
        { boxShadow: `0 4px 18px ${colors.shadow}` },
        swell,
      ]}
    >
      <Glass
        surface={props.surface}
        tint={props.tint}
        colors={colors}
        intensity={props.intensity}
      />
      <GestureDetector gesture={gesture}>
        <View collapsable={false} style={StyleSheet.absoluteFill}>
          <View
            accessible
            accessibilityRole="adjustable"
            accessibilityLabel={`${track.title}, ${track.artist}`}
            accessibilityActions={swipeActions}
            onAccessibilityAction={onAction}
            style={styles.artwork}
          >
            <Image
              source={track.artwork}
              fadeDuration={0}
              accessibilityIgnoresInvertColors
              style={styles.image}
            />
          </View>
          <View pointerEvents="box-none" style={styles.window}>
            {[
              { item: previous, slot: -1 },
              { item: track, slot: 0 },
              { item: next, slot: 1 },
            ].map(({ item, slot }) =>
              item ? (
                <Page
                  key={item.id}
                  item={item}
                  slot={slot}
                  clip={clip}
                  page={page}
                  sign={sign}
                  offset={offset}
                  colors={colors}
                  onTitlePress={props.onTitlePress}
                  onArtistPress={props.onArtistPress}
                />
              ) : null,
            )}
          </View>
          <PressableScale
            accessibilityLabel={playing ? 'Pause' : 'Play'}
            scale={0.86}
            onPress={() => {
              if (haptics) Haptics.selectionAsync();
              props.onPlayPause?.();
            }}
            style={[styles.button, { end: PLAY_FROM_END - BUTTON / 2 }]}
          >
            <Lit press={press} color={track.accent} lift={colors.lift}>
              {(color) =>
                playing ? (
                  <PauseIcon color={color} size={PLAY_SIZE} />
                ) : (
                  <PlayIcon color={color} size={PLAY_SIZE} />
                )
              }
            </Lit>
          </PressableScale>
          <PressableScale
            accessibilityLabel="Next track"
            accessibilityState={{ disabled: !canNext }}
            disabled={!canNext}
            scale={0.86}
            onPress={() => {
              if (haptics) Haptics.selectionAsync();
              go(1);
            }}
            style={[styles.button, styles.nextButton, !canNext && styles.disabled]}
          >
            <Lit press={press} color={track.accent} lift={colors.lift}>
              {(color) => (
                // "Next" points along the reading direction: it mirrors right to left.
                <View style={I18nManager.isRTL ? styles.mirrored : null}>
                  <NextIcon color={color} size={NEXT_SIZE} />
                </View>
              )}
            </Lit>
          </PressableScale>
        </View>
      </GestureDetector>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  mirrored: { transform: [{ scaleX: -1 }] },
  pill: { borderRadius: PILL_HEIGHT / 2, borderCurve: 'continuous' },
  artwork: {
    position: 'absolute',
    start: ART_START,
    top: (PILL_HEIGHT - ART) / 2,
    width: ART,
    height: ART,
    borderRadius: ART_RADIUS,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },
  image: { width: '100%', height: '100%' },
  // The window the text slides in, clipped hard at both ends.
  window: {
    position: 'absolute',
    start: TEXT_START,
    end: TEXT_END,
    top: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  button: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: BUTTON,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButton: { end: NEXT_FROM_END - BUTTON / 2 },
  disabled: { opacity: 0.35 },
});
