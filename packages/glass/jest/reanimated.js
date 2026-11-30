// The parts of Reanimated this package uses, without its native runtime. Shared values are stable
// across renders, as Reanimated's are; animations land at once and report that they finished.
const { useCallback, useRef } = require('react');
const { ScrollView, View } = require('react-native');

const land = (value, _config, done) => {
  done?.(true);
  return value;
};

module.exports = {
  __esModule: true,
  default: { View, ScrollView, createAnimatedComponent: (component) => component },
  useSharedValue: (value) => useRef({ value }).current,
  useAnimatedStyle: (fn) => fn(),
  useAnimatedProps: (fn) => fn(),
  useDerivedValue: (fn) => ({ value: fn() }),
  withSpring: land,
  withTiming: land,
  cancelAnimation: () => {},
  interpolate: (_value, _input, output) => output[0],
  Extrapolation: { CLAMP: 'clamp' },
  FadeIn: { duration: () => undefined },
  runOnJS: (fn) => fn,
  scrollTo: () => {},
  useAnimatedRef: () => useCallback(() => {}, []),
  useAnimatedScrollHandler: () => () => {},
  useComposedEventHandler: () => () => {},
  useReducedMotion: () => false,
  createAnimatedComponent: (component) => component,
  Easing: { out: (f) => f, inOut: (f) => f, cubic: (t) => t, quad: (t) => t },
};
