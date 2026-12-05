import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'compass',
  name: 'Compass',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'custom-compass-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'custom-compass-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.80 12.00 A 8.20 8.20 0 1 1 20.20 12.00 A 8.20 8.20 0 1 1 3.80 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'custom-compass-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.80 12.00 A 8.20 8.20 0 1 1 20.20 12.00 A 8.20 8.20 0 1 1 3.80 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-compass-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.5,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-compass-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-compass-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 13.97,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'custom-compass-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-compass-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.95,
      x2: 0,
      y2: 13.05,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#custom-compass-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.50 12.00 A 9.50 9.50 0 1 1 21.50 12.00 A 9.50 9.50 0 1 1 2.50 12.00 Z',
          fill: 'url(#custom-compass-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#custom-compass-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#custom-compass-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.50 12.00 A 9.50 9.50 0 1 1 21.50 12.00 A 9.50 9.50 0 1 1 2.50 12.00 Z',
              fill: 'url(#custom-compass-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.80 12.00 A 8.20 8.20 0 1 1 20.20 12.00 A 8.20 8.20 0 1 1 3.80 12.00 Z',
      fill: 'url(#custom-compass-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.80 12.00 A 8.20 8.20 0 1 1 20.20 12.00 A 8.20 8.20 0 1 1 3.80 12.00 Z M 4.55 12.00 A 7.45 7.45 0 1 0 19.45 12.00 A 7.45 7.45 0 1 0 4.55 12.00 Z',
      fill: 'url(#custom-compass-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 15.33 8.33 Q 16.00 8.00 15.67 8.67 L 13.68 12.68 Q 13.35 13.35 12.68 13.68 L 8.67 15.67 Q 8.00 16.00 8.33 15.33 L 10.32 11.32 Q 10.65 10.65 11.32 10.32 Z',
      fill: 'url(#custom-compass-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.95 12.00 A 1.05 1.05 0 1 1 13.05 12.00 A 1.05 1.05 0 1 1 10.95 12.00 Z',
      fill: 'url(#custom-compass-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
