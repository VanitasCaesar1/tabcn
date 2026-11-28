import { createDemoEngine, type DemoSource } from './demo';
import type { CameraEngine, EngineId, EnginePreference } from './types';
import { visionAvailable, visionEngine } from './vision';

export interface EngineChoice {
  engine: CameraEngine;
  /** Why this engine, in a sentence a developer can act on. */
  reason: string;
}

export interface EngineInput {
  /** The `engine` prop, else the provider's. A ready-made engine is used as it is. */
  requested?: EnginePreference;
  /** The clip the demo engine plays, when it is the one chosen. */
  demoSource?: DemoSource;
  /** Whether VisionCamera's native module is linked. Defaults to asking it. */
  visionLinked?: boolean;
}

/** Picks the capture engine: VisionCamera where its native module is linked, else the demo. */
export function resolveEngine(input: EngineInput = {}): EngineChoice {
  const { requested = 'auto', demoSource } = input;
  const linked = input.visionLinked ?? visionAvailable();
  if (typeof requested === 'object') return { engine: requested, reason: 'An engine was passed.' };

  const demo = (reason: string): EngineChoice => ({
    engine: createDemoEngine({ source: demoSource }),
    reason,
  });
  const vision = (): EngineChoice => ({ engine: visionEngine, reason: 'VisionCamera is linked.' });

  const id: EngineId | 'auto' = requested;
  if (id === 'demo') return demo('Asked for the demo engine.');
  if (id === 'vision') {
    return linked
      ? vision()
      : demo('VisionCamera is not linked in this build (Expo Go, web, or no development build).');
  }
  return linked ? vision() : demo('VisionCamera is not linked, so the demo engine plays a clip.');
}
