'use client';

import { animate } from 'motion/react';
import { type CSSProperties, useLayoutEffect, useRef } from 'react';
import type { LocationAttachment } from '../core/flow';
import { DRAFT_CAPTION_H } from '../core/geometry';
import { type LocationSharePalette, MOTION, TYPE } from '../core/theme';
import { untilLabel } from '../core/time';
import { LocatingMap } from './locating-map';
import { css, reset } from './parts';
import { Styles } from './styles';
import { usePalette } from './theme';

/** A rectangle in viewport coordinates, as `getBoundingClientRect` reports it. */
export interface WindowRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface LocationBubbleProps {
  /** What the bubble holds: a location request, or live location. */
  attachment: LocationAttachment;
  /** Live location that has stopped: the dot stops pulsing and the caption says so. */
  ended?: boolean;
  /** The time "until" labels count from. Default: now. */
  now?: Date;
  /** Shows a Stop button on live location you're sharing. */
  onStop?: () => void;
  /** Where the bubble flies in from: the attachment's rectangle that `onSend` reported. */
  from?: WindowRect | null;
  /** The bubble's width in pixels. Default 212. */
  width?: number;
  /** Colours; defaults to the composer's palette, or the system's light or dark one. */
  palette?: Partial<LocationSharePalette>;
  style?: CSSProperties;
  className?: string;
}

/**
 * A location message: the map over a grey caption ("Location requested · Waiting for a
 * reply…", "Live location · Until Thursday 4:00 AM"). Given `from`, it lifts out of the
 * composer and flies to its place in the chat when it first appears.
 */
export function LocationBubble({
  attachment,
  ended = false,
  now,
  onStop,
  from,
  width = 212,
  palette: override,
  style,
  className,
}: LocationBubbleProps) {
  const palette = usePalette(override);
  const ref = useRef<HTMLElement>(null);
  const flown = useRef(!from);

  // Fly from the composer to here. A copy flies in a fixed layer above the page, so a chat list
  // that clips its overflow can't cut the flight off, and it follows the bubble's live position
  // in case the list scrolls meanwhile. The bubble itself shows when the copy lands.
  useLayoutEffect(() => {
    const el = ref.current;
    if (flown.current || !from || !el) return;
    flown.current = true;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const ghost = el.cloneNode(true) as HTMLElement;
    ghost.setAttribute('aria-hidden', 'true');
    ghost.removeAttribute('aria-label');
    Object.assign(ghost.style, {
      position: 'fixed',
      left: '0px',
      top: '0px',
      margin: '0',
      zIndex: '2147483647',
      pointerEvents: 'none',
      transformOrigin: 'top left',
    });
    document.body.appendChild(ghost);
    el.style.visibility = 'hidden';
    const place = (p: number) => {
      const to = el.getBoundingClientRect();
      const x = from.x + (to.x - from.x) * p;
      const y = from.y + (to.y - from.y) * p;
      const scale =
        from.width / Math.max(1, to.width) + (1 - from.width / Math.max(1, to.width)) * p;
      ghost.style.width = `${to.width}px`;
      ghost.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    };
    place(0);
    let landed = false;
    const done = () => {
      ghost.remove();
      el.style.visibility = '';
    };
    const run = animate(0, 1, { type: 'spring', ...MOTION.morph, onUpdate: place });
    run.then(() => {
      landed = true;
      done();
    });
    return () => {
      run.stop();
      done();
      // Unmounted mid-flight (React StrictMode runs effects twice in development): fly again
      // when it mounts again.
      if (!landed) flown.current = false;
    };
  }, [from]);

  const request = attachment.kind === 'request';
  const title = request ? 'Location requested' : ended ? 'Location shared' : 'Live location';
  const subtitle = request
    ? 'Waiting for a reply…'
    : ended
      ? 'Sharing ended'
      : untilLabel(now ?? new Date(), attachment.end);

  return (
    <article
      ref={ref}
      className={className}
      aria-label={`${title}. ${subtitle}`}
      style={{
        position: 'relative',
        width,
        borderRadius: 16,
        overflow: 'hidden',
        background: palette.field,
        transformOrigin: 'top left',
        ...style,
      }}
    >
      <Styles />
      <LocatingMap
        state={request ? 'requested' : ended ? 'found' : 'live'}
        palette={override}
        style={{ height: Math.round(width * 0.46) }}
      />
      <div
        style={{
          minHeight: DRAFT_CAPTION_H + 4,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 10px',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ ...css(TYPE.caption), color: palette.text, ...line }}>{title}</div>
          <div
            style={{
              ...css(TYPE.captionSub),
              marginTop: 1,
              color: palette.muted,
              fontVariantNumeric: 'tabular-nums',
              ...line,
            }}
          >
            {subtitle}
          </div>
        </div>
        {onStop && !request && !ended ? (
          <button
            type="button"
            className="ls-btn"
            onClick={onStop}
            aria-label="Stop sharing location"
            style={{
              ...reset,
              ...css(TYPE.caption),
              padding: '0 9px',
              height: 24,
              borderRadius: 7,
              color: palette.text,
              background: palette.surface,
              border: `0.5px solid ${palette.border}`,
              boxShadow: `0 1px 2px ${palette.shadow}`,
            }}
          >
            Stop
          </button>
        ) : null}
      </div>
    </article>
  );
}

const line: CSSProperties = { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };
