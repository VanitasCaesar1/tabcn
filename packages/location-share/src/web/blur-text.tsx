'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { CSSProperties } from 'react';
import { MOTION } from '../core/theme';

export interface BlurTextProps {
  /** The text to show. Characters that change blur out while their replacements blur in. */
  text: string;
  /** Style for the text. Add `fontVariantNumeric: 'tabular-nums'` for numbers. */
  style?: CSSProperties;
  className?: string;
  /** Blur radius at the start and end of a swap, in pixels. Default 8. */
  blur?: number;
  /** Length of a swap in milliseconds. Default 260. */
  duration?: number;
}

/**
 * Text whose changed characters swap with a blur ("3:30 PM" → "3:45 PM" blurs only the 3 and
 * the 0). Characters are matched from the end, so "9:45 AM" → "10:45 AM" keeps ":45 AM" still.
 * Screen readers get the whole text once.
 */
export function BlurText({
  text,
  style,
  className,
  blur = MOTION.blurRadius,
  duration = MOTION.blurMs,
}: BlurTextProps) {
  const reduced = useReducedMotion();
  const chars = Array.from(text);
  const transition = {
    duration: reduced ? 0 : duration / 1000,
    ease: [0.25, 0.1, 0.25, 1] as const,
  };
  return (
    <span className={className} style={{ display: 'inline-flex', whiteSpace: 'pre', ...style }}>
      <span style={srOnly}>{text}</span>
      <span aria-hidden="true" style={{ display: 'inline-flex' }}>
        {chars.map((char, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: a slot is its place counted from the end, so "9:45" → "10:45" keeps ":45" still.
          <span key={chars.length - i} style={{ position: 'relative', display: 'inline-block' }}>
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={char}
                style={{ display: 'inline-block' }}
                initial={{ opacity: 0, y: 3, filter: `blur(${blur}px)` }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -3, filter: `blur(${blur}px)` }}
                transition={transition}
              >
                {char}
              </motion.span>
            </AnimatePresence>
          </span>
        ))}
      </span>
    </span>
  );
}

const srOnly: CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
};
