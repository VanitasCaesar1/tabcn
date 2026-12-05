import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'swatch-book',
  name: 'Swatch book',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-swatch-book-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-swatch-book-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 2.80 L 8.60 2.80 A 2.60 2.60 0 0 1 11.20 5.40 L 11.20 18.60 A 2.60 2.60 0 0 1 8.60 21.20 L 5.40 21.20 A 2.60 2.60 0 0 1 2.80 18.60 L 2.80 5.40 A 2.60 2.60 0 0 1 5.40 2.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-swatch-book-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 2.80 L 8.60 2.80 A 2.60 2.60 0 0 1 11.20 5.40 L 11.20 18.60 A 2.60 2.60 0 0 1 8.60 21.20 L 5.40 21.20 A 2.60 2.60 0 0 1 2.80 18.60 L 2.80 5.40 A 2.60 2.60 0 0 1 5.40 2.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-swatch-book-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-swatch-book-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-swatch-book-glass-g0',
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
      id: 'gicon-swatch-book-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 14.21,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-swatch-book-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.6,
      x2: 0,
      y2: 18.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-swatch-book-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.40 13.00 L 19.20 13.00 A 2.40 2.40 0 0 1 21.60 15.40 L 21.60 18.80 A 2.40 2.40 0 0 1 19.20 21.20 L 10.40 21.20 A 2.40 2.40 0 0 1 8.00 18.80 L 8.00 15.40 A 2.40 2.40 0 0 1 10.40 13.00 Z',
          fill: 'url(#gicon-swatch-book-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-swatch-book-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.49 18.48 Q 10.60 17.40 11.69 15.49 L 16.51 7.11 Q 17.60 5.20 19.49 6.28 L 19.91 6.52 Q 21.80 7.60 20.71 9.51 L 15.89 17.89 Q 14.80 19.80 12.91 18.72 Z',
          fill: 'url(#gicon-swatch-book-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-swatch-book-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-swatch-book-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.40 13.00 L 19.20 13.00 A 2.40 2.40 0 0 1 21.60 15.40 L 21.60 18.80 A 2.40 2.40 0 0 1 19.20 21.20 L 10.40 21.20 A 2.40 2.40 0 0 1 8.00 18.80 L 8.00 15.40 A 2.40 2.40 0 0 1 10.40 13.00 Z',
              fill: 'url(#gicon-swatch-book-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 12.49 18.48 Q 10.60 17.40 11.69 15.49 L 16.51 7.11 Q 17.60 5.20 19.49 6.28 L 19.91 6.52 Q 21.80 7.60 20.71 9.51 L 15.89 17.89 Q 14.80 19.80 12.91 18.72 Z',
              fill: 'url(#gicon-swatch-book-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.40 2.80 L 8.60 2.80 A 2.60 2.60 0 0 1 11.20 5.40 L 11.20 18.60 A 2.60 2.60 0 0 1 8.60 21.20 L 5.40 21.20 A 2.60 2.60 0 0 1 2.80 18.60 L 2.80 5.40 A 2.60 2.60 0 0 1 5.40 2.80 Z',
      fill: 'url(#gicon-swatch-book-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 2.80 L 8.60 2.80 A 2.60 2.60 0 0 1 11.20 5.40 L 11.20 18.60 A 2.60 2.60 0 0 1 8.60 21.20 L 5.40 21.20 A 2.60 2.60 0 0 1 2.80 18.60 L 2.80 5.40 A 2.60 2.60 0 0 1 5.40 2.80 Z M 5.40 3.55 A 1.85 1.85 0 0 0 3.55 5.40 L 3.55 18.60 A 1.85 1.85 0 0 0 5.40 20.45 L 8.60 20.45 A 1.85 1.85 0 0 0 10.45 18.60 L 10.45 5.40 A 1.85 1.85 0 0 0 8.60 3.55 Z',
      fill: 'url(#gicon-swatch-book-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 17.00 A 1.40 1.40 0 1 1 8.40 17.00 A 1.40 1.40 0 1 1 5.60 17.00 Z',
      fill: 'url(#gicon-swatch-book-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
