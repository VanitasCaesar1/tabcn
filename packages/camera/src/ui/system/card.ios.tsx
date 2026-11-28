import type { FlashMode } from '../../engine/types';
import { haptic } from '../optional';
import { BUTTON_TINT, GlassCircle, useSwift } from './parts.ios';
import type { SystemCardButtonProps, SystemCardMenuProps } from './props';

const SIZE = 36;
const FLASH: { mode: FlashMode; label: string }[] = [
  { mode: 'auto', label: 'Auto' },
  { mode: 'on', label: 'On' },
  { mode: 'off', label: 'Off' },
];

/** The card's back button: Apple's glass circle with an SF Symbol. */
export function SystemCardButton({ label, symbol, onPress }: SystemCardButtonProps) {
  return <GlassCircle size={SIZE} glyph={16} label={label} symbol={symbol} onPress={onPress} />;
}

/** The card's ⋯ button, which opens a real SwiftUI menu: Flip, and Flash with a checkmark. */
export function SystemCardMenu({ flash, canFlip, onFlip, onFlash }: SystemCardMenuProps) {
  const { ui, mods } = useSwift();
  return (
    <ui.Host matchContents colorScheme="dark" style={{ width: SIZE, height: SIZE }}>
      <ui.Menu
        label={
          // Sized like GlassCircle's content, so the glass button around it matches the chevron.
          <ui.ZStack modifiers={[mods.frame({ width: SIZE - 26, height: SIZE - 26 })]}>
            <ui.Image systemName="ellipsis" size={16} color="#fff" />
          </ui.ZStack>
        }
        modifiers={[
          // The same glass button as the back chevron, kept dark over a bright scene.
          mods.menuStyle('button'),
          // Prominent glass tinted near-black: plain glass turns light over a bright scene and
          // swallows the white dots.
          mods.buttonStyle('glassProminent'),
          mods.tint(BUTTON_TINT),
          mods.buttonBorderShape('circle'),
          mods.controlSize('large'),
          mods.preferredColorScheme('dark'),
          mods.menuIndicator('hidden'),
          mods.accessibilityLabel('More'),
        ]}
      >
        <ui.Button
          label="Flip camera"
          systemImage="arrow.triangle.2.circlepath.camera"
          onPress={() => {
            haptic.select();
            onFlip();
          }}
          modifiers={canFlip ? undefined : [mods.disabled(true)]}
        />
        <ui.Section title="Flash">
          {FLASH.map(({ mode, label }) => (
            <ui.Toggle
              key={mode}
              label={label}
              isOn={flash === mode}
              onIsOnChange={() => {
                haptic.select();
                onFlash(mode);
              }}
            />
          ))}
        </ui.Section>
      </ui.Menu>
    </ui.Host>
  );
}
