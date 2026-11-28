// PanelUI's Fab, reduced to what the menu package's tests touch.
const { createElement } = require('react');
const { View } = require('react-native');

const Fab = (props) => createElement(View, { testID: 'PanelFab', ...props });
const Group = (props) => createElement(View, { testID: 'PanelFab.Group', ...props });
const Action = (props) => createElement(View, { testID: 'PanelFab.Action', ...props });
module.exports = { Fab: Object.assign(Fab, { Group, Action }) };
