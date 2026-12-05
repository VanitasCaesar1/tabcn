import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'chart-no-axes-column',
  name: 'Chart no axes column',
  category: 'Data & charts',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-chart-no-axes-column-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-chart-no-axes-column-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.90 3.60 L 12.10 3.60 A 2.00 2.00 0 0 1 14.10 5.60 L 14.10 19.00 A 2.00 2.00 0 0 1 12.10 21.00 L 11.90 21.00 A 2.00 2.00 0 0 1 9.90 19.00 L 9.90 5.60 A 2.00 2.00 0 0 1 11.90 3.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-chart-no-axes-column-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.90 3.60 L 12.10 3.60 A 2.00 2.00 0 0 1 14.10 5.60 L 14.10 19.00 A 2.00 2.00 0 0 1 12.10 21.00 L 11.90 21.00 A 2.00 2.00 0 0 1 9.90 19.00 L 9.90 5.60 A 2.00 2.00 0 0 1 11.90 3.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chart-no-axes-column-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.3,
      x2: 0,
      y2: 21.7,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chart-no-axes-column-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-chart-no-axes-column-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 14.39,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-chart-no-axes-column-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.00 11.00 L 6.20 11.00 A 2.00 2.00 0 0 1 8.20 13.00 L 8.20 19.00 A 2.00 2.00 0 0 1 6.20 21.00 L 6.00 21.00 A 2.00 2.00 0 0 1 4.00 19.00 L 4.00 13.00 A 2.00 2.00 0 0 1 6.00 11.00 Z M 17.80 7.80 L 18.00 7.80 A 2.00 2.00 0 0 1 20.00 9.80 L 20.00 19.00 A 2.00 2.00 0 0 1 18.00 21.00 L 17.80 21.00 A 2.00 2.00 0 0 1 15.80 19.00 L 15.80 9.80 A 2.00 2.00 0 0 1 17.80 7.80 Z M 12.50 4.30 L 12.70 4.30 A 2.00 2.00 0 0 1 14.70 6.30 L 14.70 19.70 A 2.00 2.00 0 0 1 12.70 21.70 L 12.50 21.70 A 2.00 2.00 0 0 1 10.50 19.70 L 10.50 6.30 A 2.00 2.00 0 0 1 12.50 4.30 Z',
          fill: 'url(#gicon-chart-no-axes-column-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-chart-no-axes-column-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-chart-no-axes-column-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.00 11.00 L 6.20 11.00 A 2.00 2.00 0 0 1 8.20 13.00 L 8.20 19.00 A 2.00 2.00 0 0 1 6.20 21.00 L 6.00 21.00 A 2.00 2.00 0 0 1 4.00 19.00 L 4.00 13.00 A 2.00 2.00 0 0 1 6.00 11.00 Z M 17.80 7.80 L 18.00 7.80 A 2.00 2.00 0 0 1 20.00 9.80 L 20.00 19.00 A 2.00 2.00 0 0 1 18.00 21.00 L 17.80 21.00 A 2.00 2.00 0 0 1 15.80 19.00 L 15.80 9.80 A 2.00 2.00 0 0 1 17.80 7.80 Z M 12.50 4.30 L 12.70 4.30 A 2.00 2.00 0 0 1 14.70 6.30 L 14.70 19.70 A 2.00 2.00 0 0 1 12.70 21.70 L 12.50 21.70 A 2.00 2.00 0 0 1 10.50 19.70 L 10.50 6.30 A 2.00 2.00 0 0 1 12.50 4.30 Z',
              fill: 'url(#gicon-chart-no-axes-column-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.90 3.60 L 12.10 3.60 A 2.00 2.00 0 0 1 14.10 5.60 L 14.10 19.00 A 2.00 2.00 0 0 1 12.10 21.00 L 11.90 21.00 A 2.00 2.00 0 0 1 9.90 19.00 L 9.90 5.60 A 2.00 2.00 0 0 1 11.90 3.60 Z',
      fill: 'url(#gicon-chart-no-axes-column-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.90 3.60 L 12.10 3.60 A 2.00 2.00 0 0 1 14.10 5.60 L 14.10 19.00 A 2.00 2.00 0 0 1 12.10 21.00 L 11.90 21.00 A 2.00 2.00 0 0 1 9.90 19.00 L 9.90 5.60 A 2.00 2.00 0 0 1 11.90 3.60 Z M 11.90 4.35 A 1.25 1.25 0 0 0 10.65 5.60 L 10.65 19.00 A 1.25 1.25 0 0 0 11.90 20.25 L 12.10 20.25 A 1.25 1.25 0 0 0 13.35 19.00 L 13.35 5.60 A 1.25 1.25 0 0 0 12.10 4.35 Z',
      fill: 'url(#gicon-chart-no-axes-column-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
