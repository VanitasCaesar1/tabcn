const { Children, createElement } = require('react');
const { Text } = require('react-native');
module.exports = {
  Text,
  textChildren: (children) =>
    Children.map(children, (child) =>
      typeof child === 'string' || typeof child === 'number'
        ? createElement(Text, null, child)
        : child,
    ),
};
