import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mouse-off',
  name: 'Mouse off',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mouse-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mouse-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.90 2.30 L 11.90 2.30 A 6.10 6.10 0 0 1 18.00 8.40 L 18.00 15.20 A 6.10 6.10 0 0 1 11.90 21.30 L 11.90 21.30 A 6.10 6.10 0 0 1 5.80 15.20 L 5.80 8.40 A 6.10 6.10 0 0 1 11.90 2.30 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mouse-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.90 2.30 L 11.90 2.30 A 6.10 6.10 0 0 1 18.00 8.40 L 18.00 15.20 A 6.10 6.10 0 0 1 11.90 21.30 L 11.90 21.30 A 6.10 6.10 0 0 1 5.80 15.20 L 5.80 8.40 A 6.10 6.10 0 0 1 11.90 2.30 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mouse-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.08 1.52 L 21.88 18.32 A 2.10 2.10 0 0 1 18.92 21.28 L 2.12 4.48 A 2.10 2.10 0 0 1 5.08 1.52 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mouse-off-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.9,
      x2: 0,
      y2: 21.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mouse-off-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.3,
      x2: 0,
      y2: 21.3,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mouse-off-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.3,
      x2: 0,
      y2: 14.08,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mouse-off-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 9.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mouse-off-glass-fa0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-mouse-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-mouse-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 12.50 2.90 L 12.50 2.90 A 6.10 6.10 0 0 1 18.60 9.00 L 18.60 15.80 A 6.10 6.10 0 0 1 12.50 21.90 L 12.50 21.90 A 6.10 6.10 0 0 1 6.40 15.80 L 6.40 9.00 A 6.10 6.10 0 0 1 12.50 2.90 Z',
              fill: 'url(#gicon-mouse-off-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-mouse-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-mouse-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 12.50 2.90 L 12.50 2.90 A 6.10 6.10 0 0 1 18.60 9.00 L 18.60 15.80 A 6.10 6.10 0 0 1 12.50 21.90 L 12.50 21.90 A 6.10 6.10 0 0 1 6.40 15.80 L 6.40 9.00 A 6.10 6.10 0 0 1 12.50 2.90 Z',
                  fill: 'url(#gicon-mouse-off-glass-b0)',
                  fillRule: 'evenodd',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 11.90 2.30 L 11.90 2.30 A 6.10 6.10 0 0 1 18.00 8.40 L 18.00 15.20 A 6.10 6.10 0 0 1 11.90 21.30 L 11.90 21.30 A 6.10 6.10 0 0 1 5.80 15.20 L 5.80 8.40 A 6.10 6.10 0 0 1 11.90 2.30 Z',
          fill: 'url(#gicon-mouse-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 11.90 2.30 L 11.90 2.30 A 6.10 6.10 0 0 1 18.00 8.40 L 18.00 15.20 A 6.10 6.10 0 0 1 11.90 21.30 L 11.90 21.30 A 6.10 6.10 0 0 1 5.80 15.20 L 5.80 8.40 A 6.10 6.10 0 0 1 11.90 2.30 Z M 11.90 3.05 A 5.35 5.35 0 0 0 6.55 8.40 L 6.55 15.20 A 5.35 5.35 0 0 0 11.90 20.55 L 11.90 20.55 A 5.35 5.35 0 0 0 17.25 15.20 L 17.25 8.40 A 5.35 5.35 0 0 0 11.90 3.05 Z',
          fill: 'url(#gicon-mouse-off-glass-r0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 12.00 5.80 L 12.00 5.80 A 0.90 0.90 0 0 1 12.90 6.70 L 12.90 8.30 A 0.90 0.90 0 0 1 12.00 9.20 L 12.00 9.20 A 0.90 0.90 0 0 1 11.10 8.30 L 11.10 6.70 A 0.90 0.90 0 0 1 12.00 5.80 Z',
          fill: 'url(#gicon-mouse-off-glass-f0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.91 2.89 L 20.51 18.49 A 1.00 1.00 0 0 1 19.09 19.91 L 3.49 4.31 A 1.00 1.00 0 0 1 4.91 2.89 Z',
      fill: 'url(#gicon-mouse-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
