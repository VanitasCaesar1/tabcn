/**
 * The glass `BottomSheet` on iOS 26 when TrueSheet isn't linked (Expo Go, or an app that doesn't
 * install it): SwiftUI's own sheet, through `@expo/ui`, which is Liquid Glass.
 *
 * PanelUI's `native` sheet does the same, but hosts its content at the height React Native lays it
 * out at. SwiftUI centres content that is taller or shorter than the sheet, so a sheet with a list
 * in it opened with its title above the sheet's top edge, and one with stops at half and full
 * height floated in the middle at full. Here, a sheet with stops hands its content the height the
 * sheet has at each stop instead (`RNHostView` without `matchContents`), so the content starts at
 * the top and a `Body` takes what the header and footer leave. A sheet without stops sizes to its
 * content, as PanelUI's does.
 */
import type { BottomSheetContentProps } from 'panelui-native/components/bottom-sheet';
import { textChildren } from 'panelui-native/primitives/text';
import { type ComponentType, useCallback, useEffect, useRef, useState } from 'react';
import { type LayoutChangeEvent, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useGlassScheme } from './scheme';
import { NativeBodyContext } from './true-sheet';

type Snap = 'half' | 'full' | { fraction: number } | { height: number };
type Detent = 'medium' | 'large' | { fraction: number } | { height: number };
type Component = ComponentType<Record<string, unknown>>;

interface SheetParts {
  Host: Component;
  BottomSheet: Component;
  Group: Component;
  RNHostView: Component;
  presentationDetents: (detents: Detent[]) => unknown;
  presentationDragIndicator: (visibility: 'visible' | 'hidden') => unknown;
  interactiveDismissDisabled: (disabled?: boolean) => unknown;
  frame: (params: { maxWidth?: number; maxHeight?: number; alignment?: 'top' }) => unknown;
}

let parts: SheetParts | null | undefined;

/** `@expo/ui`'s sheet and the modifiers it needs, or null where they don't load. Checked once. */
export function iosSheetParts(): SheetParts | null {
  if (parts !== undefined) return parts;
  try {
    const ui = require('@expo/ui/swift-ui') as Partial<SheetParts>;
    const mods = require('@expo/ui/swift-ui/modifiers') as Partial<SheetParts>;
    const found = {
      Host: ui.Host,
      BottomSheet: ui.BottomSheet,
      Group: ui.Group,
      RNHostView: ui.RNHostView,
      presentationDetents: mods.presentationDetents,
      presentationDragIndicator: mods.presentationDragIndicator,
      interactiveDismissDisabled: mods.interactiveDismissDisabled,
      frame: mods.frame,
    };
    parts = Object.values(found).every(Boolean) ? (found as SheetParts) : null;
  } catch {
    parts = null;
  }
  return parts;
}

/** PanelUI's heights as SwiftUI's detents, or none for a sheet that sizes to its content. */
function detentsFor(snapPoints: Snap[] | undefined, size: BottomSheetContentProps['size']) {
  const one = (snap: Snap): Detent =>
    snap === 'half' ? 'medium' : snap === 'full' ? 'large' : snap;
  if (snapPoints?.length) return snapPoints.map(one);
  if (size === 'half' || size === 'full') return [one(size)];
  if (typeof size === 'number' && size > 0) return [{ height: size }];
  if (typeof size === 'string' && size.endsWith('%')) {
    const fraction = Number.parseFloat(size) / 100;
    if (fraction > 0) return [{ fraction: Math.min(fraction, 1) }];
  }
  return [];
}

/**
 * How long a dismissal we asked for may take before a held present goes through anyway, in case
 * the platform's report never comes.
 */
const DISMISS_MS = 600;

export function IosGlassSheet({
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
  const ui = iosSheetParts();
  const scheme = useGlassScheme();
  const presented = usePresented(open, setOpen);
  const bodyRef = useRef<unknown>(null);
  // A width from the first layout on: hosted content laid out before SwiftUI sizes it has no
  // width, and text measured then keeps its unwrapped width (a row's price squeezed off the end).
  // The window's to start with, as on an iPhone, then the one the sheet reports.
  const screen = useWindowDimensions();
  const [hostWidth, setHostWidth] = useState<number>();
  const width = hostWidth || screen.width;
  if (!ui) return null;
  const { dismissible = true, showGrabber = true, size, children, style } = content;
  const detents = detentsFor(snapPoints, size);
  const sized = detents.length > 0;
  const { Host, BottomSheet, Group, RNHostView } = ui;
  return (
    <Host style={styles.anchor} colorScheme={scheme}>
      <BottomSheet
        isPresented={presented.isPresented}
        onIsPresentedChange={presented.onIsPresentedChange}
        onDismiss={presented.onDismiss}
        fitToContents={!sized}
      >
        <Group
          modifiers={[
            // With stops the content fills the sheet from the top; without, it keeps its own
            // height, which `fitToContents` measures.
            ui.frame({
              maxWidth: Infinity,
              maxHeight: sized ? Infinity : undefined,
              alignment: 'top',
            }),
            ui.presentationDragIndicator(showGrabber ? 'visible' : 'hidden'),
            ...(sized ? [ui.presentationDetents(detents)] : []),
            ...(dismissible ? [] : [ui.interactiveDismissDisabled(true)]),
          ]}
        >
          {/* With stops, the sheet sizes the content; without, the content sizes the sheet. */}
          <RNHostView
            matchContents={!sized}
            onLayout={(event: LayoutChangeEvent) => setHostWidth(event.nativeEvent.layout.width)}
          >
            <NativeBodyContext value={{ ref: bodyRef, sized }}>
              <View style={[styles.content, { width }, sized && styles.fill, style]}>
                {textChildren(children)}
              </View>
            </NativeBodyContext>
          </RNHostView>
        </Group>
      </BottomSheet>
    </Host>
  );
}

/**
 * Drives SwiftUI's `isPresented` from `open`, holding a present that arrives while the last sheet
 * is still leaving: UIKit drops a present made during a dismissal rather than queueing it.
 */
function usePresented(open: boolean, setOpen: (next: boolean) => void) {
  const [isPresented, setPresented] = useState(open);
  const onScreen = useRef(open);
  const leaving = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openRef = useRef(open);
  openRef.current = open;

  const left = useCallback(() => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
    onScreen.current = false;
    if (!leaving.current) return;
    leaving.current = false;
    if (openRef.current) {
      onScreen.current = true;
      setPresented(true);
    }
  }, []);

  useEffect(() => {
    if (open) {
      if (leaving.current) return;
      onScreen.current = true;
      setPresented(true);
      return;
    }
    if (onScreen.current) {
      leaving.current = true;
      if (timer.current !== null) clearTimeout(timer.current);
      timer.current = setTimeout(left, DISMISS_MS);
    }
    setPresented(false);
  }, [open, left]);

  useEffect(
    () => () => {
      if (timer.current !== null) clearTimeout(timer.current);
    },
    [],
  );

  return {
    isPresented,
    // The reader swiped it away or tapped the dim.
    onIsPresentedChange: (next: boolean) => {
      if (next) return;
      setPresented(false);
      if (openRef.current) setOpen(false);
    },
    // Gone from the screen, whoever closed it.
    onDismiss: left,
  };
}

const styles = StyleSheet.create({
  anchor: { position: 'absolute' },
  // Clear of Apple's grabber, as on TrueSheet's sheet; SwiftUI keeps the content above the home
  // indicator.
  content: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 16, gap: 8 },
  fill: { flex: 1 },
});
