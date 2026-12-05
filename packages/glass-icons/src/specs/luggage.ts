import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'luggage',
  name: 'Luggage',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-luggage-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-luggage-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.00 5.80 L 16.00 5.80 A 3.40 3.40 0 0 1 19.40 9.20 L 19.40 17.00 A 3.40 3.40 0 0 1 16.00 20.40 L 8.00 20.40 A 3.40 3.40 0 0 1 4.60 17.00 L 4.60 9.20 A 3.40 3.40 0 0 1 8.00 5.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-luggage-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.00 5.80 L 16.00 5.80 A 3.40 3.40 0 0 1 19.40 9.20 L 19.40 17.00 A 3.40 3.40 0 0 1 16.00 20.40 L 8.00 20.40 A 3.40 3.40 0 0 1 4.60 17.00 L 4.60 9.20 A 3.40 3.40 0 0 1 8.00 5.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-luggage-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 22.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-luggage-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-luggage-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 14.85,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-luggage-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-luggage-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.20 2.20 L 13.80 2.20 A 1.60 1.60 0 0 1 15.40 3.80 L 15.40 6.20 A 1.60 1.60 0 0 1 13.80 7.80 L 10.20 7.80 A 1.60 1.60 0 0 1 8.60 6.20 L 8.60 3.80 A 1.60 1.60 0 0 1 10.20 2.20 Z M 5.70 20.60 A 1.70 1.70 0 1 1 9.10 20.60 A 1.70 1.70 0 1 1 5.70 20.60 Z M 14.90 20.60 A 1.70 1.70 0 1 1 18.30 20.60 A 1.70 1.70 0 1 1 14.90 20.60 Z',
          fill: 'url(#gicon-luggage-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-luggage-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-luggage-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.20 2.20 L 13.80 2.20 A 1.60 1.60 0 0 1 15.40 3.80 L 15.40 6.20 A 1.60 1.60 0 0 1 13.80 7.80 L 10.20 7.80 A 1.60 1.60 0 0 1 8.60 6.20 L 8.60 3.80 A 1.60 1.60 0 0 1 10.20 2.20 Z M 5.70 20.60 A 1.70 1.70 0 1 1 9.10 20.60 A 1.70 1.70 0 1 1 5.70 20.60 Z M 14.90 20.60 A 1.70 1.70 0 1 1 18.30 20.60 A 1.70 1.70 0 1 1 14.90 20.60 Z',
              fill: 'url(#gicon-luggage-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.00 5.80 L 16.00 5.80 A 3.40 3.40 0 0 1 19.40 9.20 L 19.40 17.00 A 3.40 3.40 0 0 1 16.00 20.40 L 8.00 20.40 A 3.40 3.40 0 0 1 4.60 17.00 L 4.60 9.20 A 3.40 3.40 0 0 1 8.00 5.80 Z',
      fill: 'url(#gicon-luggage-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.00 5.80 L 16.00 5.80 A 3.40 3.40 0 0 1 19.40 9.20 L 19.40 17.00 A 3.40 3.40 0 0 1 16.00 20.40 L 8.00 20.40 A 3.40 3.40 0 0 1 4.60 17.00 L 4.60 9.20 A 3.40 3.40 0 0 1 8.00 5.80 Z M 8.00 6.55 A 2.65 2.65 0 0 0 5.35 9.20 L 5.35 17.00 A 2.65 2.65 0 0 0 8.00 19.65 L 16.00 19.65 A 2.65 2.65 0 0 0 18.65 17.00 L 18.65 9.20 A 2.65 2.65 0 0 0 16.00 6.55 Z',
      fill: 'url(#gicon-luggage-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.40 9.00 L 9.40 9.00 A 0.80 0.80 0 0 1 10.20 9.80 L 10.20 16.40 A 0.80 0.80 0 0 1 9.40 17.20 L 9.40 17.20 A 0.80 0.80 0 0 1 8.60 16.40 L 8.60 9.80 A 0.80 0.80 0 0 1 9.40 9.00 Z M 14.60 9.00 L 14.60 9.00 A 0.80 0.80 0 0 1 15.40 9.80 L 15.40 16.40 A 0.80 0.80 0 0 1 14.60 17.20 L 14.60 17.20 A 0.80 0.80 0 0 1 13.80 16.40 L 13.80 9.80 A 0.80 0.80 0 0 1 14.60 9.00 Z',
      fill: 'url(#gicon-luggage-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
