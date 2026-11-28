import { BlurView } from 'expo-blur';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import type { FlashMode } from '../engine/types';
import type { SurfaceRenderer } from '../surface/resolve';
import { Surface } from '../surface/surface';
import { Glyph, type GlyphName } from './glyphs';
import { motion, timing } from './motion';

const NEXT_FLASH: Record<FlashMode, FlashMode> = { auto: 'on', on: 'off', off: 'auto' };
const FLASH_GLYPH: Record<FlashMode, GlyphName> = {
  auto: 'flash-auto',
  on: 'flash-on',
  off: 'flash-off',
};
const FLASH_LABEL: Record<FlashMode, string> = { auto: 'Auto', on: 'On', off: 'Off' };

/**
 * The card's back and more buttons: a 32 pt circle with a white glyph. Dark Liquid Glass that
 * swells under the finger on iOS 26; elsewhere a dark, translucent, blurred circle.
 */
export function CardButton({
  label,
  onPress,
  material,
  children,
}: {
  label: string;
  onPress: () => void;
  material: SurfaceRenderer;
  children: React.ReactNode;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} hitSlop={10}>
      {material === 'ios-glass' || material === 'android-glass' ? (
        <Surface renderer={material} shape="circle" interactive style={styles.circle}>
          {children}
        </Surface>
      ) : (
        <View style={styles.circle}>
          <BlurView tint="dark" intensity={40} style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, styles.tint]} />
          {children}
        </View>
      )}
    </Pressable>
  );
}

export function BackGlyph() {
  return <Glyph name="chevron-left" size={18} />;
}

export function MoreGlyph() {
  return (
    <View style={styles.dots}>
      <View style={styles.dot} />
      <View style={styles.dot} />
      <View style={styles.dot} />
    </View>
  );
}

export const SHUTTER = 50;

/** The shutter as in the reference: a plain white disc with a soft shadow, pressed 0.9 at once. */
export function CardShutter({ onPress, disabled }: { onPress: () => void; disabled?: boolean }) {
  const press = useSharedValue(1);
  const disc = useAnimatedStyle(() => ({ transform: [{ scale: press.value }] }));
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Take photo"
      disabled={disabled}
      onPressIn={() => {
        press.value = motion.pressScale;
      }}
      onPressOut={() => {
        press.value = timing(1, 120);
      }}
      onPress={onPress}
    >
      <Animated.View style={[styles.disc, disc]} />
    </Pressable>
  );
}

/** The small popover over the more button: flip and flash. */
export function CardMenu({
  material,
  flash,
  canFlip,
  onFlip,
  onFlash,
}: {
  material: SurfaceRenderer;
  flash: FlashMode;
  canFlip: boolean;
  onFlip: () => void;
  onFlash: (mode: FlashMode) => void;
}) {
  return (
    <Surface renderer={material} style={styles.menu}>
      <Pressable
        accessibilityRole="menuitem"
        disabled={!canFlip}
        onPress={onFlip}
        style={[styles.item, !canFlip && styles.disabled]}
      >
        <Glyph name="flip" size={20} />
        <Text style={styles.itemText}>Flip camera</Text>
      </Pressable>
      <Pressable
        accessibilityRole="menuitem"
        onPress={() => onFlash(NEXT_FLASH[flash])}
        style={styles.item}
      >
        <Glyph name={FLASH_GLYPH[flash]} size={20} />
        <Text style={styles.itemText}>Flash: {FLASH_LABEL[flash]}</Text>
      </Pressable>
    </Surface>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tint: { backgroundColor: 'rgba(30,30,32,0.45)' },
  dots: { flexDirection: 'row', gap: 3 },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#fff' },
  disc: {
    width: SHUTTER,
    height: SHUTTER,
    borderRadius: SHUTTER / 2,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  menu: { borderRadius: 18, paddingVertical: 6, alignItems: 'stretch', minWidth: 170 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, height: 44 },
  itemText: { color: '#fff', fontSize: 16, fontWeight: '500' },
  disabled: { opacity: 0.4 },
});
