import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'laugh',
  name: 'Laugh',
  category: 'Users',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-laugh-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-laugh-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-laugh-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-laugh-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-laugh-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-laugh-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 14.21,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-laugh-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.1,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-laugh-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.40 12.60 A 9.20 9.20 0 1 1 21.80 12.60 A 9.20 9.20 0 1 1 3.40 12.60 Z',
          fill: 'url(#gicon-laugh-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-laugh-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-laugh-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.40 12.60 A 9.20 9.20 0 1 1 21.80 12.60 A 9.20 9.20 0 1 1 3.40 12.60 Z',
              fill: 'url(#gicon-laugh-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z',
      fill: 'url(#gicon-laugh-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.80 12.00 A 9.20 9.20 0 1 1 21.20 12.00 A 9.20 9.20 0 1 1 2.80 12.00 Z M 3.55 12.00 A 8.45 8.45 0 1 0 20.45 12.00 A 8.45 8.45 0 1 0 3.55 12.00 Z',
      fill: 'url(#gicon-laugh-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.42 9.73 A 2.53 2.53 0 0 1 11.18 9.73 A 0.78 0.78 0 0 1 9.71 10.27 A 0.97 0.97 0 0 0 7.89 10.27 A 0.78 0.78 0 0 1 6.42 9.73 Z M 12.82 9.73 A 2.53 2.53 0 0 1 17.58 9.73 A 0.78 0.78 0 0 1 16.11 10.27 A 0.97 0.97 0 0 0 14.29 10.27 A 0.78 0.78 0 0 1 12.82 9.73 Z M 7.42 13.82 Q 7.20 13.00 8.05 13.00 L 15.95 13.00 Q 16.80 13.00 16.58 13.82 L 16.25 15.09 Q 15.80 16.80 14.09 17.43 L 13.71 17.57 Q 12.00 18.20 10.29 17.57 L 9.91 17.43 Q 8.20 16.80 7.75 15.09 Z',
      fill: 'url(#gicon-laugh-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
