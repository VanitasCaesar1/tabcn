import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'minus',
  name: 'Minus',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-minus-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-minus-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.90 9.60 L 17.50 9.60 A 2.50 2.50 0 0 1 20.00 12.10 L 20.00 12.10 A 2.50 2.50 0 0 1 17.50 14.60 L 4.90 14.60 A 2.50 2.50 0 0 1 2.40 12.10 L 2.40 12.10 A 2.50 2.50 0 0 1 4.90 9.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-minus-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.90 9.60 L 17.50 9.60 A 2.50 2.50 0 0 1 20.00 12.10 L 20.00 12.10 A 2.50 2.50 0 0 1 17.50 14.60 L 4.90 14.60 A 2.50 2.50 0 0 1 2.40 12.10 L 2.40 12.10 A 2.50 2.50 0 0 1 4.90 9.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-minus-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 13.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-minus-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.6,
      x2: 0,
      y2: 14.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-minus-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.6,
      x2: 0,
      y2: 12.7,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-minus-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.50 8.20 L 19.10 8.20 A 2.50 2.50 0 0 1 21.60 10.70 L 21.60 10.70 A 2.50 2.50 0 0 1 19.10 13.20 L 6.50 13.20 A 2.50 2.50 0 0 1 4.00 10.70 L 4.00 10.70 A 2.50 2.50 0 0 1 6.50 8.20 Z',
          fill: 'url(#gicon-minus-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-minus-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-minus-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.50 8.20 L 19.10 8.20 A 2.50 2.50 0 0 1 21.60 10.70 L 21.60 10.70 A 2.50 2.50 0 0 1 19.10 13.20 L 6.50 13.20 A 2.50 2.50 0 0 1 4.00 10.70 L 4.00 10.70 A 2.50 2.50 0 0 1 6.50 8.20 Z',
              fill: 'url(#gicon-minus-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.90 9.60 L 17.50 9.60 A 2.50 2.50 0 0 1 20.00 12.10 L 20.00 12.10 A 2.50 2.50 0 0 1 17.50 14.60 L 4.90 14.60 A 2.50 2.50 0 0 1 2.40 12.10 L 2.40 12.10 A 2.50 2.50 0 0 1 4.90 9.60 Z',
      fill: 'url(#gicon-minus-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.90 9.60 L 17.50 9.60 A 2.50 2.50 0 0 1 20.00 12.10 L 20.00 12.10 A 2.50 2.50 0 0 1 17.50 14.60 L 4.90 14.60 A 2.50 2.50 0 0 1 2.40 12.10 L 2.40 12.10 A 2.50 2.50 0 0 1 4.90 9.60 Z M 4.90 10.35 A 1.75 1.75 0 0 0 3.15 12.10 L 3.15 12.10 A 1.75 1.75 0 0 0 4.90 13.85 L 17.50 13.85 A 1.75 1.75 0 0 0 19.25 12.10 L 19.25 12.10 A 1.75 1.75 0 0 0 17.50 10.35 Z',
      fill: 'url(#gicon-minus-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
