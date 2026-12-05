import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'send-horizontal',
  name: 'Send horizontal',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-send-horizontal-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-send-horizontal-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.45 4.71 Q 3.00 3.60 4.09 4.09 L 20.32 11.42 Q 21.60 12.00 20.32 12.58 L 4.09 19.91 Q 3.00 20.40 3.45 19.29 L 6.14 12.65 Q 6.40 12.00 6.14 11.35 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-send-horizontal-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.45 4.71 Q 3.00 3.60 4.09 4.09 L 20.32 11.42 Q 21.60 12.00 20.32 12.58 L 4.09 19.91 Q 3.00 20.40 3.45 19.29 L 6.14 12.65 Q 6.40 12.00 6.14 11.35 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-send-horizontal-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-send-horizontal-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-send-horizontal-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 14.02,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-send-horizontal-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.2,
      x2: 0,
      y2: 12.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-send-horizontal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.10 5.51 Q 3.65 4.40 4.74 4.89 L 20.97 12.22 Q 22.25 12.80 20.97 13.38 L 4.74 20.71 Q 3.65 21.20 4.10 20.09 L 6.79 13.45 Q 7.05 12.80 6.79 12.15 Z',
          fill: 'url(#gicon-send-horizontal-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-send-horizontal-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-send-horizontal-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.10 5.51 Q 3.65 4.40 4.74 4.89 L 20.97 12.22 Q 22.25 12.80 20.97 13.38 L 4.74 20.71 Q 3.65 21.20 4.10 20.09 L 6.79 13.45 Q 7.05 12.80 6.79 12.15 Z',
              fill: 'url(#gicon-send-horizontal-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.45 4.71 Q 3.00 3.60 4.09 4.09 L 20.32 11.42 Q 21.60 12.00 20.32 12.58 L 4.09 19.91 Q 3.00 20.40 3.45 19.29 L 6.14 12.65 Q 6.40 12.00 6.14 11.35 Z',
      fill: 'url(#gicon-send-horizontal-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.45 4.71 Q 3.00 3.60 4.09 4.09 L 20.32 11.42 Q 21.60 12.00 20.32 12.58 L 4.09 19.91 Q 3.00 20.40 3.45 19.29 L 6.14 12.65 Q 6.40 12.00 6.14 11.35 Z M 7.08 11.68 Q 7.21 12.00 7.08 12.32 L 4.65 18.32 Q 4.40 18.95 5.01 18.67 L 18.98 12.36 Q 19.78 12.00 18.98 11.64 L 5.01 5.33 Q 4.40 5.05 4.65 5.68 Z',
      fill: 'url(#gicon-send-horizontal-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.20 11.20 L 14.20 11.20 A 0.80 0.80 0 0 1 15.00 12.00 L 15.00 12.00 A 0.80 0.80 0 0 1 14.20 12.80 L 8.20 12.80 A 0.80 0.80 0 0 1 7.40 12.00 L 7.40 12.00 A 0.80 0.80 0 0 1 8.20 11.20 Z',
      fill: 'url(#gicon-send-horizontal-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
