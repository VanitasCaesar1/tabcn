import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'router',
  name: 'Router',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-router-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-router-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 12.80 L 18.80 12.80 A 2.60 2.60 0 0 1 21.40 15.40 L 21.40 18.00 A 2.60 2.60 0 0 1 18.80 20.60 L 5.20 20.60 A 2.60 2.60 0 0 1 2.60 18.00 L 2.60 15.40 A 2.60 2.60 0 0 1 5.20 12.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-router-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 12.80 L 18.80 12.80 A 2.60 2.60 0 0 1 21.40 15.40 L 21.40 18.00 A 2.60 2.60 0 0 1 18.80 20.60 L 5.20 20.60 A 2.60 2.60 0 0 1 2.60 18.00 L 2.60 15.40 A 2.60 2.60 0 0 1 5.20 12.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-router-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 13.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-router-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.8,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-router-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.8,
      x2: 0,
      y2: 17.64,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-router-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.7,
      x2: 0,
      y2: 17.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-router-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.95 6.80 L 5.95 13.20 A 1.05 1.05 0 0 0 8.05 13.20 L 8.05 6.80 A 1.05 1.05 0 0 0 5.95 6.80 Z M 15.95 6.80 L 15.95 13.20 A 1.05 1.05 0 0 0 18.05 13.20 L 18.05 6.80 A 1.05 1.05 0 0 0 15.95 6.80 Z M 7.83 6.43 A 5.90 5.90 0 0 1 16.17 6.43 A 0.90 0.90 0 0 1 14.90 7.70 A 4.10 4.10 0 0 0 9.10 7.70 A 0.90 0.90 0 0 1 7.83 6.43 Z M 5.67 4.27 A 8.95 8.95 0 0 1 18.33 4.27 A 0.95 0.95 0 0 1 16.99 5.61 A 7.05 7.05 0 0 0 7.01 5.61 A 0.95 0.95 0 0 1 5.67 4.27 Z',
          fill: 'url(#gicon-router-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-router-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-router-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.95 6.80 L 5.95 13.20 A 1.05 1.05 0 0 0 8.05 13.20 L 8.05 6.80 A 1.05 1.05 0 0 0 5.95 6.80 Z M 15.95 6.80 L 15.95 13.20 A 1.05 1.05 0 0 0 18.05 13.20 L 18.05 6.80 A 1.05 1.05 0 0 0 15.95 6.80 Z M 7.83 6.43 A 5.90 5.90 0 0 1 16.17 6.43 A 0.90 0.90 0 0 1 14.90 7.70 A 4.10 4.10 0 0 0 9.10 7.70 A 0.90 0.90 0 0 1 7.83 6.43 Z M 5.67 4.27 A 8.95 8.95 0 0 1 18.33 4.27 A 0.95 0.95 0 0 1 16.99 5.61 A 7.05 7.05 0 0 0 7.01 5.61 A 0.95 0.95 0 0 1 5.67 4.27 Z',
              fill: 'url(#gicon-router-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 12.80 L 18.80 12.80 A 2.60 2.60 0 0 1 21.40 15.40 L 21.40 18.00 A 2.60 2.60 0 0 1 18.80 20.60 L 5.20 20.60 A 2.60 2.60 0 0 1 2.60 18.00 L 2.60 15.40 A 2.60 2.60 0 0 1 5.20 12.80 Z',
      fill: 'url(#gicon-router-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 12.80 L 18.80 12.80 A 2.60 2.60 0 0 1 21.40 15.40 L 21.40 18.00 A 2.60 2.60 0 0 1 18.80 20.60 L 5.20 20.60 A 2.60 2.60 0 0 1 2.60 18.00 L 2.60 15.40 A 2.60 2.60 0 0 1 5.20 12.80 Z M 5.20 13.55 A 1.85 1.85 0 0 0 3.35 15.40 L 3.35 18.00 A 1.85 1.85 0 0 0 5.20 19.85 L 18.80 19.85 A 1.85 1.85 0 0 0 20.65 18.00 L 20.65 15.40 A 1.85 1.85 0 0 0 18.80 13.55 Z',
      fill: 'url(#gicon-router-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 16.70 A 1.00 1.00 0 1 1 7.40 16.70 A 1.00 1.00 0 1 1 5.40 16.70 Z M 8.80 16.70 A 1.00 1.00 0 1 1 10.80 16.70 A 1.00 1.00 0 1 1 8.80 16.70 Z M 14.40 15.90 L 17.40 15.90 A 0.80 0.80 0 0 1 18.20 16.70 L 18.20 16.70 A 0.80 0.80 0 0 1 17.40 17.50 L 14.40 17.50 A 0.80 0.80 0 0 1 13.60 16.70 L 13.60 16.70 A 0.80 0.80 0 0 1 14.40 15.90 Z',
      fill: 'url(#gicon-router-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
