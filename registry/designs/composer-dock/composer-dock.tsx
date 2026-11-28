/**
 * Composer Dock: a chat composer over a row of four icon tabs, on the screen's own colour.
 *
 * - Tap a tab to switch. Press and slide along the row to scrub through the tabs: a small
 *   dark pill names the tab under the finger, the composer fades back, and lifting chooses
 *   the tab. `onScrubTab` reports the tab under the finger so a screen can preview it.
 * - Hold a tab that has a menu (`menus`, by route name) to open its recent items in a card
 *   that grows out of the tab, with an optional "New …" row. The held tab gets a soft
 *   capsule behind it and the screen fades back. Keep holding and slide onto a row, then lift,
 *   to choose it (as with iOS menus), or lift and tap. Tapping outside, Android back or the
 *   screen-reader escape gesture closes it.
 * - The composer is a pill: + (the attachment menu, `attachments`), the text field, a
 *   dictation button and a voice button that turns into Send once there is text. Focused,
 *   it opens into a two-row card with the model chip (`model`, `onModelPress`) and rides on
 *   top of the keyboard while the tabs slip behind it.
 *
 * On iOS 26 the composer, the menus' cards and the model chip are Liquid Glass (expo-glass-effect);
 * elsewhere, or with `material="solid"`, they are flat fills with a hairline edge.
 *
 * Scrubbing comes from `TabScrub` in 'react-native-tabcn/gestures', so this design needs
 * `react-native-gesture-handler` and a `GestureHandlerRootView` around the app.
 *
 * ```tsx
 * <Tabs tabBar={tabBar(<ComposerDock onSend={send} menus={{ projects: projectMenu }} />)}>
 *   <Tabs.Screen name="index" options={{ title: 'Chat', tabBarIcon: ChatIcon }} />
 *   <Tabs.Screen name="projects" options={{ title: 'Projects', tabBarIcon: ProjectsIcon }} />
 * </Tabs>
 * ```
 *
 * Motion: the name pill and the composer's controls crossfade; a hold menu grows out of the
 * held tab while a blur over it clears, on an eased curve with no overshoot; the composer's
 * card and the keyboard ride on eased glides; colours change instantly; nothing bounces or
 * turns. With "reduce motion" on, every change is instant.
 *
 * The design is split into files that install side by side in components/tabcn/:
 * composer-dock.tsx (this file), composer-dock-composer.tsx (the input bar),
 * composer-dock-tabs.tsx (tabs and the name pill), composer-dock-menu.tsx (menus),
 * composer-dock-theme.tsx (colours and shared types) and composer-dock-icons.tsx (glyphs).
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import { isLiquidGlassAvailable } from 'expo-glass-effect';
import * as Haptics from 'expo-haptics';
import { type ComponentRef, useMemo, useRef, useState } from 'react';
import { I18nManager, StyleSheet, View } from 'react-native';
// 'react-native-tabcn/gestures' needs react-native-gesture-handler (an optional peer of tabcn). Importing it
// here names it as this design's own dependency, so `shadcn add` installs it.
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  interpolate,
  KeyboardState,
  runOnJS,
  useAnimatedKeyboard,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { TabBarRoot, type TabItem, useTabBar } from 'react-native-tabcn';
import { TabScrub } from 'react-native-tabcn/gestures';
import { Composer } from './composer-dock-composer';
import { PhotoIcon } from './composer-dock-icons';
import { MenuRow, type Pointer, Popover } from './composer-dock-menu';
import { RecentsStrip, useScreenReader } from './composer-dock-recents';
import { DockTab, ScrubLabel } from './composer-dock-tabs';
import {
  ATTACH_CARD_WIDTH,
  COMPOSER_GAP,
  type ComposerDockAttachment,
  type ComposerDockColors,
  type ComposerDockLabels,
  type ComposerDockMenu,
  type ComposerDockRecents,
  type ComposerDockTrayItem,
  defaultColors,
  defaultLabels,
  type Frame,
  HOLD_CARD_WIDTH,
  KEYBOARD_GAP,
  LONG_PRESS_MS,
  measure,
  SIDE,
  TAB_ROW,
  TAB_WIDTH,
} from './composer-dock-theme';

export type {
  ComposerDockAttachment,
  ComposerDockColors,
  ComposerDockIcon,
  ComposerDockLabels,
  ComposerDockMenu,
  ComposerDockMenuItem,
  ComposerDockRecentPhoto,
  ComposerDockRecents,
  ComposerDockTrayItem,
} from './composer-dock-theme';

export interface ComposerDockProps {
  /** Runs with the text when Send is pressed; the field then clears. */
  onSend?: (text: string) => void;
  /** The text field's placeholder. Default 'Ask anything'. */
  placeholder?: string;
  /** The model chip's text, shown while the composer is open. Leave out for no chip. */
  model?: string;
  /** Runs when the model chip is pressed (open a model picker). */
  onModelPress?: () => void;
  /**
   * Runs when the voice button is pressed. The button shows while the field is empty; leave
   * this out to hide it (Send still appears once there is text).
   */
  onVoicePress?: () => void;
  /** Runs when the dictation button is pressed. Leave out to hide the button. */
  onDictatePress?: () => void;
  /** The + button's menu, in groups split by a gap. Leave out to hide the + button. */
  attachments?: readonly (readonly ComposerDockAttachment[])[];
  /**
   * Hold + for a strip of recent photos: slide along it and lift on one to choose it. The app
   * supplies the photos (the design never reads the library). Leave out for no hold.
   */
  recents?: ComposerDockRecents;
  /**
   * What is attached, shown as thumbnails at the top of the composer's card. A non-empty tray
   * opens the card; Send waits while any item uploads (`progress` below 1) or has `failed`.
   */
  tray?: readonly ComposerDockTrayItem[];
  /** Runs when a tray item's × is pressed. */
  onRemoveTrayItem?: (key: string) => void;
  /** Runs when a tray item is pressed (retry a failed upload, or open a preview). */
  onTrayItemPress?: (key: string) => void;
  /**
   * Reports the composer's frame in window coordinates each time + opens its menu, so an app can
   * grow its own screen (a camera card) out of the composer when a menu row is chosen.
   */
  onComposerLayout?: (frame: Frame) => void;
  /** Hold menus, keyed by the tab's route name. A tab without one has no hold menu. */
  menus?: Readonly<Record<string, ComposerDockMenu>>;
  /** The tab under the finger while scrubbing, then `null` when the finger lifts. */
  onScrubTab?: (tab: TabItem | null) => void;
  /** Press and slide along the tabs to move through them. Default true. */
  scrub?: boolean;
  /**
   * The composer's, the menus' and the chip's surface: `'glass'` (Liquid Glass, iOS 26),
   * `'solid'` (a flat fill), or `'auto'` (glass where the system has it). Default `'auto'`.
   */
  material?: 'auto' | 'glass' | 'solid';
  colors?: Partial<ComposerDockColors>;
  /**
   * What screen readers call the buttons and menus, merged over the English defaults. The
   * placeholder has its own prop.
   */
  labels?: Partial<ComposerDockLabels>;
  /** Selection haptics while scrubbing, and a light tap when a hold menu opens. Default true. */
  haptics?: boolean;
}

export function ComposerDock({
  onSend,
  placeholder = 'Ask anything',
  model,
  onModelPress,
  onVoicePress,
  onDictatePress,
  attachments,
  recents,
  tray,
  onRemoveTrayItem,
  onTrayItemPress,
  onComposerLayout,
  menus,
  onScrubTab,
  scrub = true,
  material = 'auto',
  colors: custom,
  labels: customLabels,
  haptics = true,
}: ComposerDockProps) {
  const colors = { ...defaultColors, ...custom };
  const labels = { ...defaultLabels, ...customLabels };
  const glass = material === 'glass' || (material === 'auto' && isLiquidGlassAvailable());
  const { tabs, insets } = useTabBar();
  const keyboard = useAnimatedKeyboard();
  const rowRef = useRef<ComponentRef<typeof View>>(null);
  const composerRef = useRef<ComponentRef<typeof View>>(null);

  const [scrubbing, setScrubbing] = useState<TabItem | null>(null);
  const [held, setHeld] = useState<{ key: string; anchor: Frame; rowTop: number } | null>(null);
  const [attach, setAttach] = useState<Frame | null>(null);
  // The finger that opened a hold menu, while it stays down: sliding it onto a row and lifting
  // chooses that row. A shared value, written on the UI thread: the menu works out the row
  // under it there and re-renders only when that row changes, not on every frame of the slide.
  const pointer = useSharedValue<Pointer | null>(null);
  // Menus are drawn inside the dock (not in a modal, which would cancel the finger still down
  // from the long press), over the whole screen: this is where the dock sits in the window.
  const dockRef = useRef<ComponentRef<typeof View>>(null);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [lifts, setLifts] = useState(0);
  // The recents strip: where the composer and + were when it opened, kept while it closes.
  const plusRef = useRef<ComponentRef<typeof View>>(null);
  const [strip, setStrip] = useState<{ composer: Frame; originX: number } | null>(null);
  const [shownStrip, setShownStrip] = useState(strip);
  if (strip && strip !== shownStrip) setShownStrip(strip);
  const [stripLifts, setStripLifts] = useState(0);
  const screenReader = useScreenReader();

  // Holding a tab opens its menu, and the same finger can then slide onto a row and lift to
  // choose it. One pan on the row starts after the long-press delay and follows that finger
  // natively, so it keeps going while the menu appears over it. A finger that moves first is
  // a scrub or a tap, and the pan lets it go.
  const icons = useRef(new Map<string, ComponentRef<typeof View>>()).current;
  const register = (key: string, node: ComponentRef<typeof View> | null) => {
    if (node) icons.set(key, node);
    else icons.delete(key);
  };
  const [rowWidth, setRowWidth] = useState(0);
  // 80 pt a tab, as in the app, narrowed only when the row can't hold them all.
  const tabWidth =
    rowWidth > 0 && tabs.length > 0 ? Math.min(TAB_WIDTH, rowWidth / tabs.length) : TAB_WIDTH;
  const latest = useRef({ tabs, menus, rowWidth, tabWidth });
  latest.current = { tabs, menus, rowWidth, tabWidth };
  const holdGesture = useMemo(() => {
    const holdAt = (x: number) => {
      const { tabs: list, menus: all, rowWidth: width, tabWidth: each } = latest.current;
      const slot = Math.floor((x - (width - list.length * each) / 2) / each);
      // The row runs right to left in RTL, so the first tab is the rightmost slot.
      const index = I18nManager.isRTL ? list.length - 1 - slot : slot;
      const tab = list[index];
      const node = tab ? icons.get(tab.key) : undefined;
      if (!tab || !node || !all?.[tab.routeName]) return;
      node.measureInWindow((fx, fy, fw, fh) =>
        openRef.current(tab, { x: fx, y: fy, width: fw, height: fh }),
      );
    };
    // The last position stays until the menu closes: the row under it is the one the lift
    // chooses.
    const lift = () => setLifts((n) => n + 1);
    return Gesture.Pan()
      .activateAfterLongPress(LONG_PRESS_MS)
      .failOffsetX([-8, 8])
      .failOffsetY([-8, 8])
      .onStart((e) => {
        'worklet';
        runOnJS(holdAt)(e.x);
      })
      .onUpdate((e) => {
        'worklet';
        pointer.value = { x: e.absoluteX, y: e.absoluteY };
      })
      .onEnd(() => {
        'worklet';
        runOnJS(lift)();
      });
  }, [icons, pointer]);

  // The menus are positioned against the bar's padding box, which starts `insets.left` before
  // the dock (the docked bar pads the side safe areas), so that is the overlay's origin.
  const overlayOrigin = (dock: Frame) => ({ x: dock.x - insets.left, y: dock.y });

  const hover = (tab: TabItem | null) => {
    setScrubbing(tab);
    onScrubTab?.(tab);
  };

  const openMenu = (tab: TabItem, anchor: Frame) => {
    // The hold gesture and the tab's own long press can both ask; open once.
    if (held?.key === tab.key) return;
    measure(dockRef, (dock) => {
      setOrigin(overlayOrigin(dock));
      measure(rowRef, (row) => {
        if (haptics) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        pointer.value = null;
        setHeld({ key: tab.key, anchor, rowTop: row.y });
      });
    });
  };
  const openRef = useRef(openMenu);
  openRef.current = openMenu;

  const openStrip = () =>
    measure(dockRef, (dock) => {
      setOrigin(overlayOrigin(dock));
      measure(composerRef, (composer) => {
        const show = (originX: number) => {
          if (haptics) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          setStrip({ composer, originX });
        };
        if (plusRef.current) plusRef.current.measureInWindow((x, _y, width) => show(x + width / 2));
        else show(composer.x + 30);
      });
    });
  const openStripRef = useRef(openStrip);
  openStripRef.current = openStrip;
  // Holding + opens the strip, and the same finger slides along it (see `holdGesture`).
  const plusHold = useMemo(() => {
    const lift = () => setStripLifts((n) => n + 1);
    return Gesture.Pan()
      .activateAfterLongPress(LONG_PRESS_MS)
      .failOffsetX([-8, 8])
      .failOffsetY([-8, 8])
      .onStart(() => {
        'worklet';
        pointer.value = null;
        runOnJS(openStripRef.current)();
      })
      .onUpdate((e) => {
        'worklet';
        pointer.value = { x: e.absoluteX, y: e.absoluteY };
      })
      .onEnd(() => {
        'worklet';
        runOnJS(lift)();
      });
  }, [pointer]);
  // A screen reader can't hold and slide: the attachment menu gets a row that opens the strip.
  const menuGroups =
    screenReader && recents && attachments
      ? attachments.map((group, g) =>
          g === 0
            ? [
                {
                  key: 'recents',
                  label: labels.recentPhotos,
                  icon: PhotoIcon,
                  onPress: () => {
                    pointer.value = null;
                    openStripRef.current();
                  },
                },
                ...group,
              ]
            : group,
        )
      : attachments;
  // The last menu shown, kept while its card fades out after it closes.
  const [shownHeld, setShownHeld] = useState(held);
  if (held && held !== shownHeld) setShownHeld(held);
  const [shownAttach, setShownAttach] = useState(attach);
  if (attach && attach !== shownAttach) setShownAttach(attach);
  const heldTab = shownHeld ? tabs.find((t) => t.key === shownHeld.key) : undefined;
  const menu = heldTab ? menus?.[heldTab.routeName] : undefined;

  // The composer rides on top of the keyboard. A spacer under the tabs makes the dock's own
  // frame (and the height screens pad by) include the keyboard, but it changes only once the
  // keyboard has settled: a spacer that grew every frame relaid the dock and made the
  // navigator re-render on every frame of the keyboard's slide. While the keyboard moves, the
  // composer and tabs follow it with a transform instead (UI thread, no layout).
  const settled = useSharedValue(0);
  const bottomInset = insets.bottom;
  useAnimatedReaction(
    () => ({ state: keyboard.state.value, height: keyboard.height.value }),
    ({ state, height }) => {
      const target = Math.max(0, height + KEYBOARD_GAP - bottomInset - TAB_ROW - COMPOSER_GAP);
      // Platforms that don't report keyboard states (UNKNOWN) follow every frame, as before.
      const atRest =
        state === KeyboardState.OPEN ||
        state === KeyboardState.CLOSED ||
        state === KeyboardState.UNKNOWN;
      if (atRest && settled.value !== target) settled.value = target;
    },
  );
  const spacerStyle = useAnimatedStyle(() => ({ height: settled.value }));
  const liftStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY:
          settled.value -
          Math.max(0, keyboard.height.value + KEYBOARD_GAP - bottomInset - TAB_ROW - COMPOSER_GAP),
      },
    ],
  }));
  const rowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      keyboard.height.value,
      [0, TAB_ROW + insets.bottom],
      [1, 0],
      Extrapolation.CLAMP,
    ),
    transform: [
      {
        translateY:
          settled.value -
          Math.max(0, keyboard.height.value + KEYBOARD_GAP - bottomInset - TAB_ROW - COMPOSER_GAP),
      },
    ],
  }));

  return (
    <TabBarRoot placement="docked" style={{ backgroundColor: colors.background }}>
      <View ref={dockRef} collapsable={false} style={styles.dock}>
        <Animated.View style={liftStyle}>
          <Composer
            composerRef={composerRef}
            colors={colors}
            labels={labels}
            placeholder={placeholder}
            model={model}
            onModelPress={onModelPress}
            onSend={onSend}
            onVoicePress={onVoicePress}
            onDictatePress={onDictatePress}
            onAttachPress={
              attachments
                ? () =>
                    measure(dockRef, (dock) => {
                      setOrigin(overlayOrigin(dock));
                      measure(composerRef, (frame) => {
                        onComposerLayout?.(frame);
                        setAttach(frame);
                      });
                    })
                : undefined
            }
            plusRef={plusRef}
            plusGesture={recents && attachments ? plusHold : undefined}
            tray={tray ?? []}
            onRemoveTrayItem={onRemoveTrayItem}
            onTrayItemPress={onTrayItemPress}
            dimmed={scrubbing !== null}
            glass={glass}
          />
        </Animated.View>
        <GestureDetector gesture={holdGesture}>
          <Animated.View
            ref={rowRef}
            collapsable={false}
            style={rowStyle}
            onLayout={(e) => setRowWidth(e.nativeEvent.layout.width)}
          >
            <TabScrub
              enabled={scrub}
              style={styles.tabRow}
              onScrubStart={(tab) => {
                if (haptics) Haptics.selectionAsync();
                hover(tab);
              }}
              onTabCross={(tab) => {
                if (haptics) Haptics.selectionAsync();
                hover(tab);
              }}
              onScrubEnd={() => hover(null)}
            >
              <ScrubLabel tab={scrubbing} colors={colors} />
              {tabs.map((tab) => (
                <DockTab
                  key={tab.key}
                  tab={tab}
                  colors={colors}
                  labels={labels}
                  lit={scrubbing ? scrubbing.key === tab.key : tab.focused || held?.key === tab.key}
                  held={held?.key === tab.key}
                  onHold={menus?.[tab.routeName] ? openMenu : undefined}
                  register={register}
                  glass={glass}
                  width={tabWidth}
                />
              ))}
            </TabScrub>
          </Animated.View>
        </GestureDetector>
        <Animated.View style={spacerStyle} />
      </View>

      <Popover
        open={held !== null && menu !== undefined}
        onClose={() => setHeld(null)}
        scrimBottom={shownHeld?.rowTop ?? 0}
        scrim={colors.scrim}
        width={HOLD_CARD_WIDTH}
        centerX={shownHeld ? shownHeld.anchor.x + shownHeld.anchor.width / 2 : 0}
        bottom={shownHeld?.rowTop ?? 0}
        gap={12}
        grow
        pointer={pointer}
        lifts={lifts}
        haptics={haptics}
        colors={colors}
        glass={glass}
        origin={origin}
        label={labels.recent(heldTab?.label)}
        labels={labels}
      >
        {(close) =>
          menu ? (
            <>
              {menu.items.map((item) => (
                <MenuRow
                  key={item.key}
                  id={item.key}
                  label={item.label}
                  icon={item.icon}
                  iconColor={item.color}
                  unread={item.unread}
                  large
                  colors={colors}
                  labels={labels}
                  onPress={() => close(item.onPress)}
                />
              ))}
              {menu.create ? (
                <MenuRow
                  id="create"
                  label={menu.create.label}
                  create
                  large
                  colors={colors}
                  labels={labels}
                  onPress={() => close(menu.create?.onPress)}
                />
              ) : null}
            </>
          ) : null
        }
      </Popover>

      {recents && shownStrip ? (
        <RecentsStrip
          open={strip !== null}
          onClose={() => setStrip(null)}
          recents={recents}
          composer={shownStrip.composer}
          originX={shownStrip.originX}
          origin={origin}
          pointer={pointer}
          lifts={stripLifts}
          haptics={haptics}
          colors={colors}
          labels={labels}
        />
      ) : null}

      <Popover
        open={attach !== null}
        onClose={() => setAttach(null)}
        scrimBottom={0}
        scrim="transparent"
        width={ATTACH_CARD_WIDTH}
        left={shownAttach?.x ?? SIDE}
        bottom={shownAttach ? shownAttach.y + shownAttach.height : 0}
        gap={-8}
        haptics={haptics}
        colors={colors}
        glass={glass}
        origin={origin}
        label={labels.addToMessage}
        labels={labels}
      >
        {(close) =>
          menuGroups?.map((group, g) => (
            <View key={group.map((a) => a.key).join()} style={g > 0 ? styles.groupGap : null}>
              {group.map((a) => (
                <MenuRow
                  key={a.key}
                  id={a.key}
                  label={a.label}
                  icon={a.icon}
                  iconSize={18}
                  colors={colors}
                  labels={labels}
                  onPress={() => close(a.onPress)}
                />
              ))}
            </View>
          ))
        }
      </Popover>
    </TabBarRoot>
  );
}

const styles = StyleSheet.create({
  tabRow: { height: TAB_ROW, justifyContent: 'center' },
  dock: { alignSelf: 'stretch' },
  groupGap: { marginTop: 10 },
});
