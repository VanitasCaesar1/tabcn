const { createElement, Fragment } = require('react');
const { Text, View } = require('react-native');

function Popover(props) {
  return createElement(View, { testID: 'panel-popover', native: props.native }, props.children);
}
const Trigger = ({ children }) => children;
const Content = (props) =>
  createElement(
    View,
    {
      testID: 'panel-popover-content',
      unstyled: props.unstyled,
      offset: props.offset,
      className: props.className,
    },
    props.background,
    props.children,
  );
const Arrow = () => createElement(View, { testID: 'panel-popover-arrow' });
const Title = ({ children }) => createElement(Text, null, children);
const Close = ({ children }) => createElement(Fragment, null, children);
module.exports = {
  Popover: Object.assign(Popover, { Trigger, Content, Arrow, Title, Description: Title, Close }),
};
