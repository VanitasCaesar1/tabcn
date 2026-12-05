import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mountain',
  name: 'Mountain',
  category: 'Nature',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mountain-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mountain-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.20 19.60 Q 2.20 19.60 3.14 17.84 L 7.89 8.92 Q 8.60 7.60 9.29 8.93 L 13.88 17.82 Q 14.80 19.60 12.80 19.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mountain-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.20 19.60 Q 2.20 19.60 3.14 17.84 L 7.89 8.92 Q 8.60 7.60 9.29 8.93 L 13.88 17.82 Q 14.80 19.60 12.80 19.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mountain-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mountain-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mountain-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 15.04,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-mountain-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.40 19.60 Q 8.80 19.60 9.47 18.15 L 14.78 6.56 Q 15.40 5.20 16.01 6.57 L 20.99 17.77 Q 21.80 19.60 19.80 19.60 Z',
          fill: 'url(#gicon-mountain-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-mountain-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-mountain-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.40 19.60 Q 8.80 19.60 9.47 18.15 L 14.78 6.56 Q 15.40 5.20 16.01 6.57 L 20.99 17.77 Q 21.80 19.60 19.80 19.60 Z',
              fill: 'url(#gicon-mountain-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.20 19.60 Q 2.20 19.60 3.14 17.84 L 7.89 8.92 Q 8.60 7.60 9.29 8.93 L 13.88 17.82 Q 14.80 19.60 12.80 19.60 Z',
      fill: 'url(#gicon-mountain-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.20 19.60 Q 2.20 19.60 3.14 17.84 L 7.89 8.92 Q 8.60 7.60 9.29 8.93 L 13.88 17.82 Q 14.80 19.60 12.80 19.60 Z M 12.09 18.85 Q 13.57 18.85 12.89 17.54 L 9.04 10.08 Q 8.59 9.21 8.13 10.07 L 4.14 17.55 Q 3.45 18.85 4.93 18.85 Z',
      fill: 'url(#gicon-mountain-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
