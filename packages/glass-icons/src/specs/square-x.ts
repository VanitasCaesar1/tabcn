import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'square-x',
  name: 'Square x',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-square-x-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-square-x-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.30 4.00 L 16.70 4.00 A 3.30 3.30 0 0 1 20.00 7.30 L 20.00 16.70 A 3.30 3.30 0 0 1 16.70 20.00 L 7.30 20.00 A 3.30 3.30 0 0 1 4.00 16.70 L 4.00 7.30 A 3.30 3.30 0 0 1 7.30 4.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-square-x-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.30 4.00 L 16.70 4.00 A 3.30 3.30 0 0 1 20.00 7.30 L 20.00 16.70 A 3.30 3.30 0 0 1 16.70 20.00 L 7.30 20.00 A 3.30 3.30 0 0 1 4.00 16.70 L 4.00 7.30 A 3.30 3.30 0 0 1 7.30 4.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-x-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-x-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-x-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 13.92,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-x-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.4,
      x2: 0,
      y2: 15.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-square-x-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.80 2.40 L 17.20 2.40 A 4.40 4.40 0 0 1 21.60 6.80 L 21.60 17.20 A 4.40 4.40 0 0 1 17.20 21.60 L 6.80 21.60 A 4.40 4.40 0 0 1 2.40 17.20 L 2.40 6.80 A 4.40 4.40 0 0 1 6.80 2.40 Z',
          fill: 'url(#gicon-square-x-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-square-x-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-square-x-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.80 2.40 L 17.20 2.40 A 4.40 4.40 0 0 1 21.60 6.80 L 21.60 17.20 A 4.40 4.40 0 0 1 17.20 21.60 L 6.80 21.60 A 4.40 4.40 0 0 1 2.40 17.20 L 2.40 6.80 A 4.40 4.40 0 0 1 6.80 2.40 Z',
              fill: 'url(#gicon-square-x-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.30 4.00 L 16.70 4.00 A 3.30 3.30 0 0 1 20.00 7.30 L 20.00 16.70 A 3.30 3.30 0 0 1 16.70 20.00 L 7.30 20.00 A 3.30 3.30 0 0 1 4.00 16.70 L 4.00 7.30 A 3.30 3.30 0 0 1 7.30 4.00 Z',
      fill: 'url(#gicon-square-x-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.30 4.00 L 16.70 4.00 A 3.30 3.30 0 0 1 20.00 7.30 L 20.00 16.70 A 3.30 3.30 0 0 1 16.70 20.00 L 7.30 20.00 A 3.30 3.30 0 0 1 4.00 16.70 L 4.00 7.30 A 3.30 3.30 0 0 1 7.30 4.00 Z M 7.30 4.75 A 2.55 2.55 0 0 0 4.75 7.30 L 4.75 16.70 A 2.55 2.55 0 0 0 7.30 19.25 L 16.70 19.25 A 2.55 2.55 0 0 0 19.25 16.70 L 19.25 7.30 A 2.55 2.55 0 0 0 16.70 4.75 Z',
      fill: 'url(#gicon-square-x-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.82 10.58 Q 12.00 10.76 12.18 10.58 L 13.16 9.60 Q 13.78 8.97 14.34 9.53 L 14.47 9.66 Q 15.03 10.22 14.40 10.84 L 13.42 11.82 Q 13.24 12.00 13.42 12.18 L 14.40 13.16 Q 15.03 13.78 14.47 14.34 L 14.34 14.47 Q 13.78 15.03 13.16 14.40 L 12.18 13.42 Q 12.00 13.24 11.82 13.42 L 10.84 14.40 Q 10.22 15.03 9.66 14.47 L 9.53 14.34 Q 8.97 13.78 9.60 13.16 L 10.58 12.18 Q 10.76 12.00 10.58 11.82 L 9.60 10.84 Q 8.97 10.22 9.53 9.66 L 9.66 9.53 Q 10.22 8.97 10.84 9.60 Z',
      fill: 'url(#gicon-square-x-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
