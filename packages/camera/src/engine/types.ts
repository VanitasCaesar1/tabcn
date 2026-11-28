import type { ComponentType } from 'react';
import type { SharedValue } from 'react-native-reanimated';

/** Which way the phone is held, as VisionCamera reports it. */
export type DeviceOrientation = 'up' | 'right' | 'down' | 'left';
export type CameraPosition = 'back' | 'front';
export type FlashMode = 'off' | 'on' | 'auto';
/** `'speed'` gives zero shutter lag where the device supports it. */
export type CaptureQuality = 'speed' | 'balanced' | 'quality';
export type EngineId = 'vision' | 'demo';

/** One finished photo or video, as a file in the app's cache directory. */
export interface Shot {
  kind: 'photo' | 'video';
  /** A `file://` URI. Nothing is saved to the photo library unless the app asks. */
  uri: string;
  width: number;
  height: number;
  /** Seconds, for a video. */
  duration?: number;
  /** True for a front-camera photo, which the file stores unmirrored. */
  mirrored?: boolean;
  /** Milliseconds since the epoch. */
  timestamp: number;
  /**
   * An in-memory still of the shot that `expo-image` can draw as its `source`. The demo engine
   * fills it, because it has no file for a frame; the VisionCamera engine leaves it out.
   */
  preview?: object;
}

/** What the controller needs to know about one camera. */
export interface CameraDeviceInfo {
  id: string;
  position: CameraPosition;
  /** The lenses behind this device, widest first. A single lens for a plain camera. */
  lenses: LensKind[];
  /** Raw zoom limits, as the engine's zoom value takes them. */
  minZoom: number;
  maxZoom: number;
  /** Raw zoom values at which a virtual device switches to its next lens. Empty for one lens. */
  zoomLensSwitchFactors: number[];
  /**
   * The number a user sees divided by the raw zoom: 0.5 on an iPhone triple camera, where raw
   * zoom 1 is the ultra-wide, and 1 where raw zoom is already the display scale (Android).
   * The engine's value is a guess until the session is up; see `PreviewProps.onLive`.
   */
  displayRatio: number;
  hasFlash: boolean;
  hasTorch: boolean;
  minExposureBias: number;
  maxExposureBias: number;
  supportsFocusLock: boolean;
  /** True where `'speed'` quality gives zero shutter lag. */
  supportsSpeedQuality: boolean;
}

export type LensKind = 'ultra-wide' | 'wide' | 'telephoto';

/** Values only a running session knows. They replace the guesses in `CameraDeviceInfo`. */
export interface LiveDevice {
  minZoom: number;
  maxZoom: number;
  displayRatio: number;
}

export interface PhotoRequest {
  flash: FlashMode;
  /** Called when the sensor is about to expose: the moment for the shutter blink. */
  onWillCapture?: () => void;
}

export interface RecordRequest {
  /** `'on'` and `'auto'` light the torch for the length of the recording. */
  flash: FlashMode;
}

export interface FocusRequest {
  /** A point in the preview's own coordinates, in points. */
  point: { x: number; y: number };
  /** `'locked'` is the AE/AF lock that a long press sets. */
  adaptiveness: 'continuous' | 'locked';
}

export type PermissionState = 'granted' | 'denied' | 'restricted' | 'undetermined';

/**
 * The imperative half of an engine: what the shutter and the buttons call. One session belongs to
 * one controller. Its `Preview` attaches the real thing when it mounts; until then, and after it
 * unmounts, every call rejects with `engine-not-ready`.
 */
export interface EngineSession {
  takePhoto(request: PhotoRequest): Promise<Shot>;
  /** Resolves once the recording has started. */
  startRecording(request: RecordRequest): Promise<void>;
  /** Resolves with the file once it is finished. */
  stopRecording(): Promise<Shot>;
  pauseRecording(): Promise<void>;
  resumeRecording(): Promise<void>;
  /**
   * Discards the recording and its file. A recording that is still starting is stopped as soon as
   * it has started.
   */
  cancelRecording(): Promise<void>;
  /** The recorder failed on its own (disk full, interruption). Returns the unsubscribe. */
  onRecordingError?(listener: (error: Error) => void): () => void;
  focus(request: FocusRequest): Promise<void>;
  /** Clears an AE/AF lock and goes back to continuous focus. */
  resetFocus(): Promise<void>;
}

export interface PreviewProps {
  session: EngineSession;
  deviceId: string;
  active: boolean;
  /** Raw zoom. The preview reads it on the UI thread, so a pinch never renders React. */
  zoom: SharedValue<number>;
  /** Exposure bias in EV, clamped by the device. */
  exposure: SharedValue<number>;
  torch: boolean;
  /** Fixed when the preview mounts: VisionCamera sets it on the photo output. */
  quality: CaptureQuality;
  /** Record sound. Turned on only once the microphone is allowed. */
  audio: boolean;
  /** Whether the preview fills the width (`'cover'`) or sits letterboxed (`'contain'`). */
  fit: 'cover' | 'contain';
  /**
   * Android: views drawn over the preview read its pixels (the glass engine's recording of the
   * window). The preview is then a `TextureView`, which that recording can see; Android's default
   * `SurfaceView` draws outside the view tree and would show as black under the glass.
   */
  layered?: boolean;
  /** The phone's orientation changed; `rotation` is the turn, in degrees, that makes UI upright. */
  onUIRotation?: (rotation: number) => void;
  /** The first frame is showing. The flip blur clears on this. */
  onPreviewStarted?: () => void;
  onLive?: (live: LiveDevice) => void;
  onError?: (error: Error) => void;
}

export interface CameraEngine {
  id: EngineId;
  /** Cameras this phone has. Empty when there is none. */
  devices(): CameraDeviceInfo[];
  /** Calls `listener` when the list of cameras changes, or first arrives. Returns the unsubscribe. */
  onDevicesChanged?(listener: () => void): () => void;
  createSession(): EngineSession;
  Preview: ComponentType<PreviewProps>;
  /** Asks the system for the camera, or the microphone. Resolves whether it is now allowed. */
  requestPermission(kind: 'camera' | 'microphone'): Promise<boolean>;
  /** The system's current answer, read live. */
  permission(kind: 'camera' | 'microphone'): PermissionState;
}

export type EnginePreference = EngineId | 'auto' | CameraEngine;

/** An error from an engine, with a code a controller can map to a state. */
export class CameraError extends Error {
  code: CameraErrorCode;
  constructor(code: CameraErrorCode, message?: string) {
    super(message ?? code);
    this.name = 'CameraError';
    this.code = code;
  }
}

export type CameraErrorCode =
  | 'engine-not-ready'
  | 'permission-denied'
  | 'no-device'
  | 'capture-failed'
  | 'recording-failed'
  | 'session-error';
