import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'line-chart',
  name: 'Line chart',
  category: 'Data & charts',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-line-chart-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-line-chart-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.92 13.99 L 10.38 8.05 L 14.19 11.26 L 18.53 5.58 A 1.35 1.35 0 0 1 20.67 7.22 L 14.61 15.14 L 10.82 11.95 L 8.08 15.61 A 1.35 1.35 0 0 1 5.92 13.99 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-line-chart-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.92 13.99 L 10.38 8.05 L 14.19 11.26 L 18.53 5.58 A 1.35 1.35 0 0 1 20.67 7.22 L 14.61 15.14 L 10.82 11.95 L 8.08 15.61 A 1.35 1.35 0 0 1 5.92 13.99 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-line-chart-glass-b0',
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
      id: 'gicon-line-chart-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 16.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-line-chart-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 11.94,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-line-chart-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.92 13.99 L 10.38 8.05 L 14.19 11.26 L 18.53 5.58 A 1.35 1.35 0 0 1 20.67 7.22 L 14.61 15.14 L 10.82 11.95 L 8.08 15.61 A 1.35 1.35 0 0 1 5.92 13.99 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-line-chart-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-line-chart-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.50 4.00 L 5.50 18.30 L 20.60 18.30 A 1.30 1.30 0 0 1 20.60 20.90 L 2.90 20.90 L 2.90 4.00 A 1.30 1.30 0 0 1 5.50 4.00 Z',
          fill: 'url(#gicon-line-chart-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-line-chart-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-line-chart-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.50 4.00 L 5.50 18.30 L 20.60 18.30 A 1.30 1.30 0 0 1 20.60 20.90 L 2.90 20.90 L 2.90 4.00 A 1.30 1.30 0 0 1 5.50 4.00 Z',
              fill: 'url(#gicon-line-chart-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.92 13.99 L 10.38 8.05 L 14.19 11.26 L 18.53 5.58 A 1.35 1.35 0 0 1 20.67 7.22 L 14.61 15.14 L 10.82 11.95 L 8.08 15.61 A 1.35 1.35 0 0 1 5.92 13.99 Z',
      fill: 'url(#gicon-line-chart-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-line-chart-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 5.92 13.99 L 10.38 8.05 L 14.19 11.26 L 18.53 5.58 A 1.35 1.35 0 0 1 20.67 7.22 L 14.61 15.14 L 10.82 11.95 L 8.08 15.61 A 1.35 1.35 0 0 1 5.92 13.99 Z',
          fill: 'none',
          stroke: 'url(#gicon-line-chart-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.80 14.80 A 1.20 1.20 0 1 1 8.20 14.80 A 1.20 1.20 0 1 1 5.80 14.80 Z M 9.40 10.00 A 1.20 1.20 0 1 1 11.80 10.00 A 1.20 1.20 0 1 1 9.40 10.00 Z M 13.20 13.20 A 1.20 1.20 0 1 1 15.60 13.20 A 1.20 1.20 0 1 1 13.20 13.20 Z M 18.40 6.40 A 1.20 1.20 0 1 1 20.80 6.40 A 1.20 1.20 0 1 1 18.40 6.40 Z',
      fill: 'url(#gicon-line-chart-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
