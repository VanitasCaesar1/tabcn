import * as Haptics from 'expo-haptics';
import type { ComponentType } from 'react';
import { Image, type ImageStyle, Platform, type StyleProp } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { Shot } from '../engine/types';

type Insets = { top: number; bottom: number; left: number; right: number };

// The camera works in apps that have not installed these two, so they are resolved once and
// replaced by a fallback when missing.
let useSafeInsets: () => Insets = () =>
  Platform.OS === 'ios'
    ? { top: 59, bottom: 34, left: 0, right: 0 }
    : { top: 24, bottom: 0, left: 0, right: 0 };
try {
  useSafeInsets = require('react-native-safe-area-context').useSafeAreaInsets;
} catch {}

export const useInsets = (): Insets => useSafeInsets();

let ExpoImage: ComponentType<{
  source: unknown;
  style?: StyleProp<ImageStyle>;
  contentFit?: string;
}> | null = null;
try {
  ExpoImage = require('expo-image').Image;
} catch {}

/** A shot's still: expo-image where installed (it draws the demo engine's in-memory frames). */
export function ShotImage({ shot, style }: { shot: Shot; style?: StyleProp<ImageStyle> }) {
  if (ExpoImage) {
    return (
      <ExpoImage source={shot.preview ?? { uri: shot.uri }} contentFit="cover" style={style} />
    );
  }
  return <Image source={{ uri: shot.uri }} style={style} />;
}

export const haptic = {
  rigid: () => void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid).catch(() => {}),
  light: () => void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}),
  medium: () => void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {}),
  select: () => void Haptics.selectionAsync().catch(() => {}),
};

/** Turns its child in place by the controller's rotation, so a glyph stays upright. UI thread. */
export function Upright({
  rotation,
  children,
}: {
  rotation: SharedValue<number>;
  children: React.ReactNode;
}) {
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${rotation.value}deg` }] }));
  return <Animated.View style={style}>{children}</Animated.View>;
}
