import type { Shot } from '../engine/types';

/** What the camera screen is doing. Every transition is a pure function of this and an event. */
export type CameraState =
  | { name: 'idle' }
  | { name: 'photo.ready' }
  | { name: 'photo.capturing' }
  | { name: 'video.ready' }
  | { name: 'video.recording'; paused: boolean }
  | { name: 'quicktake.recording'; locked: boolean }
  | { name: 'timer.counting'; remaining: number }
  | { name: 'review'; shot: Shot }
  | { name: 'error'; reason: string };

export type CameraStateName = CameraState['name'];

export type CameraMode = 'photo' | 'video';

export type CameraEvent =
  /** The session is up with the camera allowed: go to the mode's ready state. */
  | { type: 'ready'; mode: CameraMode }
  /** The session stopped, or permission was lost. */
  | { type: 'stop' }
  | { type: 'setMode'; mode: CameraMode }
  /** The shutter, pressed in Photo mode. */
  | { type: 'capture' }
  /** Photo mode, with a timer set: count `seconds` down first. */
  | { type: 'startTimer'; seconds: number }
  | { type: 'tick' }
  | { type: 'cancelTimer' }
  /** A photo came back. `single` shows the review screen; otherwise the camera goes on. */
  | { type: 'captured'; shot: Shot; single: boolean }
  /** The shutter, held in Photo mode. */
  | { type: 'quicktakeStart' }
  | { type: 'quicktakeLock' }
  /** The shutter, pressed in Video mode. */
  | { type: 'recordStart' }
  | { type: 'pause' }
  | { type: 'resume' }
  /** The recording ended and its file arrived, or it was cancelled (`shot` is null). */
  | { type: 'recorded'; shot: Shot | null; single: boolean }
  /** Retake, or Use Photo after the app took the shot. */
  | { type: 'dismissReview'; mode: CameraMode }
  | { type: 'fail'; reason: string }
  | { type: 'recover'; mode: CameraMode };

export const initialState: CameraState = { name: 'idle' };

const ready = (mode: CameraMode): CameraState => ({
  name: mode === 'photo' ? 'photo.ready' : 'video.ready',
});

/** Whether the camera is recording, in any of its ways. */
export function isRecording(state: CameraState): boolean {
  return state.name === 'video.recording' || state.name === 'quicktake.recording';
}

/** The mode a ready or busy state belongs to, or null when it has none (idle, review, error). */
export function modeOf(state: CameraState): CameraMode | null {
  switch (state.name) {
    case 'photo.ready':
    case 'photo.capturing':
    case 'quicktake.recording':
    case 'timer.counting':
      return 'photo';
    case 'video.ready':
    case 'video.recording':
      return 'video';
    default:
      return null;
  }
}

/**
 * The transition table. An event with no row for the current state leaves it alone, so a late
 * callback (a photo arriving after the screen went to error) cannot move the machine.
 */
export function reduce(state: CameraState, event: CameraEvent): CameraState {
  if (event.type === 'fail') return { name: 'error', reason: event.reason };
  if (event.type === 'stop') return { name: 'idle' };

  switch (state.name) {
    case 'idle':
      return event.type === 'ready' ? ready(event.mode) : state;

    case 'photo.ready':
    case 'video.ready':
      switch (event.type) {
        case 'setMode':
          return ready(event.mode);
        case 'capture':
          return state.name === 'photo.ready' ? { name: 'photo.capturing' } : state;
        case 'startTimer':
          return state.name === 'photo.ready' && event.seconds > 0
            ? { name: 'timer.counting', remaining: event.seconds }
            : state;
        case 'quicktakeStart':
          return state.name === 'photo.ready'
            ? { name: 'quicktake.recording', locked: false }
            : state;
        case 'recordStart':
          return state.name === 'video.ready' ? { name: 'video.recording', paused: false } : state;
        default:
          return state;
      }

    case 'photo.capturing':
      return event.type === 'captured'
        ? event.single
          ? { name: 'review', shot: event.shot }
          : { name: 'photo.ready' }
        : state;

    case 'timer.counting':
      switch (event.type) {
        case 'tick':
          // At zero the countdown hands over to the shutter.
          return state.remaining <= 1
            ? { name: 'photo.capturing' }
            : { name: 'timer.counting', remaining: state.remaining - 1 };
        case 'cancelTimer':
          return { name: 'photo.ready' };
        default:
          return state;
      }

    case 'video.recording':
      switch (event.type) {
        case 'pause':
          return state.paused ? state : { name: 'video.recording', paused: true };
        case 'resume':
          return state.paused ? { name: 'video.recording', paused: false } : state;
        case 'recorded':
          return finished(event, 'video');
        default:
          return state;
      }

    case 'quicktake.recording':
      switch (event.type) {
        case 'quicktakeLock':
          return state.locked ? state : { name: 'quicktake.recording', locked: true };
        case 'recorded':
          return finished(event, 'photo');
        default:
          return state;
      }

    case 'review':
      return event.type === 'dismissReview' ? ready(event.mode) : state;

    case 'error':
      return event.type === 'recover' ? ready(event.mode) : state;
  }
}

/** A recording ended: review it in the single flow, else go back to the mode's ready state. */
function finished(
  event: Extract<CameraEvent, { type: 'recorded' }>,
  mode: CameraMode,
): CameraState {
  if (event.single && event.shot) return { name: 'review', shot: event.shot };
  return ready(mode);
}
