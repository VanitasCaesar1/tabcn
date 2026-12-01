import { type StyleProp, StyleSheet, type ViewStyle } from 'react-native';
import Animated, { interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { type LocationSharePalette, SIZE } from '../core/theme';
import { type MenuItem, MenuRows } from './parts';
import { usePresence } from './presence';

/**
 * The share-for menu: a small card that grows out of the Share button and shrinks back into it.
 */
export function PopoverMenu({
  open,
  items,
  palette,
  style,
  accessibilityLabel,
}: {
  open: boolean;
  items: MenuItem[];
  palette: LocationSharePalette;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel: string;
}) {
  const { mounted, progress } = usePresence(open);
  const animated = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.35, 1], [0, 1, 1]),
    transform: [{ scale: interpolate(progress.value, [0, 1], [0.4, 1]) }],
    filter: [{ blur: interpolate(progress.value, [0, 0.6, 1], [6, 0, 0]) }],
  }));
  if (!mounted) return null;
  return (
    <Animated.View
      style={[
        styles.menu,
        {
          backgroundColor: palette.surface,
          borderColor: palette.border,
          shadowColor: palette.shadow,
        },
        animated,
        style,
      ]}
      pointerEvents={open ? 'auto' : 'none'}
      accessibilityRole="menu"
      accessibilityLabel={accessibilityLabel}
    >
      <MenuRows items={items} palette={palette} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  menu: {
    position: 'absolute',
    width: SIZE.durationsWidth,
    padding: 4,
    borderRadius: SIZE.menuRadius,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
    shadowOpacity: 1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
    transformOrigin: 'bottom right',
    zIndex: 20,
  },
});
