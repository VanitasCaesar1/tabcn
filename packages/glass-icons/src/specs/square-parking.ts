import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'square-parking',
  name: 'Square parking',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-square-parking-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-square-parking-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.60 2.60 L 17.40 2.60 A 4.00 4.00 0 0 1 21.40 6.60 L 21.40 17.40 A 4.00 4.00 0 0 1 17.40 21.40 L 6.60 21.40 A 4.00 4.00 0 0 1 2.60 17.40 L 2.60 6.60 A 4.00 4.00 0 0 1 6.60 2.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-square-parking-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.60 2.60 L 17.40 2.60 A 4.00 4.00 0 0 1 21.40 6.60 L 21.40 17.40 A 4.00 4.00 0 0 1 17.40 21.40 L 6.60 21.40 A 4.00 4.00 0 0 1 2.60 17.40 L 2.60 6.60 A 4.00 4.00 0 0 1 6.60 2.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-parking-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-parking-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-parking-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 14.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-parking-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 17.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-parking-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 11.2,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-square-parking-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.20 3.20 L 18.00 3.20 A 4.00 4.00 0 0 1 22.00 7.20 L 22.00 18.00 A 4.00 4.00 0 0 1 18.00 22.00 L 7.20 22.00 A 4.00 4.00 0 0 1 3.20 18.00 L 3.20 7.20 A 4.00 4.00 0 0 1 7.20 3.20 Z',
          fill: 'url(#gicon-square-parking-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-square-parking-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-square-parking-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.20 3.20 L 18.00 3.20 A 4.00 4.00 0 0 1 22.00 7.20 L 22.00 18.00 A 4.00 4.00 0 0 1 18.00 22.00 L 7.20 22.00 A 4.00 4.00 0 0 1 3.20 18.00 L 3.20 7.20 A 4.00 4.00 0 0 1 7.20 3.20 Z',
              fill: 'url(#gicon-square-parking-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.60 2.60 L 17.40 2.60 A 4.00 4.00 0 0 1 21.40 6.60 L 21.40 17.40 A 4.00 4.00 0 0 1 17.40 21.40 L 6.60 21.40 A 4.00 4.00 0 0 1 2.60 17.40 L 2.60 6.60 A 4.00 4.00 0 0 1 6.60 2.60 Z',
      fill: 'url(#gicon-square-parking-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 2.60 L 17.40 2.60 A 4.00 4.00 0 0 1 21.40 6.60 L 21.40 17.40 A 4.00 4.00 0 0 1 17.40 21.40 L 6.60 21.40 A 4.00 4.00 0 0 1 2.60 17.40 L 2.60 6.60 A 4.00 4.00 0 0 1 6.60 2.60 Z M 6.60 3.35 A 3.25 3.25 0 0 0 3.35 6.60 L 3.35 17.40 A 3.25 3.25 0 0 0 6.60 20.65 L 17.40 20.65 A 3.25 3.25 0 0 0 20.65 17.40 L 20.65 6.60 A 3.25 3.25 0 0 0 17.40 3.35 Z',
      fill: 'url(#gicon-square-parking-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.10 6.80 L 9.30 6.80 A 1.10 1.10 0 0 1 10.40 7.90 L 10.40 16.30 A 1.10 1.10 0 0 1 9.30 17.40 L 9.10 17.40 A 1.10 1.10 0 0 1 8.00 16.30 L 8.00 7.90 A 1.10 1.10 0 0 1 9.10 6.80 Z M 9.40 7.40 Q 9.40 6.80 10.00 6.80 L 12.80 6.80 Q 14.40 6.80 15.30 7.61 L 15.50 7.79 Q 16.40 8.60 16.40 9.86 L 16.40 10.14 Q 16.40 11.40 15.50 12.21 L 15.30 12.39 Q 14.40 13.20 12.80 13.20 L 10.00 13.20 Q 9.40 13.20 9.40 12.60 Z',
      fill: 'url(#gicon-square-parking-glass-f0)',
      fillRule: 'nonzero',
    },
    {
      tag: 'path',
      d: 'M 11.50 8.80 L 12.90 8.80 A 1.10 1.10 0 0 1 14.00 9.90 L 14.00 10.10 A 1.10 1.10 0 0 1 12.90 11.20 L 11.50 11.20 A 1.10 1.10 0 0 1 10.40 10.10 L 10.40 9.90 A 1.10 1.10 0 0 1 11.50 8.80 Z',
      fill: 'url(#gicon-square-parking-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
