import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { Easing, type SharedValue, useSharedValue, withTiming } from 'react-native-reanimated';
import { resolveEngine } from '../engine/resolve';
import {
  type CameraDeviceInfo,
  CameraError,
  type CameraPosition,
  type FlashMode,
  type LiveDevice,
  type PreviewProps,
  type Shot,
} from '../engine/types';
import { useCameraConfig } from '../surface/config';
import { useCameraActive } from './lifecycle';
import {
  type CameraEvent,
  type CameraMode,
  type CameraState,
  initialState,
  isRecording,
  modeOf,
  reduce,
} from './machine';
import { nextRotation } from './orientation';
import type {
  CameraAspect,
  CameraSettings,
  FocusTarget,
  TimerSeconds,
  UseCameraControllerOptions,
} from './types';
import { buildZoomStops, clampZoom, type ZoomStop } from './zoom';

const ZOOM_TAP_MS = 300;
const ROTATE_MS = 250;
const DEFAULT_MODES: CameraMode[] = ['video', 'photo'];

/** Where a device starts: its 1× (wide) lens, or its lowest zoom when it has no such stop. */
function defaultZoom(device: CameraDeviceInfo, stops: ZoomStop[]): number {
  return stops.find((s) => Math.abs(s.display - 1) < 0.01)?.zoom ?? device.minZoom;
}

/**
 * The headless camera: a state machine, the zoom model, and the engine behind them. It draws
 * nothing. Zoom, exposure and rotation are shared values, so pinch, the dial and the exposure
 * slider never render React; the shutter calls the engine before any state is set.
 */
export function useCameraController(options: UseCameraControllerOptions = {}) {
  const { modes = DEFAULT_MODES, flow = 'multi' } = options;
  const config = useCameraConfig();
  const { engine, reason: engineReason } = useMemo(
    () =>
      resolveEngine({
        requested: options.engine ?? config.engine,
        demoSource: config.demoSource,
      }),
    [options.engine, config.engine, config.demoSource],
  );
  const session = useMemo(() => engine.createSession(), [engine]);

  // The machine lives in a ref as well as in state, so an action reads the latest state at once.
  const [state, setState] = useState<CameraState>(initialState);
  const stateRef = useRef(state);
  const send = useCallback((event: CameraEvent) => {
    const next = reduce(stateRef.current, event);
    if (next !== stateRef.current) {
      stateRef.current = next;
      setState(next);
    }
  }, []);

  const [mode, setModeState] = useState<CameraMode>(
    options.initialMode ?? (modes.includes('photo') ? 'photo' : modes[0]) ?? 'photo',
  );
  const [position, setPosition] = useState<CameraPosition>('back');
  const [settings, setSettings] = useState<CameraSettings>({
    flash: 'auto',
    timer: 0,
    aspect: '4:3',
    grid: false,
    level: false,
  });
  const [lastShot, setLastShot] = useState<Shot | null>(null);
  const [focusTarget, setFocusTarget] = useState<FocusTarget | null>(null);
  const [unmounting, setUnmounting] = useState(false);
  const [live, setLive] = useState<Record<string, LiveDevice>>({});
  const [permissionTick, setPermissionTick] = useState(0);

  // VisionCamera loads its device list after the first render; the engine says when it arrives.
  const [devicesTick, setDevicesTick] = useState(0);
  // biome-ignore lint/correctness/useExhaustiveDependencies: `devicesTick` re-reads the engine's list.
  const devices = useMemo(() => engine.devices(), [engine, devicesTick]);
  const devicesKey = devices.map((d) => d.id).join(',');
  const devicesKeyRef = useRef(devicesKey);
  devicesKeyRef.current = devicesKey;
  useEffect(() => {
    const unsubscribe = engine.onDevicesChanged?.(() => setDevicesTick((t) => t + 1));
    // The list may have arrived between the first render and this subscription.
    const now = engine
      .devices()
      .map((d) => d.id)
      .join(',');
    if (now !== devicesKeyRef.current) setDevicesTick((t) => t + 1);
    return unsubscribe;
  }, [engine]);
  const baseDevice = devices.find((d) => d.position === position) ?? devices[0];
  const device = useMemo(
    () => (baseDevice ? { ...baseDevice, ...live[baseDevice.id] } : undefined),
    [baseDevice, live],
  );
  const stops = useMemo(() => (device ? buildZoomStops(device) : []), [device]);

  const zoom = useSharedValue(device ? defaultZoom(device, stops) : 1);
  const exposure = useSharedValue(0);
  const rotation = useSharedValue(0);

  // biome-ignore lint/correctness/useExhaustiveDependencies: `permissionTick` re-reads the system's answer.
  const permissions = useMemo(
    () => ({ camera: engine.permission('camera'), microphone: engine.permission('microphone') }),
    [engine, permissionTick],
  );
  // Coming back from Settings: the user may have changed an answer there.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (next) => {
      if (next === 'active') setPermissionTick((t) => t + 1);
    });
    return () => subscription.remove();
  }, []);
  const active = useCameraActive({ focused: options.focused, unmounting });
  const cameraAllowed = permissions.camera === 'granted';

  // Idle while the session is off or the camera isn't allowed; ready once both are fine.
  useEffect(() => {
    if (active && cameraAllowed && device) send({ type: 'ready', mode });
    else if (stateRef.current.name !== 'idle') {
      // Stopping mid-recording discards the file: the app went away.
      if (isRecording(stateRef.current)) void session.cancelRecording().catch(() => {});
      send({ type: 'stop' });
    }
  }, [active, cameraAllowed, device, mode, send, session]);

  // A cancelled recording or a vanished view must not leave a recorder running, and a shot that
  // arrives after the view is gone is dropped.
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      void session.cancelRecording().catch(() => {});
    };
  }, [session]);

  // The microphone is asked for once the camera is up and a recording is possible (Video, or a
  // held shutter in Photo), so a first clip is never silent and the prompt never lands mid-recording.
  const askedMicrophone = useRef(false);
  useEffect(() => {
    const canRecord = modes.includes('video') || modes.includes('photo');
    if (
      canRecord &&
      active &&
      device &&
      cameraAllowed &&
      permissions.microphone === 'undetermined' &&
      !askedMicrophone.current
    ) {
      askedMicrophone.current = true;
      void engine.requestPermission('microphone').then(() => setPermissionTick((t) => t + 1));
    }
  }, [modes, active, device, permissions.microphone, cameraAllowed, engine]);

  const fail = useCallback(
    (error: unknown) => {
      // A failed state must not leave a recorder behind: the next start would find it busy.
      if (isRecording(stateRef.current)) void session.cancelRecording().catch(() => {});
      const reason = error instanceof CameraError ? error.code : 'session-error';
      send({ type: 'fail', reason });
    },
    [send, session],
  );

  // The recorder failing by itself (disk full, interruption) ends the recording.
  useEffect(() => session.onRecordingError?.(fail), [session, fail]);

  const deliver = useCallback(
    (shot: Shot) => {
      setLastShot(shot);
      options.onShot?.(shot);
    },
    [options.onShot],
  );

  // What the shutter reads, so a tap uses the latest settings without waiting for a render.
  const optionsRef = useRef({ ...settings, flow, onWillCapture: options.onWillCapture });
  optionsRef.current = { ...settings, flow, onWillCapture: options.onWillCapture };

  /** Takes the photo. The machine is already in `photo.capturing`. */
  const shoot = useCallback(async () => {
    const { flash, flow: flowNow, onWillCapture } = optionsRef.current;
    try {
      const shot = await session.takePhoto({ flash, onWillCapture });
      // The screen went away, or stopped, while the shutter was busy.
      if (!alive.current || stateRef.current.name !== 'photo.capturing') return;
      send({ type: 'captured', shot, single: flowNow === 'single' });
      deliver(shot);
    } catch (error) {
      fail(error);
    }
  }, [session, send, deliver, fail]);

  // The countdown: one tick a second, and the last one fires the shutter.
  useEffect(() => {
    if (state.name !== 'timer.counting') return;
    const timer = setTimeout(() => {
      const last = state.remaining <= 1;
      send({ type: 'tick' });
      if (last) void shoot();
    }, 1000);
    return () => clearTimeout(timer);
  }, [state, send, shoot]);

  const capture = useCallback(() => {
    if (stateRef.current.name !== 'photo.ready') return;
    const seconds = optionsRef.current.timer;
    if (seconds > 0) {
      send({ type: 'startTimer', seconds });
      return;
    }
    send({ type: 'capture' });
    void shoot();
  }, [send, shoot]);

  // The engine's start in flight, so a stop that follows at once waits for it.
  const starting = useRef<Promise<void> | null>(null);

  const startRecording = useCallback(async () => {
    const current = stateRef.current.name;
    if (current !== 'photo.ready' && current !== 'video.ready') return;
    send(current === 'photo.ready' ? { type: 'quicktakeStart' } : { type: 'recordStart' });
    const started = session.startRecording({ flash: optionsRef.current.flash });
    starting.current = started.catch(() => {});
    try {
      await started;
    } catch (error) {
      // A start that failed after a stop or cancel has nothing left to fail.
      if (isRecording(stateRef.current)) fail(error);
    }
  }, [send, session, fail]);

  const stopRecording = useCallback(async () => {
    if (!isRecording(stateRef.current)) return;
    try {
      await starting.current;
      if (!isRecording(stateRef.current)) return;
      const shot = await session.stopRecording();
      if (!alive.current) return;
      send({ type: 'recorded', shot, single: optionsRef.current.flow === 'single' });
      deliver(shot);
    } catch (error) {
      fail(error);
    }
  }, [send, session, deliver, fail]);

  /** A still while a video records. It never touches the recording, and a failure is dropped. */
  const captureStill = useCallback(async () => {
    if (!isRecording(stateRef.current)) return;
    try {
      const still = await session.takePhoto({
        flash: 'off',
        onWillCapture: optionsRef.current.onWillCapture,
      });
      if (alive.current && isRecording(stateRef.current)) deliver(still);
    } catch {
      // A missed still must not end the recording.
    }
  }, [session, deliver]);

  const setZoomTarget = useCallback(
    (target: number, animated = true) => {
      if (!device) return;
      const next = clampZoom(target, device.minZoom, device.maxZoom);
      zoom.value = animated
        ? withTiming(next, { duration: ZOOM_TAP_MS, easing: Easing.out(Easing.cubic) })
        : next;
    },
    [device, zoom],
  );

  const setMode = useCallback(
    (next: CameraMode) => {
      // Only a camera that is ready changes mode: not mid-countdown, capture or recording.
      const current = stateRef.current.name;
      if (!modes.includes(next) || (current !== 'photo.ready' && current !== 'video.ready')) return;
      setModeState(next);
      send({ type: 'setMode', mode: next });
    },
    [modes, send],
  );

  const flip = useCallback(() => {
    if (devices.length < 2 || stateRef.current.name === 'photo.capturing') return;
    const next = position === 'back' ? 'front' : 'back';
    const target = devices.find((d) => d.position === next);
    if (!target) return;
    setPosition(next);
    zoom.value = defaultZoom(target, buildZoomStops(target));
    exposure.value = 0;
  }, [devices, position, zoom, exposure]);

  const focusAt = useCallback(
    (point: { x: number; y: number }, locked: boolean) => {
      // A new focus starts from neutral exposure, as the iPhone's does.
      exposure.value = 0;
      setFocusTarget((previous) => ({ point, locked, key: (previous?.key ?? 0) + 1 }));
      session.focus({ point, adaptiveness: locked ? 'locked' : 'continuous' }).catch(() => {
        // A device that can't meter at a point keeps its continuous focus.
      });
    },
    [session, exposure],
  );

  const setExposure = useCallback(
    (ev: number) => {
      if (!device) return;
      exposure.value = clampZoom(ev, device.minExposureBias, device.maxExposureBias);
    },
    [device, exposure],
  );

  const onUIRotation = useCallback(
    (degrees: number) => {
      rotation.value = withTiming(nextRotation(rotation.value, degrees), {
        duration: ROTATE_MS,
        easing: Easing.out(Easing.cubic),
      });
    },
    [rotation],
  );

  const onLive = useCallback(
    (values: LiveDevice) => {
      if (!baseDevice) return;
      setLive((previous) => ({ ...previous, [baseDevice.id]: values }));
    },
    [baseDevice],
  );

  const requestPermission = useCallback(async () => {
    const granted = await engine.requestPermission('camera');
    setPermissionTick((t) => t + 1);
    return granted;
  }, [engine]);

  const actions = useMemo(
    () => ({
      capture,
      startRecording,
      stopRecording,
      captureStill,
      pause: () => {
        if (stateRef.current.name !== 'video.recording') return;
        send({ type: 'pause' });
        void session.pauseRecording().catch(fail);
      },
      resume: () => {
        if (stateRef.current.name !== 'video.recording') return;
        send({ type: 'resume' });
        void session.resumeRecording().catch(fail);
      },
      /** Locks a QuickTake recording so the finger can lift. */
      lockRecording: () => send({ type: 'quicktakeLock' }),
      cancelTimer: () => send({ type: 'cancelTimer' }),
      setMode,
      flip,
      setZoomTarget,
      setExposure,
      focus: (point: { x: number; y: number }) => focusAt(point, false),
      lock: (point: { x: number; y: number }) => focusAt(point, true),
      setFlash: (flash: FlashMode) => setSettings((s) => ({ ...s, flash })),
      setTimer: (timer: TimerSeconds) => setSettings((s) => ({ ...s, timer })),
      setAspect: (aspect: CameraAspect) => setSettings((s) => ({ ...s, aspect })),
      setGrid: (grid: boolean) => setSettings((s) => ({ ...s, grid })),
      setLevel: (level: boolean) => setSettings((s) => ({ ...s, level })),
      /** Retake (single flow), or carry on after the app used the shot. */
      dismissReview: () => send({ type: 'dismissReview', mode }),
      recover: () => send({ type: 'recover', mode }),
      requestPermission,
      /**
       * Turns the session off, then resolves on the next frame. Call it before removing the view
       * (a close button's handler), so the engine's `isActive` goes false first.
       */
      shutDown: () => {
        setUnmounting(true);
        return new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      },
    }),
    [
      capture,
      startRecording,
      stopRecording,
      captureStill,
      setMode,
      flip,
      setZoomTarget,
      setExposure,
      focusAt,
      send,
      session,
      fail,
      mode,
      requestPermission,
    ],
  );

  // The audio track is part of the video output: changing it rebuilds the output, so it holds
  // its value while a recording runs.
  const audioRef = useRef(false);
  if (!isRecording(state)) audioRef.current = permissions.microphone === 'granted';
  const audioNow = audioRef.current;

  /** Everything `engine.Preview` takes, ready to spread: `<controller.engine.Preview {...controller.previewProps} />`. */
  const previewProps: PreviewProps | undefined = device
    ? {
        session,
        deviceId: device.id,
        active,
        zoom,
        exposure,
        torch: isRecording(state) && settings.flash !== 'off' && !!device.hasTorch,
        quality: device.supportsSpeedQuality ? 'speed' : 'balanced',
        audio: audioNow,
        fit: 'cover',
        onUIRotation,
        onLive,
        onError: fail,
      }
    : undefined;

  return {
    engine,
    engineReason,
    session,
    state,
    /** The mode the dial shows, kept while the machine is in review or error. */
    mode: modeOf(state) ?? mode,
    modes,
    recording: isRecording(state),
    active,
    permissions,
    device,
    devices,
    position,
    /** The zoom pills for this device. */
    stops,
    /** Raw zoom. Writes are the engine's input; use `actions.setZoomTarget` to animate. */
    zoom: zoom as SharedValue<number>,
    exposure: exposure as SharedValue<number>,
    /** Degrees the glyphs turn in place to stay upright. */
    rotation: rotation as SharedValue<number>,
    settings,
    lastShot,
    focusTarget,
    previewProps,
    actions,
  };
}

export type CameraController = ReturnType<typeof useCameraController>;
