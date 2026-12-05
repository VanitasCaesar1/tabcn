import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'volume-off',
  name: 'Volume off',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-volume-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-volume-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.20 10.30 Q 4.20 8.60 5.90 8.60 L 7.80 8.60 Q 8.60 8.60 9.26 8.15 L 14.20 4.76 Q 15.60 3.80 15.60 5.50 L 15.60 18.50 Q 15.60 20.20 14.20 19.24 L 9.26 15.85 Q 8.60 15.40 7.80 15.40 L 5.90 15.40 Q 4.20 15.40 4.20 13.70 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-volume-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.20 10.30 Q 4.20 8.60 5.90 8.60 L 7.80 8.60 Q 8.60 8.60 9.26 8.15 L 14.20 4.76 Q 15.60 3.80 15.60 5.50 L 15.60 18.50 Q 15.60 20.20 14.20 19.24 L 9.26 15.85 Q 8.60 15.40 7.80 15.40 L 5.90 15.40 Q 4.20 15.40 4.20 13.70 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-volume-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 1.96 4.64 L 19.36 22.04 A 1.90 1.90 0 0 0 22.04 19.36 L 4.64 1.96 A 1.90 1.90 0 0 0 1.96 4.64 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-off-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-off-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-off-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 13.97,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-off-glass-fa0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.95,
      x2: 0,
      y2: 21.05,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-volume-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-volume-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 4.70 8.20 L 6.70 8.20 A 2.30 2.30 0 0 1 9.00 10.50 L 9.00 13.50 A 2.30 2.30 0 0 1 6.70 15.80 L 4.70 15.80 A 2.30 2.30 0 0 1 2.40 13.50 L 2.40 10.50 A 2.30 2.30 0 0 1 4.70 8.20 Z',
              fill: 'url(#gicon-volume-off-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-volume-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-volume-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 4.70 8.20 L 6.70 8.20 A 2.30 2.30 0 0 1 9.00 10.50 L 9.00 13.50 A 2.30 2.30 0 0 1 6.70 15.80 L 4.70 15.80 A 2.30 2.30 0 0 1 2.40 13.50 L 2.40 10.50 A 2.30 2.30 0 0 1 4.70 8.20 Z',
                  fill: 'url(#gicon-volume-off-glass-b0)',
                  fillRule: 'evenodd',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 4.20 10.30 Q 4.20 8.60 5.90 8.60 L 7.80 8.60 Q 8.60 8.60 9.26 8.15 L 14.20 4.76 Q 15.60 3.80 15.60 5.50 L 15.60 18.50 Q 15.60 20.20 14.20 19.24 L 9.26 15.85 Q 8.60 15.40 7.80 15.40 L 5.90 15.40 Q 4.20 15.40 4.20 13.70 Z',
          fill: 'url(#gicon-volume-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 4.20 10.30 Q 4.20 8.60 5.90 8.60 L 7.80 8.60 Q 8.60 8.60 9.26 8.15 L 14.20 4.76 Q 15.60 3.80 15.60 5.50 L 15.60 18.50 Q 15.60 20.20 14.20 19.24 L 9.26 15.85 Q 8.60 15.40 7.80 15.40 L 5.90 15.40 Q 4.20 15.40 4.20 13.70 Z M 4.95 13.47 Q 4.95 14.65 6.12 14.65 L 8.48 14.65 Q 8.83 14.65 9.12 14.85 L 13.88 18.11 Q 14.85 18.78 14.85 17.60 L 14.85 6.40 Q 14.85 5.22 13.88 5.89 L 9.12 9.15 Q 8.83 9.35 8.48 9.35 L 6.12 9.35 Q 4.95 9.35 4.95 10.53 Z',
          fill: 'url(#gicon-volume-off-glass-r0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.26 4.74 L 19.26 20.74 A 1.05 1.05 0 0 0 20.74 19.26 L 4.74 3.26 A 1.05 1.05 0 0 0 3.26 4.74 Z',
      fill: 'url(#gicon-volume-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
