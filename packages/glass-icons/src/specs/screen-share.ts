import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'screen-share',
  name: 'Screen share',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-screen-share-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-screen-share-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.20 4.80 L 17.80 4.80 A 2.20 2.20 0 0 1 20.00 7.00 L 20.00 13.80 A 2.20 2.20 0 0 1 17.80 16.00 L 6.20 16.00 A 2.20 2.20 0 0 1 4.00 13.80 L 4.00 7.00 A 2.20 2.20 0 0 1 6.20 4.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-screen-share-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.20 4.80 L 17.80 4.80 A 2.20 2.20 0 0 1 20.00 7.00 L 20.00 13.80 A 2.20 2.20 0 0 1 17.80 16.00 L 6.20 16.00 A 2.20 2.20 0 0 1 4.00 13.80 L 4.00 7.00 A 2.20 2.20 0 0 1 6.20 4.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-screen-share-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-screen-share-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 17,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-screen-share-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-screen-share-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 11.74,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-screen-share-glass-f0',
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
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-screen-share-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.60 3.00 L 18.40 3.00 A 3.40 3.40 0 0 1 21.80 6.40 L 21.80 14.40 A 3.40 3.40 0 0 1 18.40 17.80 L 5.60 17.80 A 3.40 3.40 0 0 1 2.20 14.40 L 2.20 6.40 A 3.40 3.40 0 0 1 5.60 3.00 Z',
          fill: 'url(#gicon-screen-share-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-screen-share-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.70 17.00 L 13.30 17.00 A 1.10 1.10 0 0 1 14.40 18.10 L 14.40 19.70 A 1.10 1.10 0 0 1 13.30 20.80 L 10.70 20.80 A 1.10 1.10 0 0 1 9.60 19.70 L 9.60 18.10 A 1.10 1.10 0 0 1 10.70 17.00 Z M 7.90 19.40 L 16.10 19.40 A 1.10 1.10 0 0 1 17.20 20.50 L 17.20 20.50 A 1.10 1.10 0 0 1 16.10 21.60 L 7.90 21.60 A 1.10 1.10 0 0 1 6.80 20.50 L 6.80 20.50 A 1.10 1.10 0 0 1 7.90 19.40 Z',
          fill: 'url(#gicon-screen-share-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-screen-share-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-screen-share-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.60 3.00 L 18.40 3.00 A 3.40 3.40 0 0 1 21.80 6.40 L 21.80 14.40 A 3.40 3.40 0 0 1 18.40 17.80 L 5.60 17.80 A 3.40 3.40 0 0 1 2.20 14.40 L 2.20 6.40 A 3.40 3.40 0 0 1 5.60 3.00 Z',
              fill: 'url(#gicon-screen-share-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 10.70 17.00 L 13.30 17.00 A 1.10 1.10 0 0 1 14.40 18.10 L 14.40 19.70 A 1.10 1.10 0 0 1 13.30 20.80 L 10.70 20.80 A 1.10 1.10 0 0 1 9.60 19.70 L 9.60 18.10 A 1.10 1.10 0 0 1 10.70 17.00 Z M 7.90 19.40 L 16.10 19.40 A 1.10 1.10 0 0 1 17.20 20.50 L 17.20 20.50 A 1.10 1.10 0 0 1 16.10 21.60 L 7.90 21.60 A 1.10 1.10 0 0 1 6.80 20.50 L 6.80 20.50 A 1.10 1.10 0 0 1 7.90 19.40 Z',
              fill: 'url(#gicon-screen-share-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.20 4.80 L 17.80 4.80 A 2.20 2.20 0 0 1 20.00 7.00 L 20.00 13.80 A 2.20 2.20 0 0 1 17.80 16.00 L 6.20 16.00 A 2.20 2.20 0 0 1 4.00 13.80 L 4.00 7.00 A 2.20 2.20 0 0 1 6.20 4.80 Z',
      fill: 'url(#gicon-screen-share-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.20 4.80 L 17.80 4.80 A 2.20 2.20 0 0 1 20.00 7.00 L 20.00 13.80 A 2.20 2.20 0 0 1 17.80 16.00 L 6.20 16.00 A 2.20 2.20 0 0 1 4.00 13.80 L 4.00 7.00 A 2.20 2.20 0 0 1 6.20 4.80 Z M 6.20 5.55 A 1.45 1.45 0 0 0 4.75 7.00 L 4.75 13.80 A 1.45 1.45 0 0 0 6.20 15.25 L 17.80 15.25 A 1.45 1.45 0 0 0 19.25 13.80 L 19.25 7.00 A 1.45 1.45 0 0 0 17.80 5.55 Z',
      fill: 'url(#gicon-screen-share-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.07 13.47 Q 9.71 14.11 10.34 13.47 L 13.18 10.63 Q 13.50 10.31 13.82 10.63 L 14.39 11.20 Q 14.92 11.73 14.96 10.98 L 15.15 7.95 Q 15.20 7.20 14.45 7.25 L 11.42 7.44 Q 10.67 7.48 11.20 8.01 L 11.77 8.58 Q 12.09 8.90 11.77 9.22 L 8.93 12.06 Q 8.29 12.69 8.93 13.33 Z',
      fill: 'url(#gicon-screen-share-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
