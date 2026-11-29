/**
 * Composer Dock's composer: the input bar (a glass pill that opens into a two-row card while
 * focused) with +, the text field, dictation, the voice button that turns into Send, and the
 * model chip. Part of the Composer Dock design (composer-dock.tsx).
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import { GlassView } from 'expo-glass-effect';
import { Fragment, type ReactNode, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { GestureDetector, type GestureType } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { ArrowUpGlyph, GaugeGlyph, MicGlyph, PlusGlyph, WaveGlyph } from './composer-dock-icons';
import {
  appear,
  COMPOSER_GAP,
  type ComposerDockColors,
  type ComposerDockLabels,
  type ComposerDockTrayItem,
  disappear,
  fade,
  GLASS_STYLE,
  glide,
  LONG_PRESS_MS,
  trayPending,
  type ViewRef,
} from './composer-dock-theme';
import { Tray } from './composer-dock-tray';

export function Composer({
  composerRef,
  colors,
  labels,
  placeholder,
  model,
  onModelPress,
  onSend,
  onVoicePress,
  onDictatePress,
  onAttachPress,
  plusRef,
  plusGesture,
  onPlusHold,
  tray,
  onRemoveTrayItem,
  onTrayItemPress,
  dimmed,
  glass,
}: {
  composerRef: ViewRef;
  colors: ComposerDockColors;
  labels: ComposerDockLabels;
  placeholder: string;
  model?: string;
  onModelPress?: () => void;
  onSend?: (text: string) => void;
  onVoicePress?: () => void;
  onDictatePress?: () => void;
  onAttachPress?: () => void;
  /** Where the + sits, for the recents strip to grow out of. */
  plusRef: ViewRef;
  /** The hold on + that opens the recents strip; leave out for no hold. */
  plusGesture?: GestureType;
  /** A hold on + the gesture didn't take (it drifted): opens the strip all the same. */
  onPlusHold?: () => void;
  tray: readonly ComposerDockTrayItem[];
  onRemoveTrayItem?: (key: string) => void;
  onTrayItemPress?: (key: string) => void;
  dimmed: boolean;
  glass: boolean;
}) {
  const [text, setText] = useState('');
  const [focused, setFocused] = useState(false);
  // A tray opens the card, as focusing does, and keeps it open while blurred.
  const open = focused || tray.length > 0;
  const hasText = text.trim().length > 0;
  const canSend = hasText || tray.length > 0;
  const blocked = tray.some(trayPending);

  const dim = useSharedValue(dimmed ? 1 : 0);
  useEffect(() => {
    dim.value = withTiming(dimmed ? 1 : 0, fade);
  }, [dimmed, dim]);
  const dimStyle = useAnimatedStyle(() => ({ opacity: 1 - dim.value * 0.6 }));
  const send = () => {
    const value = text.trim();
    if (!canSend || blocked) return;
    onSend?.(value);
    setText('');
  };

  const plusButton = (
    <CircleButton
      label={labels.addFiles}
      onPress={onAttachPress}
      onLongPress={plusGesture ? onPlusHold : undefined}
      glass={glass}
      tint={colors.glassTint}
    >
      <PlusGlyph color={colors.foreground} />
    </CircleButton>
  );
  const plusBox = (
    // Padded out by the button's slop (and pulled back by the margin), so the hold gesture
    // starts anywhere the button's touch target does.
    <View ref={plusRef} collapsable={false} style={styles.plusBox}>
      {plusButton}
    </View>
  );
  const plus = onAttachPress ? (
    <Fragment key="plus">
      {plusGesture ? <GestureDetector gesture={plusGesture}>{plusBox}</GestureDetector> : plusBox}
    </Fragment>
  ) : null;
  const dictate = onDictatePress ? (
    <CircleButton
      key="dictate"
      label={labels.dictate}
      onPress={onDictatePress}
      glass={glass}
      tint={colors.glassTint}
    >
      <MicGlyph color={colors.dictate} />
    </CircleButton>
  ) : null;
  // Send while there is text; otherwise the voice button, only when it has something to do.
  const action =
    canSend || onVoicePress ? (
      <CircleButton
        key="action"
        label={canSend ? labels.send : labels.voiceMode}
        onPress={canSend ? send : onVoicePress}
        disabled={canSend && blocked}
        background={colors.foreground}
      >
        {canSend ? (
          <Animated.View key="send" entering={appear} exiting={disappear}>
            <ArrowUpGlyph color={colors.onForeground} />
          </Animated.View>
        ) : (
          <Animated.View key="voice" entering={appear} exiting={disappear}>
            <WaveGlyph color={colors.onForeground} />
          </Animated.View>
        )}
      </CircleButton>
    ) : null;

  return (
    <Animated.View
      ref={composerRef}
      collapsable={false}
      layout={glide}
      style={[
        styles.composer,
        open ? styles.composerOpen : null,
        glass
          ? styles.composerGlass
          : { backgroundColor: colors.composer, borderColor: colors.border },
        dimStyle,
      ]}
    >
      {glass ? (
        <GlassView
          glassEffectStyle={GLASS_STYLE}
          tintColor={colors.glassTint}
          isInteractive
          style={[StyleSheet.absoluteFill, { borderRadius: open ? 22 : 24 }]}
        />
      ) : null}
      {/* Every child is keyed, so the field stays mounted (and focused) when the pill opens
          into the card and the buttons move to the second row. */}
      {tray.length > 0 ? (
        <Animated.View entering={appear} exiting={disappear}>
          <Tray
            items={tray}
            colors={colors}
            labels={labels}
            glass={glass}
            onRemove={onRemoveTrayItem}
            onPress={onTrayItemPress}
          />
        </Animated.View>
      ) : null}
      <Animated.View layout={glide} style={styles.firstRow}>
        {open ? null : (
          <Animated.View key="plus-rest" entering={appear} exiting={disappear}>
            {plus}
          </Animated.View>
        )}
        <Animated.View key="field" layout={glide} style={styles.fieldBox}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder={placeholder}
            placeholderTextColor={colors.placeholder}
            accessibilityLabel={placeholder}
            multiline
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={[styles.field, open ? styles.fieldOpen : null, { color: colors.foreground }]}
          />
        </Animated.View>
        {open ? null : (
          <Animated.View key="end-rest" entering={appear} exiting={disappear} style={styles.ends}>
            {dictate}
            {action}
          </Animated.View>
        )}
      </Animated.View>
      {open ? (
        <Animated.View entering={appear} exiting={disappear} style={styles.secondRow}>
          <View style={styles.ends}>
            {plus}
            {model ? (
              <Pressable
                role="button"
                accessibilityLabel={labels.model(model)}
                onPress={onModelPress}
                // 28 pt tall: the slop brings the touch target to 44 pt.
                hitSlop={8}
                style={[styles.chip, glass ? null : { backgroundColor: colors.control }]}
              >
                {glass ? (
                  <GlassView
                    glassEffectStyle={GLASS_STYLE}
                    tintColor={colors.glassTint}
                    isInteractive
                    style={[StyleSheet.absoluteFill, styles.chipGlass]}
                  />
                ) : null}
                {/* One line, capped: the chip is a fixed 28 pt tall, and a long name pushed
                    the dictate and send buttons along. */}
                <Text
                  numberOfLines={1}
                  maxFontSizeMultiplier={1.3}
                  style={[styles.chipText, styles.chipTextCap, { color: colors.foreground }]}
                >
                  {model}
                </Text>
                <GaugeGlyph color={colors.foreground} />
              </Pressable>
            ) : null}
          </View>
          <View style={styles.ends}>
            {dictate}
            {action}
          </View>
        </Animated.View>
      ) : null}
    </Animated.View>
  );
}

function CircleButton({
  label,
  onPress,
  onLongPress,
  disabled,
  background,
  glass,
  tint,
  children,
}: {
  label: string;
  onPress?: () => void;
  onLongPress?: () => void;
  disabled?: boolean;
  background?: string;
  /** Sits in its own small Liquid Glass circle, as the app's + and dictation buttons do. */
  glass?: boolean;
  tint?: string;
  children: ReactNode;
}) {
  return (
    <Pressable
      role="button"
      accessibilityLabel={label}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={LONG_PRESS_MS}
      disabled={disabled}
      accessibilityState={disabled ? { disabled: true } : undefined}
      // 34 pt wide: the slop brings the touch target to 44 pt.
      hitSlop={5}
      style={({ pressed }) => [
        styles.circle,
        background ? { backgroundColor: background } : null,
        { opacity: disabled ? 0.35 : pressed ? 0.6 : 1 },
      ]}
    >
      {glass ? (
        <GlassView
          glassEffectStyle={GLASS_STYLE}
          tintColor={tint}
          style={[StyleSheet.absoluteFill, styles.circleGlass]}
        />
      ) : null}
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  composer: {
    marginHorizontal: 18,
    marginBottom: COMPOSER_GAP,
    minHeight: 48,
    borderRadius: 24,
    borderWidth: StyleSheet.hairlineWidth,
    borderCurve: 'continuous',
    paddingHorizontal: 6,
    justifyContent: 'center',
  },
  composerGlass: { borderWidth: 0 },
  composerOpen: {
    marginHorizontal: 10,
    borderRadius: 22,
    paddingTop: 4,
    paddingBottom: 6,
  },
  plusBox: { padding: 5, margin: -5 },
  firstRow: { flexDirection: 'row', alignItems: 'center' },
  fieldBox: { flex: 1 },
  field: {
    fontSize: 15,
    lineHeight: 20,
    maxHeight: 132,
    paddingHorizontal: 6,
    paddingTop: 13,
    paddingBottom: 13,
  },
  fieldOpen: { paddingHorizontal: 10, paddingTop: 10, paddingBottom: 10 },
  secondRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ends: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  circleGlass: { borderRadius: 17 },
  circle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 28,
    paddingHorizontal: 11,
    borderRadius: 14,
  },
  chipTextCap: { maxWidth: 140, flexShrink: 1 },
  chipText: { fontSize: 13, fontWeight: '500' },
  chipGlass: { borderRadius: 14 },
});
