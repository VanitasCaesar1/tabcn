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

/** A 40 pt glass circle, the card's back and more buttons. */
export function CardButton({
  material,
  label,
  onPress,
  children,
}: {
  material: SurfaceRenderer;
  label: string;
  onPress: () => void;
  children: React.ReactNode;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} hitSlop={8}>
      <Surface renderer={material} shape="circle" interactive style={styles.circle}>
        {children}
      </Surface>
    </Pressable>
  );
}

export function BackGlyph() {
  // `chevron-up` turned a quarter turn left points back.
  return (
    <View style={styles.back}>
      <Glyph name="chevron-up" size={22} />
    </View>
  );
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

/** The white shutter: a 54 pt disc on a soft 66 pt halo, as in the reference card, pressed 0.9 at once. */
export function CardShutter({ onPress }: { onPress: () => void }) {
  const press = useSharedValue(1);
  const disc = useAnimatedStyle(() => ({ transform: [{ scale: press.value }] }));
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Take photo"
      onPressIn={() => {
        press.value = motion.pressScale;
      }}
      onPressOut={() => {
        press.value = timing(1, 120);
      }}
      onPress={onPress}
      style={styles.ring}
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
  circle: { width: 40, height: 40 },
  back: { transform: [{ rotate: '-90deg' }] },
  dots: { flexDirection: 'row', gap: 4 },
  dot: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: '#fff' },
  ring: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disc: { width: 54, height: 54, borderRadius: 27, backgroundColor: '#fff' },
  menu: { borderRadius: 18, paddingVertical: 6, alignItems: 'stretch', minWidth: 170 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, height: 44 },
  itemText: { color: '#fff', fontSize: 16, fontWeight: '500' },
  disabled: { opacity: 0.4 },
});
