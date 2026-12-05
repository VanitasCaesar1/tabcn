import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'search',
  name: 'Search',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'custom-search-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'custom-search-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.35 10.00 A 6.65 6.65 0 1 1 16.65 10.00 A 6.65 6.65 0 1 1 3.35 10.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'custom-search-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.35 10.00 A 6.65 6.65 0 1 1 16.65 10.00 A 6.65 6.65 0 1 1 3.35 10.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-search-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.35,
      x2: 0,
      y2: 21.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-search-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.1,
      x2: 0,
      y2: 17.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-search-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.35,
      x2: 0,
      y2: 16.65,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-search-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.35,
      x2: 0,
      y2: 11.6,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#custom-search-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.80 15.00 L 19.25 21.45 A 1.55 1.55 0 0 0 21.45 19.25 L 15.00 12.80 A 1.55 1.55 0 0 0 12.80 15.00 Z',
          fill: 'url(#custom-search-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#custom-search-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.10 10.00 A 7.90 7.90 0 1 1 17.90 10.00 A 7.90 7.90 0 1 1 2.10 10.00 Z M 4.65 10.00 A 5.35 5.35 0 1 0 15.35 10.00 A 5.35 5.35 0 1 0 4.65 10.00 Z',
          fill: 'url(#custom-search-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#custom-search-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#custom-search-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.80 15.00 L 19.25 21.45 A 1.55 1.55 0 0 0 21.45 19.25 L 15.00 12.80 A 1.55 1.55 0 0 0 12.80 15.00 Z',
              fill: 'url(#custom-search-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 2.10 10.00 A 7.90 7.90 0 1 1 17.90 10.00 A 7.90 7.90 0 1 1 2.10 10.00 Z M 4.65 10.00 A 5.35 5.35 0 1 0 15.35 10.00 A 5.35 5.35 0 1 0 4.65 10.00 Z',
              fill: 'url(#custom-search-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.35 10.00 A 6.65 6.65 0 1 1 16.65 10.00 A 6.65 6.65 0 1 1 3.35 10.00 Z',
      fill: 'url(#custom-search-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.35 10.00 A 6.65 6.65 0 1 1 16.65 10.00 A 6.65 6.65 0 1 1 3.35 10.00 Z M 4.10 10.00 A 5.90 5.90 0 1 0 15.90 10.00 A 5.90 5.90 0 1 0 4.10 10.00 Z',
      fill: 'url(#custom-search-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
