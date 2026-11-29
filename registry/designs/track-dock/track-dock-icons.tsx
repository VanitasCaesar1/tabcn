/**
 * Icons for the Track Dock design, drawn by hand to the proportions of the reference's glyphs
 * (not traced): three tab glyphs (home, library, search) in a 40-unit box that take `focused`
 * (home and library are solid shapes either way; search thickens when active), and the pill's
 * four: back chevron, play, pause and next. Pass the tab glyphs as `tabBarIcon` in your screen
 * options; Track Dock draws the others itself.
 */
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import type { TabIconProps } from 'react-native-tabcn';

const STROKE = 3.2;
const HEAVY = 4.2;
const round = { strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** A solid house with a small rounded roof and a door notch. */
export function HomeIcon({ color, size }: TabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Path
        d="M 18.3 6.9 Q 20 5.6 21.7 6.9 L 32.4 15.2 Q 34 16.4 34 18.4 L 34 31.6 Q 34 34 31.6 34 L 25.4 34 L 25.4 26.6 Q 25.4 25.4 24.2 25.4 L 15.8 25.4 Q 14.6 25.4 14.6 26.6 L 14.6 34 L 8.4 34 Q 6 34 6 31.6 L 6 18.4 Q 6 16.4 7.6 15.2 Z"
        fill={color}
      />
    </Svg>
  );
}

/** Two upright bars beside a leaning one: a library of records. */
export function LibraryIcon({ color, size }: TabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Rect x={5} y={7.5} width={3.6} height={25} rx={1.8} fill={color} />
      <Rect x={11.4} y={7.5} width={3.6} height={25} rx={1.8} fill={color} />
      <Path
        d="M 19.6 9.4 Q 19.2 7.9 20.8 7.5 L 32.6 5.6 Q 34.2 5.4 34.5 6.9 L 38 29.8 Q 38.2 31.4 36.6 31.7 L 24.8 33.9 Q 23.2 34.1 23 32.6 Z"
        fill={color}
      />
    </Svg>
  );
}

/** A magnifier. Thickens when active. */
export function SearchIcon({ color, size, focused }: TabIconProps) {
  const width = focused ? HEAVY : STROKE;
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Circle cx={18} cy={18} r={11.4} stroke={color} strokeWidth={width} fill="none" />
      <Path d="M 26.4 26.4 L 34.2 34.2" stroke={color} strokeWidth={width} {...round} />
    </Svg>
  );
}

/** A chevron pointing left (to the start in a left-to-right layout; the caller mirrors it). */
export function BackIcon({ color, size }: { color: string; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Path d="M 25 10 L 13.5 20 L 25 30" stroke={color} strokeWidth={4.2} fill="none" {...round} />
    </Svg>
  );
}

/** A rounded play triangle. */
export function PlayIcon({ color, size }: { color: string; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Path
        d="M 9 7.6 Q 9 4.8 11.4 6.2 L 33.6 18.4 Q 35.8 20 33.6 21.6 L 11.4 33.8 Q 9 35.2 9 32.4 Z"
        fill={color}
        stroke={color}
        strokeWidth={2.6}
        {...round}
      />
    </Svg>
  );
}

/** Two rounded bars. */
export function PauseIcon({ color, size }: { color: string; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Rect x={9} y={6} width={8} height={28} rx={2.6} fill={color} />
      <Rect x={23} y={6} width={8} height={28} rx={2.6} fill={color} />
    </Svg>
  );
}

/** Two play triangles in a row, in a box twice as wide as it is tall (80 by 40 units). */
export function NextIcon({ color, size }: { color: string; size: number }) {
  return (
    <Svg width={size * 2} height={size} viewBox="0 0 80 40">
      <Path
        d="M 6 8.6 Q 6 5.8 8.4 7.2 L 35.6 18.6 Q 37.8 20 35.6 21.4 L 8.4 32.8 Q 6 34.2 6 31.4 Z"
        fill={color}
        stroke={color}
        strokeWidth={2.6}
        {...round}
      />
      <Path
        d="M 40 8.6 Q 40 5.8 42.4 7.2 L 69.6 18.6 Q 71.8 20 69.6 21.4 L 42.4 32.8 Q 40 34.2 40 31.4 Z"
        fill={color}
        stroke={color}
        strokeWidth={2.6}
        {...round}
      />
    </Svg>
  );
}
