import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'tennis-ball',
  name: 'Tennis ball',
  category: 'Sports & games',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-tennis-ball-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-tennis-ball-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-tennis-ball-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tennis-ball-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tennis-ball-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tennis-ball-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.16,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tennis-ball-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-tennis-ball-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.60 12.60 A 9.00 9.00 0 1 1 21.60 12.60 A 9.00 9.00 0 1 1 3.60 12.60 Z',
          fill: 'url(#gicon-tennis-ball-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tennis-ball-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-tennis-ball-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.60 12.60 A 9.00 9.00 0 1 1 21.60 12.60 A 9.00 9.00 0 1 1 3.60 12.60 Z',
              fill: 'url(#gicon-tennis-ball-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z',
      fill: 'url(#gicon-tennis-ball-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.00 12.00 A 9.00 9.00 0 1 1 21.00 12.00 A 9.00 9.00 0 1 1 3.00 12.00 Z M 3.75 12.00 A 8.25 8.25 0 1 0 20.25 12.00 A 8.25 8.25 0 1 0 3.75 12.00 Z',
      fill: 'url(#gicon-tennis-ball-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.78 4.03 A 8.20 8.20 0 0 1 4.03 12.78 A 0.80 0.80 0 0 1 4.14 11.18 A 6.60 6.60 0 0 0 11.18 4.14 A 0.80 0.80 0 0 1 12.78 4.03 Z M 11.22 19.97 A 8.20 8.20 0 0 1 19.97 11.22 A 0.80 0.80 0 0 1 19.86 12.82 A 6.60 6.60 0 0 0 12.82 19.86 A 0.80 0.80 0 0 1 11.22 19.97 Z',
      fill: 'url(#gicon-tennis-ball-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
