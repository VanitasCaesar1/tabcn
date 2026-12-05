import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'cassette-tape',
  name: 'Cassette tape',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-cassette-tape-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-cassette-tape-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.60 5.60 L 18.40 5.60 A 2.40 2.40 0 0 1 20.80 8.00 L 20.80 16.00 A 2.40 2.40 0 0 1 18.40 18.40 L 5.60 18.40 A 2.40 2.40 0 0 1 3.20 16.00 L 3.20 8.00 A 2.40 2.40 0 0 1 5.60 5.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-cassette-tape-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.60 5.60 L 18.40 5.60 A 2.40 2.40 0 0 1 20.80 8.00 L 20.80 16.00 A 2.40 2.40 0 0 1 18.40 18.40 L 5.60 18.40 A 2.40 2.40 0 0 1 3.20 16.00 L 3.20 8.00 A 2.40 2.40 0 0 1 5.60 5.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cassette-tape-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cassette-tape-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 18.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cassette-tape-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 13.54,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cassette-tape-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.7,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-cassette-tape-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.40 4.60 L 18.60 4.60 A 3.20 3.20 0 0 1 21.80 7.80 L 21.80 16.20 A 3.20 3.20 0 0 1 18.60 19.40 L 5.40 19.40 A 3.20 3.20 0 0 1 2.20 16.20 L 2.20 7.80 A 3.20 3.20 0 0 1 5.40 4.60 Z',
          fill: 'url(#gicon-cassette-tape-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-cassette-tape-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-cassette-tape-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.40 4.60 L 18.60 4.60 A 3.20 3.20 0 0 1 21.80 7.80 L 21.80 16.20 A 3.20 3.20 0 0 1 18.60 19.40 L 5.40 19.40 A 3.20 3.20 0 0 1 2.20 16.20 L 2.20 7.80 A 3.20 3.20 0 0 1 5.40 4.60 Z',
              fill: 'url(#gicon-cassette-tape-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.60 5.60 L 18.40 5.60 A 2.40 2.40 0 0 1 20.80 8.00 L 20.80 16.00 A 2.40 2.40 0 0 1 18.40 18.40 L 5.60 18.40 A 2.40 2.40 0 0 1 3.20 16.00 L 3.20 8.00 A 2.40 2.40 0 0 1 5.60 5.60 Z',
      fill: 'url(#gicon-cassette-tape-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 5.60 L 18.40 5.60 A 2.40 2.40 0 0 1 20.80 8.00 L 20.80 16.00 A 2.40 2.40 0 0 1 18.40 18.40 L 5.60 18.40 A 2.40 2.40 0 0 1 3.20 16.00 L 3.20 8.00 A 2.40 2.40 0 0 1 5.60 5.60 Z M 5.60 6.35 A 1.65 1.65 0 0 0 3.95 8.00 L 3.95 16.00 A 1.65 1.65 0 0 0 5.60 17.65 L 18.40 17.65 A 1.65 1.65 0 0 0 20.05 16.00 L 20.05 8.00 A 1.65 1.65 0 0 0 18.40 6.35 Z',
      fill: 'url(#gicon-cassette-tape-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.50 11.00 A 2.30 2.30 0 1 1 10.10 11.00 A 2.30 2.30 0 1 1 5.50 11.00 Z M 6.80 11.00 A 1.00 1.00 0 1 0 8.80 11.00 A 1.00 1.00 0 1 0 6.80 11.00 Z M 13.90 11.00 A 2.30 2.30 0 1 1 18.50 11.00 A 2.30 2.30 0 1 1 13.90 11.00 Z M 15.20 11.00 A 1.00 1.00 0 1 0 17.20 11.00 A 1.00 1.00 0 1 0 15.20 11.00 Z M 8.30 10.20 L 15.70 10.20 A 0.50 0.50 0 0 1 16.20 10.70 L 16.20 11.30 A 0.50 0.50 0 0 1 15.70 11.80 L 8.30 11.80 A 0.50 0.50 0 0 1 7.80 11.30 L 7.80 10.70 A 0.50 0.50 0 0 1 8.30 10.20 Z M 7.40 17.80 Q 6.80 17.80 7.05 17.26 L 7.86 15.52 Q 8.20 14.80 9.00 14.80 L 15.00 14.80 Q 15.80 14.80 16.14 15.52 L 16.95 17.26 Q 17.20 17.80 16.60 17.80 Z',
      fill: 'url(#gicon-cassette-tape-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
