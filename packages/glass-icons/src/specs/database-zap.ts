import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'database-zap',
  name: 'Database zap',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-database-zap-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-database-zap-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.00 8.80 L 16.00 8.80 A 2.60 2.60 0 0 1 18.60 11.40 L 18.60 11.80 A 2.60 2.60 0 0 1 16.00 14.40 L 6.00 14.40 A 2.60 2.60 0 0 1 3.40 11.80 L 3.40 11.40 A 2.60 2.60 0 0 1 6.00 8.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-database-zap-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.00 8.80 L 16.00 8.80 A 2.60 2.60 0 0 1 18.60 11.40 L 18.60 11.80 A 2.60 2.60 0 0 1 16.00 14.40 L 6.00 14.40 A 2.60 2.60 0 0 1 3.40 11.80 L 3.40 11.40 A 2.60 2.60 0 0 1 6.00 8.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-zap-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-zap-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 14.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-zap-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 12.27,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-zap-glass-fa0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.1,
      x2: 0,
      y2: 22.1,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-zap-glass-fa1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.4,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-database-zap-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.10 2.80 L 15.90 2.80 A 2.70 2.70 0 0 1 18.60 5.50 L 18.60 5.50 A 2.70 2.70 0 0 1 15.90 8.20 L 6.10 8.20 A 2.70 2.70 0 0 1 3.40 5.50 L 3.40 5.50 A 2.70 2.70 0 0 1 6.10 2.80 Z M 6.10 15.20 L 15.90 15.20 A 2.70 2.70 0 0 1 18.60 17.90 L 18.60 17.90 A 2.70 2.70 0 0 1 15.90 20.60 L 6.10 20.60 A 2.70 2.70 0 0 1 3.40 17.90 L 3.40 17.90 A 2.70 2.70 0 0 1 6.10 15.20 Z',
          fill: 'url(#gicon-database-zap-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-database-zap-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-database-zap-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.10 2.80 L 15.90 2.80 A 2.70 2.70 0 0 1 18.60 5.50 L 18.60 5.50 A 2.70 2.70 0 0 1 15.90 8.20 L 6.10 8.20 A 2.70 2.70 0 0 1 3.40 5.50 L 3.40 5.50 A 2.70 2.70 0 0 1 6.10 2.80 Z M 6.10 15.20 L 15.90 15.20 A 2.70 2.70 0 0 1 18.60 17.90 L 18.60 17.90 A 2.70 2.70 0 0 1 15.90 20.60 L 6.10 20.60 A 2.70 2.70 0 0 1 3.40 17.90 L 3.40 17.90 A 2.70 2.70 0 0 1 6.10 15.20 Z',
              fill: 'url(#gicon-database-zap-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.00 8.80 L 16.00 8.80 A 2.60 2.60 0 0 1 18.60 11.40 L 18.60 11.80 A 2.60 2.60 0 0 1 16.00 14.40 L 6.00 14.40 A 2.60 2.60 0 0 1 3.40 11.80 L 3.40 11.40 A 2.60 2.60 0 0 1 6.00 8.80 Z',
      fill: 'url(#gicon-database-zap-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.00 8.80 L 16.00 8.80 A 2.60 2.60 0 0 1 18.60 11.40 L 18.60 11.80 A 2.60 2.60 0 0 1 16.00 14.40 L 6.00 14.40 A 2.60 2.60 0 0 1 3.40 11.80 L 3.40 11.40 A 2.60 2.60 0 0 1 6.00 8.80 Z M 6.00 9.55 A 1.85 1.85 0 0 0 4.15 11.40 L 4.15 11.80 A 1.85 1.85 0 0 0 6.00 13.65 L 16.00 13.65 A 1.85 1.85 0 0 0 17.85 11.80 L 17.85 11.40 A 1.85 1.85 0 0 0 16.00 9.55 Z',
      fill: 'url(#gicon-database-zap-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.75 13.53 Q 18.00 13.10 18.50 13.10 L 19.70 13.10 Q 20.20 13.10 19.99 13.55 L 18.91 15.87 Q 18.80 16.10 19.05 16.10 L 20.80 16.10 Q 21.40 16.10 21.02 16.56 L 16.72 21.72 Q 16.40 22.10 16.53 21.62 L 17.34 18.54 Q 17.40 18.30 17.15 18.30 L 15.60 18.30 Q 15.00 18.30 15.30 17.78 Z',
      fill: 'url(#gicon-database-zap-glass-fa0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.15 12.83 Q 17.40 12.40 17.90 12.40 L 19.10 12.40 Q 19.60 12.40 19.39 12.85 L 18.31 15.17 Q 18.20 15.40 18.45 15.40 L 20.20 15.40 Q 20.80 15.40 20.42 15.86 L 16.12 21.02 Q 15.80 21.40 15.93 20.92 L 16.74 17.84 Q 16.80 17.60 16.55 17.60 L 15.00 17.60 Q 14.40 17.60 14.70 17.08 Z',
      fill: 'url(#gicon-database-zap-glass-fa1)',
      fillRule: 'evenodd',
    },
  ],
};
