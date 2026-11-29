function mockRenderStub(
  tag: string,
  { children, ...props }: { children?: ReactNode; [k: string]: unknown },
) {
  return mockCreateElement(tag, props, children);
}

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createElement, createElement as mockCreateElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as NativeIcons from '../index';
import manifest from '../manifest.json';
import { createGlassIcon as createNativeOnWeb } from '../runtime.web';
import { spec as searchSpec } from '../specs/search';
import type { GlassIconComponent, GlassIconWebComponent } from '../types';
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

const specsDir = join(__dirname, '..', 'specs');
const render = (el: ReturnType<typeof createElement>) => renderToStaticMarkup(el);

describe('react-native-tabcn-glass-icons', () => {
  test('the manifest lists every spec once, with unique component names', () => {
    const specFiles = readdirSync(specsDir).filter((f) => f.endsWith('.ts'));
    expect(manifest.count).toBe(specFiles.length);
    expect(manifest.icons.length).toBe(specFiles.length);
    expect(new Set(manifest.icons.map((i) => i.id)).size).toBe(specFiles.length);
    expect(new Set(manifest.icons.map((i) => i.componentName)).size).toBe(specFiles.length);
  });

  test('ships no Jiggicons artwork', () => {
    for (const file of readdirSync(specsDir)) {
      expect(readFileSync(join(specsDir, file), 'utf8')).not.toContain('jigg');
    }
  });

  test('gives each instance its own <defs> ids on the web', () => {
    const html = render(
      createElement(
        'div',
        null,
        createElement(WebIcons.Search, { size: 32 }),
        createElement(WebIcons.Search, { size: 32 }),
      ),
    );
    const filterIds = [...html.matchAll(/<filter id="([^"]+)"/g)].map((m) => m[1]);
    expect(filterIds.length).toBe(2);
    expect(filterIds[0]).not.toBe(filterIds[1]);
    expect(html).toContain('width="32"');
  });

  test('labels the icon only when asked, and hides it otherwise', () => {
    const labelled = render(createElement(WebIcons.Search, { title: 'Search' }));
    expect(labelled).toContain('<title');
    expect(labelled).toContain('role="img"');
    expect(labelled).not.toContain('aria-hidden');

    const decorative = render(createElement(WebIcons.Search));
    expect(decorative).not.toContain('<title');
    expect(decorative).toContain('aria-hidden="true"');
  });

  test('drops the blur filter when blur is false', () => {
    const withBlur = render(createElement(WebIcons.Search, { blur: true }));
    const withoutBlur = render(createElement(WebIcons.Search, { blur: false }));
    expect(withBlur).toContain('feGaussianBlur');
    expect(withoutBlur).not.toContain('<filter');
    expect(withoutBlur).toContain('<linearGradient');
  });

  test('glassOpacity scales the glass stops and stays within 0..1', () => {
    const opacities = (glassOpacity?: number) =>
      [
        ...render(createElement(WebIcons.Search, { glassOpacity })).matchAll(
          /stop-opacity="([^"]+)"/g,
        ),
      ].map((m) => Number(m[1]));
    const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
    expect(sum(opacities(0.5))).toBeLessThan(sum(opacities()));
    expect(sum(opacities(4))).toBe(sum(opacities(1)));
    expect(Math.min(...opacities(-1))).toBe(0);
  });

  test('React Native: unique ids, labels for screen readers, hidden when decorative', () => {
    const html = render(
      createElement(
        'div',
        null,
        createElement(NativeIcons.Search, { size: 28, accessibilityLabel: 'Search' }),
        createElement(NativeIcons.Search, { size: 28 }),
      ),
    );
    const ids = [...html.matchAll(/<rn-filter id="([^"]+)"/g)].map((m) => m[1]);
    expect(ids.length).toBe(2);
    expect(ids[0]).not.toBe(ids[1]);
    expect(html).toContain('accessibilityLabel="Search"');
    expect(html).toContain('importantForAccessibility="no-hide-descendants"');

    const flat = render(createElement(NativeIcons.Search, { blur: false }));
    expect(flat).not.toContain('rn-filter');
  });

  test('Expo web keeps style, testID and press handlers', () => {
    const Icon = createNativeOnWeb(searchSpec);
    const html = render(
      createElement(Icon, {
        testID: 'search-icon',
        style: [{ marginTop: 4 }, [{ opacity: 0.5 }]],
        pointerEvents: 'none',
        onPress: () => {},
      }),
    );
    expect(html).toContain('data-testid="search-icon"');
    expect(html).toMatch(/style="[^"]*margin-top:4px/);
    expect(html).toMatch(/style="[^"]*opacity:0.5/);
    expect(html).toMatch(/style="[^"]*pointer-events:none/);
  });

  test('every icon renders on both runtimes', () => {
    for (const item of manifest.icons) {
      const WebIcon = (WebIcons as Record<string, unknown>)[
        item.componentName
      ] as GlassIconWebComponent;
      const NativeIcon = (NativeIcons as Record<string, unknown>)[
        item.componentName
      ] as GlassIconComponent;
      expect(render(createElement(WebIcon, { size: 24 }))).toContain('viewBox="0 0 24 24"');
      expect(render(createElement(NativeIcon, { size: 24 }))).toContain('<rn-svg');
    }
  });
});
