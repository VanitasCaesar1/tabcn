import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'navigation-off',
  name: 'Navigation off',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-navigation-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-navigation-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 19.11 4.13 Q 20.40 3.60 19.87 4.89 L 13.93 19.31 Q 13.40 20.60 12.94 19.28 L 11.13 14.14 Q 10.80 13.20 9.86 12.87 L 4.72 11.06 Q 3.40 10.60 4.69 10.07 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-navigation-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 19.11 4.13 Q 20.40 3.60 19.87 4.89 L 13.93 19.31 Q 13.40 20.60 12.94 19.28 L 11.13 14.14 Q 10.80 13.20 9.86 12.87 L 4.72 11.06 Q 3.40 10.60 4.69 10.07 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-navigation-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.61 1.59 L 22.21 19.19 A 2.00 2.00 0 0 1 19.39 22.01 L 1.79 4.41 A 2.00 2.00 0 0 1 4.61 1.59 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-navigation-off-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.3,
      x2: 0,
      y2: 21.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-navigation-off-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-navigation-off-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 14.14,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-navigation-off-glass-fa0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-navigation-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-navigation-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 19.71 4.83 Q 21.00 4.30 20.47 5.59 L 14.53 20.01 Q 14.00 21.30 13.54 19.98 L 11.73 14.84 Q 11.40 13.90 10.46 13.57 L 5.32 11.76 Q 4.00 11.30 5.29 10.77 Z',
              fill: 'url(#gicon-navigation-off-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-navigation-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-navigation-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 19.71 4.83 Q 21.00 4.30 20.47 5.59 L 14.53 20.01 Q 14.00 21.30 13.54 19.98 L 11.73 14.84 Q 11.40 13.90 10.46 13.57 L 5.32 11.76 Q 4.00 11.30 5.29 10.77 Z',
                  fill: 'url(#gicon-navigation-off-glass-b0)',
                  fillRule: 'evenodd',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 19.11 4.13 Q 20.40 3.60 19.87 4.89 L 13.93 19.31 Q 13.40 20.60 12.94 19.28 L 11.13 14.14 Q 10.80 13.20 9.86 12.87 L 4.72 11.06 Q 3.40 10.60 4.69 10.07 Z',
          fill: 'url(#gicon-navigation-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 19.11 4.13 Q 20.40 3.60 19.87 4.89 L 13.93 19.31 Q 13.40 20.60 12.94 19.28 L 11.13 14.14 Q 10.80 13.20 9.86 12.87 L 4.72 11.06 Q 3.40 10.60 4.69 10.07 Z M 6.31 10.21 Q 5.50 10.54 6.33 10.83 L 10.94 12.45 Q 11.39 12.61 11.55 13.06 L 13.17 17.67 Q 13.46 18.50 13.79 17.69 L 18.69 5.79 Q 19.02 4.98 18.21 5.31 Z',
          fill: 'url(#gicon-navigation-off-glass-r0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.49 2.91 L 20.89 19.31 A 0.98 0.98 0 0 1 19.51 20.69 L 3.11 4.29 A 0.98 0.98 0 0 1 4.49 2.91 Z',
      fill: 'url(#gicon-navigation-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
