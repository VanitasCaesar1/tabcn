const { createElement } = require('react');
const { View } = require('react-native');

function Slider(props) {
  return createElement(View, { testID: 'panel-slider', ...props });
}
module.exports = { Slider };
