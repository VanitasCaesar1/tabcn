import { useEffect } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, {
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { isLevel, rollFromGravity } from '../controller/level';
import { YELLOW } from './motion';

const MIDDLE = 120;
const STUB = 24;
const GAP = 8;
const LINE = 1.5;

/** `expo-sensors`' motion sensor, or null where the package is missing. */
function loadMotion(): typeof import('expo-sensors').DeviceMotion | null {
  try {
    return require('expo-sensors').DeviceMotion;
  } catch {
    return null;
  }
}

/** The phone's roll in degrees, written to a shared value so a turn never renders React. */
function useRoll(on: boolean): SharedValue<number> {
  const roll = useSharedValue(0);
  useEffect(() => {
    const motion = loadMotion();
    if (!on || !motion) return;
    motion.setUpdateInterval(33);
    const subscription = motion.addListener((m) => {
      const g = m.accelerationIncludingGravity;
      if (!g) return;
      // iOS reports gravity with the opposite sign to Android, which `rollFromGravity` expects.
      const sign = Platform.OS === 'ios' ? -1 : 1;
      roll.value = rollFromGravity(g.x * sign, g.y * sign);
    });
    return () => subscription.remove();
  }, [on, roll]);
  return roll;
}

/**
 * Apple's level: a white line through the preview's centre, split in the middle. The middle
 * segment stays on the horizon as the phone rolls; within 1° the halves join and it turns yellow.
 */
export function LevelOverlay() {
  const roll = useRoll(true);

  const middle = useAnimatedStyle(() => {
    const flat = isLevel(roll.value);
    return {
      backgroundColor: flat ? YELLOW : '#fff',
      transform: [{ rotate: `${flat ? 0 : -roll.value}deg` }],
    };
  });
  const stub = useAnimatedStyle(() => ({
    width: STUB + (isLevel(roll.value) ? GAP : 0),
    backgroundColor: isLevel(roll.value) ? YELLOW : '#fff',
  }));

  return (
    <View pointerEvents="none" style={styles.root}>
      <Animated.View style={[styles.stubLeft, stub]} />
      <Animated.View style={[styles.middle, middle]} />
      <Animated.View style={[styles.stubRight, stub]} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  middle: { width: MIDDLE, height: LINE, borderRadius: LINE / 2 },
  stubLeft: {
    position: 'absolute',
    height: LINE,
    left: '50%',
    marginLeft: -(MIDDLE / 2 + GAP + STUB),
  },
  stubRight: {
    position: 'absolute',
    height: LINE,
    right: '50%',
    marginRight: -(MIDDLE / 2 + GAP + STUB),
  },
});
