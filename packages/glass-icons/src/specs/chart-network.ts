import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'chart-network',
  name: 'Chart network',
  category: 'Data & charts',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-chart-network-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-chart-network-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.20 12.00 A 3.80 3.80 0 1 1 15.80 12.00 A 3.80 3.80 0 1 1 8.20 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-chart-network-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.20 12.00 A 3.80 3.80 0 1 1 15.80 12.00 A 3.80 3.80 0 1 1 8.20 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chart-network-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chart-network-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chart-network-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 12.91,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chart-network-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.55,
      x2: 0,
      y2: 13.45,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-chart-network-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.20 5.53 L 12.00 10.79 L 17.80 5.53 A 0.90 0.90 0 0 1 19.00 6.87 L 12.00 13.21 L 5.00 6.87 A 0.90 0.90 0 0 1 6.20 5.53 Z M 5.00 17.13 L 12.00 10.79 L 19.00 17.13 A 0.90 0.90 0 0 1 17.80 18.47 L 12.00 13.21 L 6.20 18.47 A 0.90 0.90 0 0 1 5.00 17.13 Z M 3.45 6.20 A 2.15 2.15 0 1 1 7.75 6.20 A 2.15 2.15 0 1 1 3.45 6.20 Z M 16.25 6.20 A 2.15 2.15 0 1 1 20.55 6.20 A 2.15 2.15 0 1 1 16.25 6.20 Z M 3.45 17.80 A 2.15 2.15 0 1 1 7.75 17.80 A 2.15 2.15 0 1 1 3.45 17.80 Z M 16.25 17.80 A 2.15 2.15 0 1 1 20.55 17.80 A 2.15 2.15 0 1 1 16.25 17.80 Z M 8.80 12.65 A 3.80 3.80 0 1 1 16.40 12.65 A 3.80 3.80 0 1 1 8.80 12.65 Z',
          fill: 'url(#gicon-chart-network-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chart-network-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-chart-network-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.20 5.53 L 12.00 10.79 L 17.80 5.53 A 0.90 0.90 0 0 1 19.00 6.87 L 12.00 13.21 L 5.00 6.87 A 0.90 0.90 0 0 1 6.20 5.53 Z M 5.00 17.13 L 12.00 10.79 L 19.00 17.13 A 0.90 0.90 0 0 1 17.80 18.47 L 12.00 13.21 L 6.20 18.47 A 0.90 0.90 0 0 1 5.00 17.13 Z M 3.45 6.20 A 2.15 2.15 0 1 1 7.75 6.20 A 2.15 2.15 0 1 1 3.45 6.20 Z M 16.25 6.20 A 2.15 2.15 0 1 1 20.55 6.20 A 2.15 2.15 0 1 1 16.25 6.20 Z M 3.45 17.80 A 2.15 2.15 0 1 1 7.75 17.80 A 2.15 2.15 0 1 1 3.45 17.80 Z M 16.25 17.80 A 2.15 2.15 0 1 1 20.55 17.80 A 2.15 2.15 0 1 1 16.25 17.80 Z M 8.80 12.65 A 3.80 3.80 0 1 1 16.40 12.65 A 3.80 3.80 0 1 1 8.80 12.65 Z',
              fill: 'url(#gicon-chart-network-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.20 12.00 A 3.80 3.80 0 1 1 15.80 12.00 A 3.80 3.80 0 1 1 8.20 12.00 Z',
      fill: 'url(#gicon-chart-network-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.20 12.00 A 3.80 3.80 0 1 1 15.80 12.00 A 3.80 3.80 0 1 1 8.20 12.00 Z M 8.95 12.00 A 3.05 3.05 0 1 0 15.05 12.00 A 3.05 3.05 0 1 0 8.95 12.00 Z',
      fill: 'url(#gicon-chart-network-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.55 12.00 A 1.45 1.45 0 1 1 13.45 12.00 A 1.45 1.45 0 1 1 10.55 12.00 Z',
      fill: 'url(#gicon-chart-network-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
