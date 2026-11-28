const { createElement } = require('react');
const { Text, View } = require('react-native');

function Tabs(props) {
  return createElement(View, { testID: 'panel-tabs', variant: props.variant }, props.children);
}
const List = ({ children }) => createElement(View, { testID: 'panel-tabs-list' }, children);
const Trigger = ({ children }) => createElement(Text, { testID: 'panel-tabs-trigger' }, children);
const Content = ({ children }) => createElement(View, { testID: 'panel-tabs-content' }, children);
module.exports = { Tabs: Object.assign(Tabs, { List, Trigger, Content }) };
