// react-native-tabcn-glass, as the menu package's tests see it on iOS: no native glass.
const { createElement } = require('react');
const { View } = require('react-native');

module.exports = {
  nativeGlassAvailable: false,
  requireGlassView: () => null,
  GLASS_API_VERSION: 3,
  Button: (props) => createElement(View, { testID: 'GlassButton', ...props }),
};
