import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'lock-keyhole-open',
  name: 'Lock keyhole open',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-lock-keyhole-open-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-lock-keyhole-open-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.30 9.80 L 16.70 9.80 A 3.30 3.30 0 0 1 20.00 13.10 L 20.00 18.10 A 3.30 3.30 0 0 1 16.70 21.40 L 7.30 21.40 A 3.30 3.30 0 0 1 4.00 18.10 L 4.00 13.10 A 3.30 3.30 0 0 1 7.30 9.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-lock-keyhole-open-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.30 9.80 L 16.70 9.80 A 3.30 3.30 0 0 1 20.00 13.10 L 20.00 18.10 A 3.30 3.30 0 0 1 16.70 21.40 L 7.30 21.40 A 3.30 3.30 0 0 1 4.00 18.10 L 4.00 13.10 A 3.30 3.30 0 0 1 7.30 9.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lock-keyhole-open-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 11.95,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lock-keyhole-open-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.55,
      x2: 0,
      y2: 22.15,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lock-keyhole-open-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lock-keyhole-open-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 16.99,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-lock-keyhole-open-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.9,
      x2: 0,
      y2: 18.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-lock-keyhole-open-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.05 10.60 L 6.05 6.26 L 6.46 4.35 L 7.69 2.62 L 9.49 1.48 L 11.60 1.03 L 13.74 1.34 L 15.62 2.37 L 16.79 3.78 A 1.35 1.35 0 0 1 14.72 5.51 L 13.87 4.49 L 12.87 3.94 L 11.69 3.77 L 10.53 4.02 L 9.58 4.62 L 8.98 5.46 L 8.75 6.54 L 8.75 10.60 A 1.35 1.35 0 0 1 6.05 10.60 Z',
          fill: 'url(#gicon-lock-keyhole-open-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-lock-keyhole-open-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.95 10.55 L 17.35 10.55 A 3.30 3.30 0 0 1 20.65 13.85 L 20.65 18.85 A 3.30 3.30 0 0 1 17.35 22.15 L 7.95 22.15 A 3.30 3.30 0 0 1 4.65 18.85 L 4.65 13.85 A 3.30 3.30 0 0 1 7.95 10.55 Z',
          fill: 'url(#gicon-lock-keyhole-open-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-lock-keyhole-open-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-lock-keyhole-open-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.05 10.60 L 6.05 6.26 L 6.46 4.35 L 7.69 2.62 L 9.49 1.48 L 11.60 1.03 L 13.74 1.34 L 15.62 2.37 L 16.79 3.78 A 1.35 1.35 0 0 1 14.72 5.51 L 13.87 4.49 L 12.87 3.94 L 11.69 3.77 L 10.53 4.02 L 9.58 4.62 L 8.98 5.46 L 8.75 6.54 L 8.75 10.60 A 1.35 1.35 0 0 1 6.05 10.60 Z',
              fill: 'url(#gicon-lock-keyhole-open-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 7.95 10.55 L 17.35 10.55 A 3.30 3.30 0 0 1 20.65 13.85 L 20.65 18.85 A 3.30 3.30 0 0 1 17.35 22.15 L 7.95 22.15 A 3.30 3.30 0 0 1 4.65 18.85 L 4.65 13.85 A 3.30 3.30 0 0 1 7.95 10.55 Z',
              fill: 'url(#gicon-lock-keyhole-open-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.30 9.80 L 16.70 9.80 A 3.30 3.30 0 0 1 20.00 13.10 L 20.00 18.10 A 3.30 3.30 0 0 1 16.70 21.40 L 7.30 21.40 A 3.30 3.30 0 0 1 4.00 18.10 L 4.00 13.10 A 3.30 3.30 0 0 1 7.30 9.80 Z',
      fill: 'url(#gicon-lock-keyhole-open-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.30 9.80 L 16.70 9.80 A 3.30 3.30 0 0 1 20.00 13.10 L 20.00 18.10 A 3.30 3.30 0 0 1 16.70 21.40 L 7.30 21.40 A 3.30 3.30 0 0 1 4.00 18.10 L 4.00 13.10 A 3.30 3.30 0 0 1 7.30 9.80 Z M 7.30 10.55 A 2.55 2.55 0 0 0 4.75 13.10 L 4.75 18.10 A 2.55 2.55 0 0 0 7.30 20.65 L 16.70 20.65 A 2.55 2.55 0 0 0 19.25 18.10 L 19.25 13.10 A 2.55 2.55 0 0 0 16.70 10.55 Z',
      fill: 'url(#gicon-lock-keyhole-open-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.60 14.30 A 1.40 1.40 0 1 1 13.40 14.30 A 1.40 1.40 0 1 1 10.60 14.30 Z M 12.00 14.80 L 12.00 14.80 A 0.85 0.85 0 0 1 12.85 15.65 L 12.85 17.25 A 0.85 0.85 0 0 1 12.00 18.10 L 12.00 18.10 A 0.85 0.85 0 0 1 11.15 17.25 L 11.15 15.65 A 0.85 0.85 0 0 1 12.00 14.80 Z',
      fill: 'url(#gicon-lock-keyhole-open-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
