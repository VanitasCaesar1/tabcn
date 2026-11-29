/**
 * PanelUI's `Dialog`, with a glass panel shaped like iOS 26's alert.
 *
 * With `glass` on `Dialog.Content` the panel is Liquid Glass (Apple's material on iOS 26, this
 * package's glass on Android 13+, PanelUI's popover surface elsewhere), laid out as Apple's alert,
 * measured on the iOS 26.5 simulator (29 Nov 2026):
 * - a 320pt panel with 35pt corners, centred over a 20% black dim;
 * - a 17pt semibold title and a 15pt secondary message, inset 32pt;
 * - `Dialog.Actions` holding `Dialog.Action`s: grey 48pt capsules, side by side for two and stacked
 *   for more, inset 16pt, red text for `destructive`;
 * - it grows in from about 110% while the dim fades in (on iOS without fading the panel, since
 *   Apple's material never renders if it starts transparent), and fades out in about 300ms.
 *
 * The glass panel and its dim are drawn in a portal of this package's own on both platforms, not
 * inside PanelUI's dialog: Apple's material never rendered there (PanelUI's dialog fades and zooms
 * in from nothing), and PanelUI's dim is much darker than Apple's. The open state and the trigger
 * stay PanelUI's.
 */
import {
  type DialogProps,
  type DialogContentProps as PanelDialogContentProps,
  Dialog as PanelUIDialog,
} from 'panelui-native/components/dialog';
import { ModalPortal } from 'panelui-native/primitives/portal';
import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  type ReactElement,
  type ReactNode,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  BackHandler,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  type TextProps,
  View,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GlassSurface } from './glass';
import { useGlassScheme } from './scheme';
import { DIM_OPACITY, GlassDim } from './sheet-style';

export interface DialogContentProps extends PanelDialogContentProps {
  /** Draw the panel in Liquid Glass, as iOS 26's alert. */
  glass?: boolean;
}

/** Apple's alert, in points. */
const ALERT = {
  width: 320,
  radius: 35,
  padTop: 21,
  padBottom: 16,
  padX: 16,
  // Text starts 30pt in from the panel's edge (16 + 14), measured against Apple's wrapping.
  textInset: 14,
  titleSize: 17,
  messageSize: 15,
  titleGap: 4,
  actionsGap: 20,
  actionHeight: 48,
  actionGap: 8,
} as const;

const COLORS = {
  light: {
    title: '#000000',
    // All measured against Apple's alert on iOS 26.5 (light: message #686869, buttons #CFCFCE).
    message: 'rgba(58, 58, 60, 0.75)',
    action: 'rgba(118, 118, 118, 0.24)',
    actionPressed: 'rgba(118, 118, 118, 0.38)',
    label: '#000000',
    destructive: '#FF383C',
  },
  dark: {
    // Dark: title #F3F3F3, message #A3A3A3, buttons #313131 on a #242425 panel.
    title: 'rgba(255, 255, 255, 0.95)',
    message: 'rgba(235, 235, 235, 0.66)',
    action: 'rgba(118, 118, 118, 0.27)',
    actionPressed: 'rgba(118, 118, 118, 0.38)',
    label: '#FFFFFF',
    destructive: '#FF4245',
  },
} as const;

/** Android's panel: frosted, gently bent, close to opaque, as Apple's alert reads. */
const PANEL_MATERIAL = {
  blur: 3.5,
  refraction: 0.35,
  tint: { light: '#FFFFFF', dark: '#1C1C1E' },
  // Apple's alert stays near-white over a bright, saturated backdrop; at 0.75 the colours behind
  // still showed through the light panel. Dark was already right.
  tintOpacity: { light: 0.9, dark: 0.75 },
};

const EXIT_MS = 300;
const DIM_EXIT_MS = 300;

interface OpenState {
  open: boolean;
  setOpen: (next: boolean) => void;
}

/** The dialog's open state, readable from this package's overlay, which PanelUI's context isn't. */
const OpenContext = createContext<OpenState | null>(null);
/** Set inside a glass panel, so the title and message take Apple's alert type. */
const GlassPanelContext = createContext(false);

function DialogRoot({ open: openProp, onOpenChange, defaultOpen = false, children }: DialogProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const open = openProp ?? internal;
  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInternal(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  const value = useMemo(() => ({ open, setOpen }), [open, setOpen]);
  return (
    <OpenContext value={value}>
      <PanelUIDialog open={open} onOpenChange={setOpen}>
        {children}
      </PanelUIDialog>
    </OpenContext>
  );
}

/** Closes the dialog. Works inside PanelUI's panel and inside the glass overlay. */
function DialogClose({
  children,
}: {
  children: ReactElement<{ onPress?: (...args: unknown[]) => void }>;
}) {
  const state = use(OpenContext);
  if (!state || !isValidElement(children)) {
    return <PanelUIDialog.Close>{children}</PanelUIDialog.Close>;
  }
  return cloneElement(children, {
    onPress: (...args: unknown[]) => {
      children.props.onPress?.(...args);
      state.setOpen(false);
    },
  });
}

function DialogTitle(props: TextProps & { className?: string }) {
  const glass = use(GlassPanelContext);
  const colors = COLORS[useGlassScheme()];
  if (!glass) return <PanelUIDialog.Title {...props} />;
  return (
    <Text
      accessibilityRole="header"
      {...props}
      style={[styles.title, { color: colors.title }, props.style]}
    />
  );
}

function DialogDescription(props: TextProps & { className?: string }) {
  const glass = use(GlassPanelContext);
  const colors = COLORS[useGlassScheme()];
  if (!glass) return <PanelUIDialog.Description {...props} />;
  return <Text {...props} style={[styles.message, { color: colors.message }, props.style]} />;
}

export interface DialogActionProps {
  children: string;
  /** `destructive` draws red text, as Apple's alert does. */
  variant?: 'default' | 'destructive';
  onPress?: () => void;
  disabled?: boolean;
  /** Close the dialog after `onPress`. Default true. */
  closeOnPress?: boolean;
}

/** One of the alert's buttons: a grey capsule that closes the dialog. */
function DialogAction({
  children,
  variant = 'default',
  onPress,
  disabled,
  closeOnPress = true,
}: DialogActionProps) {
  const state = use(OpenContext);
  const colors = COLORS[useGlassScheme()];
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={() => {
        onPress?.();
        if (closeOnPress) state?.setOpen(false);
      }}
      style={({ pressed }) => [
        styles.action,
        { backgroundColor: pressed ? colors.actionPressed : colors.action },
        disabled && styles.disabled,
      ]}
    >
      <Text
        numberOfLines={1}
        style={[
          styles.actionLabel,
          { color: variant === 'destructive' ? colors.destructive : colors.label },
        ]}
      >
        {children}
      </Text>
    </Pressable>
  );
}

/** The alert's buttons: side by side for two, stacked for more, as Apple lays them out. */
function DialogActions({ children }: { children: ReactNode }) {
  const count = Children.toArray(children).length;
  return <View style={count > 2 ? styles.actionsColumn : styles.actionsRow}>{children}</View>;
}

function DialogContent({ glass = false, className, children, ...props }: DialogContentProps) {
  const state = use(OpenContext);
  if (!glass || !state) {
    return (
      <PanelUIDialog.Content className={className} {...props}>
        {children}
      </PanelUIDialog.Content>
    );
  }
  return (
    // Apple's alert stays open on a tap outside (checked on iOS 26.5), so the glass one does too
    // unless `dismissible` says otherwise. Back still closes it on Android.
    <GlassAlert state={state} dismissible={props.dismissible ?? false}>
      {children}
    </GlassAlert>
  );
}

function GlassAlert({
  state,
  dismissible,
  children,
}: {
  state: OpenState;
  dismissible: boolean;
  children: ReactNode;
}) {
  const scheme = useGlassScheme();
  // Apple centres its alert in the safe area, not the whole screen.
  const insets = useSafeAreaInsets();
  const scale = useSharedValue(1.1);
  const fade = useSharedValue(0);
  // The whole overlay, panel and dim together, on the way out.
  const leave = useSharedValue(1);
  // The dim leaves ahead of the panel: on iOS 26.5 it is 63% gone when the panel is 39% gone.
  const dimLeave = useSharedValue(1);
  const ios = Platform.OS === 'ios';
  // Still drawn while it fades out after `open` turns false. The portal unmounts its content at
  // once, so a layout `exiting` animation never gets to play.
  const [shown, setShown] = useState(state.open);
  // A fresh panel per opening: on iOS, Apple's material never comes back once it has faded, so
  // reopening mid-fade would otherwise show an empty panel.
  const [opening, setOpening] = useState(0);

  useEffect(() => {
    if (state.open) {
      setShown(true);
      setOpening((count) => count + 1);
      scale.value = 1.1;
      fade.value = 0;
      leave.value = 1;
      dimLeave.value = 1;
      const timing = { duration: 220, easing: Easing.out(Easing.cubic) };
      scale.value = withTiming(1, timing);
      fade.value = withTiming(1, timing);
      return;
    }
    // Apple's alert leaves by fading, panel and dim together, without changing size: barely moving
    // for the first frames, half gone at about 130ms, done by about 300ms (iOS 26.5, 30 fps).
    leave.value = withTiming(0, { duration: EXIT_MS, easing: Easing.out(Easing.quad) });
    dimLeave.value = withTiming(0, { duration: DIM_EXIT_MS, easing: Easing.out(Easing.quad) });
    const timer = setTimeout(() => setShown(false), EXIT_MS);
    return () => clearTimeout(timer);
  }, [state.open, scale, fade, leave, dimLeave]);

  // Back closes it on Android, as every Android dialog does.
  useEffect(() => {
    if (!state.open) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      state.setOpen(false);
      return true;
    });
    return () => subscription.remove();
  }, [state.open, state]);

  const dimStyle = useAnimatedStyle(() => ({
    opacity: DIM_OPACITY[scheme] * fade.value * dimLeave.value,
  }));
  // In: scale only on iOS, since Apple's material never renders if it starts transparent; scale and
  // fade on Android. Out: a fade on both (`leave`).
  const panelStyle = useAnimatedStyle(() => ({
    opacity: (ios ? 1 : fade.value) * leave.value,
    transform: [{ scale: scale.value }],
  }));

  if (!shown) return null;
  return (
    <ModalPortal>
      <OpenContext value={state}>
        <GlassPanelContext value>
          <Animated.View
            // While it fades out it no longer takes touches.
            pointerEvents={state.open ? 'auto' : 'none'}
            style={[styles.overlay, { paddingTop: insets.top, paddingBottom: insets.bottom }]}
          >
            {/* Under the panel; glass drawn in the page dims with everything else. */}
            <GlassDim style={dimStyle} />
            <Pressable
              accessibilityLabel="Close dialog"
              style={StyleSheet.absoluteFill}
              onPress={dismissible ? () => state.setOpen(false) : undefined}
            />
            <Animated.View
              key={opening}
              accessibilityViewIsModal
              style={[styles.frame, panelStyle]}
            >
              <GlassSurface
                radius={ALERT.radius}
                material={PANEL_MATERIAL}
                fallbackClassName="bg-popover border border-border"
                style={styles.panel}
              >
                {children}
              </GlassSurface>
            </Animated.View>
          </Animated.View>
        </GlassPanelContext>
      </OpenContext>
    </ModalPortal>
  );
}

export const Dialog = Object.assign(DialogRoot, {
  Trigger: PanelUIDialog.Trigger,
  Content: DialogContent,
  Title: DialogTitle,
  Description: DialogDescription,
  Footer: PanelUIDialog.Footer,
  Close: DialogClose,
  Actions: DialogActions,
  Action: DialogAction,
});

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  frame: { width: '100%', maxWidth: ALERT.width },
  panel: {
    borderRadius: ALERT.radius,
    paddingTop: ALERT.padTop,
    paddingBottom: ALERT.padBottom,
    paddingHorizontal: ALERT.padX,
  },
  title: {
    fontSize: ALERT.titleSize,
    lineHeight: 22,
    fontWeight: '600',
    marginHorizontal: ALERT.textInset,
    marginBottom: ALERT.titleGap,
  },
  message: { fontSize: ALERT.messageSize, lineHeight: 20, marginHorizontal: ALERT.textInset },
  actionsRow: { flexDirection: 'row', gap: ALERT.actionGap, marginTop: ALERT.actionsGap },
  actionsColumn: { gap: ALERT.actionGap, marginTop: ALERT.actionsGap },
  action: {
    flex: 1,
    minHeight: ALERT.actionHeight,
    borderRadius: ALERT.actionHeight / 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  actionLabel: { fontSize: 17, fontWeight: '500' },
  disabled: { opacity: 0.4 },
});
