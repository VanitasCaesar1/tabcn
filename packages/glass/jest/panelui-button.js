// PanelUI's Button, reduced to the props these tests read.
const { createElement } = require('react');
const { View, Text } = require('react-native');

function Button({ children, native, glass, testID, variant, size }) {
  return createElement(
    View,
    { testID: testID ?? 'panel-button', native, glass, variant, size },
    typeof children === 'string' ? createElement(Text, null, children) : children,
  );
}
module.exports = { Button };
