import { StyleSheet, Text, View } from 'react-native';
import type { LocationFix } from '../core/flow';
import { CUSTOM_CARD_H, ICON, MAP_CARD_H } from '../core/geometry';
import { formatAccuracy } from '../core/map';
import { type LocationSharePalette, SIZE, TYPE } from '../core/theme';
import { describeEnd } from '../core/time';
import { BlurText } from './blur-text';
import { PopoverMenu } from './menu';
import { CardButton, CloseButton, type MenuItem } from './parts';
import { TimeRuler } from './time-ruler';

/** What sits on the map card: its title, the close button, and Request / Share. */
export function MapCardContent({
  width,
  fix,
  failed,
  accuracy,
  palette,
  durations,
  durationItems,
  onClose,
  onRequest,
  onShare,
}: {
  width: number;
  fix: LocationFix | null;
  /** `locate` failed: say so, and leave Share off. */
  failed: boolean;
  accuracy: number;
  palette: LocationSharePalette;
  durations: boolean;
  durationItems: MenuItem[];
  onClose: () => void;
  onRequest: () => void;
  onShare: () => void;
}) {
  return (
    <View style={{ width, height: MAP_CARD_H }} pointerEvents="box-none">
      <View
        pointerEvents="none"
        style={[
          styles.topFade,
          {
            backgroundImage: `linear-gradient(to bottom, ${alpha(palette.surface, 0.75)}, ${alpha(palette.surface, 0)})`,
          },
        ]}
      />
      <View
        pointerEvents="none"
        style={[
          styles.bottomFade,
          {
            backgroundImage: `linear-gradient(to bottom, ${alpha(palette.surface, 0)}, ${alpha(palette.surface, 0.9)})`,
          },
        ]}
      />
      <View style={styles.mapHeader} accessibilityLiveRegion="polite">
        <BlurText
          text={fix ? fix.place : failed ? 'Location unavailable' : 'Finding you'}
          style={[styles.title, { color: palette.text }]}
        />
        <BlurText
          text={failed && !fix ? 'You can still ask for theirs' : formatAccuracy(accuracy)}
          style={[styles.subtitle, styles.tabular, { color: palette.muted }]}
        />
      </View>
      <CloseButton palette={palette} onPress={onClose} style={styles.mapClose} />
      <View style={styles.mapButtons}>
        <CardButton label="Request" kind="plain" palette={palette} onPress={onRequest} />
        <CardButton
          label={fix ? 'Share' : failed ? 'Unavailable' : 'Locating…'}
          kind={fix ? 'primary' : failed ? 'off' : 'pending'}
          palette={palette}
          onPress={fix ? onShare : undefined}
        />
      </View>
      <PopoverMenu
        open={durations}
        items={durationItems}
        palette={palette}
        accessibilityLabel="Share for"
        style={styles.durations}
      />
    </View>
  );
}

/** The custom card: the time you stop sharing, the ruler to pick it, and Start sharing. */
export function CustomCardContent({
  width,
  now,
  steps,
  place,
  palette,
  haptics,
  onSteps,
  onClose,
  onStart,
}: {
  width: number;
  now: Date;
  steps: number;
  place: string;
  palette: LocationSharePalette;
  haptics: boolean;
  onSteps: (steps: number) => void;
  onClose: () => void;
  onStart: () => void;
}) {
  const end = describeEnd(now, steps);
  return (
    <View style={{ width, height: CUSTOM_CARD_H }} pointerEvents="box-none">
      <View style={styles.customHeader}>
        <View style={styles.flex}>
          <Text style={[styles.title, { color: palette.text }]}>Share live until</Text>
          <Text style={[styles.subtitle, { color: palette.muted }]} numberOfLines={1}>
            {place}
          </Text>
        </View>
        <CloseButton palette={palette} onPress={onClose} />
      </View>
      <View
        style={styles.clockBlock}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <BlurText
          text={end.clock}
          style={[styles.clock, styles.tabular, { color: palette.text }]}
        />
        <BlurText text={end.day} style={[styles.subtitle, { color: palette.muted }]} />
      </View>
      <TimeRuler
        now={now}
        steps={steps}
        onChange={onSteps}
        haptics={haptics}
        palette={palette}
        style={styles.ruler}
      />
      <View style={styles.customFooter}>
        <Text style={[styles.subtitle, styles.tabular, { color: palette.muted }]}>
          {end.duration}
        </Text>
        <CardButton
          label="Start sharing"
          icon="live"
          kind="primary"
          palette={palette}
          onPress={onStart}
          compact
        />
      </View>
    </View>
  );
}

const P = SIZE.cardPadding;
const FADE_H = 64;

/** A hex colour at an opacity, for gradients that fade a colour out without greying it. */
function alpha(color: string, a: number): string {
  const hex = color.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1];
  if (!hex) return a === 0 ? 'transparent' : color;
  const full = hex.length === 3 ? hex.replace(/./g, (c) => c + c) : hex;
  const n = Number.parseInt(full, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  tabular: { fontVariant: ['tabular-nums'] },
  title: TYPE.title,
  subtitle: { ...TYPE.subtitle, marginTop: 1 },
  topFade: { position: 'absolute', left: 0, right: 0, top: 0, height: FADE_H },
  bottomFade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: FADE_H },
  mapHeader: { position: 'absolute', top: P - 2, left: P },
  mapClose: { position: 'absolute', top: 10, right: 10 },
  mapButtons: {
    position: 'absolute',
    left: 10,
    right: 10,
    bottom: 10,
    flexDirection: 'row',
    gap: 8,
  },
  durations: { right: 10, bottom: 10 + SIZE.buttonHeight + 6 },
  customHeader: {
    position: 'absolute',
    top: ICON.y,
    left: ICON.x + ICON.size + 10,
    right: P,
    height: ICON.size,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  clockBlock: {
    position: 'absolute',
    top: ICON.y + ICON.size + 4,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  clock: TYPE.clock,
  ruler: { position: 'absolute', left: P - 4, right: P - 4, top: 116 },
  customFooter: {
    position: 'absolute',
    left: P,
    right: P,
    bottom: P,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
