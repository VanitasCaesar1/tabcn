import { type ReactNode, useEffect, useRef } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { Frame } from '../core/geometry';
import { MOTION } from '../core/theme';
import { morphSpring } from './theme';

const ease = Easing.bezier(0.25, 0.1, 0.25, 1);

/**
 * Springs a view between frames of the stage. Frames are placed from the stage's bottom, so
 * the stage can change height while they move without anything coming unglued. The first
 * frame is applied without animation.
 */
export function useFrameStyle(
  frame: Frame,
  stageHeight: number,
  {
    bottomRadius,
    fadeInDelay = 0,
    fadeInMs = MOTION.fadeMs,
    fadeOutMs = MOTION.exitMs,
  }: { bottomRadius?: number; fadeInDelay?: number; fadeInMs?: number; fadeOutMs?: number } = {},
) {
  const bottom = stageHeight - frame.y - frame.h;
  const rb = bottomRadius ?? frame.r;
  const left = useSharedValue(frame.x);
  const b = useSharedValue(bottom);
  const w = useSharedValue(frame.w);
  const h = useSharedValue(frame.h);
  const r = useSharedValue(frame.r);
  const rB = useSharedValue(rb);
  const o = useSharedValue(frame.o);
  const placed = useRef(false);

  useEffect(() => {
    if (!placed.current) {
      placed.current = frame.w > 0;
      left.value = frame.x;
      b.value = bottom;
      w.value = frame.w;
      h.value = frame.h;
      r.value = frame.r;
      rB.value = rb;
      o.value = frame.o;
      return;
    }
    left.value = withSpring(frame.x, morphSpring);
    b.value = withSpring(bottom, morphSpring);
    w.value = withSpring(frame.w, morphSpring);
    h.value = withSpring(frame.h, morphSpring);
    r.value = withSpring(frame.r, morphSpring);
    rB.value = withSpring(rb, morphSpring);
    o.value =
      frame.o > o.value
        ? withDelay(
            fadeInDelay,
            withTiming(frame.o, {
              duration: fadeInMs,
              easing: ease,
              reduceMotion: ReduceMotion.System,
            }),
          )
        : withTiming(frame.o, {
            duration: fadeOutMs,
            easing: ease,
            reduceMotion: ReduceMotion.System,
          });
  }, [
    frame.x,
    bottom,
    frame.w,
    frame.h,
    frame.r,
    rb,
    frame.o,
    fadeInDelay,
    fadeInMs,
    fadeOutMs,
    left,
    b,
    w,
    h,
    r,
    rB,
    o,
  ]);

  const style = useAnimatedStyle(() => ({
    position: 'absolute',
    left: left.value,
    bottom: b.value,
    width: w.value,
    height: h.value,
    borderTopLeftRadius: r.value,
    borderTopRightRadius: r.value,
    borderBottomLeftRadius: rB.value,
    borderBottomRightRadius: rB.value,
    opacity: o.value,
  }));
  return { style, opacity: o };
}

/**
 * Content inside a surface: it blurs and fades in once the surface is most of the way to its
 * new shape, and blurs out quickly when the surface moves on. Hidden layers take no touches.
 */
export function Layer({
  visible,
  delay = MOTION.contentDelayMs,
  style,
  children,
}: {
  visible: boolean;
  /** How long arriving content waits for its surface, in milliseconds. */
  delay?: number;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}) {
  const p = useSharedValue(visible ? 1 : 0);
  useEffect(() => {
    p.value = visible
      ? withDelay(
          delay,
          withTiming(1, {
            duration: MOTION.fadeMs,
            easing: ease,
            reduceMotion: ReduceMotion.System,
          }),
        )
      : withTiming(0, { duration: MOTION.exitMs, easing: ease, reduceMotion: ReduceMotion.System });
  }, [visible, delay, p]);
  const animated = useAnimatedStyle(() => ({
    opacity: p.value,
    filter: [{ blur: (1 - p.value) * MOTION.contentBlur }],
  }));
  return (
    <Animated.View
      style={[{ position: 'absolute', left: 0, top: 0 }, style, animated]}
      pointerEvents={visible ? 'box-none' : 'none'}
      accessibilityElementsHidden={!visible}
      importantForAccessibility={visible ? 'auto' : 'no-hide-descendants'}
    >
      {children}
    </Animated.View>
  );
}
