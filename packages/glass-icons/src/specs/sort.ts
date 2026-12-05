import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'sort',
  name: 'Sort',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-sort-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-sort-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 16.30 4.00 Q 14.80 4.00 14.80 5.50 L 14.80 13.90 Q 14.80 14.60 14.10 14.60 L 13.20 14.60 Q 12.20 14.60 12.80 15.40 L 15.87 19.44 Q 16.60 20.40 17.33 19.44 L 20.40 15.40 Q 21.00 14.60 20.00 14.60 L 19.10 14.60 Q 18.40 14.60 18.40 13.90 L 18.40 5.50 Q 18.40 4.00 16.90 4.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-sort-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 16.30 4.00 Q 14.80 4.00 14.80 5.50 L 14.80 13.90 Q 14.80 14.60 14.10 14.60 L 13.20 14.60 Q 12.20 14.60 12.80 15.40 L 15.87 19.44 Q 16.60 20.40 17.33 19.44 L 20.40 15.40 Q 21.00 14.60 20.00 14.60 L 19.10 14.60 Q 18.40 14.60 18.40 13.90 L 18.40 5.50 Q 18.40 4.00 16.90 4.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sort-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 20.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sort-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.75,
      x2: 0,
      y2: 21.15,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sort-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sort-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 14.17,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-sort-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.36 20.20 Q 8.75 20.20 8.75 18.70 L 8.75 10.10 Q 8.75 9.40 9.45 9.40 L 10.40 9.40 Q 11.40 9.40 10.80 8.60 L 7.92 4.76 Q 7.20 3.80 6.48 4.76 L 3.60 8.60 Q 3.00 9.40 4.00 9.40 L 4.95 9.40 Q 5.65 9.40 5.65 10.10 L 5.65 18.70 Q 5.65 20.20 7.04 20.20 Z',
          fill: 'url(#gicon-sort-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-sort-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 16.95 4.75 Q 15.45 4.75 15.45 6.25 L 15.45 14.65 Q 15.45 15.35 14.75 15.35 L 13.85 15.35 Q 12.85 15.35 13.45 16.15 L 16.52 20.19 Q 17.25 21.15 17.98 20.19 L 21.05 16.15 Q 21.65 15.35 20.65 15.35 L 19.75 15.35 Q 19.05 15.35 19.05 14.65 L 19.05 6.25 Q 19.05 4.75 17.55 4.75 Z',
          fill: 'url(#gicon-sort-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-sort-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-sort-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.36 20.20 Q 8.75 20.20 8.75 18.70 L 8.75 10.10 Q 8.75 9.40 9.45 9.40 L 10.40 9.40 Q 11.40 9.40 10.80 8.60 L 7.92 4.76 Q 7.20 3.80 6.48 4.76 L 3.60 8.60 Q 3.00 9.40 4.00 9.40 L 4.95 9.40 Q 5.65 9.40 5.65 10.10 L 5.65 18.70 Q 5.65 20.20 7.04 20.20 Z',
              fill: 'url(#gicon-sort-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 16.95 4.75 Q 15.45 4.75 15.45 6.25 L 15.45 14.65 Q 15.45 15.35 14.75 15.35 L 13.85 15.35 Q 12.85 15.35 13.45 16.15 L 16.52 20.19 Q 17.25 21.15 17.98 20.19 L 21.05 16.15 Q 21.65 15.35 20.65 15.35 L 19.75 15.35 Q 19.05 15.35 19.05 14.65 L 19.05 6.25 Q 19.05 4.75 17.55 4.75 Z',
              fill: 'url(#gicon-sort-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 16.30 4.00 Q 14.80 4.00 14.80 5.50 L 14.80 13.90 Q 14.80 14.60 14.10 14.60 L 13.20 14.60 Q 12.20 14.60 12.80 15.40 L 15.87 19.44 Q 16.60 20.40 17.33 19.44 L 20.40 15.40 Q 21.00 14.60 20.00 14.60 L 19.10 14.60 Q 18.40 14.60 18.40 13.90 L 18.40 5.50 Q 18.40 4.00 16.90 4.00 Z',
      fill: 'url(#gicon-sort-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 16.30 4.00 Q 14.80 4.00 14.80 5.50 L 14.80 13.90 Q 14.80 14.60 14.10 14.60 L 13.20 14.60 Q 12.20 14.60 12.80 15.40 L 15.87 19.44 Q 16.60 20.40 17.33 19.44 L 20.40 15.40 Q 21.00 14.60 20.00 14.60 L 19.10 14.60 Q 18.40 14.60 18.40 13.90 L 18.40 5.50 Q 18.40 4.00 16.90 4.00 Z M 16.71 4.75 Q 17.65 4.75 17.65 5.72 L 17.65 15.00 Q 17.65 15.35 18.00 15.35 L 19.01 15.35 Q 19.49 15.35 19.20 15.73 L 17.01 18.62 Q 16.60 19.16 16.19 18.62 L 14.00 15.73 Q 13.71 15.35 14.19 15.35 L 15.20 15.35 Q 15.55 15.35 15.55 15.00 L 15.55 5.72 Q 15.55 4.75 16.50 4.75 Z',
      fill: 'url(#gicon-sort-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
