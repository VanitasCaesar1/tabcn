/**
 * Composer Dock's attachment tray: a row of thumbnails at the top of the composer's card, each
 * with an × and, while it uploads, a ring over it. Part of the Composer Dock design
 * (composer-dock.tsx). Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import { GlassView } from 'expo-glass-effect';
import { type ComponentRef, useRef } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, useReducedMotion, withTiming } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { CloseGlyph, RetryGlyph } from './composer-dock-icons';
import {
  type ComposerDockColors,
  type ComposerDockLabels,
  type ComposerDockTrayItem,
  disappear,
  GLASS_STYLE,
  glide,
  TRAY_THUMB,
  trayPending,
} from './composer-dock-theme';

const RING = 30;
const RING_STROKE = 2.6;
const RING_RADIUS = (RING - RING_STROKE) / 2;

/** A thumbnail that grows in from 0.9 as it fades up. */
function scaleIn() {
  'worklet';
  const timing = { duration: 180, easing: Easing.out(Easing.cubic) };
  return {
    initialValues: { opacity: 0, transform: [{ scale: 0.9 }] },
    animations: { opacity: withTiming(1, timing), transform: [{ scale: withTiming(1, timing) }] },
  };
}

export function Tray({
  items,
  colors,
  labels,
  glass,
  onRemove,
  onPress,
}: {
  items: readonly ComposerDockTrayItem[];
  colors: ComposerDockColors;
  labels: ComposerDockLabels;
  glass: boolean;
  onRemove?: (key: string) => void;
  onPress?: (key: string) => void;
}) {
  const instant = useReducedMotion();
  // A new item scrolls into view when the row is wider than the card.
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  const count = useRef(items.length);
  const grew = useRef(false);
  grew.current = items.length > count.current;
  count.current = items.length;
  return (
    <ScrollView
      ref={scroller}
      onContentSizeChange={() => {
        if (grew.current) scroller.current?.scrollToEnd({ animated: !instant });
        grew.current = false;
      }}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={styles.row}
      contentContainerStyle={styles.content}
    >
      {items.map((item) => (
        // Entering and leaving animate here; the others slide over as the width collapses.
        <Animated.View
          key={item.key}
          layout={instant ? undefined : glide}
          entering={instant ? undefined : scaleIn}
          exiting={instant ? undefined : disappear}
        >
          <Thumb
            item={item}
            colors={colors}
            labels={labels}
            glass={glass}
            onRemove={onRemove}
            onPress={onPress}
          />
        </Animated.View>
      ))}
    </ScrollView>
  );
}

function Thumb({
  item,
  colors,
  labels,
  glass,
  onRemove,
  onPress,
}: {
  item: ComposerDockTrayItem;
  colors: ComposerDockColors;
  labels: ComposerDockLabels;
  glass: boolean;
  onRemove?: (key: string) => void;
  onPress?: (key: string) => void;
}) {
  const name = item.name ?? labels.attachment;
  const uploading = trayPending(item) && !item.failed;
  const Icon = item.icon;
  return (
    <View style={styles.thumbBox}>
      <Pressable
        role="button"
        accessibilityLabel={item.failed && onPress ? labels.retryUpload(name) : name}
        accessibilityValue={uploading ? { text: labels.uploading } : undefined}
        disabled={!onPress}
        onPress={() => onPress?.(item.key)}
        style={[
          styles.thumb,
          item.source ? null : { backgroundColor: colors.control, borderColor: colors.border },
        ]}
      >
        {item.source ? (
          <Image source={item.source} resizeMode="cover" style={styles.image} />
        ) : (
          <View style={styles.file}>
            {Icon ? <Icon color={colors.menuIcon} size={22} /> : null}
            <Text
              numberOfLines={2}
              maxFontSizeMultiplier={1.2}
              style={[styles.fileName, { color: colors.foreground }]}
            >
              {item.name}
            </Text>
          </View>
        )}
        {uploading || item.failed ? (
          <View style={styles.cover}>
            {item.failed ? (
              <RetryGlyph color={colors.trayRing} />
            ) : (
              <Ring progress={item.progress ?? 0} color={colors.trayRing} />
            )}
          </View>
        ) : null}
      </Pressable>
      <Pressable
        role="button"
        accessibilityLabel={labels.removeAttachment(name)}
        onPress={() => onRemove?.(item.key)}
        // 22 pt wide: the slop brings the touch target to 44 pt. The row clips what pokes out,
        // so the slop above and to the right stops at its padding.
        hitSlop={{ top: 8, right: 8, bottom: 14, left: 14 }}
        // Glass alone goes clear over a photo, so a solid dark disc sits under it.
        style={[styles.remove, { backgroundColor: colors.label }]}
      >
        {glass ? (
          <GlassView
            glassEffectStyle={GLASS_STYLE}
            tintColor={colors.label}
            style={StyleSheet.absoluteFill}
          />
        ) : null}
        <CloseGlyph color={colors.labelText} size={11} />
      </Pressable>
    </View>
  );
}

/** A ring that fills clockwise from the top. A hint of arc shows at 0, so it never looks empty. */
function Ring({ progress, color }: { progress: number; color: string }) {
  const length = 2 * Math.PI * RING_RADIUS;
  const share = Number.isFinite(progress) ? Math.min(1, Math.max(0.1, progress)) : 0.1;
  return (
    <Svg width={RING} height={RING} viewBox={`0 0 ${RING} ${RING}`}>
      <Circle
        cx={RING / 2}
        cy={RING / 2}
        r={RING_RADIUS}
        stroke={color}
        strokeOpacity={0.3}
        strokeWidth={RING_STROKE}
        fill="none"
      />
      <Circle
        cx={RING / 2}
        cy={RING / 2}
        r={RING_RADIUS}
        stroke={color}
        strokeWidth={RING_STROKE}
        strokeLinecap="round"
        strokeDasharray={`${length * share} ${length}`}
        rotation={-90}
        origin={`${RING / 2}, ${RING / 2}`}
        fill="none"
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  row: { flexGrow: 0 },
  content: { gap: 8, paddingTop: 4, paddingLeft: 4, paddingRight: 4, paddingBottom: 2 },
  thumbBox: { width: TRAY_THUMB, height: TRAY_THUMB },
  thumb: {
    width: TRAY_THUMB,
    height: TRAY_THUMB,
    borderRadius: 14,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  image: { width: TRAY_THUMB, height: TRAY_THUMB },
  file: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4, padding: 6 },
  fileName: { fontSize: 11, textAlign: 'center' },
  cover: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.38)',
  },
  remove: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 22,
    height: 22,
    borderRadius: 11,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
