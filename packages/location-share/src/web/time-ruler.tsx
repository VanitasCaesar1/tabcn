'use client';

import { animate, motion, useMotionValue, useMotionValueEvent, useTransform } from 'motion/react';
import {
  type CSSProperties,
  type KeyboardEvent,
  memo,
  type PointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import { type LocationSharePalette, STEP_SPACING } from '../core/theme';
import { describeEnd, MAX_STEPS, MIN_STEPS, quarterCeil, rulerMarks } from '../core/time';
import { spring, usePalette } from './theme';

export interface TimeRulerProps {
  /** The current time; the ruler's zero is the next quarter hour after it. */
  now: Date;
  /** The position, in quarter hours from the ruler's zero. */
  steps: number;
  /** Called with the new position each time the ruler passes a quarter hour. */
  onChange: (steps: number) => void;
  /** Colours; defaults to the composer's palette, or the system's light or dark one. */
  palette?: Partial<LocationSharePalette>;
  style?: CSSProperties;
  className?: string;
}

const HEIGHT = 50;
const MIN = MIN_STEPS * STEP_SPACING;
const MAX = MAX_STEPS * STEP_SPACING;
const clampStep = (n: number) => Math.min(MAX_STEPS, Math.max(MIN_STEPS, Math.round(n)));

/**
 * A ruler you drag sideways to pick a time: a mark every 15 minutes, hours numbered, and the
 * weekday at midnight in the accent colour. It follows the pointer, keeps a flick's speed and
 * settles on a quarter hour. A wheel or trackpad scrolls it; arrow keys move a quarter hour,
 * Page Up and Page Down an hour.
 */
export function TimeRuler({
  now,
  steps,
  onChange,
  palette: override,
  style,
  className,
}: TimeRulerProps) {
  const palette = usePalette(override);
  const base = useMemo(() => quarterCeil(now), [now]);
  const offset = useMotionValue(steps * STEP_SPACING);
  const x = useTransform(offset, (v) => -v);
  const drag = useRef<{ pointer: number; startX: number; startOffset: number } | null>(null);
  const running = useRef<ReturnType<typeof animate> | null>(null);
  const box = useRef<HTMLDivElement>(null);
  // The last value this ruler reported. When it comes back as `steps`, it is an echo, not a
  // request to move.
  const reported = useRef(steps);
  // True from a pointer or wheel until its settle ends: only that movement is reported. A move
  // started from outside (keys, the app) reports nothing.
  const userDriven = useRef(false);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useMotionValueEvent(offset, 'change', (v) => {
    if (!userDriven.current) return;
    const next = clampStep(v / STEP_SPACING);
    if (next !== reported.current) {
      reported.current = next;
      onChangeRef.current(next);
    }
  });

  const settle = useCallback(
    (velocity: number) => {
      const target = clampStep((offset.get() + velocity * 0.2) / STEP_SPACING) * STEP_SPACING;
      const run = animate(offset, target, { ...spring, velocity });
      running.current = run;
      run.then(() => {
        if (running.current === run) userDriven.current = false;
      });
    },
    [offset],
  );

  // A value set from outside (keys, the app) moves the ruler.
  useEffect(() => {
    // While the person drives it (pointer or wheel, then its settle), the ruler owns the value:
    // anything coming back is an echo of what it reported, however late.
    if (steps === reported.current || drag.current || userDriven.current) return;
    reported.current = steps;
    userDriven.current = false;
    running.current?.stop();
    running.current = animate(offset, steps * STEP_SPACING, spring);
  }, [steps, offset]);

  // Wheel and trackpad: scroll it, then settle. Not passive, so the page doesn't scroll too.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      running.current?.stop();
      userDriven.current = true;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      offset.set(Math.min(MAX, Math.max(MIN, offset.get() + delta)));
      clearTimeout(timer);
      timer = setTimeout(() => settle(0), 120);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      clearTimeout(timer);
    };
  }, [offset, settle]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    running.current?.stop();
    userDriven.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { pointer: e.pointerId, startX: e.clientX, startOffset: offset.get() };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId) return;
    const raw = d.startOffset - (e.clientX - d.startX);
    // Past either end the ruler gives a little, then stops.
    if (raw < MIN) offset.set(MIN - Math.sqrt(MIN - raw) * 2.4);
    else if (raw > MAX) offset.set(MAX + Math.sqrt(raw - MAX) * 2.4);
    else offset.set(raw);
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointer !== e.pointerId) return;
    drag.current = null;
    settle(offset.getVelocity());
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const by: Record<string, number> = {
      ArrowRight: 1,
      ArrowUp: 1,
      ArrowLeft: -1,
      ArrowDown: -1,
      PageUp: 4,
      PageDown: -4,
    };
    let next: number | null = null;
    if (e.key in by) next = clampStep(steps + (by[e.key] as number) * (e.shiftKey ? 4 : 1));
    if (e.key === 'Home') next = MIN_STEPS;
    if (e.key === 'End') next = MAX_STEPS;
    if (next === null) return;
    e.preventDefault();
    if (next !== steps) onChange(next);
  };

  const end = describeEnd(now, steps);
  const fade = 'linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)';

  return (
    <div
      ref={box}
      className={className ? `ls-ruler ${className}` : 'ls-ruler'}
      role="slider"
      tabIndex={0}
      aria-label="Share until"
      aria-valuemin={MIN_STEPS}
      aria-valuemax={MAX_STEPS}
      aria-valuenow={steps}
      aria-valuetext={`${end.clock}, ${end.day}. ${end.duration}`}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{
        position: 'relative',
        height: HEIGHT,
        overflow: 'hidden',
        touchAction: 'pan-y',
        cursor: 'grab',
        userSelect: 'none',
        outlineOffset: 2,
        WebkitMaskImage: fade,
        maskImage: fade,
        ...style,
      }}
    >
      <motion.div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', x }}>
        <Marks base={base} palette={palette} />
      </motion.div>
      <div
        style={{
          position: 'absolute',
          left: 'calc(50% - 1.25px)',
          bottom: 2,
          width: 2.5,
          height: 22,
          borderRadius: 2,
          background: palette.text,
        }}
      />
    </div>
  );
}

/** Every mark, drawn once: one path for the minor ticks, one for the hours, and the labels. */
const Marks = memo(function Marks({
  base,
  palette,
}: {
  base: Date;
  palette: LocationSharePalette;
}) {
  const marks = rulerMarks(base, 0, MAX_STEPS + 8);
  const width = (MAX_STEPS + 8) * STEP_SPACING;
  let minor = '';
  let hour = '';
  for (const m of marks) {
    const at = m.step * STEP_SPACING;
    if (m.kind === 'hour') hour += `M${at} ${HEIGHT - 4}v-13`;
    else minor += `M${at} ${HEIGHT - 4}v-7`;
  }
  return (
    <svg
      width={width}
      height={HEIGHT}
      style={{ display: 'block', overflow: 'visible' }}
      aria-hidden="true"
    >
      <path d={minor} stroke={palette.faint} strokeWidth={1} strokeLinecap="round" />
      <path d={hour} stroke={palette.muted} strokeWidth={1.5} strokeLinecap="round" />
      {marks
        .filter((m) => m.label)
        .map((m) => (
          <text
            key={m.step}
            x={m.step * STEP_SPACING}
            y={HEIGHT - 27}
            textAnchor="middle"
            fontSize={12}
            fontWeight={m.day ? 600 : 400}
            fill={m.day ? palette.accent : palette.muted}
            style={{ fontVariantNumeric: 'tabular-nums', fontFamily: 'inherit' }}
          >
            {m.label}
          </text>
        ))}
    </svg>
  );
});
