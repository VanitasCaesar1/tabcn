import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'server-off',
  name: 'Server off',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-server-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-server-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.00 3.20 L 19.00 3.20 A 2.40 2.40 0 0 1 21.40 5.60 L 21.40 8.00 A 2.40 2.40 0 0 1 19.00 10.40 L 5.00 10.40 A 2.40 2.40 0 0 1 2.60 8.00 L 2.60 5.60 A 2.40 2.40 0 0 1 5.00 3.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-server-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.00 3.20 L 19.00 3.20 A 2.40 2.40 0 0 1 21.40 5.60 L 21.40 8.00 A 2.40 2.40 0 0 1 19.00 10.40 L 5.00 10.40 A 2.40 2.40 0 0 1 2.60 8.00 L 2.60 5.60 A 2.40 2.40 0 0 1 5.00 3.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-server-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.12 1.08 L 22.92 19.88 A 2.15 2.15 0 0 1 19.88 22.92 L 1.08 4.12 A 2.15 2.15 0 0 1 4.12 1.08 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-server-off-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-server-off-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 10.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-server-off-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 7.66,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-server-off-glass-fa0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-server-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-server-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 5.00 12.20 L 19.00 12.20 A 2.40 2.40 0 0 1 21.40 14.60 L 21.40 17.00 A 2.40 2.40 0 0 1 19.00 19.40 L 5.00 19.40 A 2.40 2.40 0 0 1 2.60 17.00 L 2.60 14.60 A 2.40 2.40 0 0 1 5.00 12.20 Z M 5.60 3.90 L 19.60 3.90 A 2.40 2.40 0 0 1 22.00 6.30 L 22.00 8.70 A 2.40 2.40 0 0 1 19.60 11.10 L 5.60 11.10 A 2.40 2.40 0 0 1 3.20 8.70 L 3.20 6.30 A 2.40 2.40 0 0 1 5.60 3.90 Z',
              fill: 'url(#gicon-server-off-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-server-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-server-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 5.00 12.20 L 19.00 12.20 A 2.40 2.40 0 0 1 21.40 14.60 L 21.40 17.00 A 2.40 2.40 0 0 1 19.00 19.40 L 5.00 19.40 A 2.40 2.40 0 0 1 2.60 17.00 L 2.60 14.60 A 2.40 2.40 0 0 1 5.00 12.20 Z M 5.60 3.90 L 19.60 3.90 A 2.40 2.40 0 0 1 22.00 6.30 L 22.00 8.70 A 2.40 2.40 0 0 1 19.60 11.10 L 5.60 11.10 A 2.40 2.40 0 0 1 3.20 8.70 L 3.20 6.30 A 2.40 2.40 0 0 1 5.60 3.90 Z',
                  fill: 'url(#gicon-server-off-glass-b0)',
                  fillRule: 'nonzero',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 5.00 3.20 L 19.00 3.20 A 2.40 2.40 0 0 1 21.40 5.60 L 21.40 8.00 A 2.40 2.40 0 0 1 19.00 10.40 L 5.00 10.40 A 2.40 2.40 0 0 1 2.60 8.00 L 2.60 5.60 A 2.40 2.40 0 0 1 5.00 3.20 Z',
          fill: 'url(#gicon-server-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 5.00 3.20 L 19.00 3.20 A 2.40 2.40 0 0 1 21.40 5.60 L 21.40 8.00 A 2.40 2.40 0 0 1 19.00 10.40 L 5.00 10.40 A 2.40 2.40 0 0 1 2.60 8.00 L 2.60 5.60 A 2.40 2.40 0 0 1 5.00 3.20 Z M 5.00 3.95 A 1.65 1.65 0 0 0 3.35 5.60 L 3.35 8.00 A 1.65 1.65 0 0 0 5.00 9.65 L 19.00 9.65 A 1.65 1.65 0 0 0 20.65 8.00 L 20.65 5.60 A 1.65 1.65 0 0 0 19.00 3.95 Z',
          fill: 'url(#gicon-server-off-glass-r0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.94 2.46 L 21.54 20.06 A 1.05 1.05 0 0 1 20.06 21.54 L 2.46 3.94 A 1.05 1.05 0 0 1 3.94 2.46 Z',
      fill: 'url(#gicon-server-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
