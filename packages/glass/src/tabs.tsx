/**
 * PanelUI's `Tabs`, with the segmented strip drawn as iOS's segmented control where it can be.
 *
 * With `glass` and `variant="segmented"`:
 * - iOS with `@expo/ui`: SwiftUI's segmented picker (glass on iOS 26).
 * - Android 13+: the same control drawn natively; the white pill turns into the lens while dragged.
 * - Everywhere else, and for any other variant: PanelUI's `Tabs`, unchanged.
 *
 * In glass mode the native control replaces `Tabs.List` and the selected `Tabs.Content` shows below
 * it. Triggers need string labels; swiping between panels and `keepMounted` don't apply.
 */
import {
  type TabsProps as PanelTabsProps,
  Tabs as PanelUITabs,
} from 'panelui-native/components/tabs';
import {
  Children,
  type ComponentProps,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useState,
} from 'react';
import { Platform, StyleSheet, View, type ViewProps } from 'react-native';
import { SEGMENTED_METRICS } from './metrics';
import { nativeGlassAvailable, requireGlassView } from './native';
import { useGlassScheme } from './scheme';
import { swiftUI } from './swiftui';
import { warnOnce } from './warn';

export interface TabsProps extends PanelTabsProps {
  /**
   * With `variant="segmented"`, draw the strip as iOS's segmented control: Apple's own on iOS, the
   * matching native control on Android 13+, PanelUI's strip anywhere else.
   */
  glass?: boolean;
}

interface NativeSegmentedProps extends ViewProps {
  segments: string[];
  selectedIndex: number;
  disabled: boolean;
  colorScheme: 'light' | 'dark';
  metrics: typeof SEGMENTED_METRICS;
  onSegmentSelect: (event: { nativeEvent: { index: number } }) => void;
  onGlassUnavailable: () => void;
}

const NativeSegmented = requireGlassView<NativeSegmentedProps>('GlassSegmentedView');

type TriggerProps = ComponentProps<typeof PanelUITabs.Trigger>;
type ContentProps = ComponentProps<typeof PanelUITabs.Content>;

/** Every element below `node`, with fragments opened. */
function elements(node: ReactNode): ReactElement<Record<string, unknown>>[] {
  return Children.toArray(node).flatMap((child) => {
    if (!isValidElement<Record<string, unknown>>(child)) return [];
    if (child.type === Fragment) return elements(child.props.children as ReactNode);
    return [child];
  });
}

function TabsRoot({ glass = false, ...props }: TabsProps) {
  const [glassFailed, setGlassFailed] = useState(false);
  if (!glass || props.variant !== 'segmented') return <PanelUITabs {...props} />;

  const parts = elements(props.children);
  const list = parts.find((part) => part.type === PanelUITabs.List);
  const triggers = elements(list?.props.children as ReactNode).filter(
    (part) => part.type === PanelUITabs.Trigger,
  ) as unknown as ReactElement<TriggerProps>[];
  const labels = triggers.map((trigger) => trigger.props.children);
  const strings = labels.every((label) => typeof label === 'string');
  if (!strings || triggers.length === 0) {
    warnOnce("Tabs glass needs a string label in every `Tabs.Trigger`; drawing PanelUI's strip.");
    return <PanelUITabs {...props} />;
  }

  const ios = Platform.OS === 'ios' && swiftUI() !== null;
  const android = NativeSegmented !== null && nativeGlassAvailable && !glassFailed;
  if (!ios && !android) return <PanelUITabs {...props} />;

  return (
    <GlassTabs
      {...props}
      parts={parts}
      triggers={triggers}
      ios={ios}
      onGlassUnavailable={() => setGlassFailed(true)}
    />
  );
}

function GlassTabs({
  value: valueProp,
  defaultValue,
  onValueChange,
  parts,
  triggers,
  ios,
  onGlassUnavailable,
  style,
}: PanelTabsProps & {
  parts: ReactElement<Record<string, unknown>>[];
  triggers: ReactElement<TriggerProps>[];
  ios: boolean;
  onGlassUnavailable: () => void;
}) {
  const scheme = useGlassScheme();
  const [internal, setInternal] = useState(defaultValue);
  const value = valueProp ?? internal;
  const values = triggers.map((trigger) => trigger.props.value);
  const labels = triggers.map((trigger) => String(trigger.props.children));
  const select = (next: string) => {
    if (valueProp === undefined) setInternal(next);
    onValueChange?.(next);
  };
  const panel = parts.find(
    (part) =>
      part.type === PanelUITabs.Content && (part.props as unknown as ContentProps).value === value,
  );

  return (
    <View style={[styles.tabs, style]}>
      {ios ? (
        <IosSegmented values={values} labels={labels} value={value} onSelect={select} />
      ) : (
        <AndroidSegmented
          labels={labels}
          index={Math.max(0, values.indexOf(value))}
          scheme={scheme}
          onSelect={(index) => {
            const next = values[index];
            if (next !== undefined) select(next);
          }}
          onGlassUnavailable={onGlassUnavailable}
        />
      )}
      {panel ? (
        <View style={styles.panel}>{(panel.props as unknown as ContentProps).children}</View>
      ) : null}
    </View>
  );
}

function IosSegmented({
  values,
  labels,
  value,
  onSelect,
}: {
  values: string[];
  labels: string[];
  value: string;
  onSelect: (value: string) => void;
}) {
  const ui = swiftUI();
  if (!ui) return null;
  const { Host, Picker, Text } = ui;
  return (
    <Host matchContents={{ vertical: true }} style={styles.iosHost}>
      <Picker
        selection={value}
        onSelectionChange={(next: string) => onSelect(next)}
        modifiers={[ui.pickerStyle('segmented')]}
      >
        {values.map((item, index) => (
          <Text key={item} modifiers={[ui.tag(item)]}>
            {labels[index]}
          </Text>
        ))}
      </Picker>
    </Host>
  );
}

function AndroidSegmented({
  labels,
  index,
  scheme,
  onSelect,
  onGlassUnavailable,
}: {
  labels: string[];
  index: number;
  scheme: 'light' | 'dark';
  onSelect: (index: number) => void;
  onGlassUnavailable: () => void;
}) {
  if (!NativeSegmented) return null;
  const { height, overflow } = SEGMENTED_METRICS;
  return (
    // A tab list to assistive technology, one tab per segment.
    // Laid out at iOS's 32pt; the native view's overflow keeps the touch area larger.
    <View accessibilityRole="tablist" style={{ height }}>
      <NativeSegmented
        segments={labels}
        selectedIndex={index}
        disabled={false}
        colorScheme={scheme}
        metrics={SEGMENTED_METRICS}
        onSegmentSelect={({ nativeEvent }) => onSelect(nativeEvent.index)}
        onGlassUnavailable={onGlassUnavailable}
        style={[
          styles.native,
          { top: -overflow, bottom: -overflow, left: -overflow, right: -overflow },
        ]}
      />
      <View style={styles.a11yRow} pointerEvents="none">
        {labels.map((label, at) => (
          <View
            key={label}
            accessible
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected: at === index }}
            accessibilityActions={[{ name: 'activate' }]}
            onAccessibilityAction={() => onSelect(at)}
            style={styles.a11ySegment}
          />
        ))}
      </View>
    </View>
  );
}

export const Tabs = Object.assign(TabsRoot, {
  List: PanelUITabs.List,
  Trigger: PanelUITabs.Trigger,
  Content: PanelUITabs.Content,
});

const styles = StyleSheet.create({
  tabs: { gap: 12 },
  panel: { flexShrink: 1 },
  iosHost: { alignSelf: 'stretch' },
  native: { position: 'absolute' },
  // Invisible, touch-through boxes over the segments, so TalkBack can reach each one.
  a11yRow: { ...StyleSheet.absoluteFill, flexDirection: 'row' },
  a11ySegment: { flex: 1 },
});
