const { createElement } = require('react');
const { View } = require('react-native');

function Select(props) {
  return createElement(View, { testID: 'panel-select', value: props.value }, props.children);
}
const Item = () => null;
const Group = ({ children }) => children;
module.exports = { Select: Object.assign(Select, { Item, Group }) };
