// PanelUI's Switch, reduced to the props these tests read.
const { createElement } = require('react');
const { View } = require('react-native');

function Switch({ value, native, label, onValueChange }) {
  return createElement(View, { testID: 'panel-switch', value, native, label, onValueChange });
}
module.exports = { Switch };
