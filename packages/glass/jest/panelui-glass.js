const { createElement } = require('react');
const { View } = require('react-native');

function Glass(props) {
  return createElement(View, { testID: 'panel-glass', radius: props.radius }, props.children);
}
module.exports = { Glass };
