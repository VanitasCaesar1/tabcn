import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'piano',
  name: 'Piano',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-piano-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-piano-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.00 5.20 L 18.00 5.20 A 2.20 2.20 0 0 1 20.20 7.40 L 20.20 16.60 A 2.20 2.20 0 0 1 18.00 18.80 L 6.00 18.80 A 2.20 2.20 0 0 1 3.80 16.60 L 3.80 7.40 A 2.20 2.20 0 0 1 6.00 5.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-piano-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.00 5.20 L 18.00 5.20 A 2.20 2.20 0 0 1 20.20 7.40 L 20.20 16.60 A 2.20 2.20 0 0 1 18.00 18.80 L 6.00 18.80 A 2.20 2.20 0 0 1 3.80 16.60 L 3.80 7.40 A 2.20 2.20 0 0 1 6.00 5.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-piano-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-piano-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-piano-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 13.63,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-piano-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-piano-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.60 3.60 L 18.40 3.60 A 3.40 3.40 0 0 1 21.80 7.00 L 21.80 17.00 A 3.40 3.40 0 0 1 18.40 20.40 L 5.60 20.40 A 3.40 3.40 0 0 1 2.20 17.00 L 2.20 7.00 A 3.40 3.40 0 0 1 5.60 3.60 Z',
          fill: 'url(#gicon-piano-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-piano-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-piano-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.60 3.60 L 18.40 3.60 A 3.40 3.40 0 0 1 21.80 7.00 L 21.80 17.00 A 3.40 3.40 0 0 1 18.40 20.40 L 5.60 20.40 A 3.40 3.40 0 0 1 2.20 17.00 L 2.20 7.00 A 3.40 3.40 0 0 1 5.60 3.60 Z',
              fill: 'url(#gicon-piano-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.00 5.20 L 18.00 5.20 A 2.20 2.20 0 0 1 20.20 7.40 L 20.20 16.60 A 2.20 2.20 0 0 1 18.00 18.80 L 6.00 18.80 A 2.20 2.20 0 0 1 3.80 16.60 L 3.80 7.40 A 2.20 2.20 0 0 1 6.00 5.20 Z',
      fill: 'url(#gicon-piano-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.00 5.20 L 18.00 5.20 A 2.20 2.20 0 0 1 20.20 7.40 L 20.20 16.60 A 2.20 2.20 0 0 1 18.00 18.80 L 6.00 18.80 A 2.20 2.20 0 0 1 3.80 16.60 L 3.80 7.40 A 2.20 2.20 0 0 1 6.00 5.20 Z M 6.00 5.95 A 1.45 1.45 0 0 0 4.55 7.40 L 4.55 16.60 A 1.45 1.45 0 0 0 6.00 18.05 L 18.00 18.05 A 1.45 1.45 0 0 0 19.45 16.60 L 19.45 7.40 A 1.45 1.45 0 0 0 18.00 5.95 Z',
      fill: 'url(#gicon-piano-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.30 5.20 L 7.90 5.20 A 0.90 0.90 0 0 1 8.80 6.10 L 8.80 12.30 A 0.90 0.90 0 0 1 7.90 13.20 L 7.30 13.20 A 0.90 0.90 0 0 1 6.40 12.30 L 6.40 6.10 A 0.90 0.90 0 0 1 7.30 5.20 Z M 11.70 5.20 L 12.30 5.20 A 0.90 0.90 0 0 1 13.20 6.10 L 13.20 12.30 A 0.90 0.90 0 0 1 12.30 13.20 L 11.70 13.20 A 0.90 0.90 0 0 1 10.80 12.30 L 10.80 6.10 A 0.90 0.90 0 0 1 11.70 5.20 Z M 16.10 5.20 L 16.70 5.20 A 0.90 0.90 0 0 1 17.60 6.10 L 17.60 12.30 A 0.90 0.90 0 0 1 16.70 13.20 L 16.10 13.20 A 0.90 0.90 0 0 1 15.20 12.30 L 15.20 6.10 A 0.90 0.90 0 0 1 16.10 5.20 Z M 7.60 13.40 L 7.60 13.40 A 0.50 0.50 0 0 1 8.10 13.90 L 8.10 18.30 A 0.50 0.50 0 0 1 7.60 18.80 L 7.60 18.80 A 0.50 0.50 0 0 1 7.10 18.30 L 7.10 13.90 A 0.50 0.50 0 0 1 7.60 13.40 Z M 12.00 13.40 L 12.00 13.40 A 0.50 0.50 0 0 1 12.50 13.90 L 12.50 18.30 A 0.50 0.50 0 0 1 12.00 18.80 L 12.00 18.80 A 0.50 0.50 0 0 1 11.50 18.30 L 11.50 13.90 A 0.50 0.50 0 0 1 12.00 13.40 Z M 16.40 13.40 L 16.40 13.40 A 0.50 0.50 0 0 1 16.90 13.90 L 16.90 18.30 A 0.50 0.50 0 0 1 16.40 18.80 L 16.40 18.80 A 0.50 0.50 0 0 1 15.90 18.30 L 15.90 13.90 A 0.50 0.50 0 0 1 16.40 13.40 Z',
      fill: 'url(#gicon-piano-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
