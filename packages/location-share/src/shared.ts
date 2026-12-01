// What both entries share: the flow's types, the time helpers and the palettes.
export type { LocationAttachment, LocationFix } from './core/flow';
export { simulatedLocate } from './core/flow';
export {
  darkPalette,
  type LocationSharePalette,
  lightPalette,
} from './core/theme';
export {
  describeEnd,
  formatClock,
  formatDuration,
  presets,
  quarterCeil,
  untilLabel,
} from './core/time';
