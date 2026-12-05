import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'navigation',
  name: 'Navigation',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-navigation-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-navigation-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 19.40 3.74 Q 20.80 3.20 20.26 4.60 L 14.98 18.31 Q 14.40 19.80 13.86 18.29 L 12.07 13.33 Q 11.70 12.30 10.67 11.93 L 5.71 10.14 Q 4.20 9.60 5.69 9.02 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-navigation-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 19.40 3.74 Q 20.80 3.20 20.26 4.60 L 14.98 18.31 Q 14.40 19.80 13.86 18.29 L 12.07 13.33 Q 11.70 12.30 10.67 11.93 L 5.71 10.14 Q 4.20 9.60 5.69 9.02 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-navigation-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-navigation-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-navigation-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 13.49,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-navigation-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 17.49 5.69 Q 18.80 5.20 18.31 6.51 L 13.32 19.99 Q 12.80 21.40 12.34 19.97 L 10.61 14.65 Q 10.30 13.70 9.35 13.39 L 4.03 11.66 Q 2.60 11.20 4.01 10.68 Z',
          fill: 'url(#gicon-navigation-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-navigation-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-navigation-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 17.49 5.69 Q 18.80 5.20 18.31 6.51 L 13.32 19.99 Q 12.80 21.40 12.34 19.97 L 10.61 14.65 Q 10.30 13.70 9.35 13.39 L 4.03 11.66 Q 2.60 11.20 4.01 10.68 Z',
              fill: 'url(#gicon-navigation-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 19.40 3.74 Q 20.80 3.20 20.26 4.60 L 14.98 18.31 Q 14.40 19.80 13.86 18.29 L 12.07 13.33 Q 11.70 12.30 10.67 11.93 L 5.71 10.14 Q 4.20 9.60 5.69 9.02 Z',
      fill: 'url(#gicon-navigation-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 19.40 3.74 Q 20.80 3.20 20.26 4.60 L 14.98 18.31 Q 14.40 19.80 13.86 18.29 L 12.07 13.33 Q 11.70 12.30 10.67 11.93 L 5.71 10.14 Q 4.20 9.60 5.69 9.02 Z M 7.35 9.19 Q 6.35 9.58 7.36 9.94 L 11.75 11.52 Q 12.29 11.71 12.48 12.25 L 14.06 16.64 Q 14.42 17.65 14.81 16.65 L 19.14 5.42 Q 19.49 4.51 18.58 4.86 Z',
      fill: 'url(#gicon-navigation-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
