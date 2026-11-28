/**
 * The VisionCamera 5 engine. VisionCamera is a Nitro module: it throws when it is imported where
 * its native half is missing (Expo Go, web, jest), so it is only ever required here, inside
 * `loadVision`, and `resolveEngine` falls back to the demo engine when that returns null.
 */
import { useEffect, useMemo, useRef } from 'react';
import { Platform, StyleSheet, TurboModuleRegistry } from 'react-native';
import type {
  CameraDevice,
  CameraPhotoOutput,
  CameraRef,
  CameraVideoOutput,
  Recorder,
} from 'react-native-vision-camera';
import {
  type CameraDeviceInfo,
  type CameraEngine,
  CameraError,
  type EngineSession,
  type FocusRequest,
  type LensKind,
  type PermissionState,
  type PhotoRequest,
  type PreviewProps,
  type Shot,
} from './types';

type Vision = typeof import('react-native-vision-camera');

let loaded: Vision | null | undefined;

/** VisionCamera's JS API, or null where its native module is not linked in this build. */
export function loadVision(): Vision | null {
  if (loaded !== undefined) return loaded;
  try {
    // Asking the registry first: a failed require is also reported to the dev red box.
    if (!TurboModuleRegistry.get('NitroModules')) throw new Error('NitroModules is not linked');
    const vision: Vision = require('react-native-vision-camera');
    // Reading the factory fails at once when the Nitro module is missing.
    void vision.VisionCamera.cameraPermissionStatus;
    loaded = vision;
  } catch {
    loaded = null;
  }
  return loaded;
}

export function visionAvailable(): boolean {
  return loadVision() !== null;
}

const toUri = (path: string) => (path.startsWith('file://') ? path : `file://${path}`);

const LENS: Record<string, LensKind | undefined> = {
  'ultra-wide-angle': 'ultra-wide',
  'wide-angle': 'wide',
  telephoto: 'telephoto',
};
const LENS_ORDER: LensKind[] = ['ultra-wide', 'wide', 'telephoto'];

function lensesOf(device: CameraDevice): LensKind[] {
  const parts = device.physicalDevices.length > 0 ? device.physicalDevices : [device];
  const kinds = parts.map((part) => LENS[part.type]).filter((kind): kind is LensKind => !!kind);
  const unique = [...new Set(kinds)].sort((a, b) => LENS_ORDER.indexOf(a) - LENS_ORDER.indexOf(b));
  return unique.length > 0 ? unique : ['wide'];
}

/**
 * Describes a device. `displayRatio` is a guess made before a session exists: on iOS a virtual
 * device that starts at the ultra-wide has its raw zoom 1 displayed as 0.5, and on Android raw
 * zoom is already the display scale. `PreviewProps.onLive` replaces it with the real ratio.
 */
function describe(device: CameraDevice): CameraDeviceInfo {
  const lenses = lensesOf(device);
  return {
    id: device.id,
    position: device.position === 'front' ? 'front' : 'back',
    lenses,
    minZoom: device.minZoom,
    maxZoom: device.maxZoom,
    zoomLensSwitchFactors: [...device.zoomLensSwitchFactors],
    displayRatio: Platform.OS === 'ios' && lenses[0] === 'ultra-wide' ? 0.5 : 1,
    hasFlash: device.hasFlash,
    hasTorch: device.hasTorch,
    minExposureBias: device.minExposureBias,
    maxExposureBias: device.maxExposureBias,
    supportsFocusLock: device.supportsFocusLocking,
    supportsSpeedQuality: device.supportsSpeedQualityPrioritization,
  };
}

/** The camera with the most lenses on each side: the virtual device, where there is one. */
function listDevices(): CameraDeviceInfo[] {
  const vision = loadVision();
  if (!vision) return [];
  const best = new Map<string, CameraDevice>();
  for (const device of vision.getAllCameraDevices()) {
    if (device.position !== 'back' && device.position !== 'front') continue;
    const current = best.get(device.position);
    if (!current || device.physicalDevices.length > current.physicalDevices.length) {
      best.set(device.position, device);
    }
  }
  return [...best.values()].map(describe);
}

/** What a mounted preview hands its session. */
interface Attached {
  photo: CameraPhotoOutput;
  video: CameraVideoOutput;
  camera: () => CameraRef | null;
  device: CameraDevice;
}

interface ActiveRecording {
  recorder: Recorder;
  finished: Promise<Shot>;
  /** Read before the stop: Android resets `recordedDuration` to 0 as soon as it is asked to stop. */
  meta: { duration?: number };
}

/** A start that has begun but not finished; a cancel in that window sets `cancelled`. */
interface PendingStart {
  cancelled: boolean;
}

/** A video's size as displayed: portrait output is taller than wide, whatever the sensor says. */
function displaySize(size: { width: number; height: number } | undefined, orientation: string) {
  const long = Math.max(size?.width ?? 0, size?.height ?? 0);
  const short = Math.min(size?.width ?? 0, size?.height ?? 0);
  const portrait = orientation === 'up' || orientation === 'down';
  return portrait ? { width: short, height: long } : { width: long, height: short };
}

/** Forwards the session's calls to the mounted preview's outputs. */
class VisionSession implements EngineSession {
  private attached: Attached | null = null;
  private recording: ActiveRecording | null = null;
  private pending: PendingStart | null = null;
  private errorListeners = new Set<(error: Error) => void>();

  bind(attached: Attached | null) {
    this.attached = attached;
  }

  private need(): Attached {
    if (!this.attached) throw new CameraError('engine-not-ready');
    return this.attached;
  }

  async takePhoto(request: PhotoRequest): Promise<Shot> {
    const { photo, device } = this.need();
    try {
      const file = await photo.capturePhotoToFile(
        { flashMode: device.hasFlash ? request.flash : 'off', enableShutterSound: true },
        { onWillCapturePhoto: request.onWillCapture },
      );
      // The file stores the sensor's pixels; a sideways photo is displayed with width and height swapped.
      const sideways = file.orientation === 'left' || file.orientation === 'right';
      return {
        kind: 'photo',
        uri: toUri(file.filePath),
        width: sideways ? file.height : file.width,
        height: sideways ? file.width : file.height,
        mirrored: file.isMirrored,
        timestamp: Date.now(),
      };
    } catch (error) {
      throw new CameraError('capture-failed', String(error));
    }
  }

  async startRecording() {
    const { video } = this.need();
    if (this.recording || this.pending)
      throw new CameraError('recording-failed', 'Already recording.');
    const pending: PendingStart = { cancelled: false };
    this.pending = pending;
    try {
      const recorder = await video.createRecorder({});
      if (pending.cancelled) return;
      let settle!: { ok: (shot: Shot) => void; fail: (error: Error) => void };
      const finished = new Promise<Shot>((ok, fail) => {
        settle = { ok, fail };
      });
      // Nobody may be waiting on `finished` when a cancel rejects it.
      finished.catch(() => {});
      const meta: ActiveRecording['meta'] = {};
      const orientation = video.outputOrientation;
      this.recording = { recorder, finished, meta };
      await recorder.startRecording(
        (filePath) => {
          const size = displaySize(video.currentResolution, orientation);
          settle.ok({
            kind: 'video',
            uri: toUri(filePath),
            width: size.width,
            height: size.height,
            duration: meta.duration ?? recorder.recordedDuration,
            timestamp: Date.now(),
          });
        },
        (error) => {
          settle.fail(new CameraError('recording-failed', error.message));
          // The recorder is dead: free the slot so a retry can start, and tell the controller.
          if (this.recording?.recorder === recorder) this.recording = null;
          for (const listener of this.errorListeners) listener(error);
        },
      );
      if (pending.cancelled) {
        // A cancel came in while the recorder was starting: stop what just began.
        if (this.recording?.recorder === recorder) this.recording = null;
        await recorder.cancelRecording().catch(() => {});
      }
    } catch (error) {
      this.recording = null;
      throw error instanceof CameraError
        ? error
        : new CameraError('recording-failed', String(error));
    } finally {
      if (this.pending === pending) this.pending = null;
    }
  }

  onRecordingError(listener: (error: Error) => void) {
    this.errorListeners.add(listener);
    return () => {
      this.errorListeners.delete(listener);
    };
  }

  async stopRecording(): Promise<Shot> {
    const active = this.recording;
    if (!active) throw new CameraError('recording-failed', 'Not recording.');
    try {
      active.meta.duration = active.recorder.recordedDuration;
      await active.recorder.stopRecording();
      return await active.finished;
    } catch (error) {
      // A recorder that failed to stop must not block the next recording.
      await active.recorder.cancelRecording().catch(() => {});
      throw error;
    } finally {
      if (this.recording === active) this.recording = null;
    }
  }

  async pauseRecording() {
    await this.recording?.recorder.pauseRecording();
  }

  async resumeRecording() {
    await this.recording?.recorder.resumeRecording();
  }

  async cancelRecording() {
    if (this.pending) this.pending.cancelled = true;
    const active = this.recording;
    this.recording = null;
    await active?.recorder.cancelRecording();
  }

  async focus({ point, adaptiveness }: FocusRequest) {
    const camera = this.need().camera();
    if (!camera) throw new CameraError('engine-not-ready');
    // A lock holds until `resetFocus`; VisionCamera's default drops it after 5 seconds.
    await camera.focusTo(point, {
      adaptiveness,
      responsiveness: 'snappy',
      autoResetAfter: adaptiveness === 'locked' ? null : undefined,
    });
  }

  async resetFocus() {
    await this.need().camera()?.resetFocus();
  }
}

/** The VisionCamera view with its photo and video outputs, registered with the session. */
function VisionPreview(props: PreviewProps) {
  const vision = loadVision();
  if (!vision) throw new CameraError('engine-not-ready', 'VisionCamera is not linked.');
  const { Camera, usePhotoOutput, useVideoOutput } = vision;
  const { session, deviceId, onLive } = props;

  const device = useMemo(
    () => vision.getAllCameraDevices().find((d) => d.id === deviceId),
    [deviceId, vision],
  );
  // 'speed' throws on a device that doesn't support it.
  const quality = device?.supportsSpeedQualityPrioritization ? props.quality : 'balanced';
  const photo = usePhotoOutput({ qualityPrioritization: quality });
  // Persistent, so a recording survives a flip between the front and back cameras.
  const video = useVideoOutput({ enableAudio: props.audio, enablePersistentRecorder: true });
  const outputs = useMemo(() => [photo, video], [photo, video]);
  const camera = useRef<CameraRef>(null);

  useEffect(() => {
    if (!(session instanceof VisionSession) || !device) return;
    session.bind({ photo, video, camera: () => camera.current, device });
    return () => session.bind(null);
  }, [session, device, photo, video]);

  if (!device) return null;

  /** The running session knows the real zoom limits and display ratio. */
  const reportLive = () => {
    const controller = camera.current?.controller;
    if (!controller || !onLive) return;
    onLive({
      minZoom: controller.minZoom,
      maxZoom: controller.maxZoom,
      displayRatio: controller.displayableZoomFactor / controller.zoom,
    });
  };

  return (
    <Camera
      ref={camera}
      style={StyleSheet.absoluteFill}
      device={device}
      outputs={outputs}
      isActive={props.active}
      zoom={props.zoom}
      exposure={props.exposure}
      torchMode={props.torch ? 'on' : 'off'}
      resizeMode={props.fit}
      // A TextureView on Android when glass reads the preview (see PreviewProps.layered).
      implementationMode={props.layered ? 'compatible' : undefined}
      orientationSource="device"
      onUIRotationChanged={props.onUIRotation}
      onPreviewStarted={props.onPreviewStarted}
      onStarted={reportLive}
      onError={props.onError}
      enableNativeZoomGesture={false}
      enableNativeTapToFocusGesture={false}
    />
  );
}

function permission(kind: 'camera' | 'microphone'): PermissionState {
  const vision = loadVision();
  if (!vision) return 'denied';
  const status =
    kind === 'camera'
      ? vision.VisionCamera.cameraPermissionStatus
      : vision.VisionCamera.microphonePermissionStatus;
  if (status === 'authorized') return 'granted';
  if (status === 'restricted') return 'restricted';
  return status === 'not-determined' ? 'undetermined' : 'denied';
}

export const visionEngine: CameraEngine = {
  id: 'vision',
  devices: listDevices,
  onDevicesChanged(listener) {
    const vision = loadVision();
    if (!vision) return () => {};
    // VisionCamera fills its device list once the native factory resolves, and again on a change.
    const subscription = vision.addOnCameraDevicesChangedListener(() => listener());
    return () => subscription.remove();
  },
  createSession: () => new VisionSession(),
  Preview: VisionPreview,
  permission,
  async requestPermission(kind) {
    const vision = loadVision();
    if (!vision) return false;
    return kind === 'camera'
      ? vision.VisionCamera.requestCameraPermission()
      : vision.VisionCamera.requestMicrophonePermission();
  },
};
