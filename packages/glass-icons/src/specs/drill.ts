import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'drill',
  name: 'Drill',
  category: 'Tools',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-drill-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-drill-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.40 6.00 Q 3.40 4.40 5.00 4.40 L 14.40 4.40 Q 15.80 4.40 16.39 5.67 L 16.69 6.31 Q 17.20 7.40 16.72 8.50 L 16.36 9.32 Q 15.80 10.60 14.40 10.60 L 5.00 10.60 Q 3.40 10.60 3.40 9.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-drill-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.40 6.00 Q 3.40 4.40 5.00 4.40 L 14.40 4.40 Q 15.80 4.40 16.39 5.67 L 16.69 6.31 Q 17.20 7.40 16.72 8.50 L 16.36 9.32 Q 15.80 10.60 14.40 10.60 L 5.00 10.60 Q 3.40 10.60 3.40 9.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-drill-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.1,
      x2: 0,
      y2: 21.35,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-drill-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 10.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-drill-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 8.24,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-drill-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.25 10.99 Q 6.40 10.20 7.20 10.20 L 9.80 10.20 Q 10.60 10.20 10.48 10.99 L 9.52 17.61 Q 9.40 18.40 9.83 19.07 L 10.17 19.61 Q 10.80 20.60 9.50 20.60 L 5.80 20.60 Q 4.40 20.60 4.66 19.23 Z M 17.00 6.60 L 20.80 6.60 A 0.80 0.80 0 0 1 21.60 7.40 L 21.60 7.40 A 0.80 0.80 0 0 1 20.80 8.20 L 17.00 8.20 A 0.80 0.80 0 0 1 16.20 7.40 L 16.20 7.40 A 0.80 0.80 0 0 1 17.00 6.60 Z M 11.50 10.20 L 12.50 10.20 A 0.90 0.90 0 0 1 13.40 11.10 L 13.40 12.30 A 0.90 0.90 0 0 1 12.50 13.20 L 11.50 13.20 A 0.90 0.90 0 0 1 10.60 12.30 L 10.60 11.10 A 0.90 0.90 0 0 1 11.50 10.20 Z M 4.05 6.70 Q 4.05 5.10 5.65 5.10 L 15.05 5.10 Q 16.45 5.10 17.04 6.37 L 17.34 7.01 Q 17.85 8.10 17.37 9.20 L 17.01 10.02 Q 16.45 11.30 15.05 11.30 L 5.65 11.30 Q 4.05 11.30 4.05 9.70 Z',
          fill: 'url(#gicon-drill-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-drill-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-drill-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.25 10.99 Q 6.40 10.20 7.20 10.20 L 9.80 10.20 Q 10.60 10.20 10.48 10.99 L 9.52 17.61 Q 9.40 18.40 9.83 19.07 L 10.17 19.61 Q 10.80 20.60 9.50 20.60 L 5.80 20.60 Q 4.40 20.60 4.66 19.23 Z M 17.00 6.60 L 20.80 6.60 A 0.80 0.80 0 0 1 21.60 7.40 L 21.60 7.40 A 0.80 0.80 0 0 1 20.80 8.20 L 17.00 8.20 A 0.80 0.80 0 0 1 16.20 7.40 L 16.20 7.40 A 0.80 0.80 0 0 1 17.00 6.60 Z M 11.50 10.20 L 12.50 10.20 A 0.90 0.90 0 0 1 13.40 11.10 L 13.40 12.30 A 0.90 0.90 0 0 1 12.50 13.20 L 11.50 13.20 A 0.90 0.90 0 0 1 10.60 12.30 L 10.60 11.10 A 0.90 0.90 0 0 1 11.50 10.20 Z M 4.05 6.70 Q 4.05 5.10 5.65 5.10 L 15.05 5.10 Q 16.45 5.10 17.04 6.37 L 17.34 7.01 Q 17.85 8.10 17.37 9.20 L 17.01 10.02 Q 16.45 11.30 15.05 11.30 L 5.65 11.30 Q 4.05 11.30 4.05 9.70 Z',
              fill: 'url(#gicon-drill-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.40 6.00 Q 3.40 4.40 5.00 4.40 L 14.40 4.40 Q 15.80 4.40 16.39 5.67 L 16.69 6.31 Q 17.20 7.40 16.72 8.50 L 16.36 9.32 Q 15.80 10.60 14.40 10.60 L 5.00 10.60 Q 3.40 10.60 3.40 9.00 Z',
      fill: 'url(#gicon-drill-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.40 6.00 Q 3.40 4.40 5.00 4.40 L 14.40 4.40 Q 15.80 4.40 16.39 5.67 L 16.69 6.31 Q 17.20 7.40 16.72 8.50 L 16.36 9.32 Q 15.80 10.60 14.40 10.60 L 5.00 10.60 Q 3.40 10.60 3.40 9.00 Z M 4.15 8.77 Q 4.15 9.85 5.23 9.85 L 14.43 9.85 Q 15.31 9.85 15.66 9.05 L 16.11 8.03 Q 16.38 7.41 16.09 6.80 L 15.69 5.94 Q 15.32 5.15 14.45 5.15 L 5.23 5.15 Q 4.15 5.15 4.15 6.23 Z',
      fill: 'url(#gicon-drill-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
