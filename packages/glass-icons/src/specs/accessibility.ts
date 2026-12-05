import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'accessibility',
  name: 'Accessibility',
  category: 'Health',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-accessibility-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-accessibility-glass-out',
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
      id: 'gicon-accessibility-glass-in',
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
      id: 'gicon-accessibility-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.3,
      x2: 0,
      y2: 21.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-accessibility-glass-g0',
      role: 'glass',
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
      id: 'gicon-accessibility-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 13.97,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-accessibility-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-accessibility-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.30 12.00 A 9.70 9.70 0 1 1 21.70 12.00 A 9.70 9.70 0 1 1 2.30 12.00 Z',
          fill: 'url(#gicon-accessibility-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-accessibility-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-accessibility-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.30 12.00 A 9.70 9.70 0 1 1 21.70 12.00 A 9.70 9.70 0 1 1 2.30 12.00 Z',
              fill: 'url(#gicon-accessibility-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.80 12.00 A 8.20 8.20 0 1 1 20.20 12.00 A 8.20 8.20 0 1 1 3.80 12.00 Z',
      fill: 'url(#gicon-accessibility-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.80 12.00 A 8.20 8.20 0 1 1 20.20 12.00 A 8.20 8.20 0 1 1 3.80 12.00 Z M 4.55 12.00 A 7.45 7.45 0 1 0 19.45 12.00 A 7.45 7.45 0 1 0 4.55 12.00 Z',
      fill: 'url(#gicon-accessibility-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.50 7.50 A 1.50 1.50 0 1 1 13.50 7.50 A 1.50 1.50 0 1 1 10.50 7.50 Z M 7.40 11.30 L 16.60 11.30 A 0.90 0.90 0 0 0 16.60 9.50 L 7.40 9.50 A 0.90 0.90 0 0 0 7.40 11.30 Z M 8.62 16.66 L 12.00 11.72 L 15.38 16.66 A 0.95 0.95 0 0 1 13.82 17.74 L 12.00 15.08 L 10.18 17.74 A 0.95 0.95 0 0 1 8.62 16.66 Z M 11.90 9.80 L 12.10 9.80 A 0.90 0.90 0 0 1 13.00 10.70 L 13.00 13.10 A 0.90 0.90 0 0 1 12.10 14.00 L 11.90 14.00 A 0.90 0.90 0 0 1 11.00 13.10 L 11.00 10.70 A 0.90 0.90 0 0 1 11.90 9.80 Z',
      fill: 'url(#gicon-accessibility-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
