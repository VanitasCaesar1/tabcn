import { useState } from 'react';
import type { SharedValue } from 'react-native-reanimated';
import { useAnimatedReaction } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

/**
 * Whether exposure is off neutral, as React state: a shared value read during render goes stale
 * (nothing re-renders when it changes), so the glyph that follows it listens through a reaction.
 * It re-renders only when neutral is crossed, not on every drag frame.
 */
export function useExposureActive(exposure: SharedValue<number>): boolean {
  const [active, setActive] = useState(false);
  useAnimatedReaction(
    () => exposure.value !== 0,
    (now, prev) => {
      if (now !== prev) scheduleOnRN(setActive, now);
    },
    [exposure],
  );
  return active;
}
