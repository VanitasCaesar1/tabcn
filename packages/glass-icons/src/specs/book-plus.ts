import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'book-plus',
  name: 'Book plus',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-book-plus-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-book-plus-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.30 2.80 L 16.70 2.80 A 2.50 2.50 0 0 1 19.20 5.30 L 19.20 15.30 A 2.50 2.50 0 0 1 16.70 17.80 L 7.30 17.80 A 2.50 2.50 0 0 1 4.80 15.30 L 4.80 5.30 A 2.50 2.50 0 0 1 7.30 2.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-book-plus-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.30 2.80 L 16.70 2.80 A 2.50 2.50 0 0 1 19.20 5.30 L 19.20 15.30 A 2.50 2.50 0 0 1 16.70 17.80 L 7.30 17.80 A 2.50 2.50 0 0 1 4.80 15.30 L 4.80 5.30 A 2.50 2.50 0 0 1 7.30 2.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-book-plus-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-book-plus-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-book-plus-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 12.1,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-book-plus-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 13.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-book-plus-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 19.2,
      x2: 0,
      y2: 20.7,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-book-plus-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.00 2.00 L 17.00 2.00 A 3.20 3.20 0 0 1 20.20 5.20 L 20.20 18.60 A 3.20 3.20 0 0 1 17.00 21.80 L 7.00 21.80 A 3.20 3.20 0 0 1 3.80 18.60 L 3.80 5.20 A 3.20 3.20 0 0 1 7.00 2.00 Z',
          fill: 'url(#gicon-book-plus-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-book-plus-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-book-plus-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.00 2.00 L 17.00 2.00 A 3.20 3.20 0 0 1 20.20 5.20 L 20.20 18.60 A 3.20 3.20 0 0 1 17.00 21.80 L 7.00 21.80 A 3.20 3.20 0 0 1 3.80 18.60 L 3.80 5.20 A 3.20 3.20 0 0 1 7.00 2.00 Z',
              fill: 'url(#gicon-book-plus-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.30 2.80 L 16.70 2.80 A 2.50 2.50 0 0 1 19.20 5.30 L 19.20 15.30 A 2.50 2.50 0 0 1 16.70 17.80 L 7.30 17.80 A 2.50 2.50 0 0 1 4.80 15.30 L 4.80 5.30 A 2.50 2.50 0 0 1 7.30 2.80 Z',
      fill: 'url(#gicon-book-plus-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.30 2.80 L 16.70 2.80 A 2.50 2.50 0 0 1 19.20 5.30 L 19.20 15.30 A 2.50 2.50 0 0 1 16.70 17.80 L 7.30 17.80 A 2.50 2.50 0 0 1 4.80 15.30 L 4.80 5.30 A 2.50 2.50 0 0 1 7.30 2.80 Z M 7.30 3.55 A 1.75 1.75 0 0 0 5.55 5.30 L 5.55 15.30 A 1.75 1.75 0 0 0 7.30 17.05 L 16.70 17.05 A 1.75 1.75 0 0 0 18.45 15.30 L 18.45 5.30 A 1.75 1.75 0 0 0 16.70 3.55 Z',
      fill: 'url(#gicon-book-plus-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.10 7.30 A 0.90 0.90 0 0 1 12.90 7.30 L 12.90 9.40 L 15.00 9.40 A 0.90 0.90 0 0 1 15.00 11.20 L 12.90 11.20 L 12.90 13.30 A 0.90 0.90 0 0 1 11.10 13.30 L 11.10 11.20 L 9.00 11.20 A 0.90 0.90 0 0 1 9.00 9.40 L 11.10 9.40 Z',
      fill: 'url(#gicon-book-plus-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.95 19.00 L 17.45 19.00 A 0.75 0.75 0 0 1 18.20 19.75 L 18.20 19.75 A 0.75 0.75 0 0 1 17.45 20.50 L 7.95 20.50 A 0.75 0.75 0 0 1 7.20 19.75 L 7.20 19.75 A 0.75 0.75 0 0 1 7.95 19.00 Z',
      fill: 'url(#gicon-book-plus-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
