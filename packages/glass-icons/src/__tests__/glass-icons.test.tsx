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
import { tintStop } from '../shared';
import { spec as searchSpec } from '../specs/search';
import type { GlassIconComponent, GlassIconWebComponent, IconSpec } from '../types';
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

  test('every gradient has a role and every spec has at least one base, glass and rim', () => {
    const validRoles = new Set(['base', 'glass', 'rim', 'mark', 'markLight', 'markEdge']);
    for (const item of manifest.icons) {
      const { spec } = require(`../specs/${item.id}`) as { spec: IconSpec };
      const roles = new Set<string>();
      for (const def of spec.defs) {
        if (def.tag !== 'linearGradient') continue;
        expect(validRoles.has(def.role ?? '')).toBe(true);
        if (def.role) roles.add(def.role);
      }
      expect(roles.has('base')).toBe(true);
      expect(roles.has('glass')).toBe(true);
      expect(roles.has('rim')).toBe(true);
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

  test('tintStop maps each base grey from the tint toward white or black', () => {
    // #336699 mixed 18% toward white, and 42% toward black.
    expect(tintStop('#5b5b5e', '#336699')).toBe('#5882ab');
    expect(tintStop('#161617', '#336699')).toBe('#1e3b59');
    // Case doesn't matter, and #rgb is read as #rrggbb.
    expect(tintStop('#5B5B5E', '#369')).toBe('#5882ab');
    const tint = '#e5484d';
    const greys = ['#5b5b5e', '#161617', '#6c6c72', '#2d2d32', '#7e7e84', '#7c7c82', '#78787e'];
    for (const grey of greys) {
      expect(tintStop(grey, tint)).toMatch(/^#[0-9a-f]{6}$/);
      expect(tintStop(grey, tint)).not.toBe(grey);
    }
  });

  test('tintStop leaves the glass, rim and light stops as drawn', () => {
    for (const stop of ['#e3e3e5', '#bbbbc0', '#fff', '#fbfbfc', '#d9d9de']) {
      expect(tintStop(stop, '#336699')).toBe(stop);
    }
  });

  test('without a tint, or with one that is not hex, every stop is unchanged', () => {
    expect(tintStop('#5b5b5e')).toBe('#5b5b5e');
    expect(tintStop('#161617', '')).toBe('#161617');
    expect(tintStop('#161617', 'tomato')).toBe('#161617');
    const drawn = searchSpec.defs.flatMap((d) =>
      d.tag === 'linearGradient' ? d.stops.map((stop) => stop.stopColor) : [],
    );
    expect(render(createElement(WebIcons.Search, { tint: undefined }))).toBe(
      render(createElement(WebIcons.Search)),
    );
    const rendered = [
      ...render(createElement(WebIcons.Search)).matchAll(/stop-color="([^"]+)"/g),
    ].map((m) => m[1]);
    expect(rendered).toEqual(drawn);
  });

  test('tint re-colours the base on the web, React Native and Expo web', () => {
    const OnWeb = createNativeOnWeb(searchSpec);
    for (const html of [
      render(createElement(WebIcons.Search, { tint: '#336699' })),
      render(createElement(NativeIcons.Search, { tint: '#336699' })),
      render(createElement(OnWeb, { tint: '#336699' })),
    ]) {
      expect(html).toMatch(/#5882ab/);
      expect(html).toMatch(/#1e3b59/);
      expect(html).not.toMatch(/#5b5b5e|#161617/);
      expect(html).toMatch(/#e3e3e5/);
    }
  });
});
