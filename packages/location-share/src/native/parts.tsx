import { useEffect } from 'react';
import { Pressable, type StyleProp, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated, {
  interpolateColor,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  type WithSpringConfig,
  type WithTimingConfig,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { IconName } from '../core/icons';
import { type LocationSharePalette, SIZE, TYPE } from '../core/theme';
import { Icon } from './icon';
import { fade, spring } from './theme';

export interface MenuItem {
  key: string;
  label: string;
  icon?: IconName;
  /** Trailing text, such as "2:16 PM". */
  detail?: string;
  /** A trailing chevron, for a row that opens more. */
  chevron?: boolean;
  onPress: () => void;
}

/** 0 or 1, animated whenever `on` changes: a spring config springs, a timing config fades. */
export function useAnimatedFlag(
  on: boolean,
  config: WithSpringConfig | WithTimingConfig,
): SharedValue<number> {
  const value = useSharedValue(on ? 1 : 0);
  useEffect(() => {
    value.value =
      'stiffness' in config
        ? withSpring(on ? 1 : 0, config as WithSpringConfig)
        : withTiming(on ? 1 : 0, config as WithTimingConfig);
  }, [on, config, value]);
  return value;
}

export function MenuRows({ items, palette }: { items: MenuItem[]; palette: LocationSharePalette }) {
  return (
    <>
      {items.map((item) => (
        <Pressable
          key={item.key}
          onPress={item.onPress}
          accessibilityRole="menuitem"
          accessibilityLabel={item.detail ? `${item.label}, ${item.detail}` : item.label}
          style={({ pressed }) => [styles.row, pressed && { backgroundColor: palette.field }]}
        >
          {item.icon ? (
            <Icon name={item.icon} size={16} color={palette.muted} strokeWidth={1.9} />
          ) : null}
          <Text style={[styles.label, { color: palette.text }]} numberOfLines={1}>
            {item.label}
          </Text>
          {item.detail ? (
            <Text style={[styles.detail, { color: palette.faint }]} numberOfLines={1}>
              {item.detail}
            </Text>
          ) : null}
          {item.chevron ? <Icon name="chevron" size={13} color={palette.faint} /> : null}
        </Pressable>
      ))}
    </>
  );
}

export function CardButton({
  label,
  kind,
  palette,
  onPress,
  icon,
  compact,
  style,
}: {
  label: string;
  kind: 'plain' | 'primary' | 'pending' | 'off';
  palette: LocationSharePalette;
  onPress?: () => void;
  icon?: IconName;
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  // "Locating…" turns into Share by crossfading its colour, not by snapping.
  const primary = useAnimatedFlag(kind === 'primary', fade);
  const pendingBg = palette.pending;
  const primaryBg = palette.primary;
  const plain = kind === 'plain';
  const bg = useAnimatedStyle(() =>
    plain
      ? {}
      : { backgroundColor: interpolateColor(primary.value, [0, 1], [pendingBg, primaryBg]) },
  );
  const color = plain ? palette.text : kind === 'primary' ? palette.onPrimary : palette.onPending;
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button"
      accessibilityState={{ disabled: !onPress, busy: kind === 'pending' }}
      style={({ pressed }) => [
        compact ? null : styles.flex,
        { transform: [{ scale: pressed ? 0.97 : 1 }] },
        style,
      ]}
    >
      <Animated.View
        style={[
          styles.button,
          compact && styles.buttonCompact,
          plain && {
            backgroundColor: palette.surface,
            borderColor: palette.border,
            borderWidth: StyleSheet.hairlineWidth,
            shadowColor: palette.shadow,
            shadowOpacity: 1,
            shadowRadius: 3,
            shadowOffset: { width: 0, height: 1 },
          },
          bg,
        ]}
      >
        {icon ? <Icon name={icon} size={14} color={color} strokeWidth={2.2} /> : null}
        <Text style={[styles.buttonText, { color }]}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

export function CloseButton({
  palette,
  onPress,
  style,
}: {
  palette: LocationSharePalette;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Close"
      hitSlop={12}
      style={({ pressed }) => [
        styles.close,
        {
          backgroundColor: palette.surface,
          borderColor: palette.border,
          shadowColor: palette.shadow,
          transform: [{ scale: pressed ? 0.9 : 1 }],
        },
        style,
      ]}
    >
      <Icon name="close" size={12} color={palette.muted} strokeWidth={2.2} />
    </Pressable>
  );
}

export function PlusButton({
  open,
  live,
  palette,
  onPress,
}: {
  open: boolean;
  live: boolean;
  palette: LocationSharePalette;
  onPress: () => void;
}) {
  const turn = useAnimatedFlag(open, spring);
  const rotate = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value * 45}deg` }] }));
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={open ? 'Close' : 'Attach'}
      accessibilityState={{ expanded: open }}
      hitSlop={6}
      style={({ pressed }) => [styles.plus, { opacity: pressed ? 0.6 : 1 }]}
    >
      <Animated.View style={rotate}>
        <Icon name="plus" size={17} color={palette.muted} strokeWidth={1.8} />
      </Animated.View>
      {live ? (
        <View
          style={[
            styles.liveDot,
            { backgroundColor: palette.accent, borderColor: palette.surface },
          ]}
        />
      ) : null}
    </Pressable>
  );
}

export function SendButton({
  active,
  palette,
  onPress,
}: {
  active: boolean;
  palette: LocationSharePalette;
  onPress: () => void;
}) {
  const on = useAnimatedFlag(active, fade);
  const field = palette.field;
  const primary = palette.primary;
  const bg = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(on.value, [0, 1], [field, primary]),
  }));
  return (
    <Pressable
      onPress={onPress}
      disabled={!active}
      accessibilityRole="button"
      accessibilityLabel="Send"
      accessibilityState={{ disabled: !active }}
      style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.9 : 1 }] })}
    >
      <Animated.View style={[styles.send, bg]}>
        <Icon name="send" size={14} color={active ? palette.onPrimary : palette.faint} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: {
    height: SIZE.menuRowHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingHorizontal: 9,
    borderRadius: 9,
    borderCurve: 'continuous',
  },
  label: { flex: 1, ...TYPE.row },
  detail: { ...TYPE.detail, fontVariant: ['tabular-nums'] },
  button: {
    height: SIZE.buttonHeight,
    borderRadius: SIZE.buttonRadius,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  buttonCompact: { paddingHorizontal: 13 },
  buttonText: TYPE.button,
  close: {
    width: SIZE.closeSize,
    height: SIZE.closeSize,
    borderRadius: SIZE.closeSize / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    shadowOpacity: 1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  plus: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  liveDot: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
  },
  send: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
