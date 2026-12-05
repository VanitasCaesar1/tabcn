import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'captions-off',
  name: 'Captions off',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-captions-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-captions-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 4.60 L 18.00 4.60 A 3.40 3.40 0 0 1 21.40 8.00 L 21.40 16.00 A 3.40 3.40 0 0 1 18.00 19.40 L 5.40 19.40 A 3.40 3.40 0 0 1 2.00 16.00 L 2.00 8.00 A 3.40 3.40 0 0 1 5.40 4.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-captions-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 4.60 L 18.00 4.60 A 3.40 3.40 0 0 1 21.40 8.00 L 21.40 16.00 A 3.40 3.40 0 0 1 18.00 19.40 L 5.40 19.40 A 3.40 3.40 0 0 1 2.00 16.00 L 2.00 8.00 A 3.40 3.40 0 0 1 5.40 4.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-captions-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.65 1.55 L 22.25 19.15 A 2.05 2.05 0 0 1 19.35 22.05 L 1.75 4.45 A 2.05 2.05 0 0 1 4.65 1.55 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-captions-off-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-captions-off-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-captions-off-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 13.78,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-captions-off-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.75,
      x2: 0,
      y2: 15.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-captions-off-glass-fa0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-captions-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-captions-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 6.00 5.20 L 18.60 5.20 A 3.40 3.40 0 0 1 22.00 8.60 L 22.00 16.60 A 3.40 3.40 0 0 1 18.60 20.00 L 6.00 20.00 A 3.40 3.40 0 0 1 2.60 16.60 L 2.60 8.60 A 3.40 3.40 0 0 1 6.00 5.20 Z',
              fill: 'url(#gicon-captions-off-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-captions-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-captions-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 6.00 5.20 L 18.60 5.20 A 3.40 3.40 0 0 1 22.00 8.60 L 22.00 16.60 A 3.40 3.40 0 0 1 18.60 20.00 L 6.00 20.00 A 3.40 3.40 0 0 1 2.60 16.60 L 2.60 8.60 A 3.40 3.40 0 0 1 6.00 5.20 Z',
                  fill: 'url(#gicon-captions-off-glass-b0)',
                  fillRule: 'evenodd',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 5.40 4.60 L 18.00 4.60 A 3.40 3.40 0 0 1 21.40 8.00 L 21.40 16.00 A 3.40 3.40 0 0 1 18.00 19.40 L 5.40 19.40 A 3.40 3.40 0 0 1 2.00 16.00 L 2.00 8.00 A 3.40 3.40 0 0 1 5.40 4.60 Z',
          fill: 'url(#gicon-captions-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 5.40 4.60 L 18.00 4.60 A 3.40 3.40 0 0 1 21.40 8.00 L 21.40 16.00 A 3.40 3.40 0 0 1 18.00 19.40 L 5.40 19.40 A 3.40 3.40 0 0 1 2.00 16.00 L 2.00 8.00 A 3.40 3.40 0 0 1 5.40 4.60 Z M 5.40 5.35 A 2.65 2.65 0 0 0 2.75 8.00 L 2.75 16.00 A 2.65 2.65 0 0 0 5.40 18.65 L 18.00 18.65 A 2.65 2.65 0 0 0 20.65 16.00 L 20.65 8.00 A 2.65 2.65 0 0 0 18.00 5.35 Z',
          fill: 'url(#gicon-captions-off-glass-r0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 10.97 14.42 A 3.25 3.25 0 1 1 10.97 9.58 A 0.85 0.85 0 0 1 9.84 10.85 A 1.55 1.55 0 1 0 9.84 13.15 A 0.85 0.85 0 0 1 10.97 14.42 Z M 17.37 14.42 A 3.25 3.25 0 1 1 17.37 9.58 A 0.85 0.85 0 0 1 16.24 10.85 A 1.55 1.55 0 1 0 16.24 13.15 A 0.85 0.85 0 0 1 17.37 14.42 Z',
          fill: 'url(#gicon-captions-off-glass-f0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.51 2.89 L 20.91 19.29 A 1.00 1.00 0 0 1 19.49 20.71 L 3.09 4.31 A 1.00 1.00 0 0 1 4.51 2.89 Z',
      fill: 'url(#gicon-captions-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
