import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bandage',
  name: 'Bandage',
  category: 'Health',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bandage-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bandage-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.70 20.10 L 20.10 9.70 A 4.10 4.10 0 0 0 14.30 3.90 L 3.90 14.30 A 4.10 4.10 0 0 0 9.70 20.10 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bandage-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.70 20.10 L 20.10 9.70 A 4.10 4.10 0 0 0 14.30 3.90 L 3.90 14.30 A 4.10 4.10 0 0 0 9.70 20.10 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bandage-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bandage-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.7,
      x2: 0,
      y2: 21.3,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bandage-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.7,
      x2: 0,
      y2: 14.23,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bandage-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 14.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bandage-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10,
      x2: 0,
      y2: 14,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bandage-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.63 20.83 L 20.83 10.63 A 4.00 4.00 0 0 0 15.17 4.97 L 4.97 15.17 A 4.00 4.00 0 0 0 10.63 20.83 Z',
          fill: 'url(#gicon-bandage-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bandage-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bandage-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.63 20.83 L 20.83 10.63 A 4.00 4.00 0 0 0 15.17 4.97 L 4.97 15.17 A 4.00 4.00 0 0 0 10.63 20.83 Z',
              fill: 'url(#gicon-bandage-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.70 20.10 L 20.10 9.70 A 4.10 4.10 0 0 0 14.30 3.90 L 3.90 14.30 A 4.10 4.10 0 0 0 9.70 20.10 Z',
      fill: 'url(#gicon-bandage-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.70 20.10 L 20.10 9.70 A 4.10 4.10 0 0 0 14.30 3.90 L 3.90 14.30 A 4.10 4.10 0 0 0 9.70 20.10 Z M 9.17 19.57 A 3.35 3.35 0 0 1 4.43 14.83 L 14.83 4.43 A 3.35 3.35 0 0 1 19.57 9.17 Z',
      fill: 'url(#gicon-bandage-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.70 9.20 L 13.30 9.20 A 1.50 1.50 0 0 1 14.80 10.70 L 14.80 13.30 A 1.50 1.50 0 0 1 13.30 14.80 L 10.70 14.80 A 1.50 1.50 0 0 1 9.20 13.30 L 9.20 10.70 A 1.50 1.50 0 0 1 10.70 9.20 Z',
      fill: 'url(#gicon-bandage-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.05 10.70 A 0.65 0.65 0 1 1 11.35 10.70 A 0.65 0.65 0 1 1 10.05 10.70 Z M 12.65 10.70 A 0.65 0.65 0 1 1 13.95 10.70 A 0.65 0.65 0 1 1 12.65 10.70 Z M 10.05 13.30 A 0.65 0.65 0 1 1 11.35 13.30 A 0.65 0.65 0 1 1 10.05 13.30 Z M 12.65 13.30 A 0.65 0.65 0 1 1 13.95 13.30 A 0.65 0.65 0 1 1 12.65 13.30 Z',
      fill: 'url(#gicon-bandage-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
