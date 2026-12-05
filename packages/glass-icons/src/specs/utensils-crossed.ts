import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'utensils-crossed',
  name: 'Utensils crossed',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-utensils-crossed-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-utensils-crossed-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.81 19.35 Q 4.00 18.60 4.78 17.82 L 15.83 6.77 Q 16.40 6.20 16.97 5.63 L 18.82 3.78 Q 19.60 3.00 19.45 4.09 L 18.96 7.61 Q 18.80 8.80 17.95 9.65 L 7.45 20.15 Q 6.60 21.00 5.72 20.19 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-utensils-crossed-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.81 19.35 Q 4.00 18.60 4.78 17.82 L 15.83 6.77 Q 16.40 6.20 16.97 5.63 L 18.82 3.78 Q 19.60 3.00 19.45 4.09 L 18.96 7.61 Q 18.80 8.80 17.95 9.65 L 7.45 20.15 Q 6.60 21.00 5.72 20.19 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-utensils-crossed-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-utensils-crossed-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-utensils-crossed-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.16,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-utensils-crossed-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.05 3.35 L 20.45 18.75 A 1.20 1.20 0 0 1 18.75 20.45 L 3.35 5.05 A 1.20 1.20 0 0 1 5.05 3.35 Z M 3.85 7.85 Q 3.00 7.00 3.85 6.15 L 6.15 3.85 Q 7.00 3.00 7.85 3.85 L 9.35 5.35 Q 10.20 6.20 9.35 7.05 L 7.05 9.35 Q 6.20 10.20 5.35 9.35 Z M 5.21 19.95 Q 4.40 19.20 5.18 18.42 L 16.43 7.17 Q 17.00 6.60 17.57 6.03 L 19.42 4.18 Q 20.20 3.40 20.05 4.49 L 19.56 8.01 Q 19.40 9.20 18.55 10.05 L 7.85 20.75 Q 7.00 21.60 6.12 20.79 Z',
          fill: 'url(#gicon-utensils-crossed-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-utensils-crossed-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-utensils-crossed-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.05 3.35 L 20.45 18.75 A 1.20 1.20 0 0 1 18.75 20.45 L 3.35 5.05 A 1.20 1.20 0 0 1 5.05 3.35 Z M 3.85 7.85 Q 3.00 7.00 3.85 6.15 L 6.15 3.85 Q 7.00 3.00 7.85 3.85 L 9.35 5.35 Q 10.20 6.20 9.35 7.05 L 7.05 9.35 Q 6.20 10.20 5.35 9.35 Z M 5.21 19.95 Q 4.40 19.20 5.18 18.42 L 16.43 7.17 Q 17.00 6.60 17.57 6.03 L 19.42 4.18 Q 20.20 3.40 20.05 4.49 L 19.56 8.01 Q 19.40 9.20 18.55 10.05 L 7.85 20.75 Q 7.00 21.60 6.12 20.79 Z',
              fill: 'url(#gicon-utensils-crossed-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.81 19.35 Q 4.00 18.60 4.78 17.82 L 15.83 6.77 Q 16.40 6.20 16.97 5.63 L 18.82 3.78 Q 19.60 3.00 19.45 4.09 L 18.96 7.61 Q 18.80 8.80 17.95 9.65 L 7.45 20.15 Q 6.60 21.00 5.72 20.19 Z',
      fill: 'url(#gicon-utensils-crossed-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.81 19.35 Q 4.00 18.60 4.78 17.82 L 15.83 6.77 Q 16.40 6.20 16.97 5.63 L 18.82 3.78 Q 19.60 3.00 19.45 4.09 L 18.96 7.61 Q 18.80 8.80 17.95 9.65 L 7.45 20.15 Q 6.60 21.00 5.72 20.19 Z M 6.08 19.50 Q 6.58 19.96 7.06 19.48 L 17.61 8.93 Q 18.09 8.45 18.18 7.78 L 18.47 5.68 Q 18.55 5.11 18.15 5.52 L 17.18 6.48 Q 16.93 6.73 16.68 6.98 L 5.49 18.17 Q 5.08 18.58 5.50 18.97 Z',
      fill: 'url(#gicon-utensils-crossed-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
