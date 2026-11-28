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
  | 'lock'
  | 'pause'
  | 'check';

const BOLT = 'M13 2 5 13.5h6L10 22l8-11.5h-6z';

/**
 * The camera's own glyphs, drawn the same on every platform (no SF Symbols, so Android and web
 * match). 24 pt grid, stroked or filled in `color`.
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
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  } as const;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {name === 'flash-on' && <Path d={BOLT} fill={color} />}
      {name === 'flash-auto' && (
        <>
          <Path d={BOLT} fill={color} transform="translate(-2 0) scale(0.9)" />
          <Path d="M17 18l2.5-7 2.5 7M18 16h3" {...stroke} strokeWidth={1.6} />
        </>
      )}
      {name === 'flash-off' && (
        <>
          <Path d={BOLT} {...stroke} strokeWidth={1.6} />
          <Path d="M3 3l18 18" {...stroke} />
        </>
      )}
      {name === 'flip' && (
        <>
          <Path d="M4 11a8 8 0 0 1 14-4.5L20 9M20 13a8 8 0 0 1-14 4.5L4 15" {...stroke} />
          <Path d="M20 4v5h-5M4 20v-5h5" {...stroke} />
        </>
      )}
      {name === 'chevron-up' && <Path d="M5 15l7-7 7 7" {...stroke} strokeWidth={2.4} />}
      {name === 'chevron-left' && <Path d="M15 5l-7 7 7 7" {...stroke} strokeWidth={2.4} />}
      {name === 'close' && <Path d="M6 6l12 12M18 6 6 18" {...stroke} strokeWidth={2.4} />}
      {name === 'timer' && (
        <>
          <Circle cx={12} cy={13.5} r={7.5} {...stroke} />
          <Path d="M12 9.5v4l2.5 1.5M9.5 3h5" {...stroke} />
        </>
      )}
      {name === 'grid' && (
        <>
          <Rect x={4} y={4} width={16} height={16} rx={2.5} {...stroke} />
          <Path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16" {...stroke} strokeWidth={1.4} />
        </>
      )}
      {name === 'aspect' && (
        <>
          <Rect x={3.5} y={6} width={17} height={12} rx={2.5} {...stroke} />
          <Path d="M8 10v4M8 12h3" {...stroke} strokeWidth={1.6} />
        </>
      )}
      {name === 'exposure' && (
        <>
          <Circle cx={12} cy={12} r={4} {...stroke} />
          <Path
            d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"
            {...stroke}
          />
        </>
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
