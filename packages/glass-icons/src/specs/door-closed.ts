import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'door-closed',
  name: 'Door closed',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-door-closed-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-door-closed-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.00 3.60 L 16.00 3.60 A 1.80 1.80 0 0 1 17.80 5.40 L 17.80 17.80 A 1.80 1.80 0 0 1 16.00 19.60 L 8.00 19.60 A 1.80 1.80 0 0 1 6.20 17.80 L 6.20 5.40 A 1.80 1.80 0 0 1 8.00 3.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-door-closed-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.00 3.60 L 16.00 3.60 A 1.80 1.80 0 0 1 17.80 5.40 L 17.80 17.80 A 1.80 1.80 0 0 1 16.00 19.60 L 8.00 19.60 A 1.80 1.80 0 0 1 6.20 17.80 L 6.20 5.40 A 1.80 1.80 0 0 1 8.00 3.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-door-closed-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-door-closed-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-door-closed-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 13.52,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-door-closed-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.75,
      x2: 0,
      y2: 13.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-door-closed-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.40 2.40 L 16.60 2.40 A 2.40 2.40 0 0 1 19.00 4.80 L 19.00 18.00 A 2.40 2.40 0 0 1 16.60 20.40 L 7.40 20.40 A 2.40 2.40 0 0 1 5.00 18.00 L 5.00 4.80 A 2.40 2.40 0 0 1 7.40 2.40 Z M 4.00 19.60 L 20.00 19.60 A 1.00 1.00 0 0 1 21.00 20.60 L 21.00 20.60 A 1.00 1.00 0 0 1 20.00 21.60 L 4.00 21.60 A 1.00 1.00 0 0 1 3.00 20.60 L 3.00 20.60 A 1.00 1.00 0 0 1 4.00 19.60 Z',
          fill: 'url(#gicon-door-closed-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-door-closed-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-door-closed-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.40 2.40 L 16.60 2.40 A 2.40 2.40 0 0 1 19.00 4.80 L 19.00 18.00 A 2.40 2.40 0 0 1 16.60 20.40 L 7.40 20.40 A 2.40 2.40 0 0 1 5.00 18.00 L 5.00 4.80 A 2.40 2.40 0 0 1 7.40 2.40 Z M 4.00 19.60 L 20.00 19.60 A 1.00 1.00 0 0 1 21.00 20.60 L 21.00 20.60 A 1.00 1.00 0 0 1 20.00 21.60 L 4.00 21.60 A 1.00 1.00 0 0 1 3.00 20.60 L 3.00 20.60 A 1.00 1.00 0 0 1 4.00 19.60 Z',
              fill: 'url(#gicon-door-closed-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.00 3.60 L 16.00 3.60 A 1.80 1.80 0 0 1 17.80 5.40 L 17.80 17.80 A 1.80 1.80 0 0 1 16.00 19.60 L 8.00 19.60 A 1.80 1.80 0 0 1 6.20 17.80 L 6.20 5.40 A 1.80 1.80 0 0 1 8.00 3.60 Z',
      fill: 'url(#gicon-door-closed-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.00 3.60 L 16.00 3.60 A 1.80 1.80 0 0 1 17.80 5.40 L 17.80 17.80 A 1.80 1.80 0 0 1 16.00 19.60 L 8.00 19.60 A 1.80 1.80 0 0 1 6.20 17.80 L 6.20 5.40 A 1.80 1.80 0 0 1 8.00 3.60 Z M 8.00 4.35 A 1.05 1.05 0 0 0 6.95 5.40 L 6.95 17.80 A 1.05 1.05 0 0 0 8.00 18.85 L 16.00 18.85 A 1.05 1.05 0 0 0 17.05 17.80 L 17.05 5.40 A 1.05 1.05 0 0 0 16.00 4.35 Z',
      fill: 'url(#gicon-door-closed-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.95 12.00 A 1.25 1.25 0 1 1 16.45 12.00 A 1.25 1.25 0 1 1 13.95 12.00 Z',
      fill: 'url(#gicon-door-closed-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
