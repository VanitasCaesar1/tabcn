import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'navigation-2',
  name: 'Navigation 2',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-navigation-2-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-navigation-2-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.42 4.08 Q 12.00 2.80 12.58 4.08 L 18.22 16.52 Q 18.80 17.80 17.52 17.23 L 12.91 15.20 Q 12.00 14.80 11.09 15.20 L 6.48 17.23 Q 5.20 17.80 5.78 16.52 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-navigation-2-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.42 4.08 Q 12.00 2.80 12.58 4.08 L 18.22 16.52 Q 18.80 17.80 17.52 17.23 L 12.91 15.20 Q 12.00 14.80 11.09 15.20 L 6.48 17.23 Q 5.20 17.80 5.78 16.52 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-navigation-2-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.55,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-navigation-2-glass-g0',
      role: 'glass',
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
      id: 'gicon-navigation-2-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 12.1,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-navigation-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.02 4.83 Q 12.60 3.55 13.18 4.83 L 18.82 17.27 Q 19.40 18.55 18.12 17.98 L 13.51 15.95 Q 12.60 15.55 11.69 15.95 L 7.08 17.98 Q 5.80 18.55 6.38 17.27 Z M 7.50 19.20 L 16.50 19.20 A 1.10 1.10 0 0 1 17.60 20.30 L 17.60 20.30 A 1.10 1.10 0 0 1 16.50 21.40 L 7.50 21.40 A 1.10 1.10 0 0 1 6.40 20.30 L 6.40 20.30 A 1.10 1.10 0 0 1 7.50 19.20 Z',
          fill: 'url(#gicon-navigation-2-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-navigation-2-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-navigation-2-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.02 4.83 Q 12.60 3.55 13.18 4.83 L 18.82 17.27 Q 19.40 18.55 18.12 17.98 L 13.51 15.95 Q 12.60 15.55 11.69 15.95 L 7.08 17.98 Q 5.80 18.55 6.38 17.27 Z M 7.50 19.20 L 16.50 19.20 A 1.10 1.10 0 0 1 17.60 20.30 L 17.60 20.30 A 1.10 1.10 0 0 1 16.50 21.40 L 7.50 21.40 A 1.10 1.10 0 0 1 6.40 20.30 L 6.40 20.30 A 1.10 1.10 0 0 1 7.50 19.20 Z',
              fill: 'url(#gicon-navigation-2-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.42 4.08 Q 12.00 2.80 12.58 4.08 L 18.22 16.52 Q 18.80 17.80 17.52 17.23 L 12.91 15.20 Q 12.00 14.80 11.09 15.20 L 6.48 17.23 Q 5.20 17.80 5.78 16.52 Z',
      fill: 'url(#gicon-navigation-2-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.42 4.08 Q 12.00 2.80 12.58 4.08 L 18.22 16.52 Q 18.80 17.80 17.52 17.23 L 12.91 15.20 Q 12.00 14.80 11.09 15.20 L 6.48 17.23 Q 5.20 17.80 5.78 16.52 Z M 7.06 15.52 Q 6.69 16.32 7.49 15.97 L 11.57 14.17 Q 12.00 13.98 12.43 14.17 L 16.51 15.97 Q 17.31 16.32 16.94 15.52 L 12.36 5.41 Q 12.00 4.62 11.64 5.41 Z',
      fill: 'url(#gicon-navigation-2-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
