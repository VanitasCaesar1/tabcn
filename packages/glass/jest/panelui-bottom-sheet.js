const { createElement, Fragment } = require('react');
const { ScrollView, Text, View } = require('react-native');

function BottomSheet(props) {
  return createElement(
    View,
    { testID: 'panel-sheet', native: props.native, nativeBackground: props.nativeBackground },
    props.children,
  );
}
const Trigger = ({ children }) => children;
const Content = (props) => createElement(View, { testID: 'panel-sheet-content' }, props.children);
const Header = ({ title }) => createElement(Text, null, title);
const Body = (props) => createElement(ScrollView, { testID: 'panel-sheet-body' }, props.children);
const Footer = ({ children }) => createElement(Fragment, null, children);
module.exports = {
  BottomSheet: Object.assign(BottomSheet, { Trigger, Content, Header, Body, Footer }),
};
