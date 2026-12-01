import { type ComponentRef, useRef } from 'react';
import { Pressable, type StyleProp, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import type { LocationAttachment } from '../core/flow';
import { DRAFT_CAPTION_H } from '../core/geometry';
import { type LocationSharePalette, TYPE } from '../core/theme';
import { untilLabel } from '../core/time';
import { LocatingMap } from './locating-map';
import { morphSpring, usePalette } from './theme';

/** A rectangle in window coordinates, as `measureInWindow` reports it. */
export interface WindowRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface LocationBubbleProps {
  /** What the bubble holds: a location request, or live location. */
  attachment: LocationAttachment;
  /** Live location that has stopped: the dot stops pulsing and the caption says so. */
  ended?: boolean;
  /** The time "until" labels count from. Default: now. */
  now?: Date;
  /** Shows a Stop button on live location you're sharing. */
  onStop?: () => void;
  /** Where the bubble flies in from: the attachment's rectangle that `onSend` reported. */
  from?: WindowRect | null;
  /** The bubble's width in points. Default 212. */
  width?: number;
  /** Colours; defaults to the composer's palette, or the system's light or dark one. */
  palette?: Partial<LocationSharePalette>;
  style?: StyleProp<ViewStyle>;
}

/**
 * A location message: the map over a grey caption ("Location requested · Waiting for a
 * reply…", "Live location · Until Thursday 4:00 AM"). Given `from`, it lifts out of the
 * composer and flies to its place in the chat when it first appears.
 */
export function LocationBubble({
  attachment,
  ended = false,
  now,
  onStop,
  from,
  width = 212,
  palette: override,
  style,
}: LocationBubbleProps) {
  const palette = usePalette(override);
  const ref = useRef<ComponentRef<typeof View>>(null);
  // Four values rather than one object: each springs on its own.
  const dx = useSharedValue(0);
  const dy = useSharedValue(0);
  const scale = useSharedValue(1);
  const shown = useSharedValue(from ? 0 : 1);
  const flown = useRef(!from);

  const onLayout = () => {
    if (flown.current || !from) return;
    flown.current = true;
    ref.current?.measureInWindow((x, y, w) => {
      dx.value = from.x - x;
      dy.value = from.y - y;
      scale.value = from.width / Math.max(1, w);
      shown.value = 1;
      dx.value = withSpring(0, morphSpring);
      dy.value = withSpring(0, morphSpring);
      scale.value = withSpring(1, morphSpring);
    });
  };
  const flying = useAnimatedStyle(() => ({
    opacity: shown.value,
    transform: [{ translateX: dx.value }, { translateY: dy.value }, { scale: scale.value }],
  }));

  const request = attachment.kind === 'request';
  const title = request ? 'Location requested' : ended ? 'Location shared' : 'Live location';
  const subtitle = request
    ? 'Waiting for a reply…'
    : ended
      ? 'Sharing ended'
      : untilLabel(now ?? new Date(), attachment.end);

  return (
    <Animated.View
      ref={ref}
      onLayout={onLayout}
      style={[styles.card, { width, backgroundColor: palette.field }, flying, style]}
      accessible={!onStop}
      accessibilityLabel={`${title}. ${subtitle}`}
    >
      <LocatingMap
        state={request ? 'requested' : ended ? 'found' : 'live'}
        palette={override}
        style={{ height: Math.round(width * 0.46) }}
      />
      <View style={styles.caption}>
        <View style={styles.text}>
          <Text style={[styles.title, { color: palette.text }]} numberOfLines={1}>
            {title}
          </Text>
          <Text style={[styles.subtitle, { color: palette.muted }]} numberOfLines={1}>
            {subtitle}
          </Text>
        </View>
        {onStop && !request && !ended ? (
          <Pressable
            onPress={onStop}
            accessibilityRole="button"
            accessibilityLabel="Stop sharing location"
            hitSlop={8}
            style={({ pressed }) => [
              styles.stop,
              {
                backgroundColor: pressed ? palette.field : palette.surface,
                borderColor: palette.border,
                shadowColor: palette.shadow,
              },
            ]}
          >
            <Text style={[styles.title, { color: palette.text }]}>Stop</Text>
          </Pressable>
        ) : null}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderCurve: 'continuous',
    overflow: 'hidden',
    transformOrigin: 'top left',
  },
  caption: {
    minHeight: DRAFT_CAPTION_H + 4,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 8,
  },
  text: { flex: 1 },
  title: TYPE.caption,
  subtitle: { ...TYPE.captionSub, marginTop: 1, fontVariant: ['tabular-nums'] },
  stop: {
    paddingHorizontal: 9,
    height: 24,
    borderRadius: 7,
    borderCurve: 'continuous',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    shadowOpacity: 1,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
});
