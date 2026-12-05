import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'factory',
  name: 'Factory',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-factory-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-factory-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.00 10.60 Q 3.00 9.40 4.00 10.07 L 8.42 13.01 Q 9.00 13.40 9.00 12.70 L 9.00 10.60 Q 9.00 9.40 10.00 10.07 L 14.42 13.01 Q 15.00 13.40 15.00 12.70 L 15.00 10.60 Q 15.00 9.40 16.00 10.07 L 19.84 12.62 Q 21.00 13.40 21.00 14.80 L 21.00 18.80 Q 21.00 20.80 19.00 20.80 L 5.00 20.80 Q 3.00 20.80 3.00 18.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-factory-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.00 10.60 Q 3.00 9.40 4.00 10.07 L 8.42 13.01 Q 9.00 13.40 9.00 12.70 L 9.00 10.60 Q 9.00 9.40 10.00 10.07 L 14.42 13.01 Q 15.00 13.40 15.00 12.70 L 15.00 10.60 Q 15.00 9.40 16.00 10.07 L 19.84 12.62 Q 21.00 13.40 21.00 14.80 L 21.00 18.80 Q 21.00 20.80 19.00 20.80 L 5.00 20.80 Q 3.00 20.80 3.00 18.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-factory-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-factory-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-factory-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 16.47,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-factory-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.6,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-factory-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.30 3.00 L 5.50 3.00 A 1.10 1.10 0 0 1 6.60 4.10 L 6.60 10.50 A 1.10 1.10 0 0 1 5.50 11.60 L 4.30 11.60 A 1.10 1.10 0 0 1 3.20 10.50 L 3.20 4.10 A 1.10 1.10 0 0 1 4.30 3.00 Z M 10.30 3.60 L 11.30 3.60 A 1.10 1.10 0 0 1 12.40 4.70 L 12.40 10.70 A 1.10 1.10 0 0 1 11.30 11.80 L 10.30 11.80 A 1.10 1.10 0 0 1 9.20 10.70 L 9.20 4.70 A 1.10 1.10 0 0 1 10.30 3.60 Z M 3.60 11.25 Q 3.60 10.05 4.60 10.72 L 9.02 13.66 Q 9.60 14.05 9.60 13.35 L 9.60 11.25 Q 9.60 10.05 10.60 10.72 L 15.02 13.66 Q 15.60 14.05 15.60 13.35 L 15.60 11.25 Q 15.60 10.05 16.60 10.72 L 20.44 13.27 Q 21.60 14.05 21.60 15.45 L 21.60 19.45 Q 21.60 21.45 19.60 21.45 L 5.60 21.45 Q 3.60 21.45 3.60 19.45 Z',
          fill: 'url(#gicon-factory-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-factory-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-factory-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.30 3.00 L 5.50 3.00 A 1.10 1.10 0 0 1 6.60 4.10 L 6.60 10.50 A 1.10 1.10 0 0 1 5.50 11.60 L 4.30 11.60 A 1.10 1.10 0 0 1 3.20 10.50 L 3.20 4.10 A 1.10 1.10 0 0 1 4.30 3.00 Z M 10.30 3.60 L 11.30 3.60 A 1.10 1.10 0 0 1 12.40 4.70 L 12.40 10.70 A 1.10 1.10 0 0 1 11.30 11.80 L 10.30 11.80 A 1.10 1.10 0 0 1 9.20 10.70 L 9.20 4.70 A 1.10 1.10 0 0 1 10.30 3.60 Z M 3.60 11.25 Q 3.60 10.05 4.60 10.72 L 9.02 13.66 Q 9.60 14.05 9.60 13.35 L 9.60 11.25 Q 9.60 10.05 10.60 10.72 L 15.02 13.66 Q 15.60 14.05 15.60 13.35 L 15.60 11.25 Q 15.60 10.05 16.60 10.72 L 20.44 13.27 Q 21.60 14.05 21.60 15.45 L 21.60 19.45 Q 21.60 21.45 19.60 21.45 L 5.60 21.45 Q 3.60 21.45 3.60 19.45 Z',
              fill: 'url(#gicon-factory-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.00 10.60 Q 3.00 9.40 4.00 10.07 L 8.42 13.01 Q 9.00 13.40 9.00 12.70 L 9.00 10.60 Q 9.00 9.40 10.00 10.07 L 14.42 13.01 Q 15.00 13.40 15.00 12.70 L 15.00 10.60 Q 15.00 9.40 16.00 10.07 L 19.84 12.62 Q 21.00 13.40 21.00 14.80 L 21.00 18.80 Q 21.00 20.80 19.00 20.80 L 5.00 20.80 Q 3.00 20.80 3.00 18.80 Z',
      fill: 'url(#gicon-factory-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.00 10.60 Q 3.00 9.40 4.00 10.07 L 8.42 13.01 Q 9.00 13.40 9.00 12.70 L 9.00 10.60 Q 9.00 9.40 10.00 10.07 L 14.42 13.01 Q 15.00 13.40 15.00 12.70 L 15.00 10.60 Q 15.00 9.40 16.00 10.07 L 19.84 12.62 Q 21.00 13.40 21.00 14.80 L 21.00 18.80 Q 21.00 20.80 19.00 20.80 L 5.00 20.80 Q 3.00 20.80 3.00 18.80 Z M 3.75 18.57 Q 3.75 20.05 5.22 20.05 L 18.77 20.05 Q 20.25 20.05 20.25 18.57 L 20.25 14.68 Q 20.25 13.80 19.52 13.32 L 16.31 11.18 Q 15.75 10.80 15.75 11.48 L 15.75 14.45 Q 15.75 14.80 15.46 14.61 L 10.31 11.18 Q 9.75 10.80 9.75 11.48 L 9.75 14.45 Q 9.75 14.80 9.46 14.61 L 4.31 11.18 Q 3.75 10.80 3.75 11.48 Z',
      fill: 'url(#gicon-factory-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.50 15.60 L 8.30 15.60 A 0.70 0.70 0 0 1 9.00 16.30 L 9.00 17.10 A 0.70 0.70 0 0 1 8.30 17.80 L 6.50 17.80 A 0.70 0.70 0 0 1 5.80 17.10 L 5.80 16.30 A 0.70 0.70 0 0 1 6.50 15.60 Z M 11.50 15.60 L 13.30 15.60 A 0.70 0.70 0 0 1 14.00 16.30 L 14.00 17.10 A 0.70 0.70 0 0 1 13.30 17.80 L 11.50 17.80 A 0.70 0.70 0 0 1 10.80 17.10 L 10.80 16.30 A 0.70 0.70 0 0 1 11.50 15.60 Z M 16.50 15.60 L 17.90 15.60 A 0.70 0.70 0 0 1 18.60 16.30 L 18.60 17.10 A 0.70 0.70 0 0 1 17.90 17.80 L 16.50 17.80 A 0.70 0.70 0 0 1 15.80 17.10 L 15.80 16.30 A 0.70 0.70 0 0 1 16.50 15.60 Z',
      fill: 'url(#gicon-factory-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
