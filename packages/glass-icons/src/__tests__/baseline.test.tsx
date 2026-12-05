function mockRenderStub(
  tag: string,
  { children, ...props }: { children?: ReactNode; [k: string]: unknown },
) {
  return mockCreateElement(tag, props, children);
}

import { createHash } from 'node:crypto';
import { createElement, createElement as mockCreateElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as NativeIcons from '../index';
import manifest from '../manifest.json';
import { createGlassIcon as createNativeOnWeb } from '../runtime.web';
import type {
  GlassIconCommonProps,
  GlassIconComponent,
  GlassIconWebComponent,
  IconSpec,
} from '../types';
import * as WebIcons from '../web';

jest.mock('react-native-svg', () => ({
  __esModule: true,
  default: mockRenderStub.bind(null, 'rn-svg'),
  Svg: mockRenderStub.bind(null, 'rn-svg'),
  Defs: mockRenderStub.bind(null, 'rn-defs'),
  LinearGradient: mockRenderStub.bind(null, 'rn-linear-gradient'),
  Stop: mockRenderStub.bind(null, 'rn-stop'),
  Mask: mockRenderStub.bind(null, 'rn-mask'),
  Filter: mockRenderStub.bind(null, 'rn-filter'),
  FeGaussianBlur: mockRenderStub.bind(null, 'rn-fe-gaussian-blur'),
  G: mockRenderStub.bind(null, 'rn-g'),
  Path: mockRenderStub.bind(null, 'rn-path'),
  Rect: mockRenderStub.bind(null, 'rn-rect'),
}));

function sha256(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

const expoWebComponents = new Map<string, GlassIconComponent>();
for (const item of manifest.icons) {
  const { spec } = require(`../specs/${item.id}`) as { spec: IconSpec };
  expoWebComponents.set(item.id, createNativeOnWeb(spec));
}

const PROP_SETS: readonly { name: string; props: GlassIconCommonProps }[] = [
  { name: 'default', props: {} },
  { name: 'no blur', props: { blur: false } },
  { name: 'tint', props: { tint: '#336699' } },
  { name: 'glassOpacity', props: { glassOpacity: 0.5 } },
];

const MODES: readonly {
  name: string;
  renderIcon: (id: string, componentName: string, props: GlassIconCommonProps) => string;
}[] = [
  {
    name: 'web',
    renderIcon: (_id, componentName, props) => {
      const Icon = (WebIcons as Record<string, unknown>)[componentName] as GlassIconWebComponent;
      return renderToStaticMarkup(createElement(Icon, props));
    },
  },
  {
    name: 'expo-web',
    renderIcon: (id, _componentName, props) => {
      const Icon = expoWebComponents.get(id) as GlassIconComponent;
      return renderToStaticMarkup(createElement(Icon, props));
    },
  },
  {
    name: 'native',
    renderIcon: (_id, componentName, props) => {
      const Icon = (NativeIcons as Record<string, unknown>)[componentName] as GlassIconComponent;
      return renderToStaticMarkup(createElement(Icon, props));
    },
  },
];

describe('baseline output hashes', () => {
  for (const mode of MODES) {
    for (const propSet of PROP_SETS) {
      test(`${mode.name}: ${propSet.name}`, () => {
        const hashes: Record<string, string> = {};
        for (const item of manifest.icons) {
          hashes[item.id] = sha256(mode.renderIcon(item.id, item.componentName, propSet.props));
        }
        expect(hashes).toMatchSnapshot();
      });
    }
  }
});
