import { createElement } from 'react';
import { KeyRound } from 'react-native-tabcn-glass-icons';

export function renderNativeControl() {
  return createElement(KeyRound, { size: 24 });
}
