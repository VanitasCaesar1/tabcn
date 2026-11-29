const { createElement, Fragment } = require('react');
module.exports = {
  SearchIcon: () => null,
  XIcon: () => null,
  ChevronsUpDownIcon: () => null,
  IconColorProvider: ({ children }) => createElement(Fragment, null, children),
};
