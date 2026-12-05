import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'corner-return',
  name: 'Corner return',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-corner-return-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-corner-return-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.50 4.00 L 16.50 4.00 A 3.50 3.50 0 0 1 20.00 7.50 L 20.00 16.50 A 3.50 3.50 0 0 1 16.50 20.00 L 7.50 20.00 A 3.50 3.50 0 0 1 4.00 16.50 L 4.00 7.50 A 3.50 3.50 0 0 1 7.50 4.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-corner-return-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.50 4.00 L 16.50 4.00 A 3.50 3.50 0 0 1 20.00 7.50 L 20.00 16.50 A 3.50 3.50 0 0 1 16.50 20.00 L 7.50 20.00 A 3.50 3.50 0 0 1 4.00 16.50 L 4.00 7.50 A 3.50 3.50 0 0 1 7.50 4.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-corner-return-glass-b0',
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
      id: 'gicon-corner-return-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-corner-return-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 13.92,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-corner-return-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.75,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-corner-return-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.20 2.40 L 16.80 2.40 A 4.80 4.80 0 0 1 21.60 7.20 L 21.60 16.80 A 4.80 4.80 0 0 1 16.80 21.60 L 7.20 21.60 A 4.80 4.80 0 0 1 2.40 16.80 L 2.40 7.20 A 4.80 4.80 0 0 1 7.20 2.40 Z',
          fill: 'url(#gicon-corner-return-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-corner-return-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-corner-return-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.20 2.40 L 16.80 2.40 A 4.80 4.80 0 0 1 21.60 7.20 L 21.60 16.80 A 4.80 4.80 0 0 1 16.80 21.60 L 7.20 21.60 A 4.80 4.80 0 0 1 2.40 16.80 L 2.40 7.20 A 4.80 4.80 0 0 1 7.20 2.40 Z',
              fill: 'url(#gicon-corner-return-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.50 4.00 L 16.50 4.00 A 3.50 3.50 0 0 1 20.00 7.50 L 20.00 16.50 A 3.50 3.50 0 0 1 16.50 20.00 L 7.50 20.00 A 3.50 3.50 0 0 1 4.00 16.50 L 4.00 7.50 A 3.50 3.50 0 0 1 7.50 4.00 Z',
      fill: 'url(#gicon-corner-return-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.50 4.00 L 16.50 4.00 A 3.50 3.50 0 0 1 20.00 7.50 L 20.00 16.50 A 3.50 3.50 0 0 1 16.50 20.00 L 7.50 20.00 A 3.50 3.50 0 0 1 4.00 16.50 L 4.00 7.50 A 3.50 3.50 0 0 1 7.50 4.00 Z M 7.50 4.75 A 2.75 2.75 0 0 0 4.75 7.50 L 4.75 16.50 A 2.75 2.75 0 0 0 7.50 19.25 L 16.50 19.25 A 2.75 2.75 0 0 0 19.25 16.50 L 19.25 7.50 A 2.75 2.75 0 0 0 16.50 4.75 Z',
      fill: 'url(#gicon-corner-return-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.05 7.60 L 17.05 14.45 L 8.60 14.45 A 0.85 0.85 0 0 1 8.60 12.75 L 15.35 12.75 L 15.35 7.60 A 0.85 0.85 0 0 1 17.05 7.60 Z M 7.72 13.99 Q 7.20 13.60 7.72 13.21 L 9.88 11.59 Q 10.40 11.20 10.40 11.85 L 10.40 15.35 Q 10.40 16.00 9.88 15.61 Z',
      fill: 'url(#gicon-corner-return-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
