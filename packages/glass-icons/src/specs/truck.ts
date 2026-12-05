import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'truck',
  name: 'Truck',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-truck-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-truck-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.00 5.00 L 12.00 5.00 A 2.80 2.80 0 0 1 14.80 7.80 L 14.80 14.40 A 2.80 2.80 0 0 1 12.00 17.20 L 5.00 17.20 A 2.80 2.80 0 0 1 2.20 14.40 L 2.20 7.80 A 2.80 2.80 0 0 1 5.00 5.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-truck-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.00 5.00 L 12.00 5.00 A 2.80 2.80 0 0 1 14.80 7.80 L 14.80 14.40 A 2.80 2.80 0 0 1 12.00 17.20 L 5.00 17.20 A 2.80 2.80 0 0 1 2.20 14.40 L 2.20 7.80 A 2.80 2.80 0 0 1 5.00 5.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-truck-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.75,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-truck-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.7,
      x2: 0,
      y2: 21.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-truck-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-truck-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 12.56,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-truck-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.7,
      x2: 0,
      y2: 12.3,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-truck-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 17.45,
      x2: 0,
      y2: 19.35,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-truck-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 13.80 9.70 Q 13.80 8.20 15.30 8.20 L 17.20 8.20 Q 19.00 8.20 20.03 9.67 L 21.00 11.05 Q 21.80 12.20 21.80 13.60 L 21.80 16.00 Q 21.80 18.00 19.80 18.00 L 5.40 18.00 Q 4.00 18.00 4.00 17.10 L 4.00 16.90 Q 4.00 16.00 5.00 16.00 L 12.80 16.00 Q 13.80 16.00 13.80 15.00 Z M 5.65 5.75 L 12.65 5.75 A 2.80 2.80 0 0 1 15.45 8.55 L 15.45 15.15 A 2.80 2.80 0 0 1 12.65 17.95 L 5.65 17.95 A 2.80 2.80 0 0 1 2.85 15.15 L 2.85 8.55 A 2.80 2.80 0 0 1 5.65 5.75 Z',
          fill: 'url(#gicon-truck-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-truck-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.50 18.40 A 2.70 2.70 0 1 1 9.90 18.40 A 2.70 2.70 0 1 1 4.50 18.40 Z M 14.70 18.40 A 2.70 2.70 0 1 1 20.10 18.40 A 2.70 2.70 0 1 1 14.70 18.40 Z',
          fill: 'url(#gicon-truck-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-truck-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-truck-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 13.80 9.70 Q 13.80 8.20 15.30 8.20 L 17.20 8.20 Q 19.00 8.20 20.03 9.67 L 21.00 11.05 Q 21.80 12.20 21.80 13.60 L 21.80 16.00 Q 21.80 18.00 19.80 18.00 L 5.40 18.00 Q 4.00 18.00 4.00 17.10 L 4.00 16.90 Q 4.00 16.00 5.00 16.00 L 12.80 16.00 Q 13.80 16.00 13.80 15.00 Z M 5.65 5.75 L 12.65 5.75 A 2.80 2.80 0 0 1 15.45 8.55 L 15.45 15.15 A 2.80 2.80 0 0 1 12.65 17.95 L 5.65 17.95 A 2.80 2.80 0 0 1 2.85 15.15 L 2.85 8.55 A 2.80 2.80 0 0 1 5.65 5.75 Z',
              fill: 'url(#gicon-truck-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 4.50 18.40 A 2.70 2.70 0 1 1 9.90 18.40 A 2.70 2.70 0 1 1 4.50 18.40 Z M 14.70 18.40 A 2.70 2.70 0 1 1 20.10 18.40 A 2.70 2.70 0 1 1 14.70 18.40 Z',
              fill: 'url(#gicon-truck-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.00 5.00 L 12.00 5.00 A 2.80 2.80 0 0 1 14.80 7.80 L 14.80 14.40 A 2.80 2.80 0 0 1 12.00 17.20 L 5.00 17.20 A 2.80 2.80 0 0 1 2.20 14.40 L 2.20 7.80 A 2.80 2.80 0 0 1 5.00 5.00 Z',
      fill: 'url(#gicon-truck-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.00 5.00 L 12.00 5.00 A 2.80 2.80 0 0 1 14.80 7.80 L 14.80 14.40 A 2.80 2.80 0 0 1 12.00 17.20 L 5.00 17.20 A 2.80 2.80 0 0 1 2.20 14.40 L 2.20 7.80 A 2.80 2.80 0 0 1 5.00 5.00 Z M 5.00 5.75 A 2.05 2.05 0 0 0 2.95 7.80 L 2.95 14.40 A 2.05 2.05 0 0 0 5.00 16.45 L 12.00 16.45 A 2.05 2.05 0 0 0 14.05 14.40 L 14.05 7.80 A 2.05 2.05 0 0 0 12.00 5.75 Z',
      fill: 'url(#gicon-truck-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 16.00 10.50 Q 16.00 9.70 16.80 9.70 L 17.50 9.70 Q 18.40 9.70 18.87 10.47 L 19.63 11.70 Q 20.00 12.30 19.30 12.30 L 16.70 12.30 Q 16.00 12.30 16.00 11.60 Z',
      fill: 'url(#gicon-truck-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.25 18.40 A 0.95 0.95 0 1 1 8.15 18.40 A 0.95 0.95 0 1 1 6.25 18.40 Z M 16.45 18.40 A 0.95 0.95 0 1 1 18.35 18.40 A 0.95 0.95 0 1 1 16.45 18.40 Z',
      fill: 'url(#gicon-truck-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
