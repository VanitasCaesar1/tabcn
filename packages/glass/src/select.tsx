/**
 * PanelUI's `Select`, as iOS 26's pop-up button.
 *
 * With `glass`, the trigger is a glass capsule showing the chosen option and a ⌃⌄ chevron, and a
 * press turns it into a glass menu of the options, the chosen one checked:
 *
 * - iOS 26: Apple's own (`@expo/ui`): a glass `Menu` holding an inline `Picker`, so the menu, its
 *   checkmark and the morph out of the button are the system's.
 * - Android 13+: this package's glass engine, the same one `react-native-tabcn-menu` draws with:
 *   the capsule swells under the finger and morphs into the menu.
 * - Everywhere else: PanelUI's `Select`, as without `glass`.
 *
 * Options come from the `Select.Item` and `Select.Group` children, as PanelUI reads them; they must
 * be written out, not rendered by a list component. `searchable` keeps PanelUI's select, which has
 * the filter field. The menu ignores PanelUI's sheet, overlay and class props (a development
 * warning names them).
 */

import {
  type SelectProps as PanelSelectProps,
  Select as PanelUISelect,
  type SelectGroupProps,
  type SelectItemProps,
} from 'panelui-native/components/select';
import { ChevronsUpDownIcon } from 'panelui-native/icons';
import {
  Children,
  Fragment,
  isValidElement,
  type ReactNode,
  type Ref,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type ViewProps } from 'react-native';
import { useCSSVariable, useResolveClassNames } from 'uniwind';
import { BUTTON_JELLY, BUTTON_METRICS, BUTTON_SHINE } from './metrics';
import { nativeGlassAvailable, requireGlassView } from './native';
import { useGlassScheme } from './scheme';
import { iosGlass, swiftUI, swiftUIExtras } from './swiftui';
import { warnOnce } from './warn';

export interface SelectProps extends PanelSelectProps {
  /** Draw the trigger as a glass pop-up button that opens a glass menu. */
  glass?: boolean;
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectOptionGroup {
  label?: string;
  options: SelectOption[];
}

/** PanelUI props the glass menu has no place for. */
const IGNORED = [
  'presentation',
  'title',
  'sheetProps',
  'contentWidth',
  'offset',
  'native',
  'nativeAppearance',
  'triggerClassName',
  'valueClassName',
  'placeholderClassName',
  'listClassName',
] as const;

function SelectRoot({ glass = false, ...props }: SelectProps) {
  if (!glass) return <PanelUISelect {...props} />;
  if (props.searchable) {
    if (__DEV__) warnOnce('Select glass has no filter field: `searchable` keeps PanelUI’s select.');
    return <PanelUISelect {...props} />;
  }
  return <GlassSelect {...props} />;
}

function GlassSelect(props: PanelSelectProps) {
  const [failed, setFailed] = useState(false);
  const groups = useMemo(() => readOptions(props.children), [props.children]);
  if (__DEV__) {
    const ignored = IGNORED.filter((name) => props[name] !== undefined);
    if (ignored.length > 0) {
      warnOnce(`Select glass draws the system’s menu: ${ignored.join(', ')} are not used.`);
    }
  }
  if (Platform.OS === 'ios' && iosGlass() && swiftUIExtras()) {
    return <IosSelect {...props} groups={groups} />;
  }
  if (Platform.OS === 'android' && NativeGlass && nativeGlassAvailable && !failed) {
    return <AndroidSelect {...props} groups={groups} onGlassUnavailable={() => setFailed(true)} />;
  }
  return <PanelUISelect {...props} />;
}

/** The options as written: loose items form a group without a heading. */
export function readOptions(children: ReactNode): SelectOptionGroup[] {
  const groups: SelectOptionGroup[] = [];
  let loose: SelectOptionGroup | null = null;
  const walk = (nodes: ReactNode, into: SelectOptionGroup | null) => {
    for (const child of Children.toArray(nodes)) {
      if (!isValidElement(child)) continue;
      if (child.type === Fragment) {
        walk((child.props as { children?: ReactNode }).children, into);
      } else if (child.type === PanelUISelect.Group) {
        const { label, children: items } = child.props as SelectGroupProps & {
          children?: ReactNode;
        };
        const group: SelectOptionGroup = { label, options: [] };
        groups.push(group);
        loose = null;
        walk(items, group);
      } else if (child.type === PanelUISelect.Item) {
        const { value, label, disabled } = child.props as SelectItemProps;
        let target = into;
        if (!target) {
          if (!loose) {
            loose = { options: [] };
            groups.push(loose);
          }
          target = loose;
        }
        target.options.push({ value, label, disabled: disabled || undefined });
      }
    }
  };
  walk(children, null);
  return groups;
}

function labelOf(groups: SelectOptionGroup[], value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  for (const group of groups) {
    for (const option of group.options) if (option.value === value) return option.label;
  }
  return undefined;
}

type GlassSelectProps = PanelSelectProps & { groups: SelectOptionGroup[] };

/**
 * Apple's pop-up button: a `Menu` whose label is the chosen option and ⌃⌄, holding an inline
 * `Picker` that draws the checkmark. A standalone menu-style `Picker` draws no glass and can't show
 * a placeholder, so the `Menu` carries both.
 */
function IosSelect({
  value,
  valueLabel,
  onValueChange,
  placeholder = 'Select an option',
  disabled,
  size = 'md',
  className,
  groups,
}: GlassSelectProps) {
  const box = useResolveClassNames(className ?? '');
  const [picks, setPicks] = useState(0);
  const ui = swiftUI();
  const more = swiftUIExtras();
  if (!ui || !more) return null;
  const { Host, Text: SwiftText } = ui;
  const { Menu, Section, HStack, Image } = more;
  const shown = valueLabel ?? labelOf(groups, value);
  const fontSize = BUTTON_METRICS[size === 'xl' ? 'lg' : size].fontSize;
  return (
    <View style={box}>
      <Host matchContents>
        <Menu
          label={
            <HStack spacing={6}>
              <SwiftText
                modifiers={[
                  more.font({ size: fontSize }),
                  more.foregroundStyle({
                    type: 'hierarchical',
                    style: shown ? 'primary' : 'secondary',
                  }),
                ]}
              >
                {shown ?? placeholder}
              </SwiftText>
              <Image
                systemName="chevron.up.chevron.down"
                size={Math.round(fontSize * 0.75)}
                modifiers={[more.foregroundStyle({ type: 'hierarchical', style: 'secondary' })]}
              />
            </HStack>
          }
          modifiers={[
            ui.buttonStyle('glass'),
            ui.controlSize(IOS_CONTROL_SIZE[size]),
            ...(disabled ? [ui.disabled(true)] : []),
          ]}
        >
          {groups.map((group, index) => (
            // Toggles, not a Picker: inside a menu SwiftUI drops a picker's section headings and
            // ignores `disabled` on its rows. A toggle in a menu is drawn as a picker's row is:
            // Apple's checkmark leading, every row indented alike.
            <Section
              // biome-ignore lint/suspicious/noArrayIndexKey: groups are positional
              key={index}
              {...(group.label ? { title: group.label } : {})}
            >
              {group.options.map((item) => (
                <ui.Toggle
                  // Remounted on every pick: a press on the checked row turns its toggle off
                  // natively while the value stays, and only a fresh toggle shows the value again.
                  key={`${item.value}:${picks}`}
                  label={item.label}
                  isOn={item.value === value}
                  onIsOnChange={() => {
                    setPicks((count) => count + 1);
                    if (item.value !== value) onValueChange(item.value);
                  }}
                  modifiers={item.disabled ? [ui.disabled(true)] : []}
                />
              ))}
            </Section>
          ))}
        </Menu>
      </Host>
    </View>
  );
}

const IOS_CONTROL_SIZE = {
  xs: 'mini',
  sm: 'small',
  md: 'regular',
  lg: 'large',
  xl: 'extraLarge',
} as const;

interface GlassHandle {
  open: () => Promise<void>;
  close: () => Promise<void>;
}

/** A row as `GlassMenuItemRecord.kt` takes it. */
interface NativeItem {
  id: string;
  title: string;
  checked?: boolean;
  disabled?: boolean;
  separator?: boolean;
  heading?: boolean;
}

interface NativeSelectProps extends ViewProps {
  ref?: Ref<GlassHandle>;
  items: NativeItem[];
  colorScheme: 'light' | 'dark';
  glass: boolean;
  config: Record<string, unknown>;
  triggerConfig: Record<string, unknown>;
  onItemSelect: (event: { nativeEvent: { id: string } }) => void;
  onMenuOpenChange: (event: { nativeEvent: { open: boolean } }) => void;
  onGlassUnavailable: () => void;
  children?: ReactNode;
}

const NativeGlass = requireGlassView<NativeSelectProps>('GlassMenuAndroidView');

/** Row ids for options; headings and separators get ids no option value can take. */
const OPTION = 'option:';

export function toNativeItems(groups: SelectOptionGroup[], value: string | undefined) {
  const items: NativeItem[] = [];
  groups.forEach((group, index) => {
    if (index > 0) items.push({ id: `separator:${index}`, title: '', separator: true });
    if (group.label) items.push({ id: `heading:${index}`, title: group.label, heading: true });
    for (const option of group.options) {
      items.push({
        id: OPTION + option.value,
        title: option.label,
        checked: option.value === value,
        disabled: option.disabled,
      });
    }
  });
  return items;
}

function AndroidSelect({
  value,
  valueLabel,
  onValueChange,
  onOpenChange,
  placeholder = 'Select an option',
  disabled,
  size = 'md',
  className,
  groups,
  onGlassUnavailable,
}: GlassSelectProps & { onGlassUnavailable: () => void }) {
  const native = useRef<GlassHandle>(null);
  const scheme = useGlassScheme();
  const foreground = useCSSVariable('--color-foreground');
  const muted = useCSSVariable('--color-muted-foreground');
  const [open, setOpen] = useState(false);
  const items = useMemo(() => toNativeItems(groups, value), [groups, value]);
  const box = useResolveClassNames(className ?? '');
  const metrics = BUTTON_METRICS[size];
  const shown = valueLabel ?? labelOf(groups, value);
  const text = typeof foreground === 'string' ? foreground : undefined;
  const secondary = typeof muted === 'string' ? muted : undefined;
  if (!NativeGlass) return null;
  const slop = Math.max(0, (44 - metrics.height) / 2);
  const chevron = Math.round(metrics.fontSize * CHEVRON_SCALE);
  const chevronMargin = (chevron * 7) / 24;
  return (
    <View style={box}>
      <NativeGlass
        ref={native}
        items={items}
        colorScheme={scheme}
        glass
        config={{}}
        // The clear glass of a glass button, as iOS draws a pop-up button's.
        triggerConfig={
          scheme === 'dark'
            ? { tintColor: '#000000', tintOpacity: 0.45, jelly: BUTTON_JELLY, shine: BUTTON_SHINE }
            : { jelly: BUTTON_JELLY, shine: BUTTON_SHINE }
        }
        onItemSelect={({ nativeEvent }) => {
          if (!nativeEvent.id.startsWith(OPTION)) return;
          const next = nativeEvent.id.slice(OPTION.length);
          if (next !== value) onValueChange(next);
        }}
        onMenuOpenChange={({ nativeEvent }) => {
          setOpen(nativeEvent.open);
          onOpenChange?.(nativeEvent.open);
        }}
        onGlassUnavailable={onGlassUnavailable}
        style={[
          styles.capsule,
          scheme === 'light' && { borderRadius: metrics.height / 2, boxShadow: CLEAR_SHADOW },
          disabled && styles.disabled,
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={shown ?? placeholder}
          accessibilityState={{ disabled: !!disabled, expanded: open }}
          disabled={disabled}
          onPress={() => void native.current?.open()}
          hitSlop={{ top: slop, bottom: slop }}
          style={[
            styles.trigger,
            {
              height: metrics.height,
              paddingLeft: metrics.paddingX,
              // The icon's own margin makes up the rest of iOS's 14pt.
              paddingRight: Math.max(0, metrics.paddingX + 2 - chevronMargin),
            },
          ]}
        >
          {({ pressed }) => (
            <View style={[styles.row, { opacity: pressed ? 0.7 : 1 }]}>
              <Text
                numberOfLines={1}
                style={{
                  fontSize: metrics.fontSize,
                  color: shown ? text : secondary,
                }}
              >
                {shown ?? placeholder}
              </Text>
              <ChevronsUpDownIcon size={chevron} strokeWidth={CHEVRON_STROKE} color={secondary} />
            </View>
          )}
        </Pressable>
      </NativeGlass>
    </View>
  );
}

const CLEAR_SHADOW = '0px 2px 8px rgba(0, 0, 0, 0.12)';

/**
 * iOS's ⌃⌄ beside 17pt text is 8pt wide and 12pt tall with a 1.7pt stroke (iOS 26.5). Lucide's
 * glyph fills 10 of its 24 units across, 7 units in from each side; at 19pt it matches.
 */
const CHEVRON_SCALE = 19 / 17;
const CHEVRON_STROKE = 2.2;

export const Select = Object.assign(SelectRoot, {
  Item: PanelUISelect.Item,
  Group: PanelUISelect.Group,
});

const styles = StyleSheet.create({
  capsule: { alignSelf: 'flex-start' },
  trigger: { justifyContent: 'center' },
  // About 8pt from the text to the chevron's ink, as on iOS; the icon's margin is most of it.
  row: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  disabled: { opacity: 0.5 },
});
