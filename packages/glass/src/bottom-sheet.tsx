/**
 * PanelUI's `BottomSheet`, as a sheet of Liquid Glass.
 *
 * - iOS 26: Apple's own sheet, which is glass, on TrueSheet where the app links it and through
 *   `@expo/ui` otherwise (`ios-sheet.tsx`). It floats clear of the screen's edges at partial
 *   heights and turns opaque and docks at full height, with the system's detents, drag and dim.
 * - Android 13+: a sheet drawn the same way in this package's glass, in an overlay of its own. The
 *   drag, the hand-off to a scrolling `BottomSheet.Body` and the spring are PanelUI's (MIT), adapted;
 *   the shape, dim and grabber follow iOS 26's.
 * - Everywhere else: PanelUI's sheet.
 *
 * Measured on the iOS 26.5 simulator (29 Nov 2026); see docs/designs/glass-controls.md.
 */
import {
  type BottomSheetBodyProps,
  type BottomSheetContentProps,
  type BottomSheetHeaderProps,
  type BottomSheetProps as PanelBottomSheetProps,
  BottomSheet as PanelUIBottomSheet,
} from 'panelui-native/components/bottom-sheet';
import { XIcon } from 'panelui-native/icons';
import { ModalPortal } from 'panelui-native/primitives/portal';
import { textChildren } from 'panelui-native/primitives/text';
import {
  type ComponentRef,
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  type ReactElement,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  BackHandler,
  type LayoutChangeEvent,
  Platform,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  cancelAnimation,
  Extrapolation,
  FadeIn,
  interpolate,
  runOnJS,
  type SharedValue,
  scrollTo,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useComposedEventHandler,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GlassSurface } from './glass';
import { IosGlassSheet, iosSheetParts } from './ios-sheet';
import { nativeGlassAvailable } from './native';
import { useGlassScheme } from './scheme';
import {
  DIM_OPACITY,
  DOCKED_MATERIAL,
  FLOATING_MATERIAL,
  GlassDim,
  GRABBER,
  SHEET,
} from './sheet-style';
import { iosGlass } from './swiftui';
import { NativeBodyContext, TrueGlassSheet, trueSheet } from './true-sheet';
import { warnOnce } from './warn';

export interface BottomSheetProps extends PanelBottomSheetProps {
  /**
   * Draw the sheet as Liquid Glass: Apple's sheet on iOS 26, this package's glass on Android 13+.
   * On iOS it takes the place of PanelUI's `native`.
   */
  glass?: boolean;
}

/** Heights the sheet opens to, as fractions of the screen, as PanelUI's styled sheet uses. */
const SIZE = { half: 0.5, full: 0.94 } as const;

/** The close button's fill and cross. */
const CLOSE = {
  light: { fill: 'rgba(120, 120, 128, 0.16)', cross: 'rgba(60, 60, 67, 0.6)' },
  dark: { fill: 'rgba(118, 118, 128, 0.24)', cross: 'rgba(235, 235, 245, 0.6)' },
} as const;

/**
 * iOS's sheet rises from just below its own height on a critically damped spring: half way in
 * 0.1s, settled by about 0.37s (ω ≈ 16.8/s). It leaves the same way, a little quicker (ω ≈ 18.5/s).
 * Reanimated's `duration` is a perceptual one, settling at 1.5 × it to an energy of 6e-9, so these
 * durations are what give those ω.
 */
const SPRING = { duration: 490, dampingRatio: 1 } as const;
/** Clamped, so a spring can't flash a gap under the sheet on its way out. */
const EXIT_SPRING = { duration: 445, dampingRatio: 1, overshootClamping: true } as const;
const DISMISS_DISTANCE = 120;
const DISMISS_VELOCITY = 800;

/** Where a flick would come to rest if it kept decelerating (Apple's exponential decay). */
function project(velocity: number): number {
  'worklet';
  const rate = 0.998;
  return ((velocity / 1000) * rate) / (1 - rate);
}

interface SheetState {
  open: boolean;
  setOpen: (next: boolean) => void;
  snapPoints: PanelBottomSheetProps['snapPoints'];
  /**
   * TrueSheet presents the sheet (where it's linked), SwiftUI's sheet does (iOS without
   * TrueSheet), or this file's own sheet draws it (Android without TrueSheet).
   */
  backend: 'true-sheet' | 'swiftui' | 'drawn';
}

/** Set inside a glass sheet that draws no close button, so `Header` needn't leave room for one. */
const NoCloseContext = createContext(false);

/** Set by the root only where the Android glass sheet draws; null means PanelUI's parts render. */
const StateContext = createContext<SheetState | null>(null);

type ScrollGesture = ReturnType<typeof Gesture.Native>;

/** The wiring between the sheet's drag and a scrolling `Body`, as PanelUI's sheet has it. */
interface Surface {
  scrollGesture: ScrollGesture;
  scrollOffset: SharedValue<number>;
  hasScrollable: SharedValue<boolean>;
  /** Where the list is held while the sheet has the drag, or `UNHELD`. */
  scrollHold: SharedValue<number>;
  /** Whether the sheet has a height of its own for `Body` to fill. */
  sized: boolean;
}

const SurfaceContext = createContext<Surface | null>(null);
const UNHELD = -1;

function BottomSheetRoot({ glass = false, ...props }: BottomSheetProps) {
  if (!glass) return <PanelUIBottomSheet {...props} />;
  if (iosGlass()) {
    if (props.nativeBackground !== undefined) {
      warnOnce('BottomSheet glass: `nativeBackground` would paint over the glass; it is ignored.');
    }
    // TrueSheet, where it's linked, has the real detents and sizes to its content.
    if (trueSheet)
      return <GlassRoot {...props} nativeBackground={undefined} backend="true-sheet" />;
    if (iosSheetParts()) {
      return <GlassRoot {...props} nativeBackground={undefined} backend="swiftui" />;
    }
    return (
      <NoCloseContext value>
        <PanelUIBottomSheet {...props} nativeBackground={undefined} native />
      </NoCloseContext>
    );
  }
  if (Platform.OS === 'android' && nativeGlassAvailable) {
    return <GlassRoot {...props} backend={trueSheet ? 'true-sheet' : 'drawn'} />;
  }
  return <PanelUIBottomSheet {...props} />;
}

function GlassRoot({
  open: openProp,
  onOpenChange,
  defaultOpen = false,
  snapPoints,
  native,
  nativeBackground,
  backend,
  children,
}: PanelBottomSheetProps & { backend: SheetState['backend'] }) {
  if (Platform.OS === 'android' && (native || nativeBackground !== undefined)) {
    warnOnce('BottomSheet glass on Android: `native` and `nativeBackground` are ignored.');
  }
  const [internal, setInternal] = useState(defaultOpen);
  const open = openProp ?? internal;
  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInternal(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  const value = useMemo(
    () => ({ open, setOpen, snapPoints, backend }),
    [open, setOpen, snapPoints, backend],
  );
  return <StateContext value={value}>{children}</StateContext>;
}

function BottomSheetTrigger({
  children,
}: {
  children: ReactElement<{ onPress?: (...args: unknown[]) => void }>;
}) {
  const state = use(StateContext);
  if (!state) return <PanelUIBottomSheet.Trigger>{children}</PanelUIBottomSheet.Trigger>;
  if (!isValidElement(children)) return children;
  return cloneElement(children, {
    onPress: (...args: unknown[]) => {
      children.props.onPress?.(...args);
      state.setOpen(true);
    },
  });
}

function BottomSheetContent(props: BottomSheetContentProps) {
  const state = use(StateContext);
  if (!state) return <PanelUIBottomSheet.Content {...props} />;
  return (
    <NoCloseContext value={!props.showClose || state.backend !== 'drawn'}>
      {state.backend === 'true-sheet' ? (
        <TrueGlassSheet
          open={state.open}
          setOpen={state.setOpen}
          snapPoints={state.snapPoints}
          content={props}
        />
      ) : state.backend === 'swiftui' ? (
        <IosGlassSheet
          open={state.open}
          setOpen={state.setOpen}
          snapPoints={state.snapPoints}
          content={props}
        />
      ) : (
        <GlassSheet state={state} {...props} />
      )}
    </NoCloseContext>
  );
}

/** PanelUI's header, without the room it keeps for a close button a glass sheet doesn't draw. */
function BottomSheetHeader({ className, ...props }: BottomSheetHeaderProps) {
  const noClose = use(NoCloseContext);
  return (
    <PanelUIBottomSheet.Header
      {...props}
      className={noClose ? `${className ?? ''} pe-0` : className}
    />
  );
}

/** The height a sheet aims for, from the root's first snap point or the content's `size`. */
function targetHeight(
  size: BottomSheetContentProps['size'],
  snapPoints: PanelBottomSheetProps['snapPoints'],
  screen: number,
): number | undefined {
  const first = snapPoints?.[0];
  if (first === 'half' || first === 'full') return screen * SIZE[first];
  if (first && 'fraction' in first) return screen * first.fraction;
  if (first && 'height' in first) return first.height;
  if (size === 'half' || size === 'full') return screen * SIZE[size];
  if (typeof size === 'number') return size > 0 ? size : undefined;
  if (typeof size === 'string' && size.endsWith('%')) {
    const fraction = Number(size.slice(0, -1)) / 100;
    return fraction > 0 ? screen * fraction : undefined;
  }
  return undefined;
}

function GlassSheet({
  state,
  dismissible = true,
  showClose,
  showGrabber = true,
  detached = false,
  blur,
  size = 'auto',
  className,
  style,
  children,
  ...props
}: BottomSheetContentProps & { state: SheetState }) {
  if (blur || className) {
    warnOnce(
      'BottomSheet glass on Android: `blur` and `className` are ignored; style the content.',
    );
  }
  const { open, setOpen } = state;
  const scheme = useGlassScheme();
  const insets = useSafeAreaInsets();
  const { height: screen } = useWindowDimensions();
  const reducedMotion = useReducedMotion();
  const translateY = useSharedValue(reducedMotion ? 0 : screen);
  // How far the sheet travels to leave: its own height and the gap under it, once laid out.
  const travel = useSharedValue(screen);
  // Opened from nothing: the spring starts once the sheet knows its height.
  const rising = useRef(false);
  const scrollGesture = useMemo(() => Gesture.Native().shouldCancelWhenOutside(false), []);
  const scrollOffset = useSharedValue(0);
  const hasScrollable = useSharedValue(false);
  const scrollHold = useSharedValue(UNHELD);
  // Still drawn while it leaves after `open` turns false.
  const [presented, setPresented] = useState(open);
  // Thrown down: takes no touches from then on, so a tap behind lands on the app.
  const [flung, setFlung] = useState(false);
  const close = useCallback(() => setOpen(false), [setOpen]);

  const target = targetHeight(size, state.snapPoints, screen);
  // iOS docks its sheet only at the full detent; below that it floats.
  const docked = !detached && target !== undefined && target >= screen * 0.9;
  // On Android the three-button bar (taller than the gesture handle) has to stay reachable.
  const buttonBar = Platform.OS === 'android' && insets.bottom > 32;
  const bottomGap = docked ? 0 : SHEET.inset + (buttonBar ? insets.bottom : 0);
  const cap = screen - insets.top - (docked ? 0 : bottomGap + SHEET.inset);
  const height = target === undefined ? undefined : Math.min(target, cap);

  useEffect(() => {
    if (open) {
      cancelAnimation(translateY);
      setFlung(false);
      if (!presented) {
        translateY.value = reducedMotion ? 0 : screen;
        rising.current = !reducedMotion;
        setPresented(true);
        return;
      }
      translateY.value = reducedMotion ? withTiming(0, { duration: 150 }) : withSpring(0, SPRING);
      return;
    }
    if (!presented) return;
    const land = (finished?: boolean) => {
      'worklet';
      if (finished) runOnJS(setPresented)(false);
    };
    rising.current = false;
    translateY.value = reducedMotion
      ? withTiming(travel.value, { duration: 150 }, land)
      : withSpring(travel.value, EXIT_SPRING, land);
  }, [open, presented, reducedMotion, screen, translateY, travel]);

  const onLayout = useCallback(
    (event: LayoutChangeEvent) => {
      travel.value = event.nativeEvent.layout.height + bottomGap;
      if (!rising.current) return;
      rising.current = false;
      translateY.value = travel.value;
      translateY.value = withSpring(0, SPRING);
    },
    [bottomGap, translateY, travel],
  );

  // Back closes it on Android, as a backdrop tap does, when the reader may close it.
  useEffect(() => {
    if (!open || !dismissible) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      close();
      return true;
    });
    return () => subscription.remove();
  }, [open, dismissible, close]);

  const pan = useMemo(
    () =>
      Gesture.Pan()
        .enabled(dismissible)
        .activeOffsetY([-12, 12])
        .simultaneousWithExternalGesture(scrollGesture)
        .onChange((event) => {
          // A list scrolled away from its top keeps the drag until it gets back there.
          if (hasScrollable.value && scrollOffset.value > 0 && translateY.value <= 0) return;
          const next = translateY.value + event.changeY;
          if (next <= 0 && hasScrollable.value) {
            translateY.value = 0;
            scrollHold.value = UNHELD;
            return;
          }
          if (scrollHold.value === UNHELD) scrollHold.value = Math.max(scrollOffset.value, 0);
          // Above its resting place the sheet resists, a third of the finger's travel.
          translateY.value = next > 0 ? next : next / 3;
        })
        .onEnd((event) => {
          if (scrollHold.value === UNHELD) return;
          const projected = translateY.value + project(event.velocityY);
          if (projected > DISMISS_DISTANCE || event.velocityY > DISMISS_VELOCITY) {
            runOnJS(setFlung)(true);
            translateY.value = withSpring(
              travel.value,
              { ...EXIT_SPRING, velocity: event.velocityY },
              (finished) => {
                if (finished) runOnJS(close)();
              },
            );
          } else {
            translateY.value = withSpring(0, { ...SPRING, velocity: event.velocityY });
          }
        })
        .onFinalize(() => {
          scrollHold.value = UNHELD;
        }),
    [
      close,
      dismissible,
      travel,
      translateY,
      scrollGesture,
      scrollOffset,
      hasScrollable,
      scrollHold,
    ],
  );

  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.value }] }));
  // The dim follows the sheet: dragged halfway down, the screen behind is half as dim.
  const dimStyle = useAnimatedStyle(() => ({
    opacity:
      DIM_OPACITY[scheme] *
      interpolate(translateY.value, [0, travel.value], [1, 0], Extrapolation.CLAMP),
  }));

  const surface = useMemo(
    () => ({ scrollGesture, scrollOffset, hasScrollable, scrollHold, sized: height !== undefined }),
    [scrollGesture, scrollOffset, hasScrollable, scrollHold, height],
  );

  if (!presented) return null;
  const close_ = CLOSE[scheme];
  const content = (
    <SurfaceContext value={surface}>
      <View style={styles.grabberRow}>
        {showGrabber ? (
          <View style={[styles.grabber, { backgroundColor: GRABBER[scheme] }]} />
        ) : null}
      </View>
      {textChildren(children)}
      {/* iOS's sheet draws no close button; one is drawn only when asked for. */}
      {showClose ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={close}
          hitSlop={8}
          style={({ pressed }) => [
            styles.close,
            { backgroundColor: close_.fill, opacity: pressed ? 0.6 : 1 },
          ]}
        >
          <XIcon size={15} color={close_.cross} />
        </Pressable>
      ) : null}
    </SurfaceContext>
  );
  const surfaceStyle = [
    styles.surface,
    // Clear of the gesture handle or the home indicator, which the sheet runs under.
    { paddingBottom: (buttonBar && !docked ? 0 : Math.max(insets.bottom - bottomGap, 0)) + 16 },
    height === undefined ? styles.auto : styles.sized,
    style,
  ];
  return (
    <ModalPortal>
      <StateContext value={state}>
        <View style={styles.overlay} pointerEvents={open && !flung ? 'auto' : 'none'}>
          <GlassDim style={dimStyle} />
          <Pressable
            accessibilityLabel="Close sheet"
            style={StyleSheet.absoluteFill}
            onPress={dismissible ? close : undefined}
          />
          <GestureDetector gesture={pan}>
            <Animated.View
              entering={reducedMotion ? FadeIn.duration(150) : undefined}
              accessibilityViewIsModal
              {...props}
              onLayout={onLayout}
              style={[
                { marginHorizontal: docked ? 0 : SHEET.inset, marginBottom: bottomGap },
                height === undefined ? { maxHeight: cap } : { height },
                sheetStyle,
              ]}
            >
              <GlassSurface
                testID={docked ? 'tabcn-sheet-docked' : 'tabcn-sheet-floating'}
                radius={docked ? SHEET.dockedRadius : SHEET.floatingRadius}
                material={docked ? DOCKED_MATERIAL : FLOATING_MATERIAL}
                fallbackClassName="bg-popover"
                style={[surfaceStyle, docked ? styles.docked : styles.floating]}
              >
                {content}
              </GlassSurface>
            </Animated.View>
          </GestureDetector>
        </View>
      </StateContext>
    </ModalPortal>
  );
}

/** PanelUI's `Body`; inside the Android glass sheet, a scroll view that hands the drag over. */
const BottomSheetBody = forwardRef<ComponentRef<typeof Animated.ScrollView>, BottomSheetBodyProps>(
  function BottomSheetBody(props, ref) {
    const surface = use(SurfaceContext);
    const trueBody = use(NativeBodyContext);
    if (trueBody) return <TrueBody body={trueBody} forwardedRef={ref} {...props} />;
    if (!surface) return <PanelUIBottomSheet.Body ref={ref} {...props} />;
    return <GlassBody surface={surface} forwardedRef={ref} {...props} />;
  },
);

function GlassBody({
  surface,
  forwardedRef,
  className: _className,
  children,
  onScroll,
  overScrollMode = 'never',
  style,
  ...props
}: BottomSheetBodyProps & {
  surface: Surface;
  forwardedRef: React.ForwardedRef<ComponentRef<typeof Animated.ScrollView>>;
}) {
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const setRef = useCallback(
    (node: ComponentRef<typeof Animated.ScrollView> | null) => {
      scrollRef(node);
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef, scrollRef],
  );

  useEffect(() => {
    surface.hasScrollable.value = true;
    return () => {
      surface.hasScrollable.value = false;
      surface.scrollOffset.value = 0;
    };
  }, [surface]);

  const { scrollOffset, scrollHold } = surface;
  const handler = useAnimatedScrollHandler((event) => {
    // While the sheet has the drag the list stays where it was.
    if (scrollHold.value !== UNHELD) {
      scrollTo(scrollRef, 0, scrollHold.value, false);
      scrollOffset.value = scrollHold.value;
      return;
    }
    scrollOffset.value = event.contentOffset.y;
  });
  const composed = useComposedEventHandler([handler, (onScroll as typeof handler) ?? null]);

  return (
    <GestureDetector gesture={surface.scrollGesture}>
      <Animated.ScrollView
        ref={setRef}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        overScrollMode={overScrollMode}
        {...props}
        style={[surface.sized ? styles.fill : styles.shrink, style]}
        onScroll={composed}
      >
        {textChildren(children)}
      </Animated.ScrollView>
    </GestureDetector>
  );
}

/** A plain scroll view that TrueSheet scrolls with the sheet (it is handed TrueSheet's ref). */
function TrueBody({
  body,
  forwardedRef,
  className: _className,
  children,
  style,
  ...props
}: BottomSheetBodyProps & {
  body: NonNullable<React.ContextType<typeof NativeBodyContext>>;
  forwardedRef: React.ForwardedRef<ComponentRef<typeof Animated.ScrollView>>;
}) {
  return (
    <Animated.ScrollView
      ref={(node: ComponentRef<typeof Animated.ScrollView> | null) => {
        body.ref.current = node;
        if (typeof forwardedRef === 'function') forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      }}
      nestedScrollEnabled
      showsVerticalScrollIndicator={false}
      {...props}
      style={[body.sized ? styles.fill : styles.shrink, style]}
    >
      {textChildren(children)}
    </Animated.ScrollView>
  );
}

export const BottomSheet = Object.assign(BottomSheetRoot, {
  Trigger: BottomSheetTrigger,
  Content: BottomSheetContent,
  Header: BottomSheetHeader,
  Body: BottomSheetBody,
  Footer: PanelUIBottomSheet.Footer,
});

const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFill, justifyContent: 'flex-end' },
  surface: { paddingHorizontal: 20 },
  floating: { borderRadius: SHEET.floatingRadius },
  docked: { borderRadius: SHEET.dockedRadius },
  auto: { flexShrink: 1 },
  sized: { flex: 1 },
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
  close: {
    position: 'absolute',
    top: 14,
    end: 16,
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fill: { flex: 1 },
  shrink: { flexShrink: 1, flexGrow: 0 },
});
