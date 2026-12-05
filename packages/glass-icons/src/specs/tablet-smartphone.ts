import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'tablet-smartphone',
  name: 'Tablet smartphone',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-tablet-smartphone-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-tablet-smartphone-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 14.60 7.00 L 19.20 7.00 A 2.40 2.40 0 0 1 21.60 9.40 L 21.60 19.00 A 2.40 2.40 0 0 1 19.20 21.40 L 14.60 21.40 A 2.40 2.40 0 0 1 12.20 19.00 L 12.20 9.40 A 2.40 2.40 0 0 1 14.60 7.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-tablet-smartphone-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 14.60 7.00 L 19.20 7.00 A 2.40 2.40 0 0 1 21.60 9.40 L 21.60 19.00 A 2.40 2.40 0 0 1 19.20 21.40 L 14.60 21.40 A 2.40 2.40 0 0 1 12.20 19.00 L 12.20 9.40 A 2.40 2.40 0 0 1 14.60 7.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tablet-smartphone-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tablet-smartphone-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tablet-smartphone-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 15.93,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tablet-smartphone-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 18.1,
      x2: 0,
      y2: 19.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-tablet-smartphone-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.20 2.80 L 13.00 2.80 A 2.80 2.80 0 0 1 15.80 5.60 L 15.80 17.40 A 2.80 2.80 0 0 1 13.00 20.20 L 5.20 20.20 A 2.80 2.80 0 0 1 2.40 17.40 L 2.40 5.60 A 2.80 2.80 0 0 1 5.20 2.80 Z M 15.20 7.60 L 19.80 7.60 A 2.40 2.40 0 0 1 22.20 10.00 L 22.20 19.60 A 2.40 2.40 0 0 1 19.80 22.00 L 15.20 22.00 A 2.40 2.40 0 0 1 12.80 19.60 L 12.80 10.00 A 2.40 2.40 0 0 1 15.20 7.60 Z',
          fill: 'url(#gicon-tablet-smartphone-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tablet-smartphone-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-tablet-smartphone-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.20 2.80 L 13.00 2.80 A 2.80 2.80 0 0 1 15.80 5.60 L 15.80 17.40 A 2.80 2.80 0 0 1 13.00 20.20 L 5.20 20.20 A 2.80 2.80 0 0 1 2.40 17.40 L 2.40 5.60 A 2.80 2.80 0 0 1 5.20 2.80 Z M 15.20 7.60 L 19.80 7.60 A 2.40 2.40 0 0 1 22.20 10.00 L 22.20 19.60 A 2.40 2.40 0 0 1 19.80 22.00 L 15.20 22.00 A 2.40 2.40 0 0 1 12.80 19.60 L 12.80 10.00 A 2.40 2.40 0 0 1 15.20 7.60 Z',
              fill: 'url(#gicon-tablet-smartphone-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 14.60 7.00 L 19.20 7.00 A 2.40 2.40 0 0 1 21.60 9.40 L 21.60 19.00 A 2.40 2.40 0 0 1 19.20 21.40 L 14.60 21.40 A 2.40 2.40 0 0 1 12.20 19.00 L 12.20 9.40 A 2.40 2.40 0 0 1 14.60 7.00 Z',
      fill: 'url(#gicon-tablet-smartphone-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.60 7.00 L 19.20 7.00 A 2.40 2.40 0 0 1 21.60 9.40 L 21.60 19.00 A 2.40 2.40 0 0 1 19.20 21.40 L 14.60 21.40 A 2.40 2.40 0 0 1 12.20 19.00 L 12.20 9.40 A 2.40 2.40 0 0 1 14.60 7.00 Z M 14.60 7.75 A 1.65 1.65 0 0 0 12.95 9.40 L 12.95 19.00 A 1.65 1.65 0 0 0 14.60 20.65 L 19.20 20.65 A 1.65 1.65 0 0 0 20.85 19.00 L 20.85 9.40 A 1.65 1.65 0 0 0 19.20 7.75 Z',
      fill: 'url(#gicon-tablet-smartphone-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 16.00 19.00 A 0.90 0.90 0 1 1 17.80 19.00 A 0.90 0.90 0 1 1 16.00 19.00 Z',
      fill: 'url(#gicon-tablet-smartphone-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
