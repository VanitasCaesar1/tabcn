'use client';

import { motion, useReducedMotion } from 'motion/react';
import { type CSSProperties, useId } from 'react';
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
import { type LocationSharePalette, MOTION } from '../core/theme';
import { usePalette } from './theme';

const BEAM = beamPath();
const morph = { type: 'spring', ...MOTION.morph } as const;
const pop = { type: 'spring', stiffness: 380, damping: 14 } as const;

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
  style?: CSSProperties;
  className?: string;
}

/**
 * The drawn street map with the person's dot. While locating, a soft disc narrows with the
 * accuracy and light runs along the streets; found, the dot pops and a heading beam shows;
 * live, the dot keeps a slow pulse. Any size: it crops rather than scales, so it can be resized
 * frame by frame. An illustration, not a real map.
 */
export function LocatingMap({
  state = 'found',
  accuracy = 12,
  palette: override,
  style,
  className,
}: LocatingMapProps) {
  const palette = usePalette(override);
  const reduced = useReducedMotion();
  const id = useId().replace(/:/g, '');
  const { x: cx, y: cy } = MAP_CENTER;
  const locating = state === 'locating';
  const r = locating ? DOT.r * 0.8 : DOT.r;

  return (
    <div
      className={className}
      aria-hidden="true"
      style={{ overflow: 'hidden', position: 'relative', background: palette.mapStreet, ...style }}
    >
      <svg
        width={MAP_WIDTH}
        height={MAP_HEIGHT}
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          marginLeft: -MAP_WIDTH / 2,
          marginTop: -MAP_HEIGHT / 2,
          display: 'block',
        }}
      >
        <defs>
          <radialGradient id={`${id}disc`} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={palette.accent} stopOpacity={0.3} />
            <stop offset="0.9" stopColor={palette.accent} stopOpacity={0.24} />
            <stop offset="1" stopColor={palette.accent} stopOpacity={0.08} />
          </radialGradient>
          <radialGradient id={`${id}beam`} cx={cx} cy={cy} r={34} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={palette.accent} stopOpacity={0.45} />
            <stop offset="1" stopColor={palette.accent} stopOpacity={0} />
          </radialGradient>
          <radialGradient id={`${id}halo`} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={palette.accent} stopOpacity={0.22} />
            <stop offset="1" stopColor={palette.accent} stopOpacity={0} />
          </radialGradient>
        </defs>
        <g transform={`rotate(${MAP_ANGLE} ${cx} ${cy})`}>
          {MAP.blocks.map((b) => (
            <rect
              key={`${b.x},${b.y},${b.w}`}
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx={1.5}
              fill={palette.mapBlocks[b.shade]}
            />
          ))}
          {locating && !reduced
            ? MAP.streaks.map((line, i) => (
                <Streak
                  key={`${line.x1},${line.y1}`}
                  line={line}
                  index={i}
                  color={palette.accent}
                />
              ))
            : null}
        </g>
        {MAP.boulevards.map((l) => (
          <line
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

        <motion.circle
          cx={cx}
          cy={cy}
          fill={`url(#${id}disc)`}
          initial={false}
          animate={{ r: accuracyRadius(accuracy), opacity: locating ? 1 : 0 }}
          transition={{ r: morph, opacity: { duration: 0.5 } }}
        />
        {state === 'unavailable' ? (
          <>
            <circle cx={cx} cy={cy} r={DOT.r + DOT.ring} fill="#ffffff" />
            <circle cx={cx} cy={cy} r={DOT.r} fill={palette.faint} />
          </>
        ) : state === 'requested' ? (
          <>
            <motion.circle
              cx={cx}
              cy={cy}
              r={10}
              fill="none"
              stroke={palette.accent}
              strokeWidth={1.3}
              strokeDasharray="2.6 2.6"
              opacity={0.75}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              animate={reduced ? undefined : { rotate: 360 }}
              transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
            />
            <circle cx={cx} cy={cy} r={2.2} fill={palette.accent} opacity={0.6} />
          </>
        ) : (
          <>
            <circle cx={cx} cy={cy} r={26} fill={`url(#${id}halo)`} />
            <motion.path
              d={BEAM}
              fill={`url(#${id}beam)`}
              initial={false}
              animate={{ opacity: locating ? 0 : 1 }}
              transition={{ duration: 0.4 }}
            />
            {(state === 'found' || state === 'live') && !reduced ? (
              <motion.circle
                key={state}
                cx={cx}
                cy={cy}
                fill={palette.accent}
                initial={{ r: DOT.r, opacity: 0.4 }}
                animate={{ r: DOT.r * 3.8, opacity: 0 }}
                transition={{
                  duration: 1.1,
                  ease: [0.33, 1, 0.68, 1],
                  repeat: state === 'live' ? Infinity : 0,
                  repeatDelay: 0.7,
                }}
              />
            ) : null}
            <motion.circle
              cx={cx}
              cy={cy}
              fill="#ffffff"
              initial={false}
              animate={{ r: r + DOT.ring }}
              transition={pop}
            />
            <motion.circle
              cx={cx}
              cy={cy}
              fill={palette.accent}
              initial={false}
              animate={{ r }}
              transition={pop}
            />
          </>
        )}
      </svg>
    </div>
  );
}

/** A thin line of light that runs along a street, over and over, while locating. */
function Streak({ line, index, color }: { line: MapLine; index: number; color: string }) {
  const length = Math.hypot(line.x2 - line.x1, line.y2 - line.y1);
  const dash = length * 0.55;
  const duration = 0.8 + (index % 3) * 0.12;
  const repeatDelay = 0.3 + (index % 4) * 0.09;
  const delay = ((index * 173) % 900) / 1000;
  const common = {
    x1: line.x1,
    y1: line.y1,
    x2: line.x2,
    y2: line.y2,
    stroke: color,
    strokeLinecap: 'round' as const,
    strokeDasharray: `${dash} ${length + dash}`,
    initial: { strokeDashoffset: dash, opacity: 0 },
  };
  const transition = {
    strokeDashoffset: {
      duration,
      ease: [0.65, 0, 0.35, 1] as const,
      repeat: Infinity,
      repeatDelay,
      delay,
    },
    opacity: { duration, times: [0, 0.08, 0.85, 1], repeat: Infinity, repeatDelay, delay },
  };
  return (
    <>
      <motion.line
        {...common}
        strokeWidth={line.width * 3.4}
        animate={{ strokeDashoffset: [dash, -length], opacity: [0, 0.3, 0.3, 0] }}
        transition={transition}
      />
      <motion.line
        {...common}
        strokeWidth={line.width}
        animate={{ strokeDashoffset: [dash, -length], opacity: [0, 1, 1, 0] }}
        transition={transition}
      />
    </>
  );
}
