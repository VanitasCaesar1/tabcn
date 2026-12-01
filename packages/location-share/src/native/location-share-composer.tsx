import * as Haptics from 'expo-haptics';
import {
  type ComponentRef,
  type ReactNode,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import {
  AccessibilityInfo,
  BackHandler,
  Keyboard,
  type LayoutChangeEvent,
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
  type ViewStyle,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import {
  attachmentShown,
  cardFor,
  flowReducer,
  initialFlow,
  isOpen,
  type LocationAttachment,
  type LocationFix,
  simulatedLocate,
} from '../core/flow';
import {
  COMPOSER_H,
  DRAFT_CAPTION_H,
  MENU_PAD,
  menuWidth,
  SHARING_ROW,
  stageLayout,
} from '../core/geometry';
import { formatAccuracy } from '../core/map';
import { type LocationSharePalette, TYPE } from '../core/theme';
import { describeEnd, presets, untilLabel } from '../core/time';
import { CustomCardContent, MapCardContent } from './cards';
import { Layer, useFrameStyle } from './frame';
import { Icon } from './icon';
import { LocatingMap, type LocatingMapProps } from './locating-map';
import type { WindowRect } from './location-bubble';
import { type MenuItem, MenuRows, PlusButton, SendButton } from './parts';
import { morphSpring, PaletteContext, resolvePalette } from './theme';

export interface SentMessage {
  /** What was typed; may be empty when an attachment is sent alone. */
  text: string;
  attachment: LocationAttachment | null;
  /** The attachment's rectangle in the window, for `LocationBubble`'s `from`. */
  from: WindowRect | null;
}

export interface LocationShareComposerProps {
  /** Called when the person sends a message, an attachment, or both. */
  onSend: (message: SentMessage) => void;
  /**
   * Finds the person. Call `report` with the accuracy in metres as it narrows, and resolve with
   * the fix. Stop when `signal.aborted` turns true (the card closed). Default: a believable
   * simulation that lands on Prospect Heights; pass one built on expo-location in an app.
   */
  locate?: (
    report: (accuracy: number) => void,
    signal: { aborted: boolean },
  ) => Promise<LocationFix>;
  /** Live sharing in progress: the + button carries a dot and the menu leads with a Stop row. */
  sharing?: { end: Date | null } | null;
  /** Stops live sharing, from the menu's Stop row. */
  onStopSharing?: () => void;
  /** The attach menu's Photos & videos row. Hidden when not given. */
  onPickPhotos?: () => void;
  /** The attach menu's Files row. Hidden when not given. */
  onPickFiles?: () => void;
  /** Draws a real map in place of the drawn one. It is cropped, not scaled, as it morphs. */
  renderMap?: (map: { fix: LocationFix | null; accuracy: number }) => ReactNode;
  /** The time durations count from. Default: the time the share menu opens. */
  now?: Date;
  /** Placeholder for the text field. Default "Message". */
  placeholder?: string;
  /** Light or dark; defaults to the system's. */
  scheme?: 'light' | 'dark';
  /** Colour overrides on top of the light or dark palette. */
  palette?: Partial<LocationSharePalette>;
  /** Haptic ticks on the ruler, a tap when found and on send. Default true. */
  haptics?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * A chat composer with a location flow, in one continuous surface: + grows an attach menu; the
 * menu grows into a card that finds you on a map; Custom shrinks the map into the card's icon
 * and brings in a ruler to pick when sharing stops; Request or Start sharing lands the map in
 * the composer as the attachment, and the composer grows around it. `onSend` reports where the
 * attachment was, so the sent bubble can fly from it.
 */
export function LocationShareComposer({
  onSend,
  locate = simulatedLocate,
  sharing = null,
  onStopSharing,
  onPickPhotos,
  onPickFiles,
  renderMap,
  now: fixedNow,
  placeholder = 'Message',
  scheme,
  palette: override,
  haptics = true,
  style,
}: LocationShareComposerProps) {
  const system = useColorScheme();
  const palette = useMemo(
    () => resolvePalette(scheme ?? system, override),
    [scheme, system, override],
  );
  const [s, dispatch] = useReducer(flowReducer, initialFlow);
  const [text, setText] = useState('');
  const [width, setWidth] = useState(0);
  const [clock, setClock] = useState(() => fixedNow ?? new Date());
  const now = fixedNow ?? clock;
  const draftRef = useRef<ComponentRef<typeof View>>(null);
  const open = isOpen(s.step);
  const card = cardFor(s.step);

  // Each map card runs its own locate; closing the card (or leaving it with Request or Share)
  // aborts it.
  const locateRef = useRef(locate);
  locateRef.current = locate;
  const hapticsRef = useRef(haptics);
  hapticsRef.current = haptics;
  const searching = card !== null;
  useEffect(() => {
    if (s.run === 0 || !searching) return;
    const signal = { aborted: false };
    locateRef
      .current((accuracy) => {
        if (!signal.aborted) dispatch({ type: 'progress', accuracy });
      }, signal)
      .then((fix) => {
        if (signal.aborted) return;
        dispatch({ type: 'located', fix });
        // VoiceOver doesn't read live regions (TalkBack does, from the header); say where.
        if (Platform.OS === 'ios') {
          AccessibilityInfo.announceForAccessibility(
            `${fix.place}, ${formatAccuracy(fix.accuracy)}`,
          );
        }
        if (hapticsRef.current) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        }
      })
      .catch(() => {
        if (!signal.aborted) dispatch({ type: 'locateFailed' });
      });
    return () => {
      signal.aborted = true;
    };
  }, [s.run, searching]);

  // Times in the menus, the ruler and the attachment's caption count from when they show.
  useEffect(() => {
    if (!fixedNow && s.step !== 'idle' && s.step !== 'map') setClock(new Date());
  }, [s.step, fixedNow]);

  // The menu and the cards need the room the keyboard takes; it comes back for a comment.
  useEffect(() => {
    if (open) Keyboard.dismiss();
  }, [open]);

  // Android back closes whatever is open.
  useEffect(() => {
    if (!open) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      dispatch({ type: s.step === 'durations' ? 'closeDurations' : 'close' });
      return true;
    });
    return () => sub.remove();
  }, [open, s.step]);

  // Just sent: the bubble takes over from the attachment, so the attachment goes at once
  // instead of fading behind it.
  const [justSent, setJustSent] = useState(false);
  if (justSent && s.step !== 'idle') setJustSent(false);

  // The attachment that was last in the composer, kept while it animates away.
  const [shown, setShown] = useState<LocationAttachment | null>(s.attachment);
  if (s.attachment && s.attachment !== shown) setShown(s.attachment);

  const close = () => dispatch({ type: 'close' });
  const attachItems: MenuItem[] = [
    ...(onPickPhotos
      ? [
          {
            key: 'photos',
            label: 'Photos & videos',
            icon: 'photos' as const,
            onPress: () => {
              close();
              onPickPhotos();
            },
          },
        ]
      : []),
    ...(onPickFiles
      ? [
          {
            key: 'files',
            label: 'Files',
            icon: 'files' as const,
            onPress: () => {
              close();
              onPickFiles();
            },
          },
        ]
      : []),
    {
      key: 'location',
      label: 'Location',
      icon: 'location',
      onPress: () => dispatch({ type: 'chooseLocation' }),
    },
  ];
  const durationItems: MenuItem[] = [
    ...presets(now).map((p) => ({
      key: p.id,
      label: p.label,
      icon:
        p.id === 'hour'
          ? ('clock' as const)
          : p.id === 'tonight'
            ? ('calendar' as const)
            : ('live' as const),
      detail: p.detail,
      onPress: () => dispatch({ type: 'share', end: p.end }),
    })),
    {
      key: 'custom',
      label: 'Custom',
      icon: 'custom',
      chevron: true,
      onPress: () => dispatch({ type: 'openCustom' }),
    },
  ];

  const stage = stageLayout({
    step: s.step,
    width,
    menuRows: attachItems.length,
    sharingRow: sharing !== null,
    attachment: s.attachment !== null,
  });

  const height = useSharedValue(COMPOSER_H);
  const measured = useRef(false);
  useEffect(() => {
    if (!width) return;
    if (!measured.current) {
      measured.current = true;
      height.value = stage.height;
    } else {
      height.value = withSpring(stage.height, morphSpring);
    }
  }, [stage.height, width, height]);
  const stageStyle = useAnimatedStyle(() => ({ height: height.value }));

  const composerFrame = useFrameStyle(stage.composer, stage.height);
  const surfaceFrame = useFrameStyle(stage.surface, stage.height, { fadeOutMs: 260 });
  const mapFrame = useFrameStyle(stage.map, stage.height, {
    bottomRadius: stage.mapBottomRadius,
    fadeInMs: 260,
    fadeOutMs: justSent ? 0 : 160,
  });
  const draftFrame = useFrameStyle(stage.draft, stage.height, {
    fadeInDelay: 140,
    fadeOutMs: justSent ? 0 : 120,
  });
  const removeFrame = useFrameStyle({ ...stage.draft, h: 30 }, stage.height, {
    fadeInDelay: 260,
    fadeOutMs: justSent ? 0 : 120,
  });
  // The map arrives soft, as the reference's does, and sharpens as it grows.
  const mapBlur = useAnimatedStyle(() => ({
    filter: [{ blur: justSent ? 0 : (1 - mapFrame.opacity.value) * 8 }],
  }));

  // The attachment only counts while it is in view: not while a card covers the composer.
  const attached = attachmentShown(s);
  const canSend = text.trim().length > 0 || attached;
  const send = () => {
    if (!canSend) return;
    const finish = (from: WindowRect | null) => {
      onSend({ text: text.trim(), attachment: attached ? s.attachment : null, from });
      setText('');
      if (attached) setJustSent(true);
      dispatch({ type: 'sent', attachment: attached });
      if (haptics) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    };
    if (attached && draftRef.current) {
      draftRef.current.measureInWindow((x, y, w, h) => finish({ x, y, width: w, height: h }));
    } else {
      finish(null);
    }
  };

  // On a card the map shows the search; in the composer (and while it fades after sending),
  // the attachment's state.
  // A hidden map shows a still state, so nothing animates out of sight.
  const mapState: LocatingMapProps['state'] =
    stage.map.o === 0
      ? 'found'
      : card
        ? s.fix
          ? 'found'
          : s.failed
            ? 'unavailable'
            : 'locating'
        : shown?.kind === 'request'
          ? 'requested'
          : 'live';
  const draftShown = stage.draft.o === 1;
  const draftTitle = shown?.kind === 'request' ? 'Request location' : 'Live location';
  const draftSub = shown?.kind === 'live' ? untilLabel(now, shown.end) : 'Asks them to share';
  const mw = menuWidth(width, sharing !== null);

  const onLayout = (e: LayoutChangeEvent) => setWidth(Math.round(e.nativeEvent.layout.width));

  return (
    <PaletteContext.Provider value={palette}>
      <View style={style} onLayout={onLayout}>
        {width ? (
          <Animated.View style={stageStyle}>
            {/* The composer, which grows around an attachment. */}
            <Animated.View
              style={[
                styles.chrome,
                {
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                  shadowColor: palette.shadow,
                },
                composerFrame.style,
              ]}
            >
              <View style={styles.inputRow}>
                <PlusButton
                  open={open}
                  live={sharing !== null}
                  palette={palette}
                  onPress={() => dispatch({ type: open ? 'close' : 'toggleMenu' })}
                />
                <TextInput
                  value={text}
                  onChangeText={setText}
                  placeholder={attached ? 'Add a comment or send' : placeholder}
                  placeholderTextColor={palette.faint}
                  style={[styles.input, { color: palette.text }]}
                  onSubmitEditing={send}
                  onFocus={() => {
                    if (s.step === 'menu') dispatch({ type: 'close' });
                  }}
                  returnKeyType="send"
                  submitBehavior="submit"
                />
                <SendButton active={canSend} palette={palette} onPress={send} />
              </View>
            </Animated.View>

            {/* The attachment's grey card and caption, under the map. */}
            <Animated.View
              ref={draftRef}
              collapsable={false}
              pointerEvents="none"
              style={[{ backgroundColor: palette.field, overflow: 'hidden' }, draftFrame.style]}
              accessible={draftShown}
              accessibilityLabel={`${draftTitle}. ${draftSub}`}
              accessibilityElementsHidden={!draftShown}
              importantForAccessibility={draftShown ? 'yes' : 'no-hide-descendants'}
            >
              <View style={styles.caption}>
                <Text style={[styles.captionTitle, { color: palette.text }]} numberOfLines={1}>
                  {draftTitle}
                </Text>
                <Text style={[styles.captionSub, { color: palette.muted }]} numberOfLines={1}>
                  {draftSub}
                </Text>
              </View>
            </Animated.View>

            {/* The card or menu growing out of the composer. */}
            <Animated.View
              pointerEvents="none"
              style={[
                styles.chrome,
                styles.surfaceShadow,
                {
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                  shadowColor: palette.shadow,
                },
                surfaceFrame.style,
              ]}
            />

            {/* The one map: the menu's icon, the card, the custom card's icon, the attachment. */}
            <Animated.View pointerEvents="none" style={[styles.clip, mapFrame.style, mapBlur]}>
              {renderMap ? (
                <View style={styles.fill}>{renderMap({ fix: s.fix, accuracy: s.accuracy })}</View>
              ) : (
                <LocatingMap
                  state={mapState}
                  accuracy={s.accuracy}
                  palette={palette}
                  style={styles.fill}
                />
              )}
            </Animated.View>

            {/* What's on the surface, clipped to it. */}
            <Animated.View pointerEvents="box-none" style={[styles.clip, surfaceFrame.style]}>
              <Layer
                visible={s.step === 'menu'}
                delay={30}
                style={{ width: mw, padding: MENU_PAD }}
              >
                {sharing ? (
                  <SharingRow
                    palette={palette}
                    label={untilLabel(now, sharing.end)}
                    onStop={
                      onStopSharing
                        ? () => {
                            close();
                            onStopSharing();
                          }
                        : undefined
                    }
                  />
                ) : null}
                <View accessibilityRole="menu" accessibilityLabel="Attach">
                  <MenuRows items={attachItems} palette={palette} />
                </View>
              </Layer>
              <Layer visible={card === 'map'}>
                <MapCardContent
                  width={width}
                  fix={s.fix}
                  failed={s.failed}
                  accuracy={s.accuracy}
                  palette={palette}
                  durations={s.step === 'durations'}
                  durationItems={durationItems}
                  onClose={close}
                  onRequest={() => dispatch({ type: 'request' })}
                  onShare={() =>
                    dispatch({ type: s.step === 'durations' ? 'closeDurations' : 'openDurations' })
                  }
                />
              </Layer>
              <Layer visible={card === 'custom'}>
                <CustomCardContent
                  width={width}
                  now={now}
                  steps={s.customSteps}
                  place={s.fix?.place ?? ''}
                  palette={palette}
                  haptics={haptics}
                  onSteps={(steps) => dispatch({ type: 'setCustom', steps })}
                  onClose={close}
                  onStart={() =>
                    dispatch({ type: 'share', end: describeEnd(now, s.customSteps).end })
                  }
                />
              </Layer>
            </Animated.View>

            {/* The attachment's remove button, over the map's corner, once the map has landed. */}
            <Animated.View
              style={[removeFrame.style, styles.removeBox]}
              pointerEvents={draftShown ? 'box-none' : 'none'}
              accessibilityElementsHidden={!draftShown}
              importantForAccessibility={draftShown ? 'auto' : 'no-hide-descendants'}
            >
              <RemoveButton
                palette={palette}
                onPress={() => dispatch({ type: 'removeAttachment' })}
              />
            </Animated.View>
          </Animated.View>
        ) : (
          <View style={{ height: COMPOSER_H }} />
        )}
      </View>
    </PaletteContext.Provider>
  );
}

function SharingRow({
  palette,
  label,
  onStop,
}: {
  palette: LocationSharePalette;
  label: string;
  onStop?: () => void;
}) {
  return (
    <View style={[styles.sharingRow, { borderBottomColor: palette.border }]}>
      <LocatingMap state="live" palette={palette} style={styles.sharingIcon} />
      <View style={styles.flex}>
        <Text style={[styles.captionTitle, { color: palette.text }]}>Sharing live</Text>
        <Text style={[styles.captionSub, { color: palette.muted }]} numberOfLines={1}>
          {label}
        </Text>
      </View>
      {onStop ? (
        <Pressable
          onPress={onStop}
          accessibilityRole="button"
          accessibilityLabel="Stop sharing location"
          hitSlop={8}
          style={({ pressed }) => [
            styles.stop,
            {
              borderColor: palette.border,
              backgroundColor: pressed ? palette.field : palette.surface,
            },
          ]}
        >
          <Text style={[styles.captionTitle, { color: palette.text }]}>Stop</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function RemoveButton({
  palette,
  onPress,
}: {
  palette: LocationSharePalette;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Remove location"
      hitSlop={10}
      style={({ pressed }) => [
        styles.remove,
        {
          backgroundColor: palette.surface,
          borderColor: palette.border,
          opacity: pressed ? 0.6 : 1,
        },
      ]}
    >
      <Icon name="close" size={9} color={palette.muted} strokeWidth={2.8} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  fill: StyleSheet.absoluteFill,
  chrome: {
    borderWidth: StyleSheet.hairlineWidth,
    borderCurve: 'continuous',
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  surfaceShadow: { shadowRadius: 24, shadowOffset: { width: 0, height: 10 }, elevation: 8 },
  clip: { overflow: 'hidden', borderCurve: 'continuous' },
  inputRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: COMPOSER_H,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 6,
    paddingRight: 7,
  },
  input: { flex: 1, ...TYPE.input, paddingHorizontal: 6, paddingVertical: 0, height: COMPOSER_H },
  caption: {
    position: 'absolute',
    left: 10,
    right: 10,
    bottom: 0,
    height: DRAFT_CAPTION_H,
    justifyContent: 'center',
  },
  captionTitle: TYPE.caption,
  captionSub: { ...TYPE.captionSub, marginTop: 1, fontVariant: ['tabular-nums'] },
  removeBox: { backgroundColor: 'transparent', alignItems: 'flex-end' },
  remove: {
    margin: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
  },
  sharingRow: {
    height: SHARING_ROW - 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 6,
    marginBottom: 4,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  sharingIcon: { width: 26, height: 26, borderRadius: 7 },
  stop: {
    paddingHorizontal: 9,
    height: 24,
    justifyContent: 'center',
    borderRadius: 7,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
  },
});
