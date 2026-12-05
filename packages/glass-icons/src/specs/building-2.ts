import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'building-2',
  name: 'Building 2',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-building-2-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-building-2-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.60 2.80 L 15.40 2.80 A 2.40 2.40 0 0 1 17.80 5.20 L 17.80 18.80 A 2.40 2.40 0 0 1 15.40 21.20 L 8.60 21.20 A 2.40 2.40 0 0 1 6.20 18.80 L 6.20 5.20 A 2.40 2.40 0 0 1 8.60 2.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-building-2-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.60 2.80 L 15.40 2.80 A 2.40 2.40 0 0 1 17.80 5.20 L 17.80 18.80 A 2.40 2.40 0 0 1 15.40 21.20 L 8.60 21.20 A 2.40 2.40 0 0 1 6.20 18.80 L 6.20 5.20 A 2.40 2.40 0 0 1 8.60 2.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-building-2-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-building-2-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-building-2-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 14.21,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-building-2-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-building-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.20 9.60 L 6.40 9.60 A 1.80 1.80 0 0 1 8.20 11.40 L 8.20 19.40 A 1.80 1.80 0 0 1 6.40 21.20 L 4.20 21.20 A 1.80 1.80 0 0 1 2.40 19.40 L 2.40 11.40 A 1.80 1.80 0 0 1 4.20 9.60 Z M 17.60 8.20 L 19.80 8.20 A 1.80 1.80 0 0 1 21.60 10.00 L 21.60 19.40 A 1.80 1.80 0 0 1 19.80 21.20 L 17.60 21.20 A 1.80 1.80 0 0 1 15.80 19.40 L 15.80 10.00 A 1.80 1.80 0 0 1 17.60 8.20 Z M 9.20 3.40 L 15.80 3.40 A 2.40 2.40 0 0 1 18.20 5.80 L 18.20 19.40 A 2.40 2.40 0 0 1 15.80 21.80 L 9.20 21.80 A 2.40 2.40 0 0 1 6.80 19.40 L 6.80 5.80 A 2.40 2.40 0 0 1 9.20 3.40 Z',
          fill: 'url(#gicon-building-2-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-building-2-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-building-2-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.20 9.60 L 6.40 9.60 A 1.80 1.80 0 0 1 8.20 11.40 L 8.20 19.40 A 1.80 1.80 0 0 1 6.40 21.20 L 4.20 21.20 A 1.80 1.80 0 0 1 2.40 19.40 L 2.40 11.40 A 1.80 1.80 0 0 1 4.20 9.60 Z M 17.60 8.20 L 19.80 8.20 A 1.80 1.80 0 0 1 21.60 10.00 L 21.60 19.40 A 1.80 1.80 0 0 1 19.80 21.20 L 17.60 21.20 A 1.80 1.80 0 0 1 15.80 19.40 L 15.80 10.00 A 1.80 1.80 0 0 1 17.60 8.20 Z M 9.20 3.40 L 15.80 3.40 A 2.40 2.40 0 0 1 18.20 5.80 L 18.20 19.40 A 2.40 2.40 0 0 1 15.80 21.80 L 9.20 21.80 A 2.40 2.40 0 0 1 6.80 19.40 L 6.80 5.80 A 2.40 2.40 0 0 1 9.20 3.40 Z',
              fill: 'url(#gicon-building-2-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.60 2.80 L 15.40 2.80 A 2.40 2.40 0 0 1 17.80 5.20 L 17.80 18.80 A 2.40 2.40 0 0 1 15.40 21.20 L 8.60 21.20 A 2.40 2.40 0 0 1 6.20 18.80 L 6.20 5.20 A 2.40 2.40 0 0 1 8.60 2.80 Z',
      fill: 'url(#gicon-building-2-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.60 2.80 L 15.40 2.80 A 2.40 2.40 0 0 1 17.80 5.20 L 17.80 18.80 A 2.40 2.40 0 0 1 15.40 21.20 L 8.60 21.20 A 2.40 2.40 0 0 1 6.20 18.80 L 6.20 5.20 A 2.40 2.40 0 0 1 8.60 2.80 Z M 8.60 3.55 A 1.65 1.65 0 0 0 6.95 5.20 L 6.95 18.80 A 1.65 1.65 0 0 0 8.60 20.45 L 15.40 20.45 A 1.65 1.65 0 0 0 17.05 18.80 L 17.05 5.20 A 1.65 1.65 0 0 0 15.40 3.55 Z',
      fill: 'url(#gicon-building-2-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.60 6.00 L 10.40 6.00 A 0.60 0.60 0 0 1 11.00 6.60 L 11.00 7.60 A 0.60 0.60 0 0 1 10.40 8.20 L 9.60 8.20 A 0.60 0.60 0 0 1 9.00 7.60 L 9.00 6.60 A 0.60 0.60 0 0 1 9.60 6.00 Z M 13.60 6.00 L 14.40 6.00 A 0.60 0.60 0 0 1 15.00 6.60 L 15.00 7.60 A 0.60 0.60 0 0 1 14.40 8.20 L 13.60 8.20 A 0.60 0.60 0 0 1 13.00 7.60 L 13.00 6.60 A 0.60 0.60 0 0 1 13.60 6.00 Z M 9.60 10.20 L 10.40 10.20 A 0.60 0.60 0 0 1 11.00 10.80 L 11.00 11.80 A 0.60 0.60 0 0 1 10.40 12.40 L 9.60 12.40 A 0.60 0.60 0 0 1 9.00 11.80 L 9.00 10.80 A 0.60 0.60 0 0 1 9.60 10.20 Z M 13.60 10.20 L 14.40 10.20 A 0.60 0.60 0 0 1 15.00 10.80 L 15.00 11.80 A 0.60 0.60 0 0 1 14.40 12.40 L 13.60 12.40 A 0.60 0.60 0 0 1 13.00 11.80 L 13.00 10.80 A 0.60 0.60 0 0 1 13.60 10.20 Z M 11.60 15.60 L 12.40 15.60 A 1.00 1.00 0 0 1 13.40 16.60 L 13.40 20.00 A 1.00 1.00 0 0 1 12.40 21.00 L 11.60 21.00 A 1.00 1.00 0 0 1 10.60 20.00 L 10.60 16.60 A 1.00 1.00 0 0 1 11.60 15.60 Z',
      fill: 'url(#gicon-building-2-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
