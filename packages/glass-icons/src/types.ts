import type { ComponentType, SVGProps } from 'react';
import type { SvgProps } from 'react-native-svg';

export type GradientStopSpec = {
  offset?: string;
  stopColor: string;
  stopOpacity?: number;
};

export type DefNodeSpec =
  | {
      tag: 'linearGradient';
      id: string;
      gradientUnits?: 'userSpaceOnUse' | 'objectBoundingBox';
      x1?: string | number;
      y1?: string | number;
      x2?: string | number;
      y2?: string | number;
      stops: GradientStopSpec[];
    }
  | {
      tag: 'mask';
      id: string;
      maskUnits?: 'userSpaceOnUse' | 'objectBoundingBox';
      x?: string | number;
      y?: string | number;
      width?: string | number;
      height?: string | number;
      children: BodyNodeSpec[];
    }
  | {
      tag: 'filter';
      id: string;
      x?: string | number;
      y?: string | number;
      width?: string | number;
      height?: string | number;
      filterUnits?: 'userSpaceOnUse' | 'objectBoundingBox';
      stdDeviation: string | number;
    };

export type BodyNodeSpec =
  | {
      tag: 'path';
      d: string;
      fill?: string;
      fillRule?: 'evenodd' | 'nonzero';
      stroke?: string;
      strokeWidth?: string | number;
      strokeLinecap?: 'round' | 'butt' | 'square';
      strokeLinejoin?: 'round' | 'miter' | 'bevel';
    }
  | {
      tag: 'rect';
      x: string | number;
      y: string | number;
      width: string | number;
      height: string | number;
      fill?: string;
    }
  | {
      tag: 'g';
      mask?: string;
      filter?: string;
      children: BodyNodeSpec[];
    };

export interface IconSpec {
  id: string;
  name: string;
  category: string;
  viewBox: string;
  defs: DefNodeSpec[];
  body: BodyNodeSpec[];
}

export interface GlassIconCommonProps {
  /** Width and height, in pixels on the web and points in React Native. Default: 24. */
  size?: number;
  /** Draws the frosted blur behind the glass layer. Turn it off in long lists on low-end Android. Default: true. */
  blur?: boolean;
  /** Scales the glass layer's opacity, from 0 (clear) to 1 (as drawn). Default: 1. */
  glassOpacity?: number;
  /**
   * Re-colours the dark base shapes from this hex colour (`#rgb` or `#rrggbb`); the glass, rim and
   * light highlights keep their own colours. Without it the icon is drawn as designed.
   */
  tint?: string;
  /** Names the icon for screen readers. Without a label the icon is decorative and hidden from them. */
  title?: string;
  /** Same as `title`; wins when both are set. */
  accessibilityLabel?: string;
}

export type GlassIconNativeProps = GlassIconCommonProps &
  Omit<SvgProps, 'width' | 'height' | 'color'>;
export type GlassIconWebProps = GlassIconCommonProps &
  Omit<SVGProps<SVGSVGElement>, 'width' | 'height' | 'ref' | 'color'>;
export type GlassIconProps = GlassIconNativeProps;
export type GlassIconComponent = ComponentType<GlassIconNativeProps>;
export type GlassIconWebComponent = ComponentType<GlassIconWebProps>;
