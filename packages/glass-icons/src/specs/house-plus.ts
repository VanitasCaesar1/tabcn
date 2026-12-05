import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'house-plus',
  name: 'House plus',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-house-plus-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-house-plus-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.40 4.13 Q 10.80 3.00 12.20 4.13 L 17.91 8.72 Q 19.00 9.60 19.00 11.00 L 19.00 17.00 Q 19.00 19.40 16.60 19.40 L 5.00 19.40 Q 2.60 19.40 2.60 17.00 L 2.60 11.00 Q 2.60 9.60 3.69 8.72 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-house-plus-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.40 4.13 Q 10.80 3.00 12.20 4.13 L 17.91 8.72 Q 19.00 9.60 19.00 11.00 L 19.00 17.00 Q 19.00 19.40 16.60 19.40 L 5.00 19.40 Q 2.60 19.40 2.60 17.00 L 2.60 11.00 Q 2.60 9.60 3.69 8.72 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-house-plus-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.7,
      x2: 0,
      y2: 20.1,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-house-plus-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-house-plus-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 13.17,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-house-plus-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-house-plus-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-house-plus-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.05 4.83 Q 11.45 3.70 12.85 4.83 L 18.56 9.42 Q 19.65 10.30 19.65 11.70 L 19.65 17.70 Q 19.65 20.10 17.25 20.10 L 5.65 20.10 Q 3.25 20.10 3.25 17.70 L 3.25 11.70 Q 3.25 10.30 4.34 9.42 Z',
          fill: 'url(#gicon-house-plus-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-house-plus-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-house-plus-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.05 4.83 Q 11.45 3.70 12.85 4.83 L 18.56 9.42 Q 19.65 10.30 19.65 11.70 L 19.65 17.70 Q 19.65 20.10 17.25 20.10 L 5.65 20.10 Q 3.25 20.10 3.25 17.70 L 3.25 11.70 Q 3.25 10.30 4.34 9.42 Z',
              fill: 'url(#gicon-house-plus-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.40 4.13 Q 10.80 3.00 12.20 4.13 L 17.91 8.72 Q 19.00 9.60 19.00 11.00 L 19.00 17.00 Q 19.00 19.40 16.60 19.40 L 5.00 19.40 Q 2.60 19.40 2.60 17.00 L 2.60 11.00 Q 2.60 9.60 3.69 8.72 Z',
      fill: 'url(#gicon-house-plus-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.40 4.13 Q 10.80 3.00 12.20 4.13 L 17.91 8.72 Q 19.00 9.60 19.00 11.00 L 19.00 17.00 Q 19.00 19.40 16.60 19.40 L 5.00 19.40 Q 2.60 19.40 2.60 17.00 L 2.60 11.00 Q 2.60 9.60 3.69 8.72 Z M 4.03 9.41 Q 3.35 9.96 3.35 10.83 L 3.35 16.77 Q 3.35 18.65 5.22 18.65 L 16.38 18.65 Q 18.25 18.65 18.25 16.77 L 18.25 10.83 Q 18.25 9.96 17.57 9.41 L 11.79 4.76 Q 10.80 3.96 9.81 4.76 Z',
      fill: 'url(#gicon-house-plus-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.20 18.00 A 3.80 3.80 0 1 1 21.80 18.00 A 3.80 3.80 0 1 1 14.20 18.00 Z',
      fill: 'url(#gicon-house-plus-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 17.32 16.00 A 0.68 0.68 0 0 1 18.68 16.00 L 18.68 17.32 L 20.00 17.32 A 0.68 0.68 0 0 1 20.00 18.68 L 18.68 18.68 L 18.68 20.00 A 0.68 0.68 0 0 1 17.32 20.00 L 17.32 18.68 L 16.00 18.68 A 0.68 0.68 0 0 1 16.00 17.32 L 17.32 17.32 Z',
      fill: 'url(#gicon-house-plus-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
