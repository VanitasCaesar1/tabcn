import { useEffect, useState } from 'react';
import {
  runOnJS,
  type SharedValue,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { exitFade, spring } from './theme';

/**
 * Keeps something mounted while it animates out. `progress` springs to 1 on open and fades to
 * 0 on close (at about 70% of the open time), and `mounted` turns false once it has.
 */
export function usePresence(open: boolean): { mounted: boolean; progress: SharedValue<number> } {
  const [mounted, setMounted] = useState(open);
  const progress = useSharedValue(0);
  if (open && !mounted) setMounted(true);

  useEffect(() => {
    if (open) {
      progress.value = withSpring(1, spring);
    } else {
      progress.value = withTiming(0, exitFade, (finished) => {
        if (finished) runOnJS(setMounted)(false);
      });
    }
  }, [open, progress]);

  return { mounted, progress };
}
