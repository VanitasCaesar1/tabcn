import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'area-chart',
  name: 'Area chart',
  category: 'Data & charts',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-area-chart-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-area-chart-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.40 17.80 Q 6.20 17.80 6.20 16.60 L 6.20 13.80 Q 6.20 12.60 6.97 11.68 L 9.50 8.67 Q 10.40 7.60 11.39 8.59 L 13.75 10.95 Q 14.60 11.80 15.36 10.87 L 18.92 6.49 Q 19.80 5.40 19.80 6.80 L 19.80 16.60 Q 19.80 17.80 18.60 17.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-area-chart-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.40 17.80 Q 6.20 17.80 6.20 16.60 L 6.20 13.80 Q 6.20 12.60 6.97 11.68 L 9.50 8.67 Q 10.40 7.60 11.39 8.59 L 13.75 10.95 Q 14.60 11.80 15.36 10.87 L 18.92 6.49 Q 19.80 5.40 19.80 6.80 L 19.80 16.60 Q 19.80 17.80 18.60 17.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-area-chart-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.7,
      x2: 0,
      y2: 20.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-area-chart-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.15,
      x2: 0,
      y2: 18.55,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-area-chart-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-area-chart-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 13.09,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-area-chart-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.50 4.00 L 5.50 18.30 L 20.60 18.30 A 1.30 1.30 0 0 1 20.60 20.90 L 2.90 20.90 L 2.90 4.00 A 1.30 1.30 0 0 1 5.50 4.00 Z',
          fill: 'url(#gicon-area-chart-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-area-chart-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.05 18.55 Q 6.85 18.55 6.85 17.35 L 6.85 14.55 Q 6.85 13.35 7.62 12.43 L 10.15 9.42 Q 11.05 8.35 12.04 9.34 L 14.40 11.70 Q 15.25 12.55 16.01 11.62 L 19.57 7.24 Q 20.45 6.15 20.45 7.55 L 20.45 17.35 Q 20.45 18.55 19.25 18.55 Z',
          fill: 'url(#gicon-area-chart-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-area-chart-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-area-chart-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.50 4.00 L 5.50 18.30 L 20.60 18.30 A 1.30 1.30 0 0 1 20.60 20.90 L 2.90 20.90 L 2.90 4.00 A 1.30 1.30 0 0 1 5.50 4.00 Z',
              fill: 'url(#gicon-area-chart-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 8.05 18.55 Q 6.85 18.55 6.85 17.35 L 6.85 14.55 Q 6.85 13.35 7.62 12.43 L 10.15 9.42 Q 11.05 8.35 12.04 9.34 L 14.40 11.70 Q 15.25 12.55 16.01 11.62 L 19.57 7.24 Q 20.45 6.15 20.45 7.55 L 20.45 17.35 Q 20.45 18.55 19.25 18.55 Z',
              fill: 'url(#gicon-area-chart-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.40 17.80 Q 6.20 17.80 6.20 16.60 L 6.20 13.80 Q 6.20 12.60 6.97 11.68 L 9.50 8.67 Q 10.40 7.60 11.39 8.59 L 13.75 10.95 Q 14.60 11.80 15.36 10.87 L 18.92 6.49 Q 19.80 5.40 19.80 6.80 L 19.80 16.60 Q 19.80 17.80 18.60 17.80 Z',
      fill: 'url(#gicon-area-chart-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.40 17.80 Q 6.20 17.80 6.20 16.60 L 6.20 13.80 Q 6.20 12.60 6.97 11.68 L 9.50 8.67 Q 10.40 7.60 11.39 8.59 L 13.75 10.95 Q 14.60 11.80 15.36 10.87 L 18.92 6.49 Q 19.80 5.40 19.80 6.80 L 19.80 16.60 Q 19.80 17.80 18.60 17.80 Z M 18.38 17.05 Q 19.05 17.05 19.05 16.38 L 19.05 8.39 Q 19.05 7.51 18.50 8.19 L 15.08 12.39 Q 14.66 12.92 14.18 12.44 L 11.07 9.33 Q 10.45 8.71 9.89 9.38 L 7.38 12.36 Q 6.95 12.87 6.95 13.55 L 6.95 16.38 Q 6.95 17.05 7.62 17.05 Z',
      fill: 'url(#gicon-area-chart-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
