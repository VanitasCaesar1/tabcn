import { useEffect, useId } from 'react';
import { type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  ReduceMotion,
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, G, Line, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import {
  accuracyRadius,
  beamPath,
  DOT,
  MAP,
  MAP_ANGLE,
  MAP_CENTER,
  MAP_HEIGHT,
  MAP_WIDTH,
  type MapLine,
} from '../core/map';
import type { LocationSharePalette } from '../core/theme';
import { morphSpring, usePalette } from './theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedG = Animated.createAnimatedComponent(G);
/** A bouncier spring for the dot's pop when found. */
const POP = { stiffness: 380, damping: 14, mass: 1, reduceMotion: ReduceMotion.System };

const BEAM = beamPath();

export interface LocatingMapProps {
  /**
   * What the dot shows: still finding you, found, live (a slow pulse), a pending request (a
   * dashed ring), or unavailable (a grey dot: no fix, so no beam or accuracy).
   */
  state?: 'locating' | 'found' | 'live' | 'requested' | 'unavailable';
  /** The accuracy in metres while locating; the soft disc around the dot follows it. */
  accuracy?: number;
  /** Colours; defaults to the composer's palette, or the system's light or dark one. */
  palette?: Partial<LocationSharePalette>;
  /** Size it with `style` (or fill a parent): the map is a window onto a drawing centred on the dot. */
  style?: StyleProp<ViewStyle>;
}

/**
 * The drawn street map with the person's dot. While locating, a soft disc narrows with the
 * accuracy and light runs along the streets; found, the dot pops and a heading beam shows;
 * live, the dot keeps a slow pulse. Any size: it crops rather than scales, so it can be
 * resized frame by frame. An illustration, not a real map.
 */
export function LocatingMap({
  state = 'found',
  accuracy = 12,
  palette: override,
  style,
}: LocatingMapProps) {
  const palette = usePalette(override);
  const id = useId().replace(/:/g, '');
  const { x: cx, y: cy } = MAP_CENTER;
  const locating = state === 'locating';

  const radius = useSharedValue(accuracyRadius(accuracy));
  const discOpacity = useSharedValue(locating ? 1 : 0);
  useEffect(() => {
    radius.value = withSpring(accuracyRadius(accuracy), morphSpring);
  }, [accuracy, radius]);
  useEffect(() => {
    discOpacity.value = withTiming(locating ? 1 : 0, { duration: 500 });
  }, [locating, discOpacity]);
  const discProps = useAnimatedProps(() => ({ r: radius.value, opacity: discOpacity.value }));

  // A ring leaves the dot: once when found, every two seconds while live.
  const pulse = useSharedValue(0);
  useEffect(() => {
    cancelAnimation(pulse);
    pulse.value = 0;
    const out = withTiming(1, { duration: 1100, easing: Easing.out(Easing.cubic) });
    if (state === 'found') pulse.value = out;
    if (state === 'live') {
      pulse.value = withRepeat(
        withSequence(
          withTiming(0, { duration: 0 }),
          out,
          withDelay(700, withTiming(1, { duration: 0 })),
        ),
        -1,
        false,
        undefined,
        ReduceMotion.System,
      );
    }
  }, [state, pulse]);
  const pulseProps = useAnimatedProps(() => ({
    r: DOT.r + pulse.value * DOT.r * 2.8,
    opacity: pulse.value === 0 ? 0 : 0.4 * (1 - pulse.value),
  }));

  // The dot grows a touch, and the beam fades in, when found.
  const pop = useSharedValue(locating ? 0.8 : 1);
  useEffect(() => {
    pop.value = withSpring(locating ? 0.8 : 1, POP);
  }, [locating, pop]);
  const dotProps = useAnimatedProps(() => ({ r: DOT.r * pop.value }));
  const ringProps = useAnimatedProps(() => ({ r: (DOT.r + DOT.ring) * pop.value }));
  const beamOpacity = useSharedValue(locating || state === 'requested' ? 0 : 1);
  useEffect(() => {
    beamOpacity.value = withTiming(locating || state === 'requested' ? 0 : 1, { duration: 400 });
  }, [locating, state, beamOpacity]);
  const beamProps = useAnimatedProps(() => ({ opacity: beamOpacity.value }));

  // The request's dashed ring turns slowly while it waits.
  const turn = useSharedValue(0);
  useEffect(() => {
    if (state !== 'requested') return;
    turn.value = withRepeat(
      withTiming(360, { duration: 6000, easing: Easing.linear }),
      -1,
      false,
      undefined,
      ReduceMotion.System,
    );
    return () => cancelAnimation(turn);
  }, [state, turn]);
  const turnProps = useAnimatedProps(() => ({ rotation: turn.value }));

  return (
    <View style={[styles.box, { backgroundColor: palette.mapStreet }, style]} pointerEvents="none">
      <Svg width={MAP_WIDTH} height={MAP_HEIGHT} style={styles.drawing}>
        <Defs>
          <RadialGradient id={`${id}disc`} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={palette.accent} stopOpacity={0.3} />
            <Stop offset="0.9" stopColor={palette.accent} stopOpacity={0.24} />
            <Stop offset="1" stopColor={palette.accent} stopOpacity={0.08} />
          </RadialGradient>
          <RadialGradient id={`${id}beam`} cx={cx} cy={cy} r={34} gradientUnits="userSpaceOnUse">
            <Stop offset="0" stopColor={palette.accent} stopOpacity={0.45} />
            <Stop offset="1" stopColor={palette.accent} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id={`${id}halo`} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={palette.accent} stopOpacity={0.22} />
            <Stop offset="1" stopColor={palette.accent} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width={MAP_WIDTH} height={MAP_HEIGHT} fill={palette.mapStreet} />
        <G transform={`rotate(${MAP_ANGLE} ${cx} ${cy})`}>
          {MAP.blocks.map((b) => (
            <Rect
              key={`${b.x},${b.y},${b.w}`}
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx={1.5}
              fill={palette.mapBlocks[b.shade]}
            />
          ))}
          {locating
            ? MAP.streaks.map((line, i) => (
                <Streak
                  key={`${line.x1},${line.y1}`}
                  line={line}
                  index={i}
                  color={palette.accent}
                />
              ))
            : null}
        </G>
        {MAP.boulevards.map((l) => (
          <Line
            key={`${l.x1},${l.y1}`}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            stroke={palette.mapStreet}
            strokeWidth={l.width}
            strokeLinecap="round"
          />
        ))}

        <AnimatedCircle cx={cx} cy={cy} animatedProps={discProps} fill={`url(#${id}disc)`} />
        {state === 'unavailable' ? (
          <>
            <Circle cx={cx} cy={cy} r={DOT.r + DOT.ring} fill="#ffffff" />
            <Circle cx={cx} cy={cy} r={DOT.r} fill={palette.faint} />
          </>
        ) : state === 'requested' ? (
          <>
            <AnimatedG animatedProps={turnProps} originX={cx} originY={cy}>
              <Circle
                cx={cx}
                cy={cy}
                r={10}
                fill="none"
                stroke={palette.accent}
                strokeWidth={1.3}
                strokeDasharray="2.6 2.6"
                opacity={0.75}
              />
            </AnimatedG>
            <Circle cx={cx} cy={cy} r={2.2} fill={palette.accent} opacity={0.6} />
          </>
        ) : (
          <>
            <Circle cx={cx} cy={cy} r={26} fill={`url(#${id}halo)`} />
            <AnimatedG animatedProps={beamProps}>
              <Path d={BEAM} fill={`url(#${id}beam)`} />
            </AnimatedG>
            <AnimatedCircle cx={cx} cy={cy} animatedProps={pulseProps} fill={palette.accent} />
            <AnimatedCircle cx={cx} cy={cy} animatedProps={ringProps} fill="#ffffff" />
            <AnimatedCircle cx={cx} cy={cy} animatedProps={dotProps} fill={palette.accent} />
          </>
        )}
      </Svg>
    </View>
  );
}

/** A thin line of light that runs along a street, over and over, while locating. */
function Streak({ line, index, color }: { line: MapLine; index: number; color: string }) {
  const length = Math.hypot(line.x2 - line.x1, line.y2 - line.y1);
  const dash = length * 0.55;
  const run = useSharedValue(0);
  useEffect(() => {
    run.value = withDelay(
      (index * 173) % 900,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 800 + (index % 3) * 120, easing: Easing.inOut(Easing.cubic) }),
          withTiming(1, { duration: 300 + (index % 4) * 90 }),
          withTiming(0, { duration: 0 }),
        ),
        -1,
        false,
        undefined,
        ReduceMotion.System,
      ),
    );
    return () => cancelAnimation(run);
  }, [index, run]);
  const core = useAnimatedProps(() => ({
    strokeDashoffset: dash - run.value * (length + dash),
    opacity: streakFade(run.value),
  }));
  const glow = useAnimatedProps(() => ({
    strokeDashoffset: dash - run.value * (length + dash),
    opacity: streakFade(run.value) * 0.3,
  }));
  const common = {
    x1: line.x1,
    y1: line.y1,
    x2: line.x2,
    y2: line.y2,
    stroke: color,
    strokeLinecap: 'round' as const,
    strokeDasharray: [dash, length + dash],
  };
  return (
    <>
      <AnimatedLine {...common} strokeWidth={line.width * 3.4} animatedProps={glow} />
      <AnimatedLine {...common} strokeWidth={line.width} animatedProps={core} />
    </>
  );
}

function streakFade(v: number) {
  'worklet';
  return v < 0.08 ? v / 0.08 : v > 0.85 ? (1 - v) / 0.15 : 1;
}

const styles = StyleSheet.create({
  box: { overflow: 'hidden' },
  // The drawing is centred on the dot whatever the window's size.
  drawing: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    marginLeft: -MAP_WIDTH / 2,
    marginTop: -MAP_HEIGHT / 2,
  },
});
