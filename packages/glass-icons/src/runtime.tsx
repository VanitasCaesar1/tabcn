import { memo, type ReactElement, useId } from 'react';
import Svg, {
  Defs,
  FeGaussianBlur,
  Filter,
  G,
  LinearGradient,
  Mask,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';
import {
  displayName,
  isGlassGradient,
  resolveStop,
  rewriteRef,
  stopOpacity,
  toUid,
} from './shared';
import type {
  BodyNodeSpec,
  DefNodeSpec,
  GlassIconColors,
  GlassIconComponent,
  GlassIconNativeProps,
  IconSpec,
} from './types';

function renderBodyNode(node: BodyNodeSpec, key: string, uid: string, blur: boolean): ReactElement {
  if (node.tag === 'path') {
    return (
      <Path
        key={key}
        d={node.d}
        fill={rewriteRef(node.fill, uid)}
        fillRule={node.fillRule}
        stroke={rewriteRef(node.stroke, uid)}
        strokeWidth={node.strokeWidth}
        strokeLinecap={node.strokeLinecap}
        strokeLinejoin={node.strokeLinejoin}
      />
    );
  }
  if (node.tag === 'rect') {
    return (
      <Rect
        key={key}
        x={node.x}
        y={node.y}
        width={node.width}
        height={node.height}
        fill={rewriteRef(node.fill, uid)}
      />
    );
  }
  const filterProp = blur ? rewriteRef(node.filter, uid) : undefined;
  return (
    <G key={key} mask={rewriteRef(node.mask, uid)} filter={filterProp}>
      {node.children.map((child, idx) => renderBodyNode(child, `${key}-${idx}`, uid, blur))}
    </G>
  );
}

function renderDefNode(
  def: DefNodeSpec,
  key: string,
  uid: string,
  blur: boolean,
  glassOpacity?: number,
  tint?: string,
  colors?: GlassIconColors,
): ReactElement | null {
  if (def.tag === 'filter') {
    if (!blur) return null;
    return (
      <Filter
        key={key}
        id={`${uid}-${def.id}`}
        x={def.x}
        y={def.y}
        width={def.width}
        height={def.height}
        filterUnits={def.filterUnits}
      >
        <FeGaussianBlur stdDeviation={def.stdDeviation} />
      </Filter>
    );
  }
  if (def.tag === 'mask') {
    return (
      <Mask
        key={key}
        id={`${uid}-${def.id}`}
        maskUnits={def.maskUnits}
        x={def.x}
        y={def.y}
        width={def.width}
        height={def.height}
      >
        {def.children.map((child, idx) => renderBodyNode(child, `${key}-m-${idx}`, uid, blur))}
      </Mask>
    );
  }
  const glass = isGlassGradient(def.stops);
  return (
    <LinearGradient
      key={key}
      id={`${uid}-${def.id}`}
      gradientUnits={def.gradientUnits}
      x1={def.x1}
      y1={def.y1}
      x2={def.x2}
      y2={def.y2}
    >
      {def.stops.map((s, idx) => (
        <Stop
          key={`${key}-${s.offset ?? '0'}-${s.stopColor}-${s.stopOpacity ?? 1}`}
          offset={s.offset}
          stopColor={resolveStop(def, idx, colors, tint).color}
          stopOpacity={stopOpacity(s, glass, glassOpacity)}
        />
      ))}
    </LinearGradient>
  );
}

function GlassIconBase({
  spec,
  size = 24,
  blur = true,
  glassOpacity,
  tint,
  colors,
  title,
  accessibilityLabel,
  ...rest
}: GlassIconNativeProps & { spec: IconSpec }) {
  const uid = toUid(useId());
  const label = accessibilityLabel ?? title;

  return (
    <Svg
      width={size}
      height={size}
      viewBox={spec.viewBox}
      {...(label
        ? { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel: label }
        : {
            accessibilityElementsHidden: true,
            importantForAccessibility: 'no-hide-descendants' as const,
          })}
      {...rest}
    >
      <Defs>
        {spec.defs.map((def, idx) =>
          renderDefNode(def, `d-${idx}`, uid, blur, glassOpacity, tint, colors),
        )}
      </Defs>
      {spec.body.map((node, idx) => renderBodyNode(node, `b-${idx}`, uid, blur))}
    </Svg>
  );
}

function renderWithSpec(spec: IconSpec, props: GlassIconNativeProps) {
  return <GlassIconBase spec={spec} {...props} />;
}

export function createGlassIcon(spec: IconSpec): GlassIconComponent {
  const component = memo(renderWithSpec.bind(null, spec));
  component.displayName = displayName(spec);
  return component;
}
