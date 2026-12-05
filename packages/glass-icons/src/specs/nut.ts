import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'nut',
  name: 'Nut',
  category: 'Tools',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-nut-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-nut-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.44 5.10 Q 12.00 4.20 13.56 5.10 L 17.20 7.20 Q 18.75 8.10 18.75 9.90 L 18.75 14.10 Q 18.75 15.90 17.20 16.80 L 13.56 18.90 Q 12.00 19.80 10.44 18.90 L 6.80 16.80 Q 5.25 15.90 5.25 14.10 L 5.25 9.90 Q 5.25 8.10 6.80 7.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-nut-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.44 5.10 Q 12.00 4.20 13.56 5.10 L 17.20 7.20 Q 18.75 8.10 18.75 9.90 L 18.75 14.10 Q 18.75 15.90 17.20 16.80 L 13.56 18.90 Q 12.00 19.80 10.44 18.90 L 6.80 16.80 Q 5.25 15.90 5.25 14.10 L 5.25 9.90 Q 5.25 8.10 6.80 7.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-nut-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-nut-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-nut-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 13.87,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-nut-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9,
      x2: 0,
      y2: 15,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-nut-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.09 3.70 Q 12.00 2.60 13.91 3.70 L 18.24 6.20 Q 20.14 7.30 20.14 9.50 L 20.14 14.50 Q 20.14 16.70 18.24 17.80 L 13.91 20.30 Q 12.00 21.40 10.09 20.30 L 5.76 17.80 Q 3.86 16.70 3.86 14.50 L 3.86 9.50 Q 3.86 7.30 5.76 6.20 Z',
          fill: 'url(#gicon-nut-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-nut-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-nut-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.09 3.70 Q 12.00 2.60 13.91 3.70 L 18.24 6.20 Q 20.14 7.30 20.14 9.50 L 20.14 14.50 Q 20.14 16.70 18.24 17.80 L 13.91 20.30 Q 12.00 21.40 10.09 20.30 L 5.76 17.80 Q 3.86 16.70 3.86 14.50 L 3.86 9.50 Q 3.86 7.30 5.76 6.20 Z',
              fill: 'url(#gicon-nut-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.44 5.10 Q 12.00 4.20 13.56 5.10 L 17.20 7.20 Q 18.75 8.10 18.75 9.90 L 18.75 14.10 Q 18.75 15.90 17.20 16.80 L 13.56 18.90 Q 12.00 19.80 10.44 18.90 L 6.80 16.80 Q 5.25 15.90 5.25 14.10 L 5.25 9.90 Q 5.25 8.10 6.80 7.20 Z',
      fill: 'url(#gicon-nut-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.44 5.10 Q 12.00 4.20 13.56 5.10 L 17.20 7.20 Q 18.75 8.10 18.75 9.90 L 18.75 14.10 Q 18.75 15.90 17.20 16.80 L 13.56 18.90 Q 12.00 19.80 10.44 18.90 L 6.80 16.80 Q 5.25 15.90 5.25 14.10 L 5.25 9.90 Q 5.25 8.10 6.80 7.20 Z M 7.10 7.90 Q 6.00 8.53 6.00 9.81 L 6.00 14.19 Q 6.00 15.47 7.10 16.10 L 10.90 18.30 Q 12.00 18.93 13.10 18.30 L 16.90 16.10 Q 18.00 15.47 18.00 14.19 L 18.00 9.81 Q 18.00 8.53 16.90 7.90 L 13.10 5.70 Q 12.00 5.07 10.90 5.70 Z',
      fill: 'url(#gicon-nut-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.00 12.00 A 3.00 3.00 0 1 1 15.00 12.00 A 3.00 3.00 0 1 1 9.00 12.00 Z',
      fill: 'url(#gicon-nut-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
