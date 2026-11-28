/**
 * PanelUI's `Fab`, `Fab.Group` and `Fab.Action`, in Liquid Glass where the platform can draw it.
 *
 * - iOS: PanelUI's own glass button, and for a group its `native` layout (SwiftUI's menu).
 * - Android 13+: a round glass button, clear like PanelUI's iOS one, with the icon in the page's
 *   foreground colour. A group's button is the glass menu's trigger, so it morphs into the menu on
 *   press and back again; each `Fab.Action` is a row.
 * - Everywhere else, and without `glass`: PanelUI's `Fab`, unchanged.
 */
import {
  type FabActionProps,
  type FabGroupProps,
  type FabPlacement,
  type FabProps,
  type FabSize,
  Fab as PanelUIFab,
} from 'panelui-native/components/fab';
import { IconColorProvider } from 'panelui-native/icons';
import { Children, isValidElement, type ReactElement, type ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { Button, nativeGlassAvailable } from 'react-native-tabcn-glass';
import { useCSSVariable } from 'uniwind';
import { Menu } from './menu';

const DIAMETER: Record<FabSize, number> = { sm: 44, md: 56, lg: 64 };
const DEFAULT_OFFSET = 16;

function anchor(placement: FabPlacement, offset: number) {
  const base = { position: 'absolute' as const, bottom: offset };
  if (placement === 'bottom-left') return { ...base, left: offset };
  if (placement === 'bottom-center') return { ...base, alignSelf: 'center' as const };
  return { ...base, right: offset };
}

function androidGlass(glass: boolean | undefined) {
  return glass === true && Platform.OS === 'android' && nativeGlassAvailable;
}

function FabRoot(props: FabProps) {
  const { glass, icon, extended, placement = 'bottom-right', offset = DEFAULT_OFFSET } = props;
  // An extended button carries a label PanelUI lays out; the glass button is the round one.
  if (!androidGlass(glass) || extended) return <PanelUIFab {...props} />;
  return (
    <View style={anchor(placement, offset)} pointerEvents="box-none">
      <Button
        glass
        size="icon"
        // Clear glass, as PanelUI's iOS FAB is; a destructive one keeps its tint.
        variant={props.variant === 'destructive' ? 'destructive' : 'secondary'}
        disabled={props.disabled}
        onPress={props.onPress}
        accessibilityLabel={props.accessibilityLabel}
      >
        {icon}
      </Button>
    </View>
  );
}

function FabGroup(props: FabGroupProps) {
  const foreground = useCSSVariable('--color-foreground');
  if (Platform.OS === 'ios' && props.glass) return <PanelUIFab.Group {...props} layout="native" />;
  if (!androidGlass(props.glass)) return <PanelUIFab.Group {...props} />;

  const {
    icon,
    children,
    size = 'md',
    placement = 'bottom-right',
    offset = DEFAULT_OFFSET,
    open,
    onOpenChange,
    disabled,
    accessibilityLabel,
  } = props;
  const diameter = DIAMETER[size];
  const actions = Children.toArray(children).filter(
    (child): child is ReactElement<FabActionProps> =>
      isValidElement(child) && child.type === PanelUIFab.Action,
  );

  return (
    <View style={anchor(placement, offset)} pointerEvents="box-none">
      <Menu renderer="glass" open={open} onOpenChange={onOpenChange}>
        <Menu.Trigger>
          <Pressable
            disabled={disabled}
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel ?? 'Actions'}
            style={[styles.trigger, { width: diameter, height: diameter }]}
          >
            <IconColorProvider color={typeof foreground === 'string' ? foreground : '#000000'}>
              {icon as ReactNode}
            </IconColorProvider>
          </Pressable>
        </Menu.Trigger>
        <Menu.Content align="end" glass={{ trigger: true }}>
          {actions.map((action, index) => (
            <Menu.Item
              // biome-ignore lint/suspicious/noArrayIndexKey: actions have no ids of their own
              key={index}
              icon={action.props.icon}
              systemImage={action.props.systemImage}
              disabled={action.props.disabled}
              variant={action.props.destructive ? 'destructive' : 'default'}
              onSelect={action.props.onPress}
            >
              {action.props.label ?? ''}
            </Menu.Item>
          ))}
        </Menu.Content>
      </Menu>
    </View>
  );
}

/**
 * PanelUI's floating action button. With `glass`, a group opens Apple's menu on iOS and morphs into
 * the glass menu on Android 13+.
 */
export const Fab = Object.assign(FabRoot, {
  Group: FabGroup,
  Action: PanelUIFab.Action,
});

const styles = StyleSheet.create({
  trigger: { alignItems: 'center', justifyContent: 'center' },
});
