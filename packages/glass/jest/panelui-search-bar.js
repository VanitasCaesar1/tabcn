const { createElement } = require('react');
const { View } = require('react-native');

const SearchBar = (props) =>
  createElement(View, {
    testID: 'panel-search-bar',
    shape: props.shape,
    panel: props.panel,
    cancel: props.cancel,
    className: props.className,
  });
module.exports = {
  SearchBar: Object.assign(SearchBar, {
    Section: View,
    Item: View,
    Status: View,
    Action: View,
    Token: View,
  }),
};
