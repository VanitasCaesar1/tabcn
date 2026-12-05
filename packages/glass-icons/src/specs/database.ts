import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'database',
  name: 'Database',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-database-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-database-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.40 2.40 L 16.60 2.40 A 3.60 3.60 0 0 1 20.20 6.00 L 20.20 6.40 A 3.60 3.60 0 0 1 16.60 10.00 L 7.40 10.00 A 3.60 3.60 0 0 1 3.80 6.40 L 3.80 6.00 A 3.60 3.60 0 0 1 7.40 2.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-database-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.40 2.40 L 16.60 2.40 A 3.60 3.60 0 0 1 20.20 6.00 L 20.20 6.40 A 3.60 3.60 0 0 1 16.60 10.00 L 7.40 10.00 A 3.60 3.60 0 0 1 3.80 6.40 L 3.80 6.00 A 3.60 3.60 0 0 1 7.40 2.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.4,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 10,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 7.11,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-database-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.1,
      x2: 0,
      y2: 18.6,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-database-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.30 14.00 L 16.70 14.00 A 3.50 3.50 0 0 1 20.20 17.50 L 20.20 18.10 A 3.50 3.50 0 0 1 16.70 21.60 L 7.30 21.60 A 3.50 3.50 0 0 1 3.80 18.10 L 3.80 17.50 A 3.50 3.50 0 0 1 7.30 14.00 Z',
          fill: 'url(#gicon-database-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-database-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.20 8.40 L 16.80 8.40 A 3.40 3.40 0 0 1 20.20 11.80 L 20.20 12.40 A 3.40 3.40 0 0 1 16.80 15.80 L 7.20 15.80 A 3.40 3.40 0 0 1 3.80 12.40 L 3.80 11.80 A 3.40 3.40 0 0 1 7.20 8.40 Z',
          fill: 'url(#gicon-database-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-database-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-database-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.30 14.00 L 16.70 14.00 A 3.50 3.50 0 0 1 20.20 17.50 L 20.20 18.10 A 3.50 3.50 0 0 1 16.70 21.60 L 7.30 21.60 A 3.50 3.50 0 0 1 3.80 18.10 L 3.80 17.50 A 3.50 3.50 0 0 1 7.30 14.00 Z',
              fill: 'url(#gicon-database-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 7.20 8.40 L 16.80 8.40 A 3.40 3.40 0 0 1 20.20 11.80 L 20.20 12.40 A 3.40 3.40 0 0 1 16.80 15.80 L 7.20 15.80 A 3.40 3.40 0 0 1 3.80 12.40 L 3.80 11.80 A 3.40 3.40 0 0 1 7.20 8.40 Z',
              fill: 'url(#gicon-database-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.40 2.40 L 16.60 2.40 A 3.60 3.60 0 0 1 20.20 6.00 L 20.20 6.40 A 3.60 3.60 0 0 1 16.60 10.00 L 7.40 10.00 A 3.60 3.60 0 0 1 3.80 6.40 L 3.80 6.00 A 3.60 3.60 0 0 1 7.40 2.40 Z',
      fill: 'url(#gicon-database-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.40 2.40 L 16.60 2.40 A 3.60 3.60 0 0 1 20.20 6.00 L 20.20 6.40 A 3.60 3.60 0 0 1 16.60 10.00 L 7.40 10.00 A 3.60 3.60 0 0 1 3.80 6.40 L 3.80 6.00 A 3.60 3.60 0 0 1 7.40 2.40 Z M 7.40 3.15 A 2.85 2.85 0 0 0 4.55 6.00 L 4.55 6.40 A 2.85 2.85 0 0 0 7.40 9.25 L 16.60 9.25 A 2.85 2.85 0 0 0 19.45 6.40 L 19.45 6.00 A 2.85 2.85 0 0 0 16.60 3.15 Z',
      fill: 'url(#gicon-database-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 17.60 A 1.00 1.00 0 1 1 8.40 17.60 A 1.00 1.00 0 1 1 6.40 17.60 Z M 6.40 12.10 A 1.00 1.00 0 1 1 8.40 12.10 A 1.00 1.00 0 1 1 6.40 12.10 Z',
      fill: 'url(#gicon-database-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
