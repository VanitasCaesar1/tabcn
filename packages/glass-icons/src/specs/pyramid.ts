import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'pyramid',
  name: 'Pyramid',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-pyramid-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-pyramid-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.28 3.88 Q 12.00 2.80 11.99 4.10 L 11.82 19.80 Q 11.80 21.20 10.55 20.56 L 4.22 17.33 Q 2.80 16.60 3.69 15.27 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-pyramid-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.28 3.88 Q 12.00 2.80 11.99 4.10 L 11.82 19.80 Q 11.80 21.20 10.55 20.56 L 4.22 17.33 Q 2.80 16.60 3.69 15.27 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pyramid-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pyramid-glass-g0',
      role: 'glass',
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
      id: 'gicon-pyramid-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 14.21,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-pyramid-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.28 4.00 Q 12.00 2.80 12.78 3.96 L 20.31 15.27 Q 21.20 16.60 19.78 17.34 L 13.42 20.66 Q 12.00 21.40 10.56 20.70 L 4.84 17.90 Q 3.40 17.20 4.22 15.83 Z',
          fill: 'url(#gicon-pyramid-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pyramid-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-pyramid-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.28 4.00 Q 12.00 2.80 12.78 3.96 L 20.31 15.27 Q 21.20 16.60 19.78 17.34 L 13.42 20.66 Q 12.00 21.40 10.56 20.70 L 4.84 17.90 Q 3.40 17.20 4.22 15.83 Z',
              fill: 'url(#gicon-pyramid-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.28 3.88 Q 12.00 2.80 11.99 4.10 L 11.82 19.80 Q 11.80 21.20 10.55 20.56 L 4.22 17.33 Q 2.80 16.60 3.69 15.27 Z',
      fill: 'url(#gicon-pyramid-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.28 3.88 Q 12.00 2.80 11.99 4.10 L 11.82 19.80 Q 11.80 21.20 10.55 20.56 L 4.22 17.33 Q 2.80 16.60 3.69 15.27 Z M 4.48 15.42 Q 3.89 16.32 4.85 16.80 L 10.28 19.58 Q 11.06 19.98 11.08 19.11 L 11.28 5.87 Q 11.29 5.09 10.87 5.74 Z',
      fill: 'url(#gicon-pyramid-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
