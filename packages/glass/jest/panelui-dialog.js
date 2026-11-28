const { createElement, Fragment } = require('react');
const { Text, View } = require('react-native');

const Dialog = ({ children }) => createElement(Fragment, null, children);
const Close = ({ children }) => children;
const Content = (props) =>
  createElement(
    View,
    { testID: 'panel-dialog-content', className: props.className },
    props.children,
  );
const Title = ({ children }) => createElement(Text, null, children);
module.exports = {
  Dialog: Object.assign(Dialog, {
    Content,
    Title,
    Description: Title,
    Footer: Dialog,
    Trigger: Close,
    Close,
  }),
};
