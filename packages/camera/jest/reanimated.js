// A minimal stand-in for react-native-reanimated under Jest. The camera's tests cover state,
// zoom math and renderer choice, not animation: shared values are plain boxes, and timing
// resolves to its end value at once.
const React = require('react');
const { View } = require('react-native');

const Animated = {
  View: React.forwardRef((props, ref) => React.createElement(View, { ...props, ref })),
  // The animated props are applied as plain props, so a test can read them.
  createAnimatedComponent: (Component) =>
    React.forwardRef(({ animatedProps, ...props }, ref) =>
      React.createElement(Component, { ...props, ...animatedProps, ref }),
    ),
};

const id = (value) => value;

module.exports = {
  __esModule: true,
  default: Animated,
  useSharedValue: (initial) => React.useRef({ value: initial }).current,
  useAnimatedStyle: (factory) => factory(),
  useAnimatedProps: (factory) => factory(),
  useDerivedValue: (factory) => ({ value: factory() }),
  useAnimatedReaction: () => {},
  useEvent: () => () => {},
  runOnJS: (fn) => fn,
  interpolate: (x, [a, b], [c, d]) => c + ((x - a) / (b - a)) * (d - c),
  cancelAnimation: () => {},
  withTiming: id,
  withSpring: id,
  withDelay: (_ms, value) => value,
  withSequence: (...values) => values[values.length - 1],
  ReduceMotion: { System: 'system' },
  Easing: { out: (fn) => fn, cubic: (t) => t },
};
