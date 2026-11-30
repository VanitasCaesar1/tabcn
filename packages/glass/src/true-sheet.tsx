/**
 * The glass `BottomSheet` on TrueSheet (`@lodev09/react-native-true-sheet`), where the app links it.
 *
 * TrueSheet presents a native sheet on both platforms: real detents, the platform's drag and
 * fling, keyboard handling and nested scrolling.
 * - iOS 26: UIKit's sheet as it is, which is Liquid Glass: floating at partial detents, docked
 *   and opaque at the top one, its own grabber and dim.
 * - Android: Material's bottom sheet carries this package's glass. TrueSheet's surface, grabber and
 *   dim are turned off; the glass inside floats 8dp in at partial detents and docks, opaque, near
 *   the top one, as iOS's does. The dim is a plain view in a `ModalPortal`; TrueSheet adds its
 *   layout to the window after the portal host, so the sheet draws over the dim, and glass drawn in
 *   the page dims with everything else.
 *
 * TrueSheet is an optional peer dependency. Without it (Expo Go, or an app that doesn't install it)
 * `bottom-sheet.tsx` keeps its own sheets.
 */
import type {
  SheetDetent,
  TrueSheet as TrueSheetComponent,
  TrueSheetProps,
} from '@lodev09/react-native-true-sheet';
import type { BottomSheetContentProps } from 'panelui-native/components/bottom-sheet';
import { ModalPortal } from 'panelui-native/primitives/portal';
import { textChildren } from 'panelui-native/primitives/text';
import {
  type ComponentType,
  createContext,
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Keyboard,
  Platform,
  StyleSheet,
  TurboModuleRegistry,
  useWindowDimensions,
  View,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { type GlassMaterial, GlassSurface } from './glass';
import { useGlassScheme } from './scheme';
import {
  DIM_OPACITY,
  DOCKED_MATERIAL,
  FLOATING_MATERIAL,
  GlassDim,
  GRABBER,
  SHEET,
} from './sheet-style';

interface TrueSheetModule {
  TrueSheet: typeof TrueSheetComponent;
  /** Reanimated's wrapper, so a worklet position handler is wired as an event on the UI thread. */
  AnimatedTrueSheet: ComponentType<TrueSheetProps & { ref?: unknown }>;
  useReanimatedPositionChangeHandler: (
    handler: (payload: { position: number; index: number; realtime: boolean }) => void,
    dependencies?: unknown[],
  ) => TrueSheetProps['onPositionChange'];
}

/** TrueSheet, when its native module is linked; `null` otherwise. Loaded once. */
export const trueSheet: TrueSheetModule | null = (() => {
  try {
    if (TurboModuleRegistry.get('TrueSheetModule') == null) return null;
    const sheet = require('@lodev09/react-native-true-sheet');
    const reanimated = require('@lodev09/react-native-true-sheet/reanimated');
    return {
      TrueSheet: sheet.TrueSheet,
      AnimatedTrueSheet: Animated.createAnimatedComponent(
        sheet.TrueSheet,
      ) as unknown as TrueSheetModule['AnimatedTrueSheet'],
      useReanimatedPositionChangeHandler: reanimated.useReanimatedPositionChangeHandler,
    };
  } catch {
    return null;
  }
})();

/**
 * Set inside a sheet the platform presents (TrueSheet's, or SwiftUI's in `ios-sheet.tsx`): hands a
 * scrolling `Body` to TrueSheet, which needs a ref to it for nested scrolling, and says whether the
 * sheet has a height of its own for the body to fill.
 */
export const NativeBodyContext = createContext<{ ref: RefObject<unknown>; sized: boolean } | null>(
  null,
);

type Snap = 'half' | 'full' | { fraction: number } | { height: number };

/** PanelUI's heights as TrueSheet's detents: fractions of the height it has, or `auto`. */
function detentsFor(
  snapPoints: Snap[] | undefined,
  size: BottomSheetContentProps['size'],
  available: number,
): SheetDetent[] {
  const one = (snap: Snap | BottomSheetContentProps['size']): SheetDetent => {
    if (snap === 'half') return 0.5;
    if (snap === 'full') return 1;
    if (typeof snap === 'number') return Math.min(1, snap / available);
    if (typeof snap === 'string' && snap.endsWith('%'))
      return Math.min(1, Number.parseFloat(snap) / 100);
    if (snap && typeof snap === 'object' && 'fraction' in snap) return Math.min(1, snap.fraction);
    if (snap && typeof snap === 'object' && 'height' in snap)
      return Math.min(1, snap.height / available);
    return 'auto';
  };
  if (snapPoints?.length) return snapPoints.slice(0, 3).map(one);
  return [one(size)];
}

export function TrueGlassSheet({
  open,
  setOpen,
  snapPoints,
  content,
}: {
  open: boolean;
  setOpen: (next: boolean) => void;
  snapPoints: Snap[] | undefined;
  content: BottomSheetContentProps;
}) {
  if (!trueSheet) return null;
  return Platform.OS === 'ios' ? (
    <IosTrueSheet open={open} setOpen={setOpen} snapPoints={snapPoints} content={content} />
  ) : (
    <AndroidTrueSheet open={open} setOpen={setOpen} snapPoints={snapPoints} content={content} />
  );
}

/** Presents and dismisses with `open`, and reports a dismissal the reader made. */
function usePresentation(open: boolean, ready: boolean, setOpen: (next: boolean) => void) {
  const ref = useRef<TrueSheetComponent>(null);
  const shown = useRef(false);
  useEffect(() => {
    if (open && ready && !shown.current) {
      shown.current = true;
      ref.current?.present().catch(() => {});
    } else if (!open && shown.current) {
      ref.current?.dismiss().catch(() => {});
    }
  }, [open, ready]);
  const onDidDismiss = useCallback(() => {
    shown.current = false;
    setOpen(false);
  }, [setOpen]);
  return { ref, onDidDismiss };
}

function IosTrueSheet({
  open,
  setOpen,
  snapPoints,
  content,
}: {
  open: boolean;
  setOpen: (next: boolean) => void;
  snapPoints: Snap[] | undefined;
  content: BottomSheetContentProps;
}) {
  const Sheet = (trueSheet as TrueSheetModule).TrueSheet;
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const { ref, onDidDismiss } = usePresentation(open, true, setOpen);
  const bodyRef = useRef<unknown>(null);
  const { dismissible = true, showGrabber = true, children, style } = content;
  const detents = detentsFor(snapPoints, content.size, height - insets.top);
  const sized = detents[0] !== 'auto';
  return (
    <Sheet
      ref={ref}
      detents={detents}
      dismissible={dismissible}
      grabber={showGrabber}
      onDidDismiss={onDidDismiss}
      scrollableRef={bodyRef as TrueSheetProps['scrollableRef']}
      // A fixed-height sheet's content fills it, so a `Body` inside takes what the header leaves.
      style={sized ? styles.fill : undefined}
    >
      <NativeBodyContext value={{ ref: bodyRef, sized }}>
        {/* TrueSheet adds the bottom safe area itself (`insetAdjustment="automatic"`). */}
        <View style={[styles.iosContent, sized && styles.fill, style]}>
          {textChildren(children)}
        </View>
      </NativeBodyContext>
    </Sheet>
  );
}

function AndroidTrueSheet({
  open,
  setOpen,
  snapPoints,
  content,
}: {
  open: boolean;
  setOpen: (next: boolean) => void;
  snapPoints: Snap[] | undefined;
  content: BottomSheetContentProps;
}) {
  const lib = trueSheet as TrueSheetModule;
  const scheme = useGlassScheme();
  const insets = useSafeAreaInsets();
  const { height: screen } = useWindowDimensions();
  const { dismissible = true, showGrabber = true, children, style } = content;
  const available = screen - insets.top;
  const detents = useMemo(
    () => detentsFor(snapPoints, content.size, available),
    [snapPoints, content.size, available],
  );
  // The dim and the sheet's content mount when it opens and stay until TrueSheet reports it has
  // dismissed, so the dim fades out with the sheet instead of disappearing when `open` turns false.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);
  const { ref, onDidDismiss } = usePresentation(open, mounted, (next) => {
    setOpen(next);
    if (!next) setMounted(false);
  });
  // Where the sheet's top is, on the UI thread, and how far up it rests at its first detent.
  const top = useSharedValue(screen);
  const rest = useSharedValue(screen * 0.5);
  // iOS turns a floating sheet into a docked one across the drag up to its top detent: it widens to
  // the screen's edges, its corners tighten and the glass turns opaque. `morph` runs 0 to 1 over
  // that drag, from the detent below the full one to the full one. A sheet with no full detent
  // stays floating; one with only a full detent is docked throughout.
  const fullIndex = detents.findIndex((detent) => typeof detent === 'number' && detent >= 0.9);
  const morph = useSharedValue(fullIndex === 0 ? 1 : 0);
  const [step, setStep] = useState(fullIndex === 0 ? MORPH_STEPS : 0);
  const stepNow = useSharedValue(fullIndex === 0 ? MORPH_STEPS : 0);
  const onPositionChange = lib.useReanimatedPositionChangeHandler((payload) => {
    'worklet';
    top.value = payload.realtime
      ? payload.position
      : withTiming(payload.position, { duration: 300 });
    if (fullIndex < 0) return;
    // On Android TrueSheet reports a continuous index (1.5 is halfway between detents 1 and 2),
    // measured against the detents it actually laid out, so the morph reaches exactly 1 when the
    // sheet settles on its full detent, whatever the insets or an `auto` detent's height.
    const next = fullIndex === 0 ? 1 : Math.min(1, Math.max(0, payload.index - (fullIndex - 1)));
    morph.value = payload.realtime ? next : withTiming(next, { duration: 300 });
    const quantized = Math.round(next * MORPH_STEPS);
    if (quantized !== stepNow.value) {
      stepNow.value = quantized;
      runOnJS(setStep)(quantized);
    }
  });
  const bodyRef = useRef<unknown>(null);
  const buttonBar = insets.bottom > 32;
  // TrueSheet lifts the sheet above the keyboard, which covers the navigation bar; the bar's inset
  // would then leave a gap between the glass and the keyboard.
  const keyboard = useKeyboardShown();
  const bottomInset = keyboard ? 0 : insets.bottom;
  const gapTarget = SHEET.inset + (buttonBar ? bottomInset : 0);
  const floatGap = useSharedValue(gapTarget);
  useEffect(() => {
    floatGap.value = withTiming(gapTarget, { duration: 250 });
  }, [floatGap, gapTarget]);
  const radius = useDerivedValue(
    () => SHEET.floatingRadius + (SHEET.dockedRadius - SHEET.floatingRadius) * morph.value,
  );
  // The engine rounds all four corners alike, so a docked sheet runs its radius past the screen's
  // bottom edge, as iOS's does, and its bottom corners fall off screen. `overhangStyle` grows a
  // spacer inside the glass by the same amount, so the content stays where it was.
  const frameStyle = useAnimatedStyle(() => ({
    marginHorizontal: SHEET.inset * (1 - morph.value),
    marginBottom: floatGap.value * (1 - morph.value) - SHEET.dockedRadius * morph.value,
  }));
  const overhangStyle = useAnimatedStyle(() => ({ height: SHEET.dockedRadius * morph.value }));
  // The material and the bottom padding follow in steps: they are props the engine reads whole.
  const amount = step / MORPH_STEPS;
  const material = useMemo(() => mixMaterial(amount), [amount]);
  const bottomPadding =
    16 +
    amount * bottomInset +
    (1 - amount) * (buttonBar ? 0 : Math.max(bottomInset - SHEET.inset, 0));
  const dimStyle = useAnimatedStyle(() => ({
    opacity:
      DIM_OPACITY[scheme] *
      interpolate(top.value, [screen, rest.value], [0, 1], Extrapolation.CLAMP),
  }));
  const auto = detents[0] === 'auto';
  const onLayout = useCallback(
    (event: { nativeEvent: { layout: { height: number } } }) => {
      // The first detent's resting top: for `auto`, the content's own height.
      const first = detents[0];
      if (!(first === 'auto' || first === 'peek' || first === undefined)) {
        rest.value = screen - first * available;
        return;
      }
      const sheetHeight = event.nativeEvent.layout.height;
      rest.value = screen - sheetHeight;
    },
    [detents, available, screen, rest],
  );
  const Sheet = lib.AnimatedTrueSheet;

  return (
    <>
      {mounted ? (
        <ModalPortal>
          <GlassDim style={dimStyle} />
        </ModalPortal>
      ) : null}
      <Sheet
        ref={ref}
        detents={detents}
        dismissible={dismissible}
        // TrueSheet's own surface, grabber and dim are off: the glass inside is the sheet. Its dim
        // stays, invisible, for the tap outside that closes the sheet.
        backgroundColor="transparent"
        cornerRadius={0}
        elevation={0}
        grabber={false}
        dimmed
        dimOpacity={0}
        insetAdjustment="never"
        // TrueSheet's container tracks the sheet's visible height, in the same frame while it is
        // dragged; content that fills it resizes with the sheet, as iOS's does, so the floating
        // glass's bottom edge stays 8pt above the screen's at every height.
        style={auto ? undefined : styles.fill}
        onDidDismiss={onDidDismiss}
        onPositionChange={onPositionChange}
        scrollableRef={bodyRef as TrueSheetProps['scrollableRef']}
      >
        {mounted ? (
          <GestureHandlerRootView
            onLayout={onLayout}
            // Its default `flex: 1` would collapse inside an `auto` sheet, which sizes to its content.
            style={auto ? styles.content : styles.fill}
          >
            <NativeBodyContext value={{ ref: bodyRef, sized: detents[0] !== 'auto' }}>
              <Animated.View style={[auto ? undefined : styles.fill, frameStyle]}>
                <GlassSurface
                  radius={SHEET.floatingRadius}
                  animatedRadius={radius}
                  material={material}
                  fallbackClassName="bg-popover"
                  style={[
                    styles.glass,
                    { paddingBottom: bottomPadding },
                    auto ? undefined : styles.fill,
                    style,
                  ]}
                >
                  <View style={styles.grabberRow}>
                    {showGrabber ? (
                      <View style={[styles.grabber, { backgroundColor: GRABBER[scheme] }]} />
                    ) : null}
                  </View>
                  {textChildren(children as ReactNode)}
                  <Animated.View style={overhangStyle} />
                </GlassSurface>
              </Animated.View>
            </NativeBodyContext>
          </GestureHandlerRootView>
        ) : null}
      </Sheet>
    </>
  );
}

/** Whether the software keyboard is up. Android reports it once it has finished moving. */
function useKeyboardShown() {
  const [shown, setShown] = useState(() => Keyboard.isVisible());
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setShown(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setShown(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  return shown;
}

/** How many steps the material takes from floating to docked. */
const MORPH_STEPS = 6;

function mixColor(from: string, to: string, amount: number): string {
  const channel = (hex: string, at: number) => Number.parseInt(hex.slice(at, at + 2), 16);
  const mixed = [1, 3, 5].map((at) =>
    Math.round(channel(from, at) + (channel(to, at) - channel(from, at)) * amount)
      .toString(16)
      .padStart(2, '0'),
  );
  return `#${mixed.join('')}`;
}

function mixNumber(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}

/** The glass part of the way from floating (0) to docked (1). */
function mixMaterial(amount: number): GlassMaterial {
  const opacity = (material: GlassMaterial, scheme: 'light' | 'dark') => {
    const value = material.tintOpacity ?? 0.5;
    return typeof value === 'number' ? value : value[scheme];
  };
  const tint = (scheme: 'light' | 'dark') =>
    mixColor(
      FLOATING_MATERIAL.tint?.[scheme] ?? '#FFFFFF',
      DOCKED_MATERIAL.tint?.[scheme] ?? '#FFFFFF',
      amount,
    );
  return {
    blur: mixNumber(FLOATING_MATERIAL.blur ?? 1, DOCKED_MATERIAL.blur ?? 1, amount),
    refraction: mixNumber(
      FLOATING_MATERIAL.refraction ?? 0.4,
      DOCKED_MATERIAL.refraction ?? 0.4,
      amount,
    ),
    tint: { light: tint('light'), dark: tint('dark') },
    tintOpacity: {
      light: mixNumber(
        opacity(FLOATING_MATERIAL, 'light'),
        opacity(DOCKED_MATERIAL, 'light'),
        amount,
      ),
      dark: mixNumber(opacity(FLOATING_MATERIAL, 'dark'), opacity(DOCKED_MATERIAL, 'dark'), amount),
    },
  };
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { flex: 0 },
  iosContent: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 16, gap: 8 },
  glass: { paddingHorizontal: 20 },
  grabberRow: {
    height: SHEET.grabberTop + SHEET.grabberHeight + 12,
    paddingTop: SHEET.grabberTop,
    alignItems: 'center',
  },
  grabber: {
    width: SHEET.grabberWidth,
    height: SHEET.grabberHeight,
    borderRadius: SHEET.grabberHeight / 2,
  },
});
