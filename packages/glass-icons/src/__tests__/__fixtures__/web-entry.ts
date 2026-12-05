import { createElement } from 'react';
import {
  createGlassIconWeb,
  type GlassIconColors,
  type GlassIconWebProps,
  KeyRound,
  nightColors,
  paperColors,
} from 'react-native-tabcn-glass-icons/web';
import { KeyRound as KeyRoundSingle } from 'react-native-tabcn-glass-icons/web/key-round';
import { spec } from '../../specs/key-round';

const CustomKey = createGlassIconWeb(spec);
const props: GlassIconWebProps = { size: 24, tint: '#0c1240', colors: nightColors };
export const colors: GlassIconColors = paperColors;

export function renderWebFixtures() {
  return [
    createElement(KeyRound, props),
    createElement(KeyRoundSingle, props),
    createElement(CustomKey, props),
  ];
}
