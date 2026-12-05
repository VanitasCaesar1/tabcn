import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'square-percent',
  name: 'Square percent',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-square-percent-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-square-percent-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.30 4.00 L 16.70 4.00 A 3.30 3.30 0 0 1 20.00 7.30 L 20.00 16.70 A 3.30 3.30 0 0 1 16.70 20.00 L 7.30 20.00 A 3.30 3.30 0 0 1 4.00 16.70 L 4.00 7.30 A 3.30 3.30 0 0 1 7.30 4.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-square-percent-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.30 4.00 L 16.70 4.00 A 3.30 3.30 0 0 1 20.00 7.30 L 20.00 16.70 A 3.30 3.30 0 0 1 16.70 20.00 L 7.30 20.00 A 3.30 3.30 0 0 1 4.00 16.70 L 4.00 7.30 A 3.30 3.30 0 0 1 7.30 4.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-percent-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-percent-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-percent-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 13.92,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-percent-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.5,
      x2: 0,
      y2: 16.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-square-percent-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.80 2.40 L 17.20 2.40 A 4.40 4.40 0 0 1 21.60 6.80 L 21.60 17.20 A 4.40 4.40 0 0 1 17.20 21.60 L 6.80 21.60 A 4.40 4.40 0 0 1 2.40 17.20 L 2.40 6.80 A 4.40 4.40 0 0 1 6.80 2.40 Z',
          fill: 'url(#gicon-square-percent-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-square-percent-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-square-percent-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.80 2.40 L 17.20 2.40 A 4.40 4.40 0 0 1 21.60 6.80 L 21.60 17.20 A 4.40 4.40 0 0 1 17.20 21.60 L 6.80 21.60 A 4.40 4.40 0 0 1 2.40 17.20 L 2.40 6.80 A 4.40 4.40 0 0 1 6.80 2.40 Z',
              fill: 'url(#gicon-square-percent-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.30 4.00 L 16.70 4.00 A 3.30 3.30 0 0 1 20.00 7.30 L 20.00 16.70 A 3.30 3.30 0 0 1 16.70 20.00 L 7.30 20.00 A 3.30 3.30 0 0 1 4.00 16.70 L 4.00 7.30 A 3.30 3.30 0 0 1 7.30 4.00 Z',
      fill: 'url(#gicon-square-percent-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.30 4.00 L 16.70 4.00 A 3.30 3.30 0 0 1 20.00 7.30 L 20.00 16.70 A 3.30 3.30 0 0 1 16.70 20.00 L 7.30 20.00 A 3.30 3.30 0 0 1 4.00 16.70 L 4.00 7.30 A 3.30 3.30 0 0 1 7.30 4.00 Z M 7.30 4.75 A 2.55 2.55 0 0 0 4.75 7.30 L 4.75 16.70 A 2.55 2.55 0 0 0 7.30 19.25 L 16.70 19.25 A 2.55 2.55 0 0 0 19.25 16.70 L 19.25 7.30 A 2.55 2.55 0 0 0 16.70 4.75 Z',
      fill: 'url(#gicon-square-percent-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.43 8.27 L 8.43 14.67 A 0.78 0.78 0 0 0 9.57 15.73 L 15.57 9.33 A 0.78 0.78 0 0 0 14.43 8.27 Z M 7.50 9.40 A 1.90 1.90 0 1 1 11.30 9.40 A 1.90 1.90 0 1 1 7.50 9.40 Z M 8.65 9.40 A 0.75 0.75 0 1 0 10.15 9.40 A 0.75 0.75 0 1 0 8.65 9.40 Z M 12.70 14.60 A 1.90 1.90 0 1 1 16.50 14.60 A 1.90 1.90 0 1 1 12.70 14.60 Z M 13.85 14.60 A 0.75 0.75 0 1 0 15.35 14.60 A 0.75 0.75 0 1 0 13.85 14.60 Z',
      fill: 'url(#gicon-square-percent-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
