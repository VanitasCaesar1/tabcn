// The composer's location flow as a reducer, shared by the React Native and web components:
//
//   idle ─(+)→ menu ─(Location)→ map ─(Request)→ draft ─(send)→ idle
//                                  └─(Share)→ durations ─(preset)→ draft
//                                                └─(Custom)→ custom ─(Start sharing)→ draft
//
// "draft" is the composer holding an attachment, ready to send with an optional comment.
import { clampSteps, DEFAULT_CUSTOM_STEPS } from './time';

/** What the composer sends: a request for the other person's location, or your live location. */
export type LocationAttachment =
  | { kind: 'request' }
  | {
      kind: 'live';
      /** The place name shown on the card ("Prospect Heights"). */
      place: string;
      /** When sharing stops; null shares until the person stops it. */
      end: Date | null;
    };

/** Where the person is, as the app's `locate` reports it. */
export interface LocationFix {
  /** A short place name: a neighbourhood or street. */
  place: string;
  /** The fix's accuracy in metres. */
  accuracy: number;
}

export type FlowStep = 'idle' | 'menu' | 'map' | 'durations' | 'custom' | 'draft';

export interface FlowState {
  step: FlowStep;
  /** Null until `locate` resolves for the current map card. */
  fix: LocationFix | null;
  /** The accuracy shown while locating, in metres. */
  accuracy: number;
  /** The custom ruler's position, in quarter hours from now. */
  customSteps: number;
  attachment: LocationAttachment | null;
  /** Counts map cards opened, so each one starts its own `locate`. */
  run: number;
  /** `locate` failed for the current map card: the card says so and Share stays off. */
  failed: boolean;
}

export type FlowAction =
  | { type: 'toggleMenu' }
  | { type: 'close' }
  | { type: 'chooseLocation' }
  | { type: 'progress'; accuracy: number }
  | { type: 'located'; fix: LocationFix }
  | { type: 'locateFailed' }
  | { type: 'request' }
  | { type: 'openDurations' }
  | { type: 'closeDurations' }
  | { type: 'share'; end: Date | null }
  | { type: 'openCustom' }
  | { type: 'setCustom'; steps: number }
  | { type: 'removeAttachment' }
  /** Something was sent. `attachment` says whether the attachment went with it. */
  | { type: 'sent'; attachment: boolean };

/** The accuracy the "finding you" card starts from. */
export const START_ACCURACY = 1200;

export const initialFlow: FlowState = {
  step: 'idle',
  fix: null,
  accuracy: START_ACCURACY,
  customSteps: DEFAULT_CUSTOM_STEPS,
  attachment: null,
  run: 0,
  failed: false,
};

const rest = (s: FlowState): FlowState => ({ ...s, step: s.attachment ? 'draft' : 'idle' });

export function flowReducer(s: FlowState, a: FlowAction): FlowState {
  switch (a.type) {
    case 'toggleMenu':
      return s.step === 'menu' ? rest(s) : { ...s, step: 'menu' };
    case 'close':
      return rest(s);
    case 'chooseLocation':
      return {
        ...s,
        step: 'map',
        fix: null,
        accuracy: START_ACCURACY,
        customSteps: DEFAULT_CUSTOM_STEPS,
        run: s.run + 1,
        failed: false,
      };
    case 'progress':
      return s.fix ? s : { ...s, accuracy: Math.min(s.accuracy, a.accuracy) };
    case 'located':
      return { ...s, fix: a.fix, accuracy: a.fix.accuracy, failed: false };
    case 'locateFailed':
      return s.fix ? s : { ...s, failed: true };
    case 'request':
      return { ...s, step: 'draft', attachment: { kind: 'request' } };
    case 'openDurations':
      return s.fix ? { ...s, step: 'durations' } : s;
    case 'closeDurations':
      return s.step === 'durations' ? { ...s, step: 'map' } : s;
    case 'share':
      return s.fix
        ? { ...s, step: 'draft', attachment: { kind: 'live', place: s.fix.place, end: a.end } }
        : s;
    case 'openCustom':
      return s.fix ? { ...s, step: 'custom' } : s;
    case 'setCustom':
      return { ...s, customSteps: clampSteps(a.steps) };
    case 'removeAttachment':
      return { ...s, step: 'idle', attachment: null };
    case 'sent':
      // Text sent while a card covers the attachment leaves the attachment (and the card) be.
      return a.attachment ? { ...s, step: 'idle', attachment: null } : s;
  }
}

/** Whether the composer's left button shows × (something is open) rather than +. */
export function isOpen(step: FlowStep): boolean {
  return step === 'menu' || step === 'map' || step === 'durations' || step === 'custom';
}

/** Whether the attachment is in view (the composer holds it, or the attach menu sits over it). */
export function attachmentShown(s: FlowState): boolean {
  return s.attachment !== null && (s.step === 'draft' || s.step === 'menu');
}

/** Which card sits above the composer. */
export function cardFor(step: FlowStep): 'map' | 'custom' | null {
  if (step === 'map' || step === 'durations') return 'map';
  if (step === 'custom') return 'custom';
  return null;
}

/**
 * The default `locate`: a believable "finding you" that narrows from ±1,200 m to ±12 m over
 * about two seconds and lands on Prospect Heights. Apps pass their own, built on expo-location
 * or the browser's geolocation.
 */
export function simulatedLocate(
  report: (accuracy: number) => void,
  signal?: { aborted: boolean },
): Promise<LocationFix> {
  const steps = [640, 310, 160, 65, 28, 12];
  return new Promise((resolve) => {
    let i = 0;
    const tick = () => {
      if (signal?.aborted) return;
      const next = steps[i++];
      if (next === undefined) {
        resolve({ place: 'Prospect Heights', accuracy: 12 });
        return;
      }
      report(next);
      setTimeout(tick, 320);
    };
    setTimeout(tick, 280);
  });
}
