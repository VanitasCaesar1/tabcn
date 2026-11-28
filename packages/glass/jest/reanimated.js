// The parts of Reanimated this package uses, without its native runtime.
const { View } = require('react-native');

module.exports = {
  __esModule: true,
  default: { View },
  useSharedValue: (value) => ({ value }),
  useAnimatedStyle: (fn) => fn(),
  withSpring: (value) => value,
  withTiming: (value) => value,
  Easing: { out: (f) => f, cubic: (t) => t },
  FadeOut: { duration: () => undefined },
};
