/**
 * PanelUI's `Popover`, as a panel of Liquid Glass.
 *
 * - iOS 26: Apple's own popover (PanelUI's `native` path, `@expo/ui`), which is glass: it keeps
 *   its anchored shape on a phone and draws its own arrow. As with PanelUI's `native`, give
 *   `Popover.Content` a `width`; `align`, `offset`, `alignOffset`, `scrim` and `blur` don't apply.
 * - Android 13+: PanelUI's anchored panel, its placement, flip and entrance kept, with this
 *   package's glass as its surface. `Popover.Arrow` isn't drawn: a solid arrow on a glass panel
 *   reads as a separate shape.
 * - Everywhere else, and with `presentation="bottom-sheet"`: PanelUI's popover.
 */
import {
  type PopoverProps as PanelPopoverProps,
  Popover as PanelUIPopover,
  type PopoverArrowProps,
  type PopoverContentProps,
} from 'panelui-native/components/popover';
import { Children, createContext, createElement, isValidElement, useContext } from 'react';
import { Platform, StyleSheet, Text } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { type GlassMaterial, GlassSurface } from './glass';
import { nativeGlassAvailable } from './native';
import { useGlassScheme } from './scheme';
import { iosGlass } from './swiftui';

export interface PopoverProps extends PanelPopoverProps {
  /** Draw the panel as Liquid Glass: Apple's popover on iOS 26, the engine's glass on Android. */
  glass?: boolean;
}

/**
 * The content's inset on glass, both platforms. PanelUI's 8pt puts the text against a 32pt corner;
 * Apple's own popovers keep about 20pt at the sides and 16pt above and below.
 */
const GLASS_INSET = 'px-5 py-4';

/** Corner radius of the glass panel, as iOS 26 draws its popovers (measured on iOS 26.5). */
const RADIUS = 32;

/**
 * iOS 26's arrow: 12pt from the panel to its tip, about 26pt across at the panel. PanelUI places a
 * 12pt square turned 45° with its centre on the panel's edge, pointing at the trigger; scaled
 * about that centre it takes iOS's size and stays put.
 */
const ARROW_SCALE = 1.5;
const ARROW_HEIGHT = (12 * ARROW_SCALE) / Math.SQRT2;
/** iOS's arrow tip stops about a point short of the trigger. */
const ARROW_GAP = 1;

/**
 * How the Android glass is mixed for a popover. Over a white card iOS 26's popover reads 243, a
 * touch greyer than the card, not white, and over a dark card 30; frosted enough for text over anything.
 */
const MATERIAL: GlassMaterial = {
  blur: 3,
  refraction: 0.35,
  tint: { light: '#F2F2F2', dark: '#1C1C1E' },
  tintOpacity: { light: 0.8, dark: 0.7 },
};

/**
 * The arrow's fill. The engine can only round a rectangle, so the arrow is painted the colour the
 * frosted panel settles to; on a frosted panel that seam doesn't show.
 */
const ARROW_FILL = { light: 'rgb(243, 243, 243)', dark: 'rgb(30, 31, 30)' } as const;

const GlassActive = createContext(false);

function PopoverRoot({ glass = false, ...props }: PopoverProps) {
  if (!glass || props.presentation === 'bottom-sheet') return <PanelUIPopover {...props} />;
  if (Platform.OS === 'ios' && iosGlass()) {
    // PanelUI's native path finds its parts by type, so this package's `Content` is handed over as
    // PanelUI's own.
    return (
      <PanelUIPopover {...props} native>
        {Children.map(props.children, (child) =>
          isValidElement(child) && child.type === PopoverContent
            ? createElement(PanelUIPopover.Content, {
                ...(child.props as PopoverContentProps),
                className: `${GLASS_INSET} ${(child.props as PopoverContentProps).className ?? ''}`,
              })
            : child,
        )}
      </PanelUIPopover>
    );
  }
  const active = Platform.OS === 'android' && nativeGlassAvailable;
  return (
    <GlassActive.Provider value={active}>
      <PanelUIPopover {...props} />
    </GlassActive.Provider>
  );
}

function PopoverContent({
  unstyled,
  background,
  className,
  style,
  children,
  offset,
  ...props
}: PopoverContentProps) {
  const glass = useContext(GlassActive);
  const scheme = useGlassScheme();
  const foreground = useCSSVariable('--color-popover-foreground');
  if (!glass) {
    return (
      <PanelUIPopover.Content
        {...props}
        offset={offset}
        unstyled={unstyled}
        background={background}
        className={className}
        style={style}
      >
        {children}
      </PanelUIPopover.Content>
    );
  }
  return (
    <PanelUIPopover.Content
      {...props}
      unstyled
      background={background}
      // The arrow hangs outside the panel; the glass clips itself.
      style={[styles.panel, style]}
      // Room for the arrow between the trigger and the panel, as on iOS.
      offset={offset ?? ARROW_HEIGHT + ARROW_GAP}
    >
      <PanelUIPopover.Arrow
        style={[styles.arrow, { backgroundColor: ARROW_FILL[scheme] }]}
        className="border-0"
      />
      {/* The content goes inside the glass view: the engine draws the glass over the screen
          and then the view's own children over the glass, so siblings would end up under it. */}
      <GlassSurface
        radius={RADIUS}
        material={MATERIAL}
        fallbackClassName="bg-popover"
        className={`gap-1 ${GLASS_INSET} ${className ?? ''}`}
        style={styles.glass}
      >
        {Children.map(children, (child) =>
          typeof child === 'string' || typeof child === 'number' ? (
            <Text style={{ color: typeof foreground === 'string' ? foreground : undefined }}>
              {child}
            </Text>
          ) : (
            child
          ),
        )}
      </GlassSurface>
    </PanelUIPopover.Content>
  );
}

/** On glass the content draws iOS's arrow itself, always, as iOS does; this one is skipped. */
function PopoverArrow(props: PopoverArrowProps) {
  const glass = useContext(GlassActive);
  return glass ? null : <PanelUIPopover.Arrow {...props} />;
}

export const Popover = Object.assign(PopoverRoot, {
  Trigger: PanelUIPopover.Trigger,
  Content: PopoverContent,
  Arrow: PopoverArrow,
  Title: PanelUIPopover.Title,
  Description: PanelUIPopover.Description,
  Close: PanelUIPopover.Close,
});

const styles = StyleSheet.create({
  panel: {
    overflow: 'visible',
    borderRadius: RADIUS,
    // iOS's popover floats on a wide, faint shadow.
    boxShadow: '0px 8px 40px rgba(0, 0, 0, 0.14)',
  },
  glass: { alignSelf: 'stretch', borderRadius: RADIUS },
  // The corners under the panel don't show; the tip's rounding does.
  arrow: { borderRadius: 2.5, transform: [{ rotate: '45deg' }, { scale: ARROW_SCALE }] },
});
