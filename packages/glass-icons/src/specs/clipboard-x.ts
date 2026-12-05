import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'clipboard-x',
  name: 'Clipboard x',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-clipboard-x-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-clipboard-x-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.20 4.60 L 16.80 4.60 A 2.80 2.80 0 0 1 19.60 7.40 L 19.60 18.80 A 2.80 2.80 0 0 1 16.80 21.60 L 7.20 21.60 A 2.80 2.80 0 0 1 4.40 18.80 L 4.40 7.40 A 2.80 2.80 0 0 1 7.20 4.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-clipboard-x-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.20 4.60 L 16.80 4.60 A 2.80 2.80 0 0 1 19.60 7.40 L 19.60 18.80 A 2.80 2.80 0 0 1 16.80 21.60 L 7.20 21.60 A 2.80 2.80 0 0 1 4.40 18.80 L 4.40 7.40 A 2.80 2.80 0 0 1 7.20 4.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-x-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.8,
      x2: 0,
      y2: 22.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-x-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-x-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 15.14,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-x-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clipboard-x-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.3,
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
      mask: 'url(#gicon-clipboard-x-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.20 3.20 L 16.80 3.20 A 3.20 3.20 0 0 1 20.00 6.40 L 20.00 19.00 A 3.20 3.20 0 0 1 16.80 22.20 L 7.20 22.20 A 3.20 3.20 0 0 1 4.00 19.00 L 4.00 6.40 A 3.20 3.20 0 0 1 7.20 3.20 Z M 9.60 1.80 L 14.40 1.80 A 1.40 1.40 0 0 1 15.80 3.20 L 15.80 3.60 A 1.40 1.40 0 0 1 14.40 5.00 L 9.60 5.00 A 1.40 1.40 0 0 1 8.20 3.60 L 8.20 3.20 A 1.40 1.40 0 0 1 9.60 1.80 Z',
          fill: 'url(#gicon-clipboard-x-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-clipboard-x-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-clipboard-x-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.20 3.20 L 16.80 3.20 A 3.20 3.20 0 0 1 20.00 6.40 L 20.00 19.00 A 3.20 3.20 0 0 1 16.80 22.20 L 7.20 22.20 A 3.20 3.20 0 0 1 4.00 19.00 L 4.00 6.40 A 3.20 3.20 0 0 1 7.20 3.20 Z M 9.60 1.80 L 14.40 1.80 A 1.40 1.40 0 0 1 15.80 3.20 L 15.80 3.60 A 1.40 1.40 0 0 1 14.40 5.00 L 9.60 5.00 A 1.40 1.40 0 0 1 8.20 3.60 L 8.20 3.20 A 1.40 1.40 0 0 1 9.60 1.80 Z',
              fill: 'url(#gicon-clipboard-x-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.20 4.60 L 16.80 4.60 A 2.80 2.80 0 0 1 19.60 7.40 L 19.60 18.80 A 2.80 2.80 0 0 1 16.80 21.60 L 7.20 21.60 A 2.80 2.80 0 0 1 4.40 18.80 L 4.40 7.40 A 2.80 2.80 0 0 1 7.20 4.60 Z',
      fill: 'url(#gicon-clipboard-x-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.20 4.60 L 16.80 4.60 A 2.80 2.80 0 0 1 19.60 7.40 L 19.60 18.80 A 2.80 2.80 0 0 1 16.80 21.60 L 7.20 21.60 A 2.80 2.80 0 0 1 4.40 18.80 L 4.40 7.40 A 2.80 2.80 0 0 1 7.20 4.60 Z M 7.20 5.35 A 2.05 2.05 0 0 0 5.15 7.40 L 5.15 18.80 A 2.05 2.05 0 0 0 7.20 20.85 L 16.80 20.85 A 2.05 2.05 0 0 0 18.85 18.80 L 18.85 7.40 A 2.05 2.05 0 0 0 16.80 5.35 Z',
      fill: 'url(#gicon-clipboard-x-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.90 2.60 L 14.10 2.60 A 1.50 1.50 0 0 1 15.60 4.10 L 15.60 4.50 A 1.50 1.50 0 0 1 14.10 6.00 L 9.90 6.00 A 1.50 1.50 0 0 1 8.40 4.50 L 8.40 4.10 A 1.50 1.50 0 0 1 9.90 2.60 Z',
      fill: 'url(#gicon-clipboard-x-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.82 11.95 Q 12.00 12.13 12.18 11.95 L 12.92 11.21 Q 13.56 10.57 14.13 11.14 L 14.26 11.27 Q 14.83 11.84 14.19 12.48 L 13.45 13.22 Q 13.27 13.40 13.45 13.58 L 14.19 14.32 Q 14.83 14.96 14.26 15.53 L 14.13 15.66 Q 13.56 16.23 12.92 15.59 L 12.18 14.85 Q 12.00 14.67 11.82 14.85 L 11.08 15.59 Q 10.44 16.23 9.87 15.66 L 9.74 15.53 Q 9.17 14.96 9.81 14.32 L 10.55 13.58 Q 10.73 13.40 10.55 13.22 L 9.81 12.48 Q 9.17 11.84 9.74 11.27 L 9.87 11.14 Q 10.44 10.57 11.08 11.21 Z',
      fill: 'url(#gicon-clipboard-x-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
