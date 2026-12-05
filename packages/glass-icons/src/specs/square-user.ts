import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'square-user',
  name: 'Square user',
  category: 'Users',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-square-user-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-square-user-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.60 2.60 L 17.40 2.60 A 4.00 4.00 0 0 1 21.40 6.60 L 21.40 17.40 A 4.00 4.00 0 0 1 17.40 21.40 L 6.60 21.40 A 4.00 4.00 0 0 1 2.60 17.40 L 2.60 6.60 A 4.00 4.00 0 0 1 6.60 2.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-square-user-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.60 2.60 L 17.40 2.60 A 4.00 4.00 0 0 1 21.40 6.60 L 21.40 17.40 A 4.00 4.00 0 0 1 17.40 21.40 L 6.60 21.40 A 4.00 4.00 0 0 1 2.60 17.40 L 2.60 6.60 A 4.00 4.00 0 0 1 6.60 2.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-user-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-user-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-user-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 14.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-square-user-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.25,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-square-user-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.20 3.20 L 18.00 3.20 A 4.00 4.00 0 0 1 22.00 7.20 L 22.00 18.00 A 4.00 4.00 0 0 1 18.00 22.00 L 7.20 22.00 A 4.00 4.00 0 0 1 3.20 18.00 L 3.20 7.20 A 4.00 4.00 0 0 1 7.20 3.20 Z',
          fill: 'url(#gicon-square-user-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-square-user-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-square-user-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.20 3.20 L 18.00 3.20 A 4.00 4.00 0 0 1 22.00 7.20 L 22.00 18.00 A 4.00 4.00 0 0 1 18.00 22.00 L 7.20 22.00 A 4.00 4.00 0 0 1 3.20 18.00 L 3.20 7.20 A 4.00 4.00 0 0 1 7.20 3.20 Z',
              fill: 'url(#gicon-square-user-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.60 2.60 L 17.40 2.60 A 4.00 4.00 0 0 1 21.40 6.60 L 21.40 17.40 A 4.00 4.00 0 0 1 17.40 21.40 L 6.60 21.40 A 4.00 4.00 0 0 1 2.60 17.40 L 2.60 6.60 A 4.00 4.00 0 0 1 6.60 2.60 Z',
      fill: 'url(#gicon-square-user-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 2.60 L 17.40 2.60 A 4.00 4.00 0 0 1 21.40 6.60 L 21.40 17.40 A 4.00 4.00 0 0 1 17.40 21.40 L 6.60 21.40 A 4.00 4.00 0 0 1 2.60 17.40 L 2.60 6.60 A 4.00 4.00 0 0 1 6.60 2.60 Z M 6.60 3.35 A 3.25 3.25 0 0 0 3.35 6.60 L 3.35 17.40 A 3.25 3.25 0 0 0 6.60 20.65 L 17.40 20.65 A 3.25 3.25 0 0 0 20.65 17.40 L 20.65 6.60 A 3.25 3.25 0 0 0 17.40 3.35 Z',
      fill: 'url(#gicon-square-user-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.05 9.20 A 2.95 2.95 0 1 1 14.95 9.20 A 2.95 2.95 0 1 1 9.05 9.20 Z M 7.60 19.80 Q 6.20 19.80 6.60 18.46 L 7.18 16.51 Q 7.80 14.40 10.00 14.40 L 14.00 14.40 Q 16.20 14.40 16.82 16.51 L 17.40 18.46 Q 17.80 19.80 16.40 19.80 Z',
      fill: 'url(#gicon-square-user-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
