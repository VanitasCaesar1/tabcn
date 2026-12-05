import { type CSSProperties, memo } from 'react';
import { GlassIconWebBase } from './dom';
import { displayName } from './shared';
import type { GlassIconComponent, GlassIconNativeProps, IconSpec } from './types';

type StyleInput = CSSProperties | false | null | undefined | readonly StyleInput[];

/** Merges a React Native style (object or nested array) into one DOM style object. */
function flattenStyle(style: unknown): CSSProperties | undefined {
  if (!style || typeof style !== 'object') return undefined;
  if (!Array.isArray(style)) return style as CSSProperties;
  return (style as readonly StyleInput[]).reduce<CSSProperties>(
    (acc, item) => Object.assign(acc, flattenStyle(item)),
    {},
  );
}

/**
 * On Expo web, `./runtime` resolves here: the React Native props map onto a DOM `<svg>`. Layout
 * and event props carry over; native-only props (accessibilityRole, onLayout…) are dropped.
 */
function renderNativePropsOnWeb(spec: IconSpec, props: GlassIconNativeProps) {
  const {
    size,
    blur,
    glassOpacity,
    tint,
    colors,
    title,
    accessibilityLabel,
    style,
    testID,
    nativeID,
    onPress,
  } = props;
  const pointerEvents = props.pointerEvents as CSSProperties['pointerEvents'] | undefined;
  const flat = flattenStyle(style);
  const aria = Object.fromEntries(Object.entries(props).filter(([key]) => key.startsWith('aria-')));
  return (
    <GlassIconWebBase
      spec={spec}
      size={size}
      blur={blur}
      glassOpacity={glassOpacity}
      tint={tint}
      colors={colors}
      title={title}
      accessibilityLabel={accessibilityLabel}
      style={pointerEvents ? { ...flat, pointerEvents } : flat}
      id={nativeID}
      data-testid={testID}
      onClick={onPress ? (event) => onPress(event as never) : undefined}
      {...aria}
    />
  );
}

export function createGlassIcon(spec: IconSpec): GlassIconComponent {
  const component = memo(renderNativePropsOnWeb.bind(null, spec));
  component.displayName = displayName(spec);
  return component as unknown as GlassIconComponent;
}
