/**
 * The glass renderer: a fork of rit3zh/expo-glass-custom-menu's native Liquid Glass menu
 * (in `react-native-tabcn-glass`'s `android/`, MIT, see its NOTICE), drawing its own native rows
 * from the model.
 */
import {
  Children,
  type ComponentType,
  cloneElement,
  type ReactElement,
  type ReactNode,
  type Ref,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import { Pressable, StyleSheet, View, type ViewProps } from 'react-native';
import { nativeGlassAvailable, requireGlassView } from 'react-native-tabcn-glass';
import { type GlassItem, toGlassItems } from '../glass-items';
import type { MenuGlassOptions } from '../parts';
import { useMenuScheme } from '../scheme';
import type { RenderMenuProps } from './types';

/** Half the side of the square a context menu grows from, around the finger, in points. */
const PRESS_HALF = 22;

/** Must match `IconHostId` in `GlassMenuAndroidView.kt`. */
const ICON_HOST_ID = 'tabcn-menu-icons';

interface GlassHandle {
  open: (x?: number, y?: number, width?: number, height?: number) => Promise<void>;
  close: () => Promise<void>;
}

interface NativeGlassProps extends ViewProps {
  ref?: Ref<GlassHandle>;
  items: GlassItem[];
  colorScheme: 'light' | 'dark';
  glass: boolean;
  config: Record<string, unknown>;
  triggerConfig: Record<string, unknown>;
  onItemSelect: (event: { nativeEvent: { id: string; index: number; title: string } }) => void;
  onMenuOpenChange: (event: { nativeEvent: { open: boolean } }) => void;
  onGlassUnavailable: () => void;
  children?: ReactNode;
}

// The shared module in react-native-tabcn-glass. Null wherever it isn't linked or can't draw.
const NativeGlass: ComponentType<NativeGlassProps> | null =
  requireGlassView<NativeGlassProps>('GlassMenuAndroidView');

export function glassAvailable(): boolean {
  return nativeGlassAvailable;
}

function configs(glass: MenuGlassOptions | undefined) {
  const config: Record<string, unknown> = {};
  if (glass?.blur !== undefined) config.blur = glass.blur;
  if (glass?.tintColor !== undefined) config.tintColor = glass.tintColor;
  if (glass?.tintOpacity !== undefined) config.tintOpacity = glass.tintOpacity;
  if (glass?.jelly !== undefined) config.jelly = glass.jelly;
  if (glass?.speed !== undefined) config.speed = glass.speed;
  const triggerConfig: Record<string, unknown> = {};
  if (glass?.morphOrigin !== undefined) triggerConfig.morphOrigin = glass.morphOrigin;
  if (glass?.triggerTintColor !== undefined) triggerConfig.tintColor = glass.triggerTintColor;
  if (glass?.triggerTintOpacity !== undefined) triggerConfig.tintOpacity = glass.triggerTintOpacity;
  return { config, triggerConfig };
}

export function GlassMenu(props: RenderMenuProps) {
  return <GlassAnchor {...props} context={false} />;
}

/**
 * The glass context menu: a long press on the content opens the glass menu, grown from the finger,
 * over a frosted screen. A short press still runs the trigger's `onPress`. There is no lifted
 * preview yet (docs/designs/menu.md, Deferred).
 */
export function GlassContextMenu(props: RenderMenuProps) {
  return <GlassAnchor {...props} context />;
}

function GlassAnchor({
  trigger,
  content,
  model,
  open,
  defaultOpen,
  onOpenChange,
  onGlassUnavailable,
  context,
}: RenderMenuProps & { context: boolean }) {
  const native = useRef<GlassHandle>(null);
  const mode = useMenuScheme();
  const reported = useRef(false);
  const glass = (content.props as { glass?: MenuGlassOptions }).glass;
  const { items, icons } = useMemo(() => toGlassItems(model.nodes, mode), [model.nodes, mode]);
  const { config, triggerConfig } = useMemo(() => {
    const made = configs(glass);
    // A context menu grows from where the finger is, not from the middle of a large card.
    if (context && made.triggerConfig.morphOrigin === undefined)
      made.triggerConfig.morphOrigin = 'press';
    return made;
  }, [glass, context]);

  // The native session owns the open state. A controlled `open` is forwarded to it, and only what
  // it reports back reaches `onOpenChange`.
  useEffect(() => {
    if (open === undefined || open === reported.current) return;
    if (open) void native.current?.open();
    else void native.current?.close();
  }, [open]);

  // Read once on mount, like PanelUI's `defaultOpen`.
  const openOnMount = useRef(defaultOpen);
  useEffect(() => {
    if (openOnMount.current) void native.current?.open();
  }, []);

  if (!NativeGlass) return null;

  // A context menu opens from the finger: a small square at the long-press point, in window points.
  const openAt = (x?: number, y?: number) => {
    if (x === undefined || y === undefined) void native.current?.open();
    else void native.current?.open(x - PRESS_HALF, y - PRESS_HALF, PRESS_HALF * 2, PRESS_HALF * 2);
  };

  const anchor = (
    <NativeGlass
      ref={native}
      // For a context menu the engine is an invisible layer over the content: anything inside its
      // view is treated as a trigger that turns into the menu, and the content must stay put.
      style={context ? StyleSheet.absoluteFill : styles.trigger}
      pointerEvents={context ? 'none' : undefined}
      items={items}
      colorScheme={mode}
      glass={glass?.trigger === true}
      config={config}
      triggerConfig={triggerConfig}
      onItemSelect={({ nativeEvent }) => {
        // The native side closes the menu itself unless the row is `keepOpen`.
        model.actions.get(nativeEvent.id)?.run();
      }}
      onMenuOpenChange={({ nativeEvent }) => {
        if (nativeEvent.open === reported.current) return;
        reported.current = nativeEvent.open;
        onOpenChange?.(nativeEvent.open);
      }}
      onGlassUnavailable={() => onGlassUnavailable?.()}
    >
      {context ? null : menuOpener(trigger, () => openAt())}
      {/* React icons, drawn by the native side into their rows. Never on screen themselves. */}
      <View
        nativeID={ICON_HOST_ID}
        collapsable={false}
        pointerEvents="none"
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden
        style={styles.iconHost}
      >
        {icons.map((icon, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: slots are positional by design
          <View key={index} collapsable={false} style={styles.iconSlot}>
            {icon}
          </View>
        ))}
      </View>
    </NativeGlass>
  );

  if (!context) return anchor;
  return (
    // The engine's layer goes underneath: it draws nothing at rest, and on top it would take the
    // touches the content needs.
    <View style={styles.context}>
      {anchor}
      {contextOpener(trigger, openAt)}
    </View>
  );
}

/** The menu's trigger is the caller's control, cloned so its press opens the menu. */
function menuOpener(trigger: ReactElement, openMenu: () => void) {
  const child = Children.only(
    (trigger.props as { children: ReactElement }).children,
  ) as ReactElement<{
    onPress?: (...args: unknown[]) => void;
  }>;
  return cloneElement(child, {
    onPress: (...args: unknown[]) => {
      child.props.onPress?.(...args);
      openMenu();
    },
  });
}

/**
 * The context menu's trigger is a region: PanelUI's `ContextMenu.Trigger` props (style, `delay`,
 * `onPress`, `disabled`) on a pressable that opens the menu on a long press.
 */
function contextOpener(trigger: ReactElement, openMenu: (x?: number, y?: number) => void) {
  const {
    children,
    onPress,
    delay,
    disabled,
    anchor: _anchor,
    slop: _slop,
    haptics: _haptics,
    onKeyDown: _onKeyDown,
    ...viewProps
  } = trigger.props as Record<string, unknown> & {
    children?: ReactNode;
    onPress?: () => void;
    delay?: number;
    disabled?: boolean;
  };
  return (
    <Pressable
      {...viewProps}
      disabled={disabled}
      onPress={onPress}
      onLongPress={({ nativeEvent }) => openMenu(nativeEvent.pageX, nativeEvent.pageY)}
      delayLongPress={delay ?? 400}
      accessibilityActions={[{ name: 'longpress', label: 'Show actions' }]}
      onAccessibilityAction={({ nativeEvent }) => {
        if (nativeEvent.actionName === 'longpress') openMenu();
      }}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // A context menu's trigger is a region the caller lays out (a card, a row), so it stretches.
  context: { alignSelf: 'stretch' },
  // Hugs the caller's control, as PanelUI's trigger does by cloning it.
  trigger: { alignSelf: 'flex-start' },
  iconHost: { position: 'absolute', left: 0, top: 0 },
  iconSlot: { alignSelf: 'flex-start' },
});
