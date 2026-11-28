import { View } from 'react-native';
import { haptic } from '../optional';
import { GlassCircle, useSwift } from './parts.ios';
import type { SystemControlsButtonProps } from './props';

const DOTS = ['a', 'b', 'c', 'd', 'e', 'f'];

/** Apple's 3 x 2 dots, drawn by us: no SF Symbol is the same picture. */
function Dots() {
  return (
    <View
      style={{
        width: 24,
        gap: 3,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}
      pointerEvents="none"
    >
      {DOTS.map((key) => (
        <View
          key={key}
          style={{ width: 4.5, height: 4.5, borderRadius: 2.25, backgroundColor: '#fff' }}
        />
      ))}
    </View>
  );
}

/** The controls button at the shutter row's right: a glass circle that opens the sheet. */
export function SystemControlsButton({ controller, open, onPress }: SystemControlsButtonProps) {
  const { ui } = useSwift();
  const { rotation, recording } = controller;
  return (
    <GlassCircle
      label={open ? 'Hide controls' : 'Show controls'}
      hidden={recording}
      rotation={rotation}
      onPress={() => {
        haptic.select();
        onPress?.();
      }}
    >
      <ui.RNHostView matchContents>
        <Dots />
      </ui.RNHostView>
    </GlassCircle>
  );
}
