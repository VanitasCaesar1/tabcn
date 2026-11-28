/** Within this many degrees of level, the line turns yellow and joins up. */
export const LEVEL_SNAP_DEG = 1;

/**
 * How far the horizon is turned, in degrees, from gravity in the screen's plane (`x` right, `y`
 * up the screen, both pointing the way an Android accelerometer reads them). Held upright it is
 * 0; it wraps every 90°, so landscape reads as level too, the way Apple's does.
 */
export function rollFromGravity(x: number, y: number): number {
  'worklet';
  const degrees = (Math.atan2(-x, y) * 180) / Math.PI;
  return ((((degrees + 45) % 90) + 90) % 90) - 45;
}

export function isLevel(roll: number): boolean {
  'worklet';
  return Math.abs(roll) <= LEVEL_SNAP_DEG;
}
