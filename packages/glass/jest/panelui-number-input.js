const { createElement, forwardRef } = require('react');
const { View } = require('react-native');

const NumberInput = forwardRef((props, _ref) =>
  createElement(View, { testID: 'panel-number-input', value: props.value }),
);
module.exports = { NumberInput };
