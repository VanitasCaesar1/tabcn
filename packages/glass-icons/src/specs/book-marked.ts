import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'book-marked',
  name: 'Book marked',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-book-marked-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-book-marked-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.00 3.20 L 15.20 3.20 A 2.80 2.80 0 0 1 18.00 6.00 L 18.00 18.80 A 2.80 2.80 0 0 1 15.20 21.60 L 7.00 21.60 A 2.80 2.80 0 0 1 4.20 18.80 L 4.20 6.00 A 2.80 2.80 0 0 1 7.00 3.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-book-marked-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.00 3.20 L 15.20 3.20 A 2.80 2.80 0 0 1 18.00 6.00 L 18.00 18.80 A 2.80 2.80 0 0 1 15.20 21.60 L 7.00 21.60 A 2.80 2.80 0 0 1 4.20 18.80 L 4.20 6.00 A 2.80 2.80 0 0 1 7.00 3.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-book-marked-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-book-marked-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-book-marked-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 14.61,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-book-marked-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 11.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-book-marked-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.00 2.20 L 17.00 2.20 A 2.80 2.80 0 0 1 19.80 5.00 L 19.80 17.80 A 2.80 2.80 0 0 1 17.00 20.60 L 9.00 20.60 A 2.80 2.80 0 0 1 6.20 17.80 L 6.20 5.00 A 2.80 2.80 0 0 1 9.00 2.20 Z',
          fill: 'url(#gicon-book-marked-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-book-marked-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-book-marked-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.00 2.20 L 17.00 2.20 A 2.80 2.80 0 0 1 19.80 5.00 L 19.80 17.80 A 2.80 2.80 0 0 1 17.00 20.60 L 9.00 20.60 A 2.80 2.80 0 0 1 6.20 17.80 L 6.20 5.00 A 2.80 2.80 0 0 1 9.00 2.20 Z',
              fill: 'url(#gicon-book-marked-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.00 3.20 L 15.20 3.20 A 2.80 2.80 0 0 1 18.00 6.00 L 18.00 18.80 A 2.80 2.80 0 0 1 15.20 21.60 L 7.00 21.60 A 2.80 2.80 0 0 1 4.20 18.80 L 4.20 6.00 A 2.80 2.80 0 0 1 7.00 3.20 Z',
      fill: 'url(#gicon-book-marked-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.00 3.20 L 15.20 3.20 A 2.80 2.80 0 0 1 18.00 6.00 L 18.00 18.80 A 2.80 2.80 0 0 1 15.20 21.60 L 7.00 21.60 A 2.80 2.80 0 0 1 4.20 18.80 L 4.20 6.00 A 2.80 2.80 0 0 1 7.00 3.20 Z M 7.00 3.95 A 2.05 2.05 0 0 0 4.95 6.00 L 4.95 18.80 A 2.05 2.05 0 0 0 7.00 20.85 L 15.20 20.85 A 2.05 2.05 0 0 0 17.25 18.80 L 17.25 6.00 A 2.05 2.05 0 0 0 15.20 3.95 Z',
      fill: 'url(#gicon-book-marked-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.60 3.75 Q 11.60 3.20 12.15 3.20 L 15.25 3.20 Q 15.80 3.20 15.80 3.75 L 15.80 10.85 Q 15.80 11.40 15.38 11.04 L 14.12 9.96 Q 13.70 9.60 13.28 9.96 L 12.02 11.04 Q 11.60 11.40 11.60 10.85 Z',
      fill: 'url(#gicon-book-marked-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
