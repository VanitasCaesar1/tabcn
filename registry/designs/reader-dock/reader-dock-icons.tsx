/**
 * Icons for Reader Dock, drawn by hand to the proportions of the reference's thin outline glyphs
 * (not traced): three tab icons in a 24-unit box that take `color` and `size` (use them as
 * `tabBarIcon`), and the glyphs the dock draws itself: pause, play and close.
 */
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import type { TabIconProps } from 'react-native-tabcn';

const STROKE = 1.7;
const round = { strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** A window with an arrow rising into it through a gap in its bottom edge: "open in". */
export function ShareIcon({ color, size }: TabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 19.5H5.5a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H15M3.5 8.5h17"
        stroke={color}
        strokeWidth={STROKE}
        {...round}
      />
      <Path
        d="M12 21.5v-7.5M9.6 16.4 12 14l2.4 2.4"
        stroke={color}
        strokeWidth={STROKE}
        {...round}
      />
    </Svg>
  );
}

/** An open book. */
export function BookIcon({ color, size }: TabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 6.4C10.4 5.2 8 4.8 4.5 5v12.8c3.5-.2 5.9.2 7.5 1.5 1.6-1.3 4-1.7 7.5-1.5V5c-3.5-.2-5.9.2-7.5 1.4ZM12 6.4v12.9"
        stroke={color}
        strokeWidth={STROKE}
        {...round}
      />
      <Path d="M15.2 8.6v5.2M17.4 8.4v5" stroke={color} strokeWidth={STROKE} {...round} />
    </Svg>
  );
}

/** A six-toothed cog outline with a solid dot in the middle. */
export function GearIcon({ color, size }: TabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9.44 6.24L10.07 3.62L13.93 3.62L14.56 6.24L15.70 6.90L18.29 6.13L20.22 9.49L18.27 11.34L18.27 12.66L20.22 14.51L18.29 17.87L15.70 17.10L14.56 17.76L13.93 20.38L10.07 20.38L9.44 17.76L8.30 17.10L5.71 17.87L3.78 14.51L5.73 12.66L5.73 11.34L3.78 9.49L5.71 6.13L8.30 6.90Z"
        stroke={color}
        strokeWidth={STROKE}
        {...round}
      />
      <Circle cx={12} cy={12} r={2.1} fill={color} />
    </Svg>
  );
}

/** Two outlined rounded bars, 11 pt wide at the default size. */
export function PauseGlyph({ color, size = 15 }: { color: string; size?: number }) {
  return (
    <Svg width={(size * 11) / 15} height={size} viewBox="0 0 11 15" fill="none">
      <Rect x={0.75} y={0.75} width={3.5} height={13.5} rx={1.3} stroke={color} strokeWidth={1.5} />
      <Rect x={6.75} y={0.75} width={3.5} height={13.5} rx={1.3} stroke={color} strokeWidth={1.5} />
    </Svg>
  );
}

/** A triangle with rounded corners. */
export function PlayGlyph({ color, size = 15 }: { color: string; size?: number }) {
  return (
    <Svg width={(size * 11) / 15} height={size} viewBox="0 0 11 15">
      <Path
        d="M1.2 1.6C1.2.6 2.2.2 3 .7l7 5.6c.7.6.7 1.7 0 2.4l-7 5.6c-.8.5-1.8.1-1.8-.9Z"
        fill={color}
        stroke={color}
        strokeWidth={0.6}
        {...round}
      />
    </Svg>
  );
}

/** A cross, 12 pt across, stroke 1.5. */
export function CloseGlyph({ color, size = 12 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12" fill="none">
      <Path d="M1 1l10 10M11 1 1 11" stroke={color} strokeWidth={1.3} {...round} />
    </Svg>
  );
}
