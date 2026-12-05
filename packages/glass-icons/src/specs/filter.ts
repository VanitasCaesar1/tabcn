import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'filter',
  name: 'Filter',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-filter-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-filter-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.69 6.06 Q 2.40 4.40 4.50 4.40 L 19.50 4.40 Q 21.60 4.40 20.31 6.06 L 15.28 12.53 Q 14.60 13.40 13.50 13.40 L 10.50 13.40 Q 9.40 13.40 8.72 12.53 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-filter-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.69 6.06 Q 2.40 4.40 4.50 4.40 L 19.50 4.40 Q 21.60 4.40 20.31 6.06 L 15.28 12.53 Q 14.60 13.40 13.50 13.40 L 10.50 13.40 Q 9.40 13.40 8.72 12.53 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-filter-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 5.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-filter-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.8,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-filter-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-filter-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 9.98,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-filter-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.45 3.20 L 20.55 3.20 A 1.25 1.25 0 0 1 21.80 4.45 L 21.80 4.45 A 1.25 1.25 0 0 1 20.55 5.70 L 3.45 5.70 A 1.25 1.25 0 0 1 2.20 4.45 L 2.20 4.45 A 1.25 1.25 0 0 1 3.45 3.20 Z',
          fill: 'url(#gicon-filter-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-filter-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.40 11.80 L 12.60 11.80 A 1.80 1.80 0 0 1 14.40 13.60 L 14.40 19.60 A 1.80 1.80 0 0 1 12.60 21.40 L 11.40 21.40 A 1.80 1.80 0 0 1 9.60 19.60 L 9.60 13.60 A 1.80 1.80 0 0 1 11.40 11.80 Z',
          fill: 'url(#gicon-filter-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-filter-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-filter-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.45 3.20 L 20.55 3.20 A 1.25 1.25 0 0 1 21.80 4.45 L 21.80 4.45 A 1.25 1.25 0 0 1 20.55 5.70 L 3.45 5.70 A 1.25 1.25 0 0 1 2.20 4.45 L 2.20 4.45 A 1.25 1.25 0 0 1 3.45 3.20 Z',
              fill: 'url(#gicon-filter-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 11.40 11.80 L 12.60 11.80 A 1.80 1.80 0 0 1 14.40 13.60 L 14.40 19.60 A 1.80 1.80 0 0 1 12.60 21.40 L 11.40 21.40 A 1.80 1.80 0 0 1 9.60 19.60 L 9.60 13.60 A 1.80 1.80 0 0 1 11.40 11.80 Z',
              fill: 'url(#gicon-filter-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.69 6.06 Q 2.40 4.40 4.50 4.40 L 19.50 4.40 Q 21.60 4.40 20.31 6.06 L 15.28 12.53 Q 14.60 13.40 13.50 13.40 L 10.50 13.40 Q 9.40 13.40 8.72 12.53 Z',
      fill: 'url(#gicon-filter-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.69 6.06 Q 2.40 4.40 4.50 4.40 L 19.50 4.40 Q 21.60 4.40 20.31 6.06 L 15.28 12.53 Q 14.60 13.40 13.50 13.40 L 10.50 13.40 Q 9.40 13.40 8.72 12.53 Z M 9.41 12.20 Q 9.77 12.65 10.34 12.65 L 13.66 12.65 Q 14.23 12.65 14.59 12.20 L 19.10 6.39 Q 20.07 5.15 18.49 5.15 L 5.51 5.15 Q 3.93 5.15 4.90 6.39 Z',
      fill: 'url(#gicon-filter-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
