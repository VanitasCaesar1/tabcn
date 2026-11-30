const { createElement } = require('react');
const { Text, View } = require('react-native');

function ToggleButton(props) {
  const label =
    typeof props.children === 'string' ? createElement(Text, null, props.children) : props.children;
  return createElement(View, { testID: 'panel-toggle', selected: props.selected }, label);
}
function ToggleButtonGroup(props) {
  return createElement(View, { testID: 'panel-toggle-group' }, props.children);
}
module.exports = { ToggleButton, ToggleButtonGroup };
