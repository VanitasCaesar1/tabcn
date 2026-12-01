// Time maths for "share until": pure functions, shared by the React Native and the web
// components and covered by unit tests. Everything is in the device's local time zone.

/** The ruler moves in quarter hours, as in the reference. */
export const STEP_MINUTES = 15;
const STEP_MS = STEP_MINUTES * 60_000;
const DAY_MS = 24 * 60 * 60_000;

/** How far ahead the custom ruler reaches. */
export const MAX_DAYS = 7;

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

/** `now` rounded up to the next quarter hour: the custom ruler's zero, and what durations count from. */
export function quarterCeil(now: Date): Date {
  const t = now.getTime();
  return new Date(Math.ceil(t / STEP_MS) * STEP_MS);
}

/** `base` plus `steps` quarter hours. */
export function addSteps(base: Date, steps: number): Date {
  return new Date(base.getTime() + steps * STEP_MS);
}

/** Quarter hours from `base` to `end` (rounded). */
export function stepsBetween(base: Date, end: Date): number {
  return Math.round((end.getTime() - base.getTime()) / STEP_MS);
}

/** The ruler's range in steps: at least one step, at most MAX_DAYS. */
export const MIN_STEPS = 1;
export const MAX_STEPS = (MAX_DAYS * DAY_MS) / STEP_MS;

/** The custom ruler opens two hours out, as in the reference ("3:30 PM · For 2 hr"). */
export const DEFAULT_CUSTOM_STEPS = 8;

/** "3:30 PM". */
export function formatClock(date: Date): string {
  const h = date.getHours();
  const m = date.getMinutes();
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

/** Whole calendar days between two dates' local midnights. */
export function dayDelta(from: Date, to: Date): number {
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate()).getTime();
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate()).getTime();
  return Math.round((b - a) / DAY_MS);
}

/**
 * The line under the big time: "Today", "Tonight" (6 PM to midnight), "Tomorrow", then the
 * weekday ("Thursday").
 */
export function dayLabel(now: Date, end: Date): string {
  const days = dayDelta(now, end);
  if (days <= 0) return end.getHours() >= 18 ? 'Tonight' : 'Today';
  if (days === 1) return 'Tomorrow';
  return WEEKDAYS[end.getDay()] as string;
}

/** "Tue": the ruler's label at midnight. */
export function shortWeekday(date: Date): string {
  return (WEEKDAYS[date.getDay()] as string).slice(0, 3);
}

/** "2 d 14 hr 30 min", "9 hr", "45 min". */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.round(ms / 60_000));
  const d = Math.floor(total / 1440);
  const h = Math.floor((total % 1440) / 60);
  const m = total % 60;
  const parts: string[] = [];
  if (d) parts.push(`${d} d`);
  if (h) parts.push(`${h} hr`);
  if (m || parts.length === 0) parts.push(`${m} min`);
  return parts.join(' ');
}

/** "Until 3:30 PM", "Until tomorrow 1:45 AM", "Until Thursday 4:00 AM", "Until you stop". */
export function untilLabel(now: Date, end: Date | null): string {
  if (!end) return 'Until you stop';
  const days = dayDelta(now, end);
  const clock = formatClock(end);
  if (days <= 0) return `Until ${clock}`;
  if (days === 1) return `Until tomorrow ${clock}`;
  return `Until ${WEEKDAYS[end.getDay()]} ${clock}`;
}

export type PresetId = 'hour' | 'tonight' | 'forever';

export interface Preset {
  id: PresetId;
  label: string;
  /** When sharing stops; null shares until the person stops it. */
  end: Date | null;
  /** The menu row's trailing text: "2:16 PM", "11:59 PM", "∞". */
  detail: string;
}

/** The share menu's quick choices, in the reference's order. */
export function presets(now: Date): Preset[] {
  const hour = new Date(now.getTime() + 60 * 60_000);
  const tonight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 0, 0);
  // Past 11 PM "until tonight" would be under an hour; it becomes tomorrow night.
  if (tonight.getTime() - now.getTime() < 60 * 60_000) tonight.setDate(tonight.getDate() + 1);
  return [
    { id: 'hour', label: 'For one hour', end: hour, detail: formatClock(hour) },
    { id: 'tonight', label: 'Until tonight', end: tonight, detail: formatClock(tonight) },
    { id: 'forever', label: 'Until I stop', end: null, detail: '∞' },
  ];
}

export interface RulerMark {
  /** Steps from the ruler's zero. */
  step: number;
  kind: 'minor' | 'hour';
  /** Hour marks only: "5", "11", or the weekday at midnight ("Tue"). */
  label?: string;
  /** Midnight: the label is a weekday, drawn in the accent colour. */
  day?: boolean;
}

/** The ruler's marks between two steps (inclusive), for drawing a window of it. */
export function rulerMarks(base: Date, from: number, to: number): RulerMark[] {
  const marks: RulerMark[] = [];
  for (let step = Math.floor(from); step <= Math.ceil(to); step++) {
    const at = addSteps(base, step);
    if (at.getMinutes() !== 0) {
      marks.push({ step, kind: 'minor' });
      continue;
    }
    const h = at.getHours();
    if (h === 0) marks.push({ step, kind: 'hour', label: shortWeekday(at), day: true });
    else marks.push({ step, kind: 'hour', label: String(h % 12 === 0 ? 12 : h % 12) });
  }
  return marks;
}

export function clampSteps(steps: number): number {
  return Math.min(MAX_STEPS, Math.max(MIN_STEPS, Math.round(steps)));
}

/** Everything the custom card shows for a ruler position. */
export function describeEnd(now: Date, steps: number) {
  const base = quarterCeil(now);
  const end = addSteps(base, clampSteps(steps));
  return {
    end,
    clock: formatClock(end),
    day: dayLabel(now, end),
    duration: `For ${formatDuration(end.getTime() - base.getTime())}`,
  };
}
