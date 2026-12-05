import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'watch',
  name: 'Watch',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-watch-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-watch-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.20 5.20 L 14.80 5.20 A 4.00 4.00 0 0 1 18.80 9.20 L 18.80 14.80 A 4.00 4.00 0 0 1 14.80 18.80 L 9.20 18.80 A 4.00 4.00 0 0 1 5.20 14.80 L 5.20 9.20 A 4.00 4.00 0 0 1 9.20 5.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-watch-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.20 5.20 L 14.80 5.20 A 4.00 4.00 0 0 1 18.80 9.20 L 18.80 14.80 A 4.00 4.00 0 0 1 14.80 18.80 L 9.20 18.80 A 4.00 4.00 0 0 1 5.20 14.80 L 5.20 9.20 A 4.00 4.00 0 0 1 9.20 5.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-watch-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-watch-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-watch-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 13.63,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-watch-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.55,
      x2: 0,
      y2: 14.45,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-watch-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.00 2.00 L 14.00 2.00 A 2.20 2.20 0 0 1 16.20 4.20 L 16.20 5.20 A 2.20 2.20 0 0 1 14.00 7.40 L 10.00 7.40 A 2.20 2.20 0 0 1 7.80 5.20 L 7.80 4.20 A 2.20 2.20 0 0 1 10.00 2.00 Z M 10.00 16.60 L 14.00 16.60 A 2.20 2.20 0 0 1 16.20 18.80 L 16.20 19.80 A 2.20 2.20 0 0 1 14.00 22.00 L 10.00 22.00 A 2.20 2.20 0 0 1 7.80 19.80 L 7.80 18.80 A 2.20 2.20 0 0 1 10.00 16.60 Z',
          fill: 'url(#gicon-watch-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-watch-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-watch-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.00 2.00 L 14.00 2.00 A 2.20 2.20 0 0 1 16.20 4.20 L 16.20 5.20 A 2.20 2.20 0 0 1 14.00 7.40 L 10.00 7.40 A 2.20 2.20 0 0 1 7.80 5.20 L 7.80 4.20 A 2.20 2.20 0 0 1 10.00 2.00 Z M 10.00 16.60 L 14.00 16.60 A 2.20 2.20 0 0 1 16.20 18.80 L 16.20 19.80 A 2.20 2.20 0 0 1 14.00 22.00 L 10.00 22.00 A 2.20 2.20 0 0 1 7.80 19.80 L 7.80 18.80 A 2.20 2.20 0 0 1 10.00 16.60 Z',
              fill: 'url(#gicon-watch-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.20 5.20 L 14.80 5.20 A 4.00 4.00 0 0 1 18.80 9.20 L 18.80 14.80 A 4.00 4.00 0 0 1 14.80 18.80 L 9.20 18.80 A 4.00 4.00 0 0 1 5.20 14.80 L 5.20 9.20 A 4.00 4.00 0 0 1 9.20 5.20 Z',
      fill: 'url(#gicon-watch-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.20 5.20 L 14.80 5.20 A 4.00 4.00 0 0 1 18.80 9.20 L 18.80 14.80 A 4.00 4.00 0 0 1 14.80 18.80 L 9.20 18.80 A 4.00 4.00 0 0 1 5.20 14.80 L 5.20 9.20 A 4.00 4.00 0 0 1 9.20 5.20 Z M 9.20 5.95 A 3.25 3.25 0 0 0 5.95 9.20 L 5.95 14.80 A 3.25 3.25 0 0 0 9.20 18.05 L 14.80 18.05 A 3.25 3.25 0 0 0 18.05 14.80 L 18.05 9.20 A 3.25 3.25 0 0 0 14.80 5.95 Z',
      fill: 'url(#gicon-watch-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.82 8.40 L 12.82 11.71 L 14.99 12.88 A 0.82 0.82 0 0 1 14.21 14.32 L 11.18 12.69 L 11.18 8.40 A 0.82 0.82 0 0 1 12.82 8.40 Z',
      fill: 'url(#gicon-watch-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
