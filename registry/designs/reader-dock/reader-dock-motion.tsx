/**
 * Reader Dock's motion and shape tokens, from Material 3 Expressive (the Compose tokens:
 * `ExpressiveMotionTokens`, `StandardMotionTokens`, and the M3 shape scale).
 *
 * M3 moves things with two kinds of spring. Spatial springs move and resize things (here the
 * bar's shape, the card and the accent capsule) and may overshoot. Effects springs change colour
 * and opacity and never overshoot. Each comes fast, default and slow. M3 Expressive ships two
 * schemes:
 * - `expressive` (the M3 Expressive default): spatial springs that overshoot visibly.
 * - `standard`: barely any overshoot. It is what the reference clip shows: its bar settles in
 *   about 0.2 s with a 0.3% overshoot, which is the standard fast spatial spring.
 * Built on tabcn: https://github.com/VanitasCaesar1/tabcn
 */
import { ReduceMotion, type WithSpringConfig } from 'react-native-reanimated';

/** Which of M3's two motion schemes the dock moves with. */
export type ReaderDockMotion = 'expressive' | 'standard';

/** An M3 spring: stiffness, and damping as a ratio of critical (mass 1). */
function spring(stiffness: number, dampingRatio: number): WithSpringConfig {
  return {
    stiffness,
    damping: dampingRatio * 2 * Math.sqrt(stiffness),
    mass: 1,
    reduceMotion: ReduceMotion.System,
  };
}

/**
 * The card folding away: not an M3 token. An exit should take about 70% of its entrance (the
 * clip folds in 0.12 s against a 0.18 s grow), so the fold is the fast spatial spring at twice
 * the stiffness, critically damped: no overshoot into the bar, and done in about 0.12 s.
 */
const fold = (stiffness: number) => spring(stiffness * 2, 1);

export const MOTION = {
  expressive: {
    spatialFast: spring(800, 0.6),
    spatialFold: fold(800),
    spatialDefault: spring(380, 0.8),
    effectsFast: spring(3800, 1),
    effectsDefault: spring(1600, 1),
  },
  standard: {
    spatialFast: spring(1400, 0.9),
    spatialFold: fold(1400),
    spatialDefault: spring(700, 0.9),
    effectsFast: spring(3800, 1),
    effectsDefault: spring(1600, 1),
  },
} as const;

/** The M3 shape scale corners the dock morphs between, in points. */
export const CORNER = {
  /** `CornerSmall`: a pressed button's corners. */
  small: 8,
  /** `CornerMedium`: a toggle that is off (the play button while paused). */
  medium: 12,
} as const;

/** The opacity of M3's pressed state layer (the content colour over the container). */
export const PRESSED_LAYER = 0.1;
