import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'paint-roller',
  name: 'Paint roller',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-paint-roller-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-paint-roller-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.00 3.20 L 16.60 3.20 A 2.40 2.40 0 0 1 19.00 5.60 L 19.00 7.20 A 2.40 2.40 0 0 1 16.60 9.60 L 5.00 9.60 A 2.40 2.40 0 0 1 2.60 7.20 L 2.60 5.60 A 2.40 2.40 0 0 1 5.00 3.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-paint-roller-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.00 3.20 L 16.60 3.20 A 2.40 2.40 0 0 1 19.00 5.60 L 19.00 7.20 A 2.40 2.40 0 0 1 16.60 9.60 L 5.00 9.60 A 2.40 2.40 0 0 1 2.60 7.20 L 2.60 5.60 A 2.40 2.40 0 0 1 5.00 3.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paint-roller-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.95,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paint-roller-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 9.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-paint-roller-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 7.17,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-paint-roller-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 19.60 5.35 L 22.05 5.35 L 22.05 12.45 L 12.85 12.45 L 12.85 15.20 A 1.05 1.05 0 0 1 10.75 15.20 L 10.75 10.35 L 19.95 10.35 L 19.95 7.45 L 19.60 7.45 A 1.05 1.05 0 0 1 19.60 5.35 Z M 11.30 14.60 L 12.30 14.60 A 1.50 1.50 0 0 1 13.80 16.10 L 13.80 20.10 A 1.50 1.50 0 0 1 12.30 21.60 L 11.30 21.60 A 1.50 1.50 0 0 1 9.80 20.10 L 9.80 16.10 A 1.50 1.50 0 0 1 11.30 14.60 Z M 5.65 3.95 L 17.25 3.95 A 2.40 2.40 0 0 1 19.65 6.35 L 19.65 7.95 A 2.40 2.40 0 0 1 17.25 10.35 L 5.65 10.35 A 2.40 2.40 0 0 1 3.25 7.95 L 3.25 6.35 A 2.40 2.40 0 0 1 5.65 3.95 Z',
          fill: 'url(#gicon-paint-roller-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-paint-roller-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-paint-roller-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 19.60 5.35 L 22.05 5.35 L 22.05 12.45 L 12.85 12.45 L 12.85 15.20 A 1.05 1.05 0 0 1 10.75 15.20 L 10.75 10.35 L 19.95 10.35 L 19.95 7.45 L 19.60 7.45 A 1.05 1.05 0 0 1 19.60 5.35 Z M 11.30 14.60 L 12.30 14.60 A 1.50 1.50 0 0 1 13.80 16.10 L 13.80 20.10 A 1.50 1.50 0 0 1 12.30 21.60 L 11.30 21.60 A 1.50 1.50 0 0 1 9.80 20.10 L 9.80 16.10 A 1.50 1.50 0 0 1 11.30 14.60 Z M 5.65 3.95 L 17.25 3.95 A 2.40 2.40 0 0 1 19.65 6.35 L 19.65 7.95 A 2.40 2.40 0 0 1 17.25 10.35 L 5.65 10.35 A 2.40 2.40 0 0 1 3.25 7.95 L 3.25 6.35 A 2.40 2.40 0 0 1 5.65 3.95 Z',
              fill: 'url(#gicon-paint-roller-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.00 3.20 L 16.60 3.20 A 2.40 2.40 0 0 1 19.00 5.60 L 19.00 7.20 A 2.40 2.40 0 0 1 16.60 9.60 L 5.00 9.60 A 2.40 2.40 0 0 1 2.60 7.20 L 2.60 5.60 A 2.40 2.40 0 0 1 5.00 3.20 Z',
      fill: 'url(#gicon-paint-roller-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.00 3.20 L 16.60 3.20 A 2.40 2.40 0 0 1 19.00 5.60 L 19.00 7.20 A 2.40 2.40 0 0 1 16.60 9.60 L 5.00 9.60 A 2.40 2.40 0 0 1 2.60 7.20 L 2.60 5.60 A 2.40 2.40 0 0 1 5.00 3.20 Z M 5.00 3.95 A 1.65 1.65 0 0 0 3.35 5.60 L 3.35 7.20 A 1.65 1.65 0 0 0 5.00 8.85 L 16.60 8.85 A 1.65 1.65 0 0 0 18.25 7.20 L 18.25 5.60 A 1.65 1.65 0 0 0 16.60 3.95 Z',
      fill: 'url(#gicon-paint-roller-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
