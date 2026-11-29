/**
 * The glass `BottomSheet` on TrueSheet (`@lodev09/react-native-true-sheet`), where the app links it.
 *
 * TrueSheet presents a native sheet on both platforms: real detents, the platform's drag and
 * fling, keyboard handling and nested scrolling.
 * - iOS 26: UIKit's sheet as it is, which is Liquid Glass: floating at partial detents, docked
 *   and opaque at the top one, its own grabber and dim.
 * - Android: Material's bottom sheet carries this package's glass. TrueSheet's surface, grabber and
 *   dim are turned off; the glass inside floats 8dp in at partial detents and docks, opaque, near
 *   the top one, as iOS's does. The dim is a glass surface of its own: the engine draws every
 *   glass view in one overlay above the app, so a native dim would leave the page's glass controls
 *   bright above it. It is mounted before the sheet's glass, so the overlay draws it between them.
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
import { Platform, StyleSheet, TurboModuleRegistry, useWindowDimensions, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GlassSurface } from './glass';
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
 * Hands a scrolling `Body` to TrueSheet, which needs a ref to it for nested scrolling, and says
 * whether the sheet has a height of its own for the body to fill.
 */
export const TrueBodyContext = createContext<{ ref: RefObject<unknown>; sized: boolean } | null>(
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
      <TrueBodyContext value={{ ref: bodyRef, sized }}>
        {/* TrueSheet adds the bottom safe area itself (`insetAdjustment="automatic"`). */}
        <View style={[styles.iosContent, sized && styles.fill, style]}>
          {textChildren(children)}
        </View>
      </TrueBodyContext>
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
  // Mounted in order: the dim, then the sheet's glass a frame later, then presented. The overlay
  // draws glass views in the order they attach, so the dim lands between the page and the sheet.
  const [stage, setStage] = useState<'off' | 'dim' | 'sheet'>('off');
  useEffect(() => {
    if (open && stage === 'off') setStage('dim');
    if (open && stage === 'dim') {
      const frame = requestAnimationFrame(() => setStage('sheet'));
      return () => cancelAnimationFrame(frame);
    }
  }, [open, stage]);
  const { ref, onDidDismiss } = usePresentation(open, stage === 'sheet', (next) => {
    setOpen(next);
    if (!next) setStage('off');
  });
  // Where the sheet's top is, on the UI thread, and how far up it rests at its first detent.
  const top = useSharedValue(screen);
  const rest = useSharedValue(screen * 0.5);
  const [docked, setDocked] = useState(false);
  const dockedNow = useSharedValue(false);
  const dockAt = insets.top + screen * 0.12;
  const onPositionChange = lib.useReanimatedPositionChangeHandler((payload) => {
    'worklet';
    top.value = payload.realtime
      ? payload.position
      : withTiming(payload.position, { duration: 300 });
    // iOS docks the sheet, and turns it opaque, as it reaches its top detent.
    const next = payload.position < dockAt;
    if (next !== dockedNow.value) {
      dockedNow.value = next;
      runOnJS(setDocked)(next);
    }
  });
  const bodyRef = useRef<unknown>(null);
  const buttonBar = insets.bottom > 32;
  const gap = docked ? 0 : SHEET.inset + (buttonBar ? insets.bottom : 0);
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
      {stage !== 'off' ? (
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
        {stage === 'sheet' ? (
          <GestureHandlerRootView
            onLayout={onLayout}
            // Its default `flex: 1` would collapse inside an `auto` sheet, which sizes to its content.
            style={auto ? styles.content : styles.fill}
          >
            <TrueBodyContext value={{ ref: bodyRef, sized: detents[0] !== 'auto' }}>
              <GlassSurface
                radius={docked ? SHEET.dockedRadius : SHEET.floatingRadius}
                material={docked ? DOCKED_MATERIAL : FLOATING_MATERIAL}
                fallbackClassName="bg-popover"
                style={[
                  styles.glass,
                  {
                    borderRadius: docked ? SHEET.dockedRadius : SHEET.floatingRadius,
                    marginHorizontal: docked ? 0 : SHEET.inset,
                    marginBottom: gap,
                    paddingBottom:
                      (buttonBar && !docked ? 0 : Math.max(insets.bottom - gap, 0)) + 16,
                  },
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
              </GlassSurface>
            </TrueBodyContext>
          </GestureHandlerRootView>
        ) : null}
      </Sheet>
    </>
  );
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
