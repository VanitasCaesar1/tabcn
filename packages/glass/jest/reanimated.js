// The parts of Reanimated this package uses, without its native runtime. Shared values are stable
// across renders, as Reanimated's are.
const { useRef } = require('react');
const { View } = require('react-native');

module.exports = {
  __esModule: true,
  default: { View },
  useSharedValue: (value) => useRef({ value }).current,
  useAnimatedStyle: (fn) => fn(),
  withSpring: (value) => value,
  withTiming: (value) => value,
  Easing: { out: (f) => f, inOut: (f) => f, cubic: (t) => t, quad: (t) => t },
};
