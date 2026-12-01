'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type CSSProperties, useEffect, useRef } from 'react';
import { type LocationSharePalette, MOTION, SIZE } from '../core/theme';
import { type MenuItem, MenuRows, menuKeys } from './parts';

/**
 * The share-for menu: a small card that grows out of the Share button and shrinks back into
 * it. Focus moves into it on open; arrow keys move between rows.
 */
export function PopoverMenu({
  open,
  items,
  palette,
  style,
  label,
}: {
  open: boolean;
  items: MenuItem[];
  palette: LocationSharePalette;
  style?: CSSProperties;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const blur = (px: number) => (reduced ? 'none' : `blur(${px}px)`);
  useEffect(() => {
    if (open) {
      ref.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus({ preventScroll: true });
    }
  }, [open]);
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={ref}
          role="menu"
          aria-label={label}
          onKeyDown={menuKeys}
          initial={{ opacity: 0, scale: 0.4, filter: blur(6) }}
          animate={{
            opacity: 1,
            scale: 1,
            filter: blur(0),
            transition: { type: 'spring', ...MOTION.morph, opacity: { duration: 0.15 } },
          }}
          exit={{
            opacity: 0,
            scale: 0.6,
            filter: blur(4),
            transition: { duration: MOTION.exitMs / 1000 },
          }}
          style={{
            position: 'absolute',
            zIndex: 20,
            width: SIZE.durationsWidth,
            padding: 4,
            borderRadius: SIZE.menuRadius,
            background: palette.surface,
            border: `0.5px solid ${palette.border}`,
            boxShadow: `0 8px 24px ${palette.shadow}, 0 1px 3px ${palette.shadow}`,
            transformOrigin: 'bottom right',
            boxSizing: 'border-box',
            ...style,
          }}
        >
          <MenuRows items={items} palette={palette} />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
