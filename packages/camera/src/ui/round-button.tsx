import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { useCameraMaterial } from '../surface/config';
import { GlassBacking } from '../surface/surface';
import { motion, timing } from './motion';

export const BUTTON = 47;
/** The fill of every round control and the mode capsule: iOS 27's dark grey. */
export const GREY = '#1C1C1E';

/**
 * A 47 pt circle that shrinks to 0.92 the instant a finger lands: dark Liquid Glass on iOS 26+,
 * iOS 27's dark grey elsewhere.
 */
export function RoundButton({
  label,
  onPress,
  disabled,
  hidden,
  children,
}: {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  /** Keeps its place but cannot be seen or pressed. */
  hidden?: boolean;
  children?: React.ReactNode;
}) {
  const glass = useCameraMaterial().renderer === 'ios-glass';
  const press = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: press.value }] }));
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityElementsHidden={hidden}
      importantForAccessibility={hidden ? 'no-hide-descendants' : 'auto'}
      disabled={disabled || hidden}
      onPress={onPress}
      onPressIn={() => {
        press.value = motion.pressScale;
      }}
      onPressOut={() => {
        press.value = timing(1, 120);
      }}
      hitSlop={4}
      style={hidden ? styles.hidden : undefined}
    >
      <Animated.View style={[styles.circle, glass && styles.clear, style]}>
        <GlassBacking renderer={glass ? 'ios-glass' : 'fill'} radius={BUTTON / 2} interactive />
        {children}
      </Animated.View>
    </Pressable>
  );
}

/** The empty slot that keeps the shutter centred. */
export function ButtonSlot() {
  return <View style={styles.slot} />;
}

const styles = StyleSheet.create({
  circle: {
    width: BUTTON,
    height: BUTTON,
    borderRadius: BUTTON / 2,
    backgroundColor: GREY,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  clear: { backgroundColor: 'transparent' },
  slot: { width: BUTTON, height: BUTTON },
  hidden: { opacity: 0 },
});
