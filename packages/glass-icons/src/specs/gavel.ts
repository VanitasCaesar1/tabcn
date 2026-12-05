import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'gavel',
  name: 'Gavel',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-gavel-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-gavel-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.74 3.46 Q 11.80 2.40 12.86 3.46 L 14.34 4.94 Q 15.40 6.00 14.34 7.06 L 10.66 10.74 Q 9.60 11.80 8.54 10.74 L 7.06 9.26 Q 6.00 8.20 7.06 7.14 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-gavel-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.74 3.46 Q 11.80 2.40 12.86 3.46 L 14.34 4.94 Q 15.40 6.00 14.34 7.06 L 10.66 10.74 Q 9.60 11.80 8.54 10.74 L 7.06 9.26 Q 6.00 8.20 7.06 7.14 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gavel-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.1,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gavel-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 11.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gavel-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 8.23,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-gavel-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.03 6.17 L 21.63 15.77 A 1.45 1.45 0 0 1 19.57 17.83 L 9.97 8.23 A 1.45 1.45 0 0 1 12.03 6.17 Z M 4.10 18.40 L 12.30 18.40 A 1.50 1.50 0 0 1 13.80 19.90 L 13.80 19.90 A 1.50 1.50 0 0 1 12.30 21.40 L 4.10 21.40 A 1.50 1.50 0 0 1 2.60 19.90 L 2.60 19.90 A 1.50 1.50 0 0 1 4.10 18.40 Z M 11.34 4.16 Q 12.40 3.10 13.46 4.16 L 14.94 5.64 Q 16.00 6.70 14.94 7.76 L 11.26 11.44 Q 10.20 12.50 9.14 11.44 L 7.66 9.96 Q 6.60 8.90 7.66 7.84 Z',
          fill: 'url(#gicon-gavel-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-gavel-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-gavel-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.03 6.17 L 21.63 15.77 A 1.45 1.45 0 0 1 19.57 17.83 L 9.97 8.23 A 1.45 1.45 0 0 1 12.03 6.17 Z M 4.10 18.40 L 12.30 18.40 A 1.50 1.50 0 0 1 13.80 19.90 L 13.80 19.90 A 1.50 1.50 0 0 1 12.30 21.40 L 4.10 21.40 A 1.50 1.50 0 0 1 2.60 19.90 L 2.60 19.90 A 1.50 1.50 0 0 1 4.10 18.40 Z M 11.34 4.16 Q 12.40 3.10 13.46 4.16 L 14.94 5.64 Q 16.00 6.70 14.94 7.76 L 11.26 11.44 Q 10.20 12.50 9.14 11.44 L 7.66 9.96 Q 6.60 8.90 7.66 7.84 Z',
              fill: 'url(#gicon-gavel-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.74 3.46 Q 11.80 2.40 12.86 3.46 L 14.34 4.94 Q 15.40 6.00 14.34 7.06 L 10.66 10.74 Q 9.60 11.80 8.54 10.74 L 7.06 9.26 Q 6.00 8.20 7.06 7.14 Z',
      fill: 'url(#gicon-gavel-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.74 3.46 Q 11.80 2.40 12.86 3.46 L 14.34 4.94 Q 15.40 6.00 14.34 7.06 L 10.66 10.74 Q 9.60 11.80 8.54 10.74 L 7.06 9.26 Q 6.00 8.20 7.06 7.14 Z M 7.75 7.51 Q 7.06 8.20 7.75 8.89 L 8.91 10.05 Q 9.60 10.74 10.29 10.05 L 13.65 6.69 Q 14.34 6.00 13.65 5.31 L 12.49 4.15 Q 11.80 3.46 11.11 4.15 Z',
      fill: 'url(#gicon-gavel-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
