import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'unlink',
  name: 'Unlink',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-unlink-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-unlink-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.24 19.04 A 5.15 5.15 0 0 1 4.96 11.76 A 1.60 1.60 0 0 1 7.22 14.02 A 1.95 1.95 0 0 0 9.98 16.78 A 1.60 1.60 0 0 1 12.24 19.04 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-unlink-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.24 19.04 A 5.15 5.15 0 0 1 4.96 11.76 A 1.60 1.60 0 0 1 7.22 14.02 A 1.95 1.95 0 0 0 9.98 16.78 A 1.60 1.60 0 0 1 12.24 19.04 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-unlink-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-unlink-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.76,
      x2: 0,
      y2: 20.55,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-unlink-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.76,
      x2: 0,
      y2: 17.21,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-unlink-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.3,
      x2: 0,
      y2: 19.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-unlink-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.86 5.06 A 5.00 5.00 0 0 1 18.94 12.14 A 1.45 1.45 0 0 1 16.88 10.08 A 2.10 2.10 0 0 0 13.92 7.12 A 1.45 1.45 0 0 1 11.86 5.06 Z M 12.85 19.75 A 4.95 4.95 0 0 1 5.85 12.75 A 1.40 1.40 0 0 1 7.83 14.73 A 2.15 2.15 0 0 0 10.87 17.77 A 1.40 1.40 0 0 1 12.85 19.75 Z',
          fill: 'url(#gicon-unlink-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-unlink-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-unlink-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.86 5.06 A 5.00 5.00 0 0 1 18.94 12.14 A 1.45 1.45 0 0 1 16.88 10.08 A 2.10 2.10 0 0 0 13.92 7.12 A 1.45 1.45 0 0 1 11.86 5.06 Z M 12.85 19.75 A 4.95 4.95 0 0 1 5.85 12.75 A 1.40 1.40 0 0 1 7.83 14.73 A 2.15 2.15 0 0 0 10.87 17.77 A 1.40 1.40 0 0 1 12.85 19.75 Z',
              fill: 'url(#gicon-unlink-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.24 19.04 A 5.15 5.15 0 0 1 4.96 11.76 A 1.60 1.60 0 0 1 7.22 14.02 A 1.95 1.95 0 0 0 9.98 16.78 A 1.60 1.60 0 0 1 12.24 19.04 Z',
      fill: 'url(#gicon-unlink-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.24 19.04 A 5.15 5.15 0 0 1 4.96 11.76 A 1.60 1.60 0 0 1 7.22 14.02 A 1.95 1.95 0 0 0 9.98 16.78 A 1.60 1.60 0 0 1 12.24 19.04 Z M 11.71 18.51 A 0.85 0.85 0 0 0 10.51 17.31 A 2.70 2.70 0 0 1 6.69 13.49 A 0.85 0.85 0 0 0 5.49 12.29 A 4.40 4.40 0 0 0 11.71 18.51 Z',
      fill: 'url(#gicon-unlink-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.56 5.84 L 6.96 8.24 A 0.90 0.90 0 0 0 8.24 6.96 L 5.84 4.56 A 0.90 0.90 0 0 0 4.56 5.84 Z M 15.76 17.04 L 18.16 19.44 A 0.90 0.90 0 0 0 19.44 18.16 L 17.04 15.76 A 0.90 0.90 0 0 0 15.76 17.04 Z',
      fill: 'url(#gicon-unlink-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
