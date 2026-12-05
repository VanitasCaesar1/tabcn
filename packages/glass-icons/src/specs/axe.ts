import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'axe',
  name: 'Axe',
  category: 'Tools',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-axe-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-axe-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.38 7.11 Q 9.60 6.20 10.56 5.48 L 13.28 3.44 Q 14.40 2.60 15.48 3.50 L 19.02 6.45 Q 20.40 7.60 19.57 9.20 L 18.54 11.18 Q 17.80 12.60 16.34 11.94 L 14.40 11.06 Q 13.40 10.60 12.68 9.77 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-axe-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.38 7.11 Q 9.60 6.20 10.56 5.48 L 13.28 3.44 Q 14.40 2.60 15.48 3.50 L 19.02 6.45 Q 20.40 7.60 19.57 9.20 L 18.54 11.18 Q 17.80 12.60 16.34 11.94 L 14.40 11.06 Q 13.40 10.60 12.68 9.77 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-axe-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-axe-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 12.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-axe-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 8.8,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-axe-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.90 21.30 L 17.70 8.50 A 1.55 1.55 0 0 0 15.50 6.30 L 2.70 19.10 A 1.55 1.55 0 0 0 4.90 21.30 Z M 11.03 7.86 Q 10.25 6.95 11.21 6.23 L 13.93 4.19 Q 15.05 3.35 16.13 4.25 L 19.67 7.20 Q 21.05 8.35 20.22 9.95 L 19.19 11.93 Q 18.45 13.35 16.99 12.69 L 15.05 11.81 Q 14.05 11.35 13.33 10.52 Z',
          fill: 'url(#gicon-axe-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-axe-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-axe-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.90 21.30 L 17.70 8.50 A 1.55 1.55 0 0 0 15.50 6.30 L 2.70 19.10 A 1.55 1.55 0 0 0 4.90 21.30 Z M 11.03 7.86 Q 10.25 6.95 11.21 6.23 L 13.93 4.19 Q 15.05 3.35 16.13 4.25 L 19.67 7.20 Q 21.05 8.35 20.22 9.95 L 19.19 11.93 Q 18.45 13.35 16.99 12.69 L 15.05 11.81 Q 14.05 11.35 13.33 10.52 Z',
              fill: 'url(#gicon-axe-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.38 7.11 Q 9.60 6.20 10.56 5.48 L 13.28 3.44 Q 14.40 2.60 15.48 3.50 L 19.02 6.45 Q 20.40 7.60 19.57 9.20 L 18.54 11.18 Q 17.80 12.60 16.34 11.94 L 14.40 11.06 Q 13.40 10.60 12.68 9.77 Z',
      fill: 'url(#gicon-axe-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.38 7.11 Q 9.60 6.20 10.56 5.48 L 13.28 3.44 Q 14.40 2.60 15.48 3.50 L 19.02 6.45 Q 20.40 7.60 19.57 9.20 L 18.54 11.18 Q 17.80 12.60 16.34 11.94 L 14.40 11.06 Q 13.40 10.60 12.68 9.77 Z M 13.48 9.55 Q 13.86 9.99 14.38 10.22 L 16.48 11.18 Q 17.46 11.62 17.96 10.67 L 18.87 8.92 Q 19.46 7.79 18.48 6.97 L 15.05 4.12 Q 14.38 3.56 13.68 4.08 L 11.23 5.91 Q 10.69 6.32 11.13 6.83 Z',
      fill: 'url(#gicon-axe-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
