import { type CSSProperties, memo, type ReactElement, useId } from 'react';
import { displayName, isGlassGradient, rewriteRef, stopOpacity, tintStop, toUid } from './shared';
import type {
  BodyNodeSpec,
  DefNodeSpec,
  GlassIconComponent,
  GlassIconNativeProps,
  GlassIconWebComponent,
  GlassIconWebProps,
  IconSpec,
} from './types';

function renderBodyNode(node: BodyNodeSpec, key: string, uid: string, blur: boolean): ReactElement {
  if (node.tag === 'path') {
    return (
      <path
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
      <rect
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
    <g key={key} mask={rewriteRef(node.mask, uid)} filter={filterProp}>
      {node.children.map((child, idx) => renderBodyNode(child, `${key}-${idx}`, uid, blur))}
    </g>
  );
}

function renderDefNode(
  def: DefNodeSpec,
  key: string,
  uid: string,
  blur: boolean,
  glassOpacity?: number,
  tint?: string,
): ReactElement | null {
  if (def.tag === 'filter') {
    if (!blur) return null;
    return (
      <filter
        key={key}
        id={`${uid}-${def.id}`}
        x={def.x}
        y={def.y}
        width={def.width}
        height={def.height}
        filterUnits={def.filterUnits}
      >
        <feGaussianBlur stdDeviation={def.stdDeviation} />
      </filter>
    );
  }
  if (def.tag === 'mask') {
    return (
      <mask
        key={key}
        id={`${uid}-${def.id}`}
        maskUnits={def.maskUnits}
        x={def.x}
        y={def.y}
        width={def.width}
        height={def.height}
      >
        {def.children.map((child, idx) => renderBodyNode(child, `${key}-m-${idx}`, uid, blur))}
      </mask>
    );
  }
  const glass = isGlassGradient(def.stops);
  return (
    <linearGradient
      key={key}
      id={`${uid}-${def.id}`}
      gradientUnits={def.gradientUnits}
      x1={def.x1}
      y1={def.y1}
      x2={def.x2}
      y2={def.y2}
    >
      {def.stops.map((s) => (
        <stop
          key={`${key}-${s.offset ?? '0'}-${s.stopColor}-${s.stopOpacity ?? 1}`}
          offset={s.offset}
          stopColor={tintStop(s.stopColor, tint)}
          stopOpacity={stopOpacity(s, glass, glassOpacity)}
        />
      ))}
    </linearGradient>
  );
}

function GlassIconWebBase({
  spec,
  size = 24,
  blur = true,
  glassOpacity,
  tint,
  title,
  accessibilityLabel,
  ...rest
}: GlassIconWebProps & { spec: IconSpec }) {
  const uid = toUid(useId());
  const label = accessibilityLabel ?? title;
  const titleId = label ? `${uid}-${spec.id}-title` : undefined;

  return (
    // biome-ignore lint/a11y/noSvgWithoutTitle: a labelled icon gets a <title>; an unlabelled one is aria-hidden.
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={spec.viewBox}
      role="img"
      aria-labelledby={titleId}
      aria-hidden={label ? undefined : true}
      {...rest}
    >
      {label ? <title id={titleId}>{label}</title> : null}
      <defs>
        {spec.defs.map((def, idx) => renderDefNode(def, `d-${idx}`, uid, blur, glassOpacity, tint))}
      </defs>
      {spec.body.map((node, idx) => renderBodyNode(node, `b-${idx}`, uid, blur))}
    </svg>
  );
}

function renderWebWithSpec(spec: IconSpec, props: GlassIconWebProps) {
  return <GlassIconWebBase spec={spec} {...props} />;
}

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

export function createGlassIconWeb(spec: IconSpec): GlassIconWebComponent {
  const component = memo(renderWebWithSpec.bind(null, spec));
  component.displayName = displayName(spec);
  return component;
}

export function createGlassIcon(spec: IconSpec): GlassIconComponent {
  const component = memo(renderNativePropsOnWeb.bind(null, spec));
  component.displayName = displayName(spec);
  return component as unknown as GlassIconComponent;
}
