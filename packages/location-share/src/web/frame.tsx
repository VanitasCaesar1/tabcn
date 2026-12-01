'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react';
import type { Frame } from '../core/geometry';
import { MOTION } from '../core/theme';

const EASE = [0.25, 0.1, 0.25, 1] as const;
const morph = { type: 'spring', ...MOTION.morph } as const;

/**
 * A box that springs between frames of the stage. Frames are placed from the stage's bottom,
 * so the stage can change height while they move without anything coming unglued.
 */
export function FrameBox({
  frame,
  stageHeight,
  bottomRadius,
  fadeInDelay = 0,
  fadeInMs = MOTION.fadeMs,
  fadeOutMs = MOTION.exitMs,
  blurIn = 0,
  style,
  children,
  inert,
  ...rest
}: {
  frame: Frame;
  stageHeight: number;
  bottomRadius?: number;
  fadeInDelay?: number;
  fadeInMs?: number;
  fadeOutMs?: number;
  /** Blur while faded out, so the box arrives soft and sharpens. */
  blurIn?: number;
  style?: CSSProperties;
  children?: ReactNode;
  inert?: boolean;
  ref?: Ref<HTMLDivElement>;
} & Omit<
  HTMLAttributes<HTMLDivElement>,
  'style' | 'children' | 'onAnimationStart' | 'onDrag' | 'onDragStart' | 'onDragEnd'
>) {
  const reduced = useReducedMotion();
  const rb = bottomRadius ?? frame.r;
  const showing = frame.o > 0;
  const opacity = showing
    ? { duration: fadeInMs / 1000, delay: fadeInDelay / 1000, ease: EASE }
    : { duration: fadeOutMs / 1000, ease: EASE };
  return (
    <motion.div
      {...rest}
      inert={inert}
      initial={false}
      animate={{
        left: frame.x,
        bottom: stageHeight - frame.y - frame.h,
        width: frame.w,
        height: frame.h,
        borderTopLeftRadius: frame.r,
        borderTopRightRadius: frame.r,
        borderBottomLeftRadius: rb,
        borderBottomRightRadius: rb,
        opacity: frame.o,
        filter: blurIn && !reduced ? `blur(${showing ? 0 : blurIn}px)` : undefined,
      }}
      transition={{ default: morph, opacity, filter: opacity }}
      style={{ position: 'absolute', ...style }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Content inside a surface: it blurs and fades in once the surface is most of the way to its
 * new shape, and blurs out quickly when the surface moves on. Hidden layers take no input.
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
  style?: CSSProperties;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={false}
      inert={!visible}
      aria-hidden={!visible}
      animate={{
        opacity: visible ? 1 : 0,
        filter: reduced ? 'none' : `blur(${visible ? 0 : MOTION.contentBlur}px)`,
      }}
      transition={
        visible
          ? { duration: MOTION.fadeMs / 1000, delay: delay / 1000, ease: EASE }
          : { duration: MOTION.exitMs / 1000, ease: EASE }
      }
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        pointerEvents: visible ? 'auto' : 'none',
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}
