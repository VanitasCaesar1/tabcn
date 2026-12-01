'use client';

// React DOM entry, built on Motion (motion/react). The React Native components are the main entry.

export * from './shared';
export { BlurText, type BlurTextProps } from './web/blur-text';
export { LocatingMap, type LocatingMapProps } from './web/locating-map';
export { LocationBubble, type LocationBubbleProps, type WindowRect } from './web/location-bubble';
export {
  LocationShareComposer,
  type LocationShareComposerProps,
  type SentMessage,
} from './web/location-share-composer';
export { TimeRuler, type TimeRulerProps } from './web/time-ruler';
