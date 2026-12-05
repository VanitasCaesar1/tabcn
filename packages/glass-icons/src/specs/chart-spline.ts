import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'chart-spline',
  name: 'Chart spline',
  category: 'Data & charts',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-chart-spline-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-chart-spline-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.27 15.18 L 7.44 9.34 L 11.63 7.24 L 14.07 11.09 L 15.61 10.43 L 18.61 6.11 A 1.20 1.20 0 0 1 20.59 7.49 L 17.19 12.37 L 13.13 14.11 L 10.77 10.36 L 9.36 11.06 L 7.53 16.02 A 1.20 1.20 0 0 1 5.27 15.18 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-chart-spline-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.27 15.18 L 7.44 9.34 L 11.63 7.24 L 14.07 11.09 L 15.61 10.43 L 18.61 6.11 A 1.20 1.20 0 0 1 20.59 7.49 L 17.19 12.37 L 13.13 14.11 L 10.77 10.36 L 9.36 11.06 L 7.53 16.02 A 1.20 1.20 0 0 1 5.27 15.18 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chart-spline-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chart-spline-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.5,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chart-spline-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.5,
      x2: 0,
      y2: 12.51,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-chart-spline-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.27 15.18 L 7.44 9.34 L 11.63 7.24 L 14.07 11.09 L 15.61 10.43 L 18.61 6.11 A 1.20 1.20 0 0 1 20.59 7.49 L 17.19 12.37 L 13.13 14.11 L 10.77 10.36 L 9.36 11.06 L 7.53 16.02 A 1.20 1.20 0 0 1 5.27 15.18 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-chart-spline-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.30 4.00 L 5.30 18.30 L 20.60 18.30 A 1.30 1.30 0 0 1 20.60 20.90 L 2.70 20.90 L 2.70 4.00 A 1.30 1.30 0 0 1 5.30 4.00 Z M 5.77 15.83 L 7.94 9.99 L 12.13 7.89 L 14.57 11.74 L 16.11 11.08 L 19.11 6.76 A 1.20 1.20 0 0 1 21.09 8.14 L 17.69 13.02 L 13.63 14.76 L 11.27 11.01 L 9.86 11.71 L 8.03 16.67 A 1.20 1.20 0 0 1 5.77 15.83 Z',
          fill: 'url(#gicon-chart-spline-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chart-spline-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-chart-spline-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.30 4.00 L 5.30 18.30 L 20.60 18.30 A 1.30 1.30 0 0 1 20.60 20.90 L 2.70 20.90 L 2.70 4.00 A 1.30 1.30 0 0 1 5.30 4.00 Z M 5.77 15.83 L 7.94 9.99 L 12.13 7.89 L 14.57 11.74 L 16.11 11.08 L 19.11 6.76 A 1.20 1.20 0 0 1 21.09 8.14 L 17.69 13.02 L 13.63 14.76 L 11.27 11.01 L 9.86 11.71 L 8.03 16.67 A 1.20 1.20 0 0 1 5.77 15.83 Z',
              fill: 'url(#gicon-chart-spline-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.27 15.18 L 7.44 9.34 L 11.63 7.24 L 14.07 11.09 L 15.61 10.43 L 18.61 6.11 A 1.20 1.20 0 0 1 20.59 7.49 L 17.19 12.37 L 13.13 14.11 L 10.77 10.36 L 9.36 11.06 L 7.53 16.02 A 1.20 1.20 0 0 1 5.27 15.18 Z',
      fill: 'url(#gicon-chart-spline-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chart-spline-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 5.27 15.18 L 7.44 9.34 L 11.63 7.24 L 14.07 11.09 L 15.61 10.43 L 18.61 6.11 A 1.20 1.20 0 0 1 20.59 7.49 L 17.19 12.37 L 13.13 14.11 L 10.77 10.36 L 9.36 11.06 L 7.53 16.02 A 1.20 1.20 0 0 1 5.27 15.18 Z',
          fill: 'none',
          stroke: 'url(#gicon-chart-spline-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
