// TrueSheet without its native views: a view that records its props and the calls made on it.
const { createElement, forwardRef, useImperativeHandle } = require('react');
const { View } = require('react-native');

// Kept on the global: the tests load the package in isolated module registries.
if (!globalThis.__trueSheetCalls) globalThis.__trueSheetCalls = [];
const TrueSheet = forwardRef(function TrueSheet(props, ref) {
  useImperativeHandle(ref, () => ({
    present: () => {
      globalThis.__trueSheetCalls.push('present');
      return Promise.resolve();
    },
    dismiss: () => {
      globalThis.__trueSheetCalls.push('dismiss');
      props.onDidDismiss?.();
      return Promise.resolve();
    },
  }));
  return createElement(View, { ...props, testID: 'true-sheet' }, props.children);
});
module.exports = { TrueSheet };
