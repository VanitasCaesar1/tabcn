import {
  type CameraEvent,
  type CameraState,
  initialState,
  isRecording,
  modeOf,
  reduce,
} from '../controller/machine';
import type { Shot } from '../engine/types';

const shot: Shot = { kind: 'photo', uri: 'file:///a.jpg', width: 3, height: 4, timestamp: 1 };
const clip: Shot = { ...shot, kind: 'video', uri: 'file:///a.mov', duration: 2 };

/** Runs events through the machine from a state and returns the final state. */
const run = (from: CameraState, ...events: CameraEvent[]) => events.reduce(reduce, from);
const photoReady: CameraState = { name: 'photo.ready' };
const videoReady: CameraState = { name: 'video.ready' };

describe('idle', () => {
  it('becomes ready in the asked mode', () => {
    expect(run(initialState, { type: 'ready', mode: 'photo' })).toEqual(photoReady);
    expect(run(initialState, { type: 'ready', mode: 'video' })).toEqual(videoReady);
  });

  it('ignores everything else', () => {
    for (const event of [
      { type: 'capture' },
      { type: 'recordStart' },
      { type: 'setMode', mode: 'video' },
      { type: 'tick' },
    ] as CameraEvent[]) {
      expect(reduce(initialState, event)).toBe(initialState);
    }
  });
});

describe('ready states', () => {
  it('switch mode', () => {
    expect(run(photoReady, { type: 'setMode', mode: 'video' })).toEqual(videoReady);
    expect(run(videoReady, { type: 'setMode', mode: 'photo' })).toEqual(photoReady);
  });

  it('capture only in Photo', () => {
    expect(run(photoReady, { type: 'capture' })).toEqual({ name: 'photo.capturing' });
    expect(reduce(videoReady, { type: 'capture' })).toBe(videoReady);
  });

  it('start a timer only in Photo, and only for a positive count', () => {
    expect(run(photoReady, { type: 'startTimer', seconds: 3 })).toEqual({
      name: 'timer.counting',
      remaining: 3,
    });
    expect(reduce(photoReady, { type: 'startTimer', seconds: 0 })).toBe(photoReady);
    expect(reduce(videoReady, { type: 'startTimer', seconds: 3 })).toBe(videoReady);
  });

  it('start a QuickTake from Photo and a recording from Video', () => {
    expect(run(photoReady, { type: 'quicktakeStart' })).toEqual({
      name: 'quicktake.recording',
      locked: false,
    });
    expect(run(videoReady, { type: 'recordStart' })).toEqual({
      name: 'video.recording',
      paused: false,
    });
    expect(reduce(videoReady, { type: 'quicktakeStart' })).toBe(videoReady);
    expect(reduce(photoReady, { type: 'recordStart' })).toBe(photoReady);
  });
});

describe('photo.capturing', () => {
  const capturing: CameraState = { name: 'photo.capturing' };

  it('goes back to ready once the photo arrives', () => {
    expect(run(capturing, { type: 'captured', shot, single: false })).toEqual(photoReady);
  });

  it('goes to review in the single flow', () => {
    expect(run(capturing, { type: 'captured', shot, single: true })).toEqual({
      name: 'review',
      shot,
    });
  });

  it('ignores a second shutter press and a mode change', () => {
    expect(reduce(capturing, { type: 'capture' })).toBe(capturing);
    expect(reduce(capturing, { type: 'setMode', mode: 'video' })).toBe(capturing);
  });
});

describe('timer.counting', () => {
  it('counts down, and the last tick hands over to the shutter', () => {
    const three: CameraState = { name: 'timer.counting', remaining: 3 };
    const two = run(three, { type: 'tick' });
    expect(two).toEqual({ name: 'timer.counting', remaining: 2 });
    expect(run(two, { type: 'tick' }, { type: 'tick' })).toEqual({ name: 'photo.capturing' });
  });

  it('can be cancelled', () => {
    expect(run({ name: 'timer.counting', remaining: 2 }, { type: 'cancelTimer' })).toEqual(
      photoReady,
    );
  });

  it('ignores the shutter while counting', () => {
    const counting: CameraState = { name: 'timer.counting', remaining: 2 };
    expect(reduce(counting, { type: 'capture' })).toBe(counting);
  });
});

describe('video.recording', () => {
  const recording: CameraState = { name: 'video.recording', paused: false };

  it('pauses and resumes', () => {
    const paused = run(recording, { type: 'pause' });
    expect(paused).toEqual({ name: 'video.recording', paused: true });
    expect(run(paused, { type: 'resume' })).toEqual(recording);
    expect(reduce(paused, { type: 'pause' })).toBe(paused);
    expect(reduce(recording, { type: 'resume' })).toBe(recording);
  });

  it('returns to Video when the file arrives, or to review in the single flow', () => {
    expect(run(recording, { type: 'recorded', shot: clip, single: false })).toEqual(videoReady);
    expect(run(recording, { type: 'recorded', shot: clip, single: true })).toEqual({
      name: 'review',
      shot: clip,
    });
  });

  it('returns to Video when the recording was cancelled, even in the single flow', () => {
    expect(run(recording, { type: 'recorded', shot: null, single: true })).toEqual(videoReady);
  });

  it('cannot change mode while recording', () => {
    expect(reduce(recording, { type: 'setMode', mode: 'photo' })).toBe(recording);
  });
});

describe('quicktake.recording', () => {
  const held: CameraState = { name: 'quicktake.recording', locked: false };

  it('locks once', () => {
    const locked = run(held, { type: 'quicktakeLock' });
    expect(locked).toEqual({ name: 'quicktake.recording', locked: true });
    expect(reduce(locked, { type: 'quicktakeLock' })).toBe(locked);
  });

  it('returns to Photo when the file arrives', () => {
    expect(run(held, { type: 'recorded', shot: clip, single: false })).toEqual(photoReady);
    expect(run(held, { type: 'recorded', shot: clip, single: true })).toEqual({
      name: 'review',
      shot: clip,
    });
  });

  it('cannot be paused', () => {
    expect(reduce(held, { type: 'pause' })).toBe(held);
  });
});

describe('review', () => {
  const review: CameraState = { name: 'review', shot };

  it('goes back to the live preview on retake', () => {
    expect(run(review, { type: 'dismissReview', mode: 'photo' })).toEqual(photoReady);
    expect(run(review, { type: 'dismissReview', mode: 'video' })).toEqual(videoReady);
  });

  it('ignores the shutter', () => {
    expect(reduce(review, { type: 'capture' })).toBe(review);
  });
});

describe('error and stop', () => {
  it('any state can fail, and only recover moves out of the error', () => {
    for (const from of [photoReady, { name: 'photo.capturing' } as CameraState, initialState]) {
      expect(run(from, { type: 'fail', reason: 'capture-failed' })).toEqual({
        name: 'error',
        reason: 'capture-failed',
      });
    }
    const error: CameraState = { name: 'error', reason: 'x' };
    expect(reduce(error, { type: 'capture' })).toBe(error);
    expect(reduce(error, { type: 'ready', mode: 'photo' })).toBe(error);
    expect(run(error, { type: 'recover', mode: 'video' })).toEqual(videoReady);
  });

  it('stop returns every state to idle', () => {
    for (const from of [
      photoReady,
      videoReady,
      { name: 'video.recording', paused: true } as CameraState,
      { name: 'quicktake.recording', locked: true } as CameraState,
      { name: 'timer.counting', remaining: 2 } as CameraState,
      { name: 'review', shot } as CameraState,
    ]) {
      expect(run(from, { type: 'stop' })).toEqual(initialState);
    }
  });
});

describe('helpers', () => {
  it('names the mode a state belongs to', () => {
    expect(modeOf(photoReady)).toBe('photo');
    expect(modeOf({ name: 'quicktake.recording', locked: false })).toBe('photo');
    expect(modeOf({ name: 'timer.counting', remaining: 1 })).toBe('photo');
    expect(modeOf(videoReady)).toBe('video');
    expect(modeOf({ name: 'video.recording', paused: false })).toBe('video');
    expect(modeOf(initialState)).toBeNull();
    expect(modeOf({ name: 'review', shot })).toBeNull();
  });

  it('says when it is recording', () => {
    expect(isRecording({ name: 'video.recording', paused: true })).toBe(true);
    expect(isRecording({ name: 'quicktake.recording', locked: false })).toBe(true);
    expect(isRecording(photoReady)).toBe(false);
  });
});
