import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'ruler',
  name: 'Ruler',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-ruler-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-ruler-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 14.73 3.47 Q 16.00 2.20 17.27 3.47 L 20.53 6.73 Q 21.80 8.00 20.53 9.27 L 9.27 20.53 Q 8.00 21.80 6.73 20.53 L 3.47 17.27 Q 2.20 16.00 3.47 14.73 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-ruler-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 14.73 3.47 Q 16.00 2.20 17.27 3.47 L 20.53 6.73 Q 21.80 8.00 20.53 9.27 L 9.27 20.53 Q 8.00 21.80 6.73 20.53 L 3.47 17.27 Q 2.20 16.00 3.47 14.73 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ruler-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.1,
      x2: 0,
      y2: 22.7,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ruler-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ruler-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 14.35,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ruler-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 16.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-ruler-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 15.70 4.30 Q 16.90 3.10 18.10 4.30 L 21.50 7.70 Q 22.70 8.90 21.50 10.10 L 10.10 21.50 Q 8.90 22.70 7.70 21.50 L 4.30 18.10 Q 3.10 16.90 4.30 15.70 Z',
          fill: 'url(#gicon-ruler-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-ruler-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-ruler-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 15.70 4.30 Q 16.90 3.10 18.10 4.30 L 21.50 7.70 Q 22.70 8.90 21.50 10.10 L 10.10 21.50 Q 8.90 22.70 7.70 21.50 L 4.30 18.10 Q 3.10 16.90 4.30 15.70 Z',
              fill: 'url(#gicon-ruler-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 14.73 3.47 Q 16.00 2.20 17.27 3.47 L 20.53 6.73 Q 21.80 8.00 20.53 9.27 L 9.27 20.53 Q 8.00 21.80 6.73 20.53 L 3.47 17.27 Q 2.20 16.00 3.47 14.73 Z',
      fill: 'url(#gicon-ruler-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.73 3.47 Q 16.00 2.20 17.27 3.47 L 20.53 6.73 Q 21.80 8.00 20.53 9.27 L 9.27 20.53 Q 8.00 21.80 6.73 20.53 L 3.47 17.27 Q 2.20 16.00 3.47 14.73 Z M 4.16 15.10 Q 3.26 16.00 4.16 16.90 L 7.10 19.84 Q 8.00 20.74 8.90 19.84 L 19.84 8.90 Q 20.74 8.00 19.84 7.10 L 16.90 4.16 Q 16.00 3.26 15.10 4.16 Z',
      fill: 'url(#gicon-ruler-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.34 14.66 L 7.14 16.46 A 0.65 0.65 0 0 0 8.06 15.54 L 6.26 13.74 A 0.65 0.65 0 0 0 5.34 14.66 Z M 7.94 12.06 L 9.74 13.86 A 0.65 0.65 0 0 0 10.66 12.94 L 8.86 11.14 A 0.65 0.65 0 0 0 7.94 12.06 Z M 10.54 9.46 L 12.34 11.26 A 0.65 0.65 0 0 0 13.26 10.34 L 11.46 8.54 A 0.65 0.65 0 0 0 10.54 9.46 Z M 13.14 6.86 L 14.94 8.66 A 0.65 0.65 0 0 0 15.86 7.74 L 14.06 5.94 A 0.65 0.65 0 0 0 13.14 6.86 Z M 15.74 4.26 L 17.54 6.06 A 0.65 0.65 0 0 0 18.46 5.14 L 16.66 3.34 A 0.65 0.65 0 0 0 15.74 4.26 Z',
      fill: 'url(#gicon-ruler-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
