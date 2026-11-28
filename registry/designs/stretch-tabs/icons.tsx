/**
 * Icons for the Stretch Tabs design: four glyphs drawn by hand to the proportions and stroke
 * weight of the clip's Material-style icons (not traced): a puzzle piece, layers, an app grid
 * and sparkles, in a 24-unit box. Each takes `focused`: an outline when idle, solid when
 * active. Stretch Tabs draws both forms and swaps them. Pass them as `tabBarIcon` in your
 * screen options.
 */
import Svg, { Path, Rect } from 'react-native-svg';
import type { TabIconProps } from 'react-native-tabcn';

/** Outline weight in the 24-unit box (2 pt at the 24 pt icon size). */
const STROKE = 2;

const round = { strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** A jigsaw piece with a knob on top and on the right, and a bite out of its left edge. */
export function ComponentsIcon({ color, size, focused }: TabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M 4.5 8.5 H 9 V 7 A 2 2 0 1 1 13 7 V 8.5 H 17.5 V 12 H 19 A 2 2 0 1 1 19 16 H 17.5 V 20.5 H 4.5 V 16.5 H 5.5 A 2 2 0 1 0 5.5 12.5 H 4.5 Z"
        fill={focused ? color : 'none'}
        stroke={color}
        strokeWidth={STROKE}
        {...round}
      />
    </Svg>
  );
}

/** A diamond stacked on two chevrons. The diamond fills when active. */
export function ContainersIcon({ color, size, focused }: TabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M 12 3.5 L 21 8.5 L 12 13.5 L 3 8.5 Z"
        fill={focused ? color : 'none'}
        stroke={color}
        strokeWidth={STROKE}
        {...round}
      />
      <Path d="M 3 12.5 L 12 17.5 L 21 12.5" stroke={color} strokeWidth={STROKE} {...round} />
      <Path d="M 3 16.5 L 12 21.5 L 21 16.5" stroke={color} strokeWidth={STROKE} {...round} />
    </Svg>
  );
}

/** Four rounded squares. They fill when active. */
export function BasicsIcon({ color, size, focused }: TabIconProps) {
  const square = {
    width: 6.5,
    height: 6.5,
    rx: 1.6,
    fill: focused ? color : 'none',
    stroke: color,
    strokeWidth: STROKE,
  };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Rect x={4} y={4} {...square} />
      <Rect x={13.5} y={4} {...square} />
      <Rect x={4} y={13.5} {...square} />
      <Rect x={13.5} y={13.5} {...square} />
    </Svg>
  );
}

/** A large four-point star with two small ones at its right. Solid when active. */
export function MotionIcon({ color, size, focused }: TabIconProps) {
  const props = {
    fill: focused ? color : 'none',
    stroke: color,
    strokeWidth: focused ? STROKE * 0.6 : STROKE * 0.85,
    ...round,
  };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M 10 5 Q 11 12 17.5 13 Q 11 14 10 21 Q 9 14 2.5 13 Q 9 12 10 5 Z" {...props} />
      <Path
        d="M 19 2.5 Q 19.5 5.5 22.5 6 Q 19.5 6.5 19 9.5 Q 18.5 6.5 15.5 6 Q 18.5 5.5 19 2.5 Z"
        {...props}
      />
      <Path
        d="M 19 15.5 Q 19.3 18.2 21.8 18.5 Q 19.3 18.8 19 21.5 Q 18.7 18.8 16.2 18.5 Q 18.7 18.2 19 15.5 Z"
        {...props}
      />
    </Svg>
  );
}
