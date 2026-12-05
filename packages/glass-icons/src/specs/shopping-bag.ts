import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'shopping-bag',
  name: 'Shopping bag',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-shopping-bag-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-shopping-bag-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.38 10.19 Q 4.60 7.80 7.00 7.80 L 17.00 7.80 Q 19.40 7.80 19.62 10.19 L 20.31 17.81 Q 20.60 21.00 17.40 21.00 L 6.60 21.00 Q 3.40 21.00 3.69 17.81 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-shopping-bag-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.38 10.19 Q 4.60 7.80 7.00 7.80 L 17.00 7.80 Q 19.40 7.80 19.62 10.19 L 20.31 17.81 Q 20.60 21.00 17.40 21.00 L 6.60 21.00 Q 3.40 21.00 3.69 17.81 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shopping-bag-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.15,
      x2: 0,
      y2: 12.45,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shopping-bag-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.55,
      x2: 0,
      y2: 21.75,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shopping-bag-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shopping-bag-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 15.98,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-shopping-bag-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.05,
      x2: 0,
      y2: 12.35,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-shopping-bag-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.95 8.20 A 5.05 5.05 0 0 1 17.05 8.20 A 1.25 1.25 0 0 1 14.55 8.20 A 2.55 2.55 0 0 0 9.45 8.20 A 1.25 1.25 0 0 1 6.95 8.20 Z M 6.95 7.60 L 6.95 11.20 A 1.25 1.25 0 0 0 9.45 11.20 L 9.45 7.60 A 1.25 1.25 0 0 0 6.95 7.60 Z M 14.55 7.60 L 14.55 11.20 A 1.25 1.25 0 0 0 17.05 11.20 L 17.05 7.60 A 1.25 1.25 0 0 0 14.55 7.60 Z',
          fill: 'url(#gicon-shopping-bag-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-shopping-bag-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.03 10.94 Q 5.25 8.55 7.65 8.55 L 17.65 8.55 Q 20.05 8.55 20.27 10.94 L 20.96 18.56 Q 21.25 21.75 18.05 21.75 L 7.25 21.75 Q 4.05 21.75 4.34 18.56 Z',
          fill: 'url(#gicon-shopping-bag-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-shopping-bag-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-shopping-bag-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.95 8.20 A 5.05 5.05 0 0 1 17.05 8.20 A 1.25 1.25 0 0 1 14.55 8.20 A 2.55 2.55 0 0 0 9.45 8.20 A 1.25 1.25 0 0 1 6.95 8.20 Z M 6.95 7.60 L 6.95 11.20 A 1.25 1.25 0 0 0 9.45 11.20 L 9.45 7.60 A 1.25 1.25 0 0 0 6.95 7.60 Z M 14.55 7.60 L 14.55 11.20 A 1.25 1.25 0 0 0 17.05 11.20 L 17.05 7.60 A 1.25 1.25 0 0 0 14.55 7.60 Z',
              fill: 'url(#gicon-shopping-bag-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 5.03 10.94 Q 5.25 8.55 7.65 8.55 L 17.65 8.55 Q 20.05 8.55 20.27 10.94 L 20.96 18.56 Q 21.25 21.75 18.05 21.75 L 7.25 21.75 Q 4.05 21.75 4.34 18.56 Z',
              fill: 'url(#gicon-shopping-bag-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.38 10.19 Q 4.60 7.80 7.00 7.80 L 17.00 7.80 Q 19.40 7.80 19.62 10.19 L 20.31 17.81 Q 20.60 21.00 17.40 21.00 L 6.60 21.00 Q 3.40 21.00 3.69 17.81 Z',
      fill: 'url(#gicon-shopping-bag-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.38 10.19 Q 4.60 7.80 7.00 7.80 L 17.00 7.80 Q 19.40 7.80 19.62 10.19 L 20.31 17.81 Q 20.60 21.00 17.40 21.00 L 6.60 21.00 Q 3.40 21.00 3.69 17.81 Z M 4.46 17.59 Q 4.22 20.25 6.90 20.25 L 17.10 20.25 Q 19.78 20.25 19.54 17.59 L 18.88 10.42 Q 18.72 8.55 16.84 8.55 L 7.16 8.55 Q 5.28 8.55 5.12 10.42 Z',
      fill: 'url(#gicon-shopping-bag-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.05 11.20 A 1.15 1.15 0 1 1 9.35 11.20 A 1.15 1.15 0 1 1 7.05 11.20 Z M 14.65 11.20 A 1.15 1.15 0 1 1 16.95 11.20 A 1.15 1.15 0 1 1 14.65 11.20 Z',
      fill: 'url(#gicon-shopping-bag-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
