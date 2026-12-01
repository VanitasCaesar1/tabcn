'use client';

import type { LocationFix } from '../core/flow';
import { CUSTOM_CARD_H, ICON, MAP_CARD_H } from '../core/geometry';
import { formatAccuracy } from '../core/map';
import { type LocationSharePalette, SIZE, TYPE } from '../core/theme';
import { describeEnd } from '../core/time';
import { BlurText } from './blur-text';
import { PopoverMenu } from './menu';
import { CardButton, CloseButton, css, type MenuItem } from './parts';
import { TimeRuler } from './time-ruler';

const P = SIZE.cardPadding;
/** A colour at a percentage of its opacity, whatever form the palette gives it in. */
const mix = (color: string, percent: number) =>
  `color-mix(in srgb, ${color} ${percent}%, transparent)`;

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
    <div data-ls-card="map" style={{ position: 'relative', width, height: MAP_CARD_H }}>
      <div
        style={{
          position: 'absolute',
          inset: '0 0 auto 0',
          height: 64,
          pointerEvents: 'none',
          background: `linear-gradient(${mix(palette.surface, 75)}, ${mix(palette.surface, 0)})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 'auto 0 0 0',
          height: 64,
          pointerEvents: 'none',
          background: `linear-gradient(${mix(palette.surface, 0)}, ${mix(palette.surface, 90)})`,
        }}
      />
      <div
        aria-live="polite"
        style={{
          position: 'absolute',
          top: P - 2,
          left: P,
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
        }}
      >
        <BlurText
          text={fix ? fix.place : failed ? 'Location unavailable' : 'Finding you'}
          style={{ ...css(TYPE.title), color: palette.text }}
        />
        <BlurText
          text={failed && !fix ? 'You can still ask for theirs' : formatAccuracy(accuracy)}
          style={{
            ...css(TYPE.subtitle),
            color: palette.muted,
            fontVariantNumeric: 'tabular-nums',
          }}
        />
      </div>
      <CloseButton
        palette={palette}
        onClick={onClose}
        style={{ position: 'absolute', top: 10, right: 10 }}
      />
      <div
        style={{ position: 'absolute', left: 10, right: 10, bottom: 10, display: 'flex', gap: 8 }}
      >
        <CardButton label="Request" kind="plain" palette={palette} onClick={onRequest} />
        <CardButton
          label={fix ? 'Share' : failed ? 'Unavailable' : 'Locating…'}
          kind={fix ? 'primary' : failed ? 'off' : 'pending'}
          palette={palette}
          onClick={fix ? onShare : undefined}
          expanded={fix ? durations : undefined}
        />
      </div>
      <PopoverMenu
        open={durations}
        items={durationItems}
        palette={palette}
        label="Share for"
        style={{ right: 10, bottom: 10 + SIZE.buttonHeight + 6 }}
      />
    </div>
  );
}

/** The custom card: the time you stop sharing, the ruler to pick it, and Start sharing. */
export function CustomCardContent({
  width,
  now,
  steps,
  place,
  palette,
  onSteps,
  onClose,
  onStart,
}: {
  width: number;
  now: Date;
  steps: number;
  place: string;
  palette: LocationSharePalette;
  onSteps: (steps: number) => void;
  onClose: () => void;
  onStart: () => void;
}) {
  const end = describeEnd(now, steps);
  return (
    <div data-ls-card="custom" style={{ position: 'relative', width, height: CUSTOM_CARD_H }}>
      <div
        style={{
          position: 'absolute',
          top: ICON.y,
          left: ICON.x + ICON.size + 10,
          right: P,
          height: ICON.size,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ ...css(TYPE.title), color: palette.text }}>Share live until</div>
          <div
            style={{
              ...css(TYPE.subtitle),
              marginTop: 1,
              color: palette.muted,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {place}
          </div>
        </div>
        <CloseButton palette={palette} onClick={onClose} />
      </div>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: ICON.y + ICON.size + 4,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <BlurText
          text={end.clock}
          style={{
            ...css(TYPE.clock),
            lineHeight: 1.2,
            color: palette.text,
            fontVariantNumeric: 'tabular-nums',
          }}
        />
        <BlurText text={end.day} style={{ ...css(TYPE.subtitle), color: palette.muted }} />
      </div>
      <TimeRuler
        now={now}
        steps={steps}
        onChange={onSteps}
        palette={palette}
        style={{ position: 'absolute', left: P - 4, right: P - 4, top: 116 }}
      />
      <div
        style={{
          position: 'absolute',
          left: P,
          right: P,
          bottom: P,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <span
          style={{
            ...css(TYPE.subtitle),
            color: palette.muted,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {end.duration}
        </span>
        <CardButton
          label="Start sharing"
          icon="live"
          kind="primary"
          palette={palette}
          onClick={onStart}
          compact
        />
      </div>
    </div>
  );
}
