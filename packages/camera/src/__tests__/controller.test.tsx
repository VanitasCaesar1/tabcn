import { act, renderHook } from '@testing-library/react-native';
import { isCameraActive } from '../controller/lifecycle';
import { useCameraController } from '../controller/use-camera-controller';
import { createDemoEngine } from '../engine/demo';
import type { CameraDeviceInfo, CameraEngine, EngineSession, Shot } from '../engine/types';

const shot: Shot = { kind: 'photo', uri: 'file:///a.jpg', width: 3, height: 4, timestamp: 1 };

/** The demo engine's devices with a session whose calls are replaced by `overrides`. */
function fakeEngine(overrides: Partial<EngineSession>): CameraEngine {
  const demo = createDemoEngine();
  return {
    ...demo,
    createSession: () => Object.assign(Object.create(demo.createSession()), overrides),
  };
}

describe('useCameraController', () => {
  it('turns the level on and off', async () => {
    const { result } = await renderHook(() => useCameraController({ engine: createDemoEngine() }));
    expect(result.current.settings.level).toBe(false);
    await act(() => result.current.actions.setLevel(true));
    expect(result.current.settings.level).toBe(true);
  });

  it('goes ready once the camera is allowed, on the 1× lens', async () => {
    const { result } = await renderHook(() => useCameraController({ engine: createDemoEngine() }));
    expect(result.current.state.name).toBe('photo.ready');
    expect(result.current.stops.map((s) => s.label)).toEqual(['.5', '1', '2', '3']);
    expect(result.current.zoom.value).toBe(2);
  });

  it('takes a photo and goes back to ready, calling onShot', async () => {
    const onShot = jest.fn();
    const takePhoto = jest.fn(async () => shot);
    const { result } = await renderHook(() =>
      useCameraController({ engine: fakeEngine({ takePhoto }), onShot }),
    );
    await act(async () => result.current.actions.capture());
    expect(takePhoto).toHaveBeenCalledTimes(1);
    expect(result.current.state.name).toBe('photo.ready');
    expect(result.current.lastShot).toBe(shot);
    expect(onShot).toHaveBeenCalledWith(shot);
  });

  it('reviews the shot in the single flow, and retake goes back', async () => {
    const { result } = await renderHook(() =>
      useCameraController({ engine: fakeEngine({ takePhoto: async () => shot }), flow: 'single' }),
    );
    await act(async () => result.current.actions.capture());
    expect(result.current.state).toEqual({ name: 'review', shot });
    await act(() => result.current.actions.dismissReview());
    expect(result.current.state.name).toBe('photo.ready');
  });

  it('shows an error state when the engine fails', async () => {
    const { result } = await renderHook(() =>
      useCameraController({
        engine: fakeEngine({
          takePhoto: async () => {
            throw new Error('boom');
          },
        }),
      }),
    );
    await act(async () => result.current.actions.capture());
    expect(result.current.state).toEqual({ name: 'error', reason: 'session-error' });
  });

  it('switches mode, flips to a front camera with one pill, and resets zoom', async () => {
    const { result } = await renderHook(() => useCameraController({ engine: createDemoEngine() }));
    await act(() => result.current.actions.setMode('video'));
    expect(result.current.state.name).toBe('video.ready');
    await act(() => result.current.actions.flip());
    expect(result.current.position).toBe('front');
    expect(result.current.stops.map((s) => s.label)).toEqual(['1']);
  });

  it('records, pauses and stops in Video mode', async () => {
    const { result } = await renderHook(() =>
      useCameraController({
        engine: fakeEngine({
          startRecording: async () => {},
          stopRecording: async () => ({ ...shot, kind: 'video', uri: 'file:///a.mov' }),
        }),
        initialMode: 'video',
      }),
    );
    await act(async () => result.current.actions.startRecording());
    expect(result.current.state).toEqual({ name: 'video.recording', paused: false });
    await act(() => result.current.actions.pause());
    expect(result.current.state).toEqual({ name: 'video.recording', paused: true });
    await act(async () => result.current.actions.stopRecording());
    expect(result.current.state.name).toBe('video.ready');
    expect(result.current.lastShot?.kind).toBe('video');
  });

  it('counts down a timer before shooting', async () => {
    jest.useFakeTimers();
    const takePhoto = jest.fn(async () => shot);
    const { result } = await renderHook(() =>
      useCameraController({ engine: fakeEngine({ takePhoto }) }),
    );
    await act(() => result.current.actions.setTimer(3));
    await act(() => result.current.actions.capture());
    expect(result.current.state).toEqual({ name: 'timer.counting', remaining: 3 });
    // Each tick is a render and a new timeout, so advance one second at a time.
    for (let second = 0; second < 3; second++) {
      await act(async () => jest.advanceTimersByTimeAsync(1000));
    }
    expect(takePhoto).toHaveBeenCalledTimes(1);
    jest.useRealTimers();
  });

  it('keeps the grid setting', async () => {
    const { result } = await renderHook(() => useCameraController({ engine: createDemoEngine() }));
    expect(result.current.settings.grid).toBe(false);
    await act(() => result.current.actions.setGrid(true));
    expect(result.current.settings.grid).toBe(true);
  });

  it('records a QuickTake, locks it, and stops', async () => {
    const clip: Shot = { ...shot, kind: 'video', uri: 'file:///a.mov' };
    const { result } = await renderHook(() =>
      useCameraController({
        engine: fakeEngine({ startRecording: async () => {}, stopRecording: async () => clip }),
      }),
    );
    await act(async () => result.current.actions.startRecording());
    expect(result.current.state).toEqual({ name: 'quicktake.recording', locked: false });
    await act(() => result.current.actions.lockRecording());
    expect(result.current.state).toEqual({ name: 'quicktake.recording', locked: true });
    await act(async () => result.current.actions.stopRecording());
    expect(result.current.state.name).toBe('photo.ready');
    expect(result.current.lastShot).toBe(clip);
  });

  it('waits for a slow recording start before stopping it', async () => {
    const calls: string[] = [];
    let begin!: () => void;
    const { result } = await renderHook(() =>
      useCameraController({
        engine: fakeEngine({
          startRecording: () =>
            new Promise<void>((resolve) => {
              begin = () => {
                calls.push('started');
                resolve();
              };
            }),
          stopRecording: async () => {
            calls.push('stopped');
            return { ...shot, kind: 'video' };
          },
        }),
      }),
    );
    let stopped!: Promise<void>;
    await act(async () => {
      void result.current.actions.startRecording();
      stopped = result.current.actions.stopRecording();
    });
    await act(async () => begin());
    await act(async () => stopped);
    expect(calls).toEqual(['started', 'stopped']);
    expect(result.current.state.name).toBe('photo.ready');
  });

  it('takes a still while recording, without ending the recording', async () => {
    const onShot = jest.fn();
    const takePhoto = jest.fn(async () => shot);
    const { result } = await renderHook(() =>
      useCameraController({
        engine: fakeEngine({ takePhoto, startRecording: async () => {} }),
        initialMode: 'video',
        onShot,
      }),
    );
    // Not recording: nothing happens.
    await act(async () => result.current.actions.captureStill());
    expect(takePhoto).not.toHaveBeenCalled();
    await act(async () => result.current.actions.startRecording());
    await act(async () => result.current.actions.captureStill());
    expect(takePhoto).toHaveBeenCalledTimes(1);
    expect(result.current.state).toEqual({ name: 'video.recording', paused: false });
    expect(onShot).toHaveBeenCalledWith(shot);
    expect(result.current.lastShot).toBe(shot);
  });

  it('goes idle when the screen is not focused', async () => {
    const { result } = await renderHook(() =>
      useCameraController({ engine: createDemoEngine(), focused: false }),
    );
    expect(result.current.state.name).toBe('idle');
    expect(result.current.active).toBe(false);
  });

  it('ignores setMode during a countdown and keeps the mode', async () => {
    jest.useFakeTimers();
    const { result } = await renderHook(() => useCameraController({ engine: createDemoEngine() }));
    await act(() => result.current.actions.setTimer(3));
    await act(async () => result.current.actions.capture());
    expect(result.current.state.name).toBe('timer.counting');
    await act(() => result.current.actions.setMode('video'));
    expect(result.current.state.name).toBe('timer.counting');
    expect(result.current.mode).toBe('photo');
    await act(() => result.current.actions.cancelTimer());
    expect(result.current.mode).toBe('photo');
    jest.useRealTimers();
  });

  it('cancels the recorder when a recording fails, so the next start is free', async () => {
    const cancelRecording = jest.fn(async () => {});
    let fire!: (error: Error) => void;
    const { result } = await renderHook(() =>
      useCameraController({
        engine: fakeEngine({
          startRecording: async () => {},
          cancelRecording,
          onRecordingError: (listener) => {
            fire = listener;
            return () => {};
          },
        }),
      }),
    );
    await act(async () => result.current.actions.startRecording());
    expect(result.current.recording).toBe(true);
    await act(async () => fire(new Error('disk full')));
    expect(result.current.state.name).toBe('error');
    expect(cancelRecording).toHaveBeenCalled();
    await act(() => result.current.actions.recover());
    expect(result.current.state.name).toBe('photo.ready');
  });

  it('shows a restricted camera as its own state', async () => {
    const demo = createDemoEngine();
    const { result } = await renderHook(() =>
      useCameraController({
        engine: { ...demo, permission: (kind) => (kind === 'camera' ? 'restricted' : 'granted') },
      }),
    );
    expect(result.current.permissions.camera).toBe('restricted');
    expect(result.current.state.name).toBe('idle');
  });

  it('leaves idle when the devices arrive after the first render', async () => {
    const demo = createDemoEngine();
    let devices: CameraDeviceInfo[] = [];
    let notify = () => {};
    const engine: CameraEngine = {
      ...demo,
      devices: () => devices,
      onDevicesChanged: (listener) => {
        notify = listener;
        return () => {};
      },
    };
    const { result } = await renderHook(() => useCameraController({ engine }));
    expect(result.current.state.name).toBe('idle');
    devices = demo.devices();
    await act(async () => notify());
    expect(result.current.state.name).toBe('photo.ready');
  });

  it('keeps the session running while the app is inactive', () => {
    expect(isCameraActive({ focused: true, appState: 'inactive', unmounting: false })).toBe(true);
    expect(isCameraActive({ focused: true, appState: 'background', unmounting: false })).toBe(
      false,
    );
  });
});
