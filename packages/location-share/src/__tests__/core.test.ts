import { attachmentShown, flowReducer, initialFlow, START_ACCURACY } from '../core/flow';
import { COMPOSER_H, ICON, MAP_CARD_H, stageLayout } from '../core/geometry';
import { accuracyRadius, formatAccuracy } from '../core/map';
import {
  dayLabel,
  describeEnd,
  formatClock,
  formatDuration,
  MAX_STEPS,
  presets,
  quarterCeil,
  rulerMarks,
  untilLabel,
} from '../core/time';

// Monday 1 December 2025, 1:16 PM local: the reference's "For one hour · 2:16 PM".
const now = new Date(2025, 11, 1, 13, 16);

describe('time', () => {
  it('rounds now up to the quarter hour', () => {
    expect(formatClock(quarterCeil(now))).toBe('1:30 PM');
    const exact = new Date(2025, 11, 1, 13, 30);
    expect(quarterCeil(exact).getTime()).toBe(exact.getTime());
  });

  it('formats clocks in 12-hour time', () => {
    expect(formatClock(new Date(2025, 11, 1, 0, 5))).toBe('12:05 AM');
    expect(formatClock(new Date(2025, 11, 1, 12, 0))).toBe('12:00 PM');
    expect(formatClock(new Date(2025, 11, 1, 23, 59))).toBe('11:59 PM');
  });

  it('formats durations the way the reference does', () => {
    expect(formatDuration(2 * 3600e3)).toBe('2 hr');
    expect(formatDuration((6 * 60 + 30) * 60e3)).toBe('6 hr 30 min');
    expect(formatDuration(((2 * 24 + 14) * 60 + 30) * 60e3)).toBe('2 d 14 hr 30 min');
    expect(formatDuration(45 * 60e3)).toBe('45 min');
    expect(formatDuration(0)).toBe('0 min');
  });

  it('describes ruler positions like the reference', () => {
    // Opens two hours from 1:30 PM.
    expect(describeEnd(now, 8)).toEqual(
      expect.objectContaining({ clock: '3:30 PM', day: 'Today', duration: 'For 2 hr' }),
    );
    expect(describeEnd(now, 26)).toEqual(
      expect.objectContaining({ clock: '8:00 PM', day: 'Tonight', duration: 'For 6 hr 30 min' }),
    );
    expect(describeEnd(now, 49)).toEqual(
      expect.objectContaining({ clock: '1:45 AM', day: 'Tomorrow', duration: 'For 12 hr 15 min' }),
    );
    expect(describeEnd(now, (2 * 24 + 14) * 4 + 2)).toEqual(
      expect.objectContaining({
        clock: '4:00 AM',
        day: 'Thursday',
        duration: 'For 2 d 14 hr 30 min',
      }),
    );
  });

  it('clamps the ruler to its range', () => {
    expect(describeEnd(now, -5).duration).toBe('For 15 min');
    expect(describeEnd(now, MAX_STEPS + 50).duration).toBe('For 7 d');
  });

  it('labels days', () => {
    expect(dayLabel(now, new Date(2025, 11, 1, 17, 59))).toBe('Today');
    expect(dayLabel(now, new Date(2025, 11, 1, 18, 0))).toBe('Tonight');
    expect(dayLabel(now, new Date(2025, 11, 2, 9, 0))).toBe('Tomorrow');
    expect(dayLabel(now, new Date(2025, 11, 3, 9, 0))).toBe('Wednesday');
  });

  it('builds the share menu presets', () => {
    const [hour, tonight, forever] = presets(now);
    expect(hour?.detail).toBe('2:16 PM');
    expect(tonight?.detail).toBe('11:59 PM');
    expect(forever).toEqual(expect.objectContaining({ end: null, detail: '∞' }));
  });

  it('moves "until tonight" to tomorrow night after 11 PM', () => {
    const late = new Date(2025, 11, 1, 23, 20);
    expect(presets(late)[1]?.end?.getDate()).toBe(2);
  });

  it('labels "until" times', () => {
    expect(untilLabel(now, new Date(2025, 11, 1, 15, 30))).toBe('Until 3:30 PM');
    expect(untilLabel(now, new Date(2025, 11, 2, 1, 45))).toBe('Until tomorrow 1:45 AM');
    expect(untilLabel(now, new Date(2025, 11, 4, 4, 0))).toBe('Until Thursday 4:00 AM');
    expect(untilLabel(now, null)).toBe('Until you stop');
  });

  it('marks hours and names midnight', () => {
    const marks = rulerMarks(quarterCeil(now), 0, 50);
    const labelled = marks.filter((m) => m.label);
    expect(labelled[0]).toEqual({ step: 2, kind: 'hour', label: '2' });
    expect(labelled.find((m) => m.day)).toEqual({
      step: 42,
      kind: 'hour',
      label: 'Tue',
      day: true,
    });
    expect(marks.filter((m) => m.kind === 'minor')).toHaveLength(51 - labelled.length);
  });
});

describe('map', () => {
  it('narrows the accuracy circle with the fix', () => {
    expect(accuracyRadius(1200)).toBeCloseTo(78);
    expect(accuracyRadius(12)).toBeCloseTo(12);
    expect(accuracyRadius(5000)).toBeCloseTo(78);
    expect(accuracyRadius(65)).toBeGreaterThan(accuracyRadius(28));
  });

  it('formats accuracy', () => {
    expect(formatAccuracy(1200)).toBe('± 1,200 m');
    expect(formatAccuracy(12.4)).toBe('± 12 m');
  });
});

describe('flow', () => {
  const fix = { place: 'Prospect Heights', accuracy: 12 };

  it('walks the request path', () => {
    let s = flowReducer(initialFlow, { type: 'toggleMenu' });
    expect(s.step).toBe('menu');
    s = flowReducer(s, { type: 'chooseLocation' });
    expect(s).toEqual(
      expect.objectContaining({ step: 'map', fix: null, accuracy: START_ACCURACY, run: 1 }),
    );
    s = flowReducer(s, { type: 'request' });
    expect(s).toEqual(expect.objectContaining({ step: 'draft', attachment: { kind: 'request' } }));
    s = flowReducer(s, { type: 'sent', attachment: true });
    expect(s).toEqual(expect.objectContaining({ step: 'idle', attachment: null }));
  });

  it('only shares once located', () => {
    let s = flowReducer(initialFlow, { type: 'chooseLocation' });
    expect(flowReducer(s, { type: 'openDurations' }).step).toBe('map');
    expect(flowReducer(s, { type: 'share', end: null }).attachment).toBeNull();
    s = flowReducer(s, { type: 'progress', accuracy: 65 });
    expect(s.accuracy).toBe(65);
    s = flowReducer(s, { type: 'located', fix });
    s = flowReducer(s, { type: 'progress', accuracy: 300 });
    expect(s.accuracy).toBe(12);
    s = flowReducer(s, { type: 'openDurations' });
    expect(s.step).toBe('durations');
    s = flowReducer(s, { type: 'openCustom' });
    s = flowReducer(s, { type: 'setCustom', steps: 9999 });
    expect(s.customSteps).toBe(MAX_STEPS);
    const end = new Date(2025, 11, 4, 4, 0);
    s = flowReducer(s, { type: 'share', end });
    expect(s).toEqual(
      expect.objectContaining({
        step: 'draft',
        attachment: { kind: 'live', place: 'Prospect Heights', end },
      }),
    );
  });

  it('marks a failed locate, and a new card starts clean', () => {
    let s = flowReducer(initialFlow, { type: 'chooseLocation' });
    s = flowReducer(s, { type: 'locateFailed' });
    expect(s.failed).toBe(true);
    expect(flowReducer(s, { type: 'openDurations' }).step).toBe('map');
    s = flowReducer(s, { type: 'close' });
    s = flowReducer(s, { type: 'chooseLocation' });
    expect(s.failed).toBe(false);
  });

  it('keeps a covered attachment when only text is sent', () => {
    let s = flowReducer(initialFlow, { type: 'chooseLocation' });
    s = flowReducer(s, { type: 'request' });
    s = flowReducer(s, { type: 'toggleMenu' });
    s = flowReducer(s, { type: 'chooseLocation' });
    const after = flowReducer(s, { type: 'sent', attachment: false });
    expect(after.attachment).toEqual({ kind: 'request' });
    expect(after.step).toBe('map');
  });

  it('counts the attachment only while it is in view', () => {
    let s = flowReducer(initialFlow, { type: 'chooseLocation' });
    s = flowReducer(s, { type: 'request' });
    expect(attachmentShown(s)).toBe(true);
    s = flowReducer(s, { type: 'toggleMenu' });
    expect(attachmentShown(s)).toBe(true);
    s = flowReducer(s, { type: 'chooseLocation' });
    expect(s.attachment).not.toBeNull();
    expect(attachmentShown(s)).toBe(false);
  });

  it('closing returns to the draft when one is waiting', () => {
    let s = flowReducer(initialFlow, { type: 'chooseLocation' });
    s = flowReducer(s, { type: 'request' });
    s = flowReducer(s, { type: 'toggleMenu' });
    expect(flowReducer(s, { type: 'close' }).step).toBe('draft');
    expect(flowReducer(s, { type: 'removeAttachment' }).step).toBe('idle');
  });
});

describe('geometry', () => {
  const base = { width: 340, menuRows: 3, sharingRow: false, attachment: false };

  it('keeps the composer at the bottom of the stage', () => {
    for (const step of ['idle', 'menu', 'map', 'custom'] as const) {
      const st = stageLayout({ ...base, step });
      expect(st.composer.y + st.composer.h).toBe(st.height);
    }
  });

  it('grows the menu out of the + and the card over the composer', () => {
    const idle = stageLayout({ ...base, step: 'idle' });
    expect(idle.surface).toEqual(expect.objectContaining({ x: 6, w: 32, h: 32, o: 0 }));
    const map = stageLayout({ ...base, step: 'map' });
    expect(map.height).toBe(COMPOSER_H + 8 + MAP_CARD_H);
    expect(map.map).toEqual({ ...map.surface, o: 1 });
  });

  it('shrinks the map into the custom card icon, then lands it in the composer', () => {
    const custom = stageLayout({ ...base, step: 'custom' });
    expect(custom.map).toEqual(expect.objectContaining({ x: ICON.x, w: ICON.size, h: ICON.size }));
    const draft = stageLayout({ ...base, step: 'draft', attachment: true });
    expect(draft.surface.o).toBe(0);
    expect(draft.map.y).toBe(draft.composer.y + 6);
    expect(draft.composer.h).toBeGreaterThan(COMPOSER_H);
    expect(draft.draft.o).toBe(1);
  });
});
