import Svg, { Path } from 'react-native-svg';
import { ICONS, type IconName } from '../core/icons';

export function Icon({
  name,
  size = 18,
  color,
  strokeWidth = 2,
}: {
  name: IconName;
  size?: number;
  color: string;
  strokeWidth?: number;
}) {
  const def = ICONS[name];
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" pointerEvents="none">
      {def.paths.map((d) =>
        def.fill ? (
          <Path key={d} d={d} fill={color} />
        ) : (
          <Path
            key={d}
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ),
      )}
    </Svg>
  );
}
