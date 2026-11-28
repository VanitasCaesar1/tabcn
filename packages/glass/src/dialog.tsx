/**
 * PanelUI's `Dialog`, with a glass panel.
 *
 * With `glass` on `Dialog.Content`, the panel is Liquid Glass: Apple's material on iOS 26, this
 * package's glass on Android 13+, PanelUI's popover surface everywhere else. The open state, the
 * trigger, a tap outside and Back to close are PanelUI's.
 *
 * On iOS the glass panel is drawn in this package's own overlay rather than PanelUI's: Apple's
 * material never renders inside PanelUI's dialog, whose panel fades and zooms in from nothing
 * (PanelUI's glass docs warn about exactly this). The overlay keeps PanelUI's scrim and portal and
 * brings the panel in with a scale-only spring.
 *
 * The glass panel uses iOS 26's alert shape (32pt corners).
 */
import {
  type DialogProps,
  type DialogContentProps as PanelDialogContentProps,
  Dialog as PanelUIDialog,
} from 'panelui-native/components/dialog';
import { ModalPortal } from 'panelui-native/primitives/portal';
import { Scrim } from 'panelui-native/primitives/scrim';
import {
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
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { GlassSurface } from './glass';

export interface DialogContentProps extends PanelDialogContentProps {
  /** Draw the panel in Liquid Glass. */
  glass?: boolean;
}

/** iOS 26's alert corner. */
const RADIUS = 32;

/** Heavily frosted, gently bent and lightly tinted, so the text reads over anything. */
const PANEL_MATERIAL = {
  blur: 3.5,
  refraction: 0.35,
  tint: { light: '#FFFFFF', dark: '#1C1C1E' },
  tintOpacity: 0.55,
};

const PanelContent = PanelUIDialog.Content;

interface OpenState {
  open: boolean;
  setOpen: (next: boolean) => void;
}

/** The dialog's open state, readable from this package's overlay, which PanelUI's context isn't. */
const OpenContext = createContext<OpenState | null>(null);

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

/** Closes the dialog. Works inside PanelUI's panel and inside the iOS glass overlay. */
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

function DialogContent({ glass = false, className, children, ...props }: DialogContentProps) {
  const state = use(OpenContext);
  if (!glass) {
    return (
      <PanelContent className={className} {...props}>
        {children}
      </PanelContent>
    );
  }
  if (Platform.OS === 'ios' && state) {
    return (
      <IosGlassDialog state={state} dismissible={props.dismissible ?? true}>
        {children}
      </IosGlassDialog>
    );
  }
  return (
    <PanelContent
      {...props}
      // PanelUI's panel keeps its width and its place; its surface is the glass below.
      className={`border-0 bg-transparent p-0 shadow-none ${className ?? ''}`}
    >
      <GlassSurface
        radius={RADIUS}
        material={PANEL_MATERIAL}
        fallbackClassName="bg-popover border border-border"
        className="gap-1.5 p-5"
        style={styles.panel}
      >
        {children}
      </GlassSurface>
    </PanelContent>
  );
}

function IosGlassDialog({
  state,
  dismissible,
  children,
}: {
  state: OpenState;
  dismissible: boolean;
  children: ReactNode;
}) {
  const scale = useSharedValue(0.9);
  useEffect(() => {
    if (!state.open) return;
    scale.value = 0.9;
    scale.value = withSpring(1, { damping: 18, stiffness: 250, mass: 0.6 });
  }, [state.open, scale]);
  // Scale only: any opacity below 1 on the way in would stop Apple's material for good.
  const panelStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  if (!state.open) return null;
  return (
    <ModalPortal>
      <OpenContext value={state}>
        <View style={styles.overlay}>
          <Scrim />
          <Pressable
            accessibilityLabel="Close dialog"
            style={StyleSheet.absoluteFill}
            onPress={dismissible ? () => state.setOpen(false) : undefined}
          />
          <Animated.View accessibilityViewIsModal style={[styles.frame, panelStyle]}>
            <GlassSurface
              radius={RADIUS}
              fallbackClassName="bg-popover border border-border"
              className="gap-1.5 p-5"
              style={styles.panel}
            >
              {children}
            </GlassSurface>
          </Animated.View>
        </View>
      </OpenContext>
    </ModalPortal>
  );
}

export const Dialog = Object.assign(DialogRoot, {
  Trigger: PanelUIDialog.Trigger,
  Content: DialogContent,
  Title: PanelUIDialog.Title,
  Description: PanelUIDialog.Description,
  Footer: PanelUIDialog.Footer,
  Close: DialogClose,
});

const styles = StyleSheet.create({
  panel: { borderRadius: RADIUS, alignSelf: 'stretch' },
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  // PanelUI's dialog width: `w-full max-w-sm`.
  frame: { width: '100%', maxWidth: 384 },
});
