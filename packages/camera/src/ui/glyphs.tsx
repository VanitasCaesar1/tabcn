import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type GlyphName =
  | 'flash-auto'
  | 'flash-on'
  | 'flash-off'
  | 'flip'
  | 'chevron-up'
  | 'chevron-left'
  | 'close'
  | 'timer'
  | 'grid'
  | 'aspect'
  | 'exposure'
  | 'level'
  | 'dots'
  | 'lock'
  | 'pause'
  | 'check';

const BOLT = 'M14 1.8 5.6 13.4h5.4L9.6 22.2 18.4 10h-5.5z';

/**
 * The camera's own glyphs, drawn the same on every platform (no SF Symbols, so Android and web
 * match), after Apple's: 24 pt grid, stroked or filled in `color`.
 */
export function Glyph({
  name,
  size = 22,
  color = '#fff',
}: {
  name: GlyphName;
  size?: number;
  color?: string;
}) {
  const stroke = {
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  } as const;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {name === 'flash-on' && <Path d={BOLT} fill={color} />}
      {name === 'flash-auto' && (
        <>
          <Path d={BOLT} fill={color} transform="translate(-2.4 -0.4) scale(0.92)" />
          <Circle cx={18.6} cy={17.8} r={4.6} fill={color} />
          <Path d="M16.6 20.4l2-5.2 2 5.2M17.3 18.9h2.6" stroke="#000" strokeWidth={1.3} />
        </>
      )}
      {name === 'flash-off' && (
        <>
          <Path d={BOLT} {...stroke} strokeWidth={1.5} />
          <Path d="M3.5 3.5l17 17" {...stroke} />
        </>
      )}
      {name === 'flip' && (
        <>
          <Path d="M4.5 12a7.5 7.5 0 0 1 13.2-4.9" {...stroke} />
          <Path d="M18.4 3.6v4.1h-4.1" {...stroke} />
          <Path d="M19.5 12a7.5 7.5 0 0 1-13.2 4.9" {...stroke} />
          <Path d="M5.6 20.4v-4.1h4.1" {...stroke} />
        </>
      )}
      {name === 'chevron-up' && <Path d="M5 15l7-7 7 7" {...stroke} strokeWidth={2.4} />}
      {name === 'chevron-left' && <Path d="M15 5l-7 7 7 7" {...stroke} strokeWidth={2.4} />}
      {name === 'close' && <Path d="M5.5 5.5l13 13M18.5 5.5l-13 13" {...stroke} strokeWidth={2} />}
      {name === 'timer' && (
        <>
          <Circle cx={12} cy={12} r={9} {...stroke} />
          <Path d="M12 12 8.6 8.4" {...stroke} />
        </>
      )}
      {name === 'grid' && <Path d="M8.5 3v18M15.5 3v18M3 8.5h18M3 15.5h18" {...stroke} />}
      {name === 'aspect' && (
        <Path
          d="M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16"
          {...stroke}
        />
      )}
      {name === 'exposure' && <Path d="M12 3.5v9M7.5 8h9M7.5 19.5h9" {...stroke} />}
      {name === 'level' && (
        <>
          <Circle cx={12} cy={12} r={8.2} {...stroke} />
          <Path d="M1.8 12h20.4" {...stroke} />
        </>
      )}
      {name === 'dots' &&
        [4.5, 12, 19.5].flatMap((x) =>
          [8.25, 15.75].map((y) => (
            <Circle key={`${x}-${y}`} cx={x} cy={y} r={2.25} fill={color} />
          )),
        )}
      {name === 'lock' && (
        <>
          <Rect x={5} y={10.5} width={14} height={10} rx={2.5} {...stroke} />
          <Path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" {...stroke} />
        </>
      )}
      {name === 'pause' && (
        <>
          <Rect x={6} y={5} width={4} height={14} rx={1.2} fill={color} />
          <Rect x={14} y={5} width={4} height={14} rx={1.2} fill={color} />
        </>
      )}
      {name === 'check' && <Path d="M5 12.5l4.5 4.5L19 7.5" {...stroke} strokeWidth={2.6} />}
    </Svg>
  );
}
