import type { EnginePreference, FlashMode, Shot } from '../engine/types';
import type { CameraMode } from './machine';

export type CameraAspect = '4:3' | '16:9' | '1:1';
export type TimerSeconds = 0 | 3 | 10;

export interface UseCameraControllerOptions {
  /** The modes on offer, in dial order. Defaults to `['photo', 'video']`. */
  modes?: CameraMode[];
  initialMode?: CameraMode;
  /** Overrides the provider's engine. */
  engine?: EnginePreference;
  /** `'single'` ends in a review state (Retake / Use) instead of going on shooting. */
  flow?: 'multi' | 'single';
  /** Whether the screen is focused, for an app whose router isn't React Navigation. */
  focused?: boolean;
  /** Called with each finished shot (photo or video). */
  onShot?: (shot: Shot) => void;
  /** The sensor is about to expose: run the shutter blink. */
  onWillCapture?: () => void;
}

export interface FocusTarget {
  point: { x: number; y: number };
  locked: boolean;
  /** Changes with every focus, so a reticle can restart its animation. */
  key: number;
}

export interface CameraSettings {
  flash: FlashMode;
  timer: TimerSeconds;
  aspect: CameraAspect;
  /** The rule-of-thirds grid over the preview. */
  grid: boolean;
}
