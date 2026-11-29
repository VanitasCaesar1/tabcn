/**
 * Icons for Reader Dock, drawn by hand to the proportions of the reference's thin outline glyphs
 * (not traced): three tab icons in a 24-unit box that take `color` and `size` (use them as
 * `tabBarIcon`), and the glyphs the dock draws itself: pause, play and close.
 */
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import type { TabIconProps } from 'react-native-tabcn';

const STROKE = 1.9;
const round = { strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** A tray with an arrow leaving it: "open in". */
export function ShareIcon({ color, size }: TabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M8.5 10.5H6.5A1.5 1.5 0 0 0 5 12v6.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12a1.5 1.5 0 0 0-1.5-1.5h-2"
        stroke={color}
        strokeWidth={STROKE}
        {...round}
      />
      <Path d="M12 15V4M8.6 7.4 12 4l3.4 3.4" stroke={color} strokeWidth={STROKE} {...round} />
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

/** A cog: a ring with eight short teeth. */
export function GearIcon({ color, size }: TabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={3.2} stroke={color} strokeWidth={STROKE} />
      <Circle cx={12} cy={12} r={6.3} stroke={color} strokeWidth={STROKE} />
      <Path
        d="M12 3.2v2.5M12 18.3v2.5M3.2 12h2.5M18.3 12h2.5M5.8 5.8l1.8 1.8M16.4 16.4l1.8 1.8M5.8 18.2l1.8-1.8M16.4 7.6l1.8-1.8"
        stroke={color}
        strokeWidth={STROKE}
        {...round}
      />
    </Svg>
  );
}

/** Two rounded bars, 11 pt wide at the default size. */
export function PauseGlyph({ color, size = 15 }: { color: string; size?: number }) {
  return (
    <Svg width={(size * 11) / 15} height={size} viewBox="0 0 11 15">
      <Rect x={0} y={0} width={4} height={15} rx={1.4} fill={color} />
      <Rect x={7} y={0} width={4} height={15} rx={1.4} fill={color} />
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
      <Path d="M1 1l10 10M11 1 1 11" stroke={color} strokeWidth={1.5} {...round} />
    </Svg>
  );
}
