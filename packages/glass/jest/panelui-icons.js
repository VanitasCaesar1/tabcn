const { createElement, Fragment } = require('react');
module.exports = {
  SearchIcon: () => null,
  ChevronsUpDownIcon: () => null,
  IconColorProvider: ({ children }) => createElement(Fragment, null, children),
};
