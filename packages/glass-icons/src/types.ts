import type { ComponentType } from 'react';
import type { SvgProps } from 'react-native-svg';
import type { GlassIconCommonProps } from './spec-types';

export * from './spec-types';

export type GlassIconNativeProps = GlassIconCommonProps &
  Omit<SvgProps, 'width' | 'height' | 'color'>;
export type GlassIconProps = GlassIconNativeProps;
export type GlassIconComponent = ComponentType<GlassIconNativeProps>;
