import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'incognito',
  name: 'Incognito',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-incognito-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-incognito-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.80 10.60 Q 5.40 10.60 5.82 9.26 L 7.06 5.32 Q 7.60 3.60 9.34 4.07 L 10.94 4.51 Q 12.00 4.80 13.06 4.51 L 14.66 4.07 Q 16.40 3.60 16.94 5.32 L 18.18 9.26 Q 18.60 10.60 17.20 10.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-incognito-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.80 10.60 Q 5.40 10.60 5.82 9.26 L 7.06 5.32 Q 7.60 3.60 9.34 4.07 L 10.94 4.51 Q 12.00 4.80 13.06 4.51 L 14.66 4.07 Q 16.40 3.60 16.94 5.32 L 18.18 9.26 Q 18.60 10.60 17.20 10.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-incognito-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 12.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-incognito-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.7,
      x2: 0,
      y2: 20.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-incognito-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 10.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-incognito-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 7.94,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-incognito-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.60 9.80 L 20.40 9.80 A 1.40 1.40 0 0 1 21.80 11.20 L 21.80 11.20 A 1.40 1.40 0 0 1 20.40 12.60 L 3.60 12.60 A 1.40 1.40 0 0 1 2.20 11.20 L 2.20 11.20 A 1.40 1.40 0 0 1 3.60 9.80 Z',
          fill: 'url(#gicon-incognito-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-incognito-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.10 17.00 A 3.30 3.30 0 1 1 10.70 17.00 A 3.30 3.30 0 1 1 4.10 17.00 Z M 13.30 17.00 A 3.30 3.30 0 1 1 19.90 17.00 A 3.30 3.30 0 1 1 13.30 17.00 Z M 10.80 15.80 L 13.20 15.80 A 0.80 0.80 0 0 1 14.00 16.60 L 14.00 16.60 A 0.80 0.80 0 0 1 13.20 17.40 L 10.80 17.40 A 0.80 0.80 0 0 1 10.00 16.60 L 10.00 16.60 A 0.80 0.80 0 0 1 10.80 15.80 Z',
          fill: 'url(#gicon-incognito-glass-b1)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-incognito-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-incognito-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.60 9.80 L 20.40 9.80 A 1.40 1.40 0 0 1 21.80 11.20 L 21.80 11.20 A 1.40 1.40 0 0 1 20.40 12.60 L 3.60 12.60 A 1.40 1.40 0 0 1 2.20 11.20 L 2.20 11.20 A 1.40 1.40 0 0 1 3.60 9.80 Z',
              fill: 'url(#gicon-incognito-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 4.10 17.00 A 3.30 3.30 0 1 1 10.70 17.00 A 3.30 3.30 0 1 1 4.10 17.00 Z M 13.30 17.00 A 3.30 3.30 0 1 1 19.90 17.00 A 3.30 3.30 0 1 1 13.30 17.00 Z M 10.80 15.80 L 13.20 15.80 A 0.80 0.80 0 0 1 14.00 16.60 L 14.00 16.60 A 0.80 0.80 0 0 1 13.20 17.40 L 10.80 17.40 A 0.80 0.80 0 0 1 10.00 16.60 L 10.00 16.60 A 0.80 0.80 0 0 1 10.80 15.80 Z',
              fill: 'url(#gicon-incognito-glass-b1)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.80 10.60 Q 5.40 10.60 5.82 9.26 L 7.06 5.32 Q 7.60 3.60 9.34 4.07 L 10.94 4.51 Q 12.00 4.80 13.06 4.51 L 14.66 4.07 Q 16.40 3.60 16.94 5.32 L 18.18 9.26 Q 18.60 10.60 17.20 10.60 Z',
      fill: 'url(#gicon-incognito-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.80 10.60 Q 5.40 10.60 5.82 9.26 L 7.06 5.32 Q 7.60 3.60 9.34 4.07 L 10.94 4.51 Q 12.00 4.80 13.06 4.51 L 14.66 4.07 Q 16.40 3.60 16.94 5.32 L 18.18 9.26 Q 18.60 10.60 17.20 10.60 Z M 16.70 9.85 Q 17.58 9.85 17.32 9.02 L 16.28 5.73 Q 15.90 4.51 14.67 4.85 L 12.55 5.43 Q 12.00 5.58 11.45 5.43 L 9.33 4.85 Q 8.10 4.51 7.72 5.73 L 6.68 9.02 Q 6.42 9.85 7.30 9.85 Z',
      fill: 'url(#gicon-incognito-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
