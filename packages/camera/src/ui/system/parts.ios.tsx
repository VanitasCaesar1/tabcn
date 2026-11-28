import type { ReactElement } from 'react';
import { Upright } from '../optional';
import { loadSwift } from './native.ios';
import type { SFSymbol } from './types';

export const WHITE = '#FFFFFF';

/** A SwiftUI view that never draws: for places the caller already checked `loadSwift()`. */
export function useSwift() {
  const swift = loadSwift();
  if (!swift) throw new Error('react-native-tabcn-camera: @expo/ui is not available.');
  return swift;
}

interface GlassCircleProps {
  /** An SF Symbol, or `children` for a custom label. */
  symbol?: SFSymbol;
  size?: number;
  glyph?: number;
  color?: string;
  label: string;
  disabled?: boolean;
  hidden?: boolean;
  onPress?: () => void;
  rotation?: Parameters<typeof Upright>[0]['rotation'];
  children?: ReactElement;
}

/** The label size inside a glass circle button: the button adds its own padding around it. */
const PAD = 13;
/** The tint of every glass circle: iOS 27's dark grey, as glass. */
export const BUTTON_TINT = 'rgba(28,28,30,0.55)';

/**
 * Apple's `.buttonStyle(.glass)` + `.buttonBorderShape(.circle)`: a round Liquid Glass button of
 * `size` pt. The caller's own symbol or view is the label.
 */
export function GlassCircle({
  symbol,
  size = 47,
  glyph = 20,
  color = WHITE,
  label,
  disabled,
  hidden,
  onPress,
  rotation,
  children,
}: GlassCircleProps) {
  const { ui, mods } = useSwift();
  const inner = size - PAD * 2;
  const content = (
    <ui.Host
      matchContents
      colorScheme="dark"
      style={{ width: size, height: size, opacity: hidden ? 0 : 1 }}
      pointerEvents={hidden ? 'none' : 'auto'}
    >
      <ui.Button
        onPress={onPress}
        modifiers={[
          // Prominent glass tinted near-black, like Apple's camera buttons: it stays dark over a
          // bright scene (plain glass turns light and swallows a white glyph).
          mods.buttonStyle('glassProminent'),
          mods.tint(BUTTON_TINT),
          mods.buttonBorderShape('circle'),
          mods.controlSize('large'),
          mods.accessibilityLabel(label),
          ...(hidden ? [mods.accessibilityHidden(true)] : []),
          ...(disabled ? [mods.disabled(true)] : []),
        ]}
      >
        <ui.ZStack modifiers={[mods.frame({ width: inner, height: inner })]}>
          {children ?? <ui.Image systemName={symbol as SFSymbol} size={glyph} color={color} />}
        </ui.ZStack>
      </ui.Button>
    </ui.Host>
  );
  return rotation ? <Upright rotation={rotation}>{content}</Upright> : content;
}
