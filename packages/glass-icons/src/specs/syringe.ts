import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'syringe',
  name: 'Syringe',
  category: 'Health',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-syringe-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-syringe-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.98 16.78 Q 5.20 16.00 5.98 15.22 L 12.48 8.72 Q 13.40 7.80 14.32 8.72 L 15.28 9.68 Q 16.20 10.60 15.28 11.52 L 8.78 18.02 Q 8.00 18.80 7.22 18.02 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-syringe-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.98 16.78 Q 5.20 16.00 5.98 15.22 L 12.48 8.72 Q 13.40 7.80 14.32 8.72 L 15.28 9.68 Q 16.20 10.60 15.28 11.52 L 8.78 18.02 Q 8.00 18.80 7.22 18.02 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-syringe-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-syringe-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-syringe-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 14.62,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-syringe-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10,
      x2: 0,
      y2: 15,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-syringe-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.17 21.97 L 7.17 17.97 A 0.80 0.80 0 0 0 6.03 16.83 L 2.03 20.83 A 0.80 0.80 0 0 0 3.17 21.97 Z M 18.58 6.98 L 21.38 4.18 A 1.10 1.10 0 0 0 19.82 2.62 L 17.02 5.42 A 1.10 1.10 0 0 0 18.58 6.98 Z M 17.69 3.11 L 20.89 6.31 A 1.00 1.00 0 0 0 22.31 4.89 L 19.11 1.69 A 1.00 1.00 0 0 0 17.69 3.11 Z M 12.79 6.61 L 17.39 11.21 A 1.15 1.15 0 0 0 19.01 9.59 L 14.41 4.99 A 1.15 1.15 0 0 0 12.79 6.61 Z M 6.68 17.58 Q 5.90 16.80 6.68 16.02 L 13.18 9.52 Q 14.10 8.60 15.02 9.52 L 15.98 10.48 Q 16.90 11.40 15.98 12.32 L 9.48 18.82 Q 8.70 19.60 7.92 18.82 Z',
          fill: 'url(#gicon-syringe-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-syringe-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-syringe-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.17 21.97 L 7.17 17.97 A 0.80 0.80 0 0 0 6.03 16.83 L 2.03 20.83 A 0.80 0.80 0 0 0 3.17 21.97 Z M 18.58 6.98 L 21.38 4.18 A 1.10 1.10 0 0 0 19.82 2.62 L 17.02 5.42 A 1.10 1.10 0 0 0 18.58 6.98 Z M 17.69 3.11 L 20.89 6.31 A 1.00 1.00 0 0 0 22.31 4.89 L 19.11 1.69 A 1.00 1.00 0 0 0 17.69 3.11 Z M 12.79 6.61 L 17.39 11.21 A 1.15 1.15 0 0 0 19.01 9.59 L 14.41 4.99 A 1.15 1.15 0 0 0 12.79 6.61 Z M 6.68 17.58 Q 5.90 16.80 6.68 16.02 L 13.18 9.52 Q 14.10 8.60 15.02 9.52 L 15.98 10.48 Q 16.90 11.40 15.98 12.32 L 9.48 18.82 Q 8.70 19.60 7.92 18.82 Z',
              fill: 'url(#gicon-syringe-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.98 16.78 Q 5.20 16.00 5.98 15.22 L 12.48 8.72 Q 13.40 7.80 14.32 8.72 L 15.28 9.68 Q 16.20 10.60 15.28 11.52 L 8.78 18.02 Q 8.00 18.80 7.22 18.02 Z',
      fill: 'url(#gicon-syringe-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.98 16.78 Q 5.20 16.00 5.98 15.22 L 12.48 8.72 Q 13.40 7.80 14.32 8.72 L 15.28 9.68 Q 16.20 10.60 15.28 11.52 L 8.78 18.02 Q 8.00 18.80 7.22 18.02 Z M 7.59 17.33 Q 8.00 17.74 8.41 17.33 L 14.59 11.15 Q 15.14 10.60 14.59 10.05 L 13.95 9.41 Q 13.40 8.86 12.85 9.41 L 6.67 15.59 Q 6.26 16.00 6.67 16.41 Z',
      fill: 'url(#gicon-syringe-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.14 13.06 L 10.94 14.86 A 0.65 0.65 0 0 0 11.86 13.94 L 10.06 12.14 A 0.65 0.65 0 0 0 9.14 13.06 Z M 11.14 11.06 L 12.94 12.86 A 0.65 0.65 0 0 0 13.86 11.94 L 12.06 10.14 A 0.65 0.65 0 0 0 11.14 11.06 Z',
      fill: 'url(#gicon-syringe-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
