// The builder API the glass sheet uses, without the native handlers: every call chains.
const { createElement, Fragment } = require('react');
const { View } = require('react-native');

function builder() {
  const chain = new Proxy({}, { get: () => () => chain });
  return chain;
}
module.exports = {
  Gesture: { Pan: builder, Native: builder },
  GestureDetector: ({ children }) => createElement(Fragment, null, children),
  GestureHandlerRootView: (props) => createElement(View, props),
};
