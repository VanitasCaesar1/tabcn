import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'utensils',
  name: 'Utensils',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-utensils-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-utensils-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 13.77 4.40 Q 13.80 3.00 15.03 3.67 L 16.49 4.46 Q 18.60 5.60 18.60 8.00 L 18.60 19.10 Q 18.60 20.60 17.10 20.60 L 16.30 20.60 Q 14.80 20.60 14.80 19.10 L 14.80 14.60 Q 14.80 13.80 14.42 13.10 L 14.14 12.59 Q 13.60 11.60 13.63 10.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-utensils-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 13.77 4.40 Q 13.80 3.00 15.03 3.67 L 16.49 4.46 Q 18.60 5.60 18.60 8.00 L 18.60 19.10 Q 18.60 20.60 17.10 20.60 L 16.30 20.60 Q 14.80 20.60 14.80 19.10 L 14.80 14.60 Q 14.80 13.80 14.42 13.10 L 14.14 12.59 Q 13.60 11.60 13.63 10.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-utensils-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-utensils-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-utensils-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 13.91,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-utensils-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.70 11.40 L 6.70 11.40 A 1.30 1.30 0 0 1 8.00 12.70 L 8.00 20.10 A 1.30 1.30 0 0 1 6.70 21.40 L 6.70 21.40 A 1.30 1.30 0 0 1 5.40 20.10 L 5.40 12.70 A 1.30 1.30 0 0 1 6.70 11.40 Z M 4.25 2.60 L 4.25 2.60 A 0.85 0.85 0 0 1 5.10 3.45 L 5.10 7.95 A 0.85 0.85 0 0 1 4.25 8.80 L 4.25 8.80 A 0.85 0.85 0 0 1 3.40 7.95 L 3.40 3.45 A 0.85 0.85 0 0 1 4.25 2.60 Z M 6.70 2.60 L 6.70 2.60 A 0.85 0.85 0 0 1 7.55 3.45 L 7.55 7.95 A 0.85 0.85 0 0 1 6.70 8.80 L 6.70 8.80 A 0.85 0.85 0 0 1 5.85 7.95 L 5.85 3.45 A 0.85 0.85 0 0 1 6.70 2.60 Z M 9.15 2.60 L 9.15 2.60 A 0.85 0.85 0 0 1 10.00 3.45 L 10.00 7.95 A 0.85 0.85 0 0 1 9.15 8.80 L 9.15 8.80 A 0.85 0.85 0 0 1 8.30 7.95 L 8.30 3.45 A 0.85 0.85 0 0 1 9.15 2.60 Z M 5.60 7.60 L 7.80 7.60 A 2.20 2.20 0 0 1 10.00 9.80 L 10.00 9.80 A 2.20 2.20 0 0 1 7.80 12.00 L 5.60 12.00 A 2.20 2.20 0 0 1 3.40 9.80 L 3.40 9.80 A 2.20 2.20 0 0 1 5.60 7.60 Z M 14.32 5.05 Q 14.35 3.65 15.58 4.32 L 17.04 5.11 Q 19.15 6.25 19.15 8.65 L 19.15 19.75 Q 19.15 21.25 17.65 21.25 L 16.85 21.25 Q 15.35 21.25 15.35 19.75 L 15.35 15.25 Q 15.35 14.45 14.97 13.75 L 14.69 13.24 Q 14.15 12.25 14.18 10.85 Z',
          fill: 'url(#gicon-utensils-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-utensils-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-utensils-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.70 11.40 L 6.70 11.40 A 1.30 1.30 0 0 1 8.00 12.70 L 8.00 20.10 A 1.30 1.30 0 0 1 6.70 21.40 L 6.70 21.40 A 1.30 1.30 0 0 1 5.40 20.10 L 5.40 12.70 A 1.30 1.30 0 0 1 6.70 11.40 Z M 4.25 2.60 L 4.25 2.60 A 0.85 0.85 0 0 1 5.10 3.45 L 5.10 7.95 A 0.85 0.85 0 0 1 4.25 8.80 L 4.25 8.80 A 0.85 0.85 0 0 1 3.40 7.95 L 3.40 3.45 A 0.85 0.85 0 0 1 4.25 2.60 Z M 6.70 2.60 L 6.70 2.60 A 0.85 0.85 0 0 1 7.55 3.45 L 7.55 7.95 A 0.85 0.85 0 0 1 6.70 8.80 L 6.70 8.80 A 0.85 0.85 0 0 1 5.85 7.95 L 5.85 3.45 A 0.85 0.85 0 0 1 6.70 2.60 Z M 9.15 2.60 L 9.15 2.60 A 0.85 0.85 0 0 1 10.00 3.45 L 10.00 7.95 A 0.85 0.85 0 0 1 9.15 8.80 L 9.15 8.80 A 0.85 0.85 0 0 1 8.30 7.95 L 8.30 3.45 A 0.85 0.85 0 0 1 9.15 2.60 Z M 5.60 7.60 L 7.80 7.60 A 2.20 2.20 0 0 1 10.00 9.80 L 10.00 9.80 A 2.20 2.20 0 0 1 7.80 12.00 L 5.60 12.00 A 2.20 2.20 0 0 1 3.40 9.80 L 3.40 9.80 A 2.20 2.20 0 0 1 5.60 7.60 Z M 14.32 5.05 Q 14.35 3.65 15.58 4.32 L 17.04 5.11 Q 19.15 6.25 19.15 8.65 L 19.15 19.75 Q 19.15 21.25 17.65 21.25 L 16.85 21.25 Q 15.35 21.25 15.35 19.75 L 15.35 15.25 Q 15.35 14.45 14.97 13.75 L 14.69 13.24 Q 14.15 12.25 14.18 10.85 Z',
              fill: 'url(#gicon-utensils-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 13.77 4.40 Q 13.80 3.00 15.03 3.67 L 16.49 4.46 Q 18.60 5.60 18.60 8.00 L 18.60 19.10 Q 18.60 20.60 17.10 20.60 L 16.30 20.60 Q 14.80 20.60 14.80 19.10 L 14.80 14.60 Q 14.80 13.80 14.42 13.10 L 14.14 12.59 Q 13.60 11.60 13.63 10.20 Z',
      fill: 'url(#gicon-utensils-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.77 4.40 Q 13.80 3.00 15.03 3.67 L 16.49 4.46 Q 18.60 5.60 18.60 8.00 L 18.60 19.10 Q 18.60 20.60 17.10 20.60 L 16.30 20.60 Q 14.80 20.60 14.80 19.10 L 14.80 14.60 Q 14.80 13.80 14.42 13.10 L 14.14 12.59 Q 13.60 11.60 13.63 10.20 Z M 14.37 10.54 Q 14.35 11.42 14.77 12.19 L 15.38 13.30 Q 15.55 13.61 15.55 13.96 L 15.55 18.88 Q 15.55 19.85 16.53 19.85 L 16.88 19.85 Q 17.85 19.85 17.85 18.88 L 17.85 7.92 Q 17.85 6.05 16.35 5.24 L 15.29 4.66 Q 14.52 4.24 14.50 5.12 Z',
      fill: 'url(#gicon-utensils-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
