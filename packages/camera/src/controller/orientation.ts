import type { DeviceOrientation } from '../engine/types';

/**
 * Orientation here is the way the top of the phone points. The UI stays portrait, so the glyphs
 * turn in place by `uiRotationFor` degrees (clockwise) to stay upright for the person holding it.
 */
export function uiRotationFor(orientation: DeviceOrientation): number {
  switch (orientation) {
    case 'up':
      return 0;
    case 'left':
      return 90;
    case 'right':
      return -90;
    case 'down':
      return 180;
  }
}

/** Below this, in m/s², the phone is lying flat and its tilt says nothing about how it is held. */
const FLAT = 3;
/** How much one axis must beat the other by to change the answer, which keeps 45 degrees steady. */
const HYSTERESIS = 1.25;

/**
 * Reads the way the phone is held from `accelerationIncludingGravity` in Android's convention:
 * `y` is +g with the phone upright, and `x` is +g with its top pointing left. Keeps `current`
 * when the phone is flat or close to a diagonal.
 */
export function orientationFromGravity(
  gravity: { x: number; y: number },
  current: DeviceOrientation = 'up',
): DeviceOrientation {
  const { x, y } = gravity;
  const ax = Math.abs(x);
  const ay = Math.abs(y);
  if (Math.max(ax, ay) < FLAT) return current;
  const upright = current === 'up' || current === 'down';
  // The axis that already decides `current` keeps it until the other one clearly wins.
  const verticalWins = upright ? ay * HYSTERESIS >= ax : ay > ax * HYSTERESIS;
  if (verticalWins) return y >= 0 ? 'up' : 'down';
  return x >= 0 ? 'left' : 'right';
}

/**
 * The angle equal to `target` (modulo 360) that is closest to `current`, so a glyph turns the
 * short way: from 90 to -90 it goes through 180, and 180 to -90 is a quarter turn.
 */
export function nextRotation(current: number, target: number): number {
  const turns = Math.round((current - target) / 360);
  return target + turns * 360;
}
