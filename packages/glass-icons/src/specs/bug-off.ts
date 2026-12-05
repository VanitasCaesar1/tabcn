import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bug-off',
  name: 'Bug off',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bug-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bug-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.80 7.20 L 12.20 7.20 A 5.60 5.60 0 0 1 17.80 12.80 L 17.80 15.20 A 5.60 5.60 0 0 1 12.20 20.80 L 11.80 20.80 A 5.60 5.60 0 0 1 6.20 15.20 L 6.20 12.80 A 5.60 5.60 0 0 1 11.80 7.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bug-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.80 7.20 L 12.20 7.20 A 5.60 5.60 0 0 1 17.80 12.80 L 17.80 15.20 A 5.60 5.60 0 0 1 12.20 20.80 L 11.80 20.80 A 5.60 5.60 0 0 1 6.20 15.20 L 6.20 12.80 A 5.60 5.60 0 0 1 11.80 7.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bug-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 1.86 4.54 L 19.46 22.14 A 1.90 1.90 0 0 0 22.14 19.46 L 4.54 1.86 A 1.90 1.90 0 0 0 1.86 4.54 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bug-off-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bug-off-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bug-off-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 15.63,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bug-off-glass-fa0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.75,
      x2: 0,
      y2: 21.25,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bug-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-bug-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 9.20 5.20 A 2.80 2.80 0 1 1 14.80 5.20 A 2.80 2.80 0 1 1 9.20 5.20 Z M 3.08 10.30 L 6.48 11.50 A 0.95 0.95 0 0 0 7.12 9.70 L 3.72 8.50 A 0.95 0.95 0 0 0 3.08 10.30 Z M 20.28 8.50 L 16.88 9.70 A 0.95 0.95 0 0 0 17.52 11.50 L 20.92 10.30 A 0.95 0.95 0 0 0 20.28 8.50 Z M 3.00 14.95 L 6.40 14.95 A 0.95 0.95 0 0 0 6.40 13.05 L 3.00 13.05 A 0.95 0.95 0 0 0 3.00 14.95 Z M 21.00 13.05 L 17.60 13.05 A 0.95 0.95 0 0 0 17.60 14.95 L 21.00 14.95 A 0.95 0.95 0 0 0 21.00 13.05 Z M 4.35 19.28 L 7.35 18.08 A 0.95 0.95 0 0 0 6.65 16.32 L 3.65 17.52 A 0.95 0.95 0 0 0 4.35 19.28 Z M 20.35 17.52 L 17.35 16.32 A 0.95 0.95 0 0 0 16.65 18.08 L 19.65 19.28 A 0.95 0.95 0 0 0 20.35 17.52 Z',
              fill: 'url(#gicon-bug-off-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-bug-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-bug-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 9.20 5.20 A 2.80 2.80 0 1 1 14.80 5.20 A 2.80 2.80 0 1 1 9.20 5.20 Z M 3.08 10.30 L 6.48 11.50 A 0.95 0.95 0 0 0 7.12 9.70 L 3.72 8.50 A 0.95 0.95 0 0 0 3.08 10.30 Z M 20.28 8.50 L 16.88 9.70 A 0.95 0.95 0 0 0 17.52 11.50 L 20.92 10.30 A 0.95 0.95 0 0 0 20.28 8.50 Z M 3.00 14.95 L 6.40 14.95 A 0.95 0.95 0 0 0 6.40 13.05 L 3.00 13.05 A 0.95 0.95 0 0 0 3.00 14.95 Z M 21.00 13.05 L 17.60 13.05 A 0.95 0.95 0 0 0 17.60 14.95 L 21.00 14.95 A 0.95 0.95 0 0 0 21.00 13.05 Z M 4.35 19.28 L 7.35 18.08 A 0.95 0.95 0 0 0 6.65 16.32 L 3.65 17.52 A 0.95 0.95 0 0 0 4.35 19.28 Z M 20.35 17.52 L 17.35 16.32 A 0.95 0.95 0 0 0 16.65 18.08 L 19.65 19.28 A 0.95 0.95 0 0 0 20.35 17.52 Z',
                  fill: 'url(#gicon-bug-off-glass-b0)',
                  fillRule: 'nonzero',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 11.80 7.20 L 12.20 7.20 A 5.60 5.60 0 0 1 17.80 12.80 L 17.80 15.20 A 5.60 5.60 0 0 1 12.20 20.80 L 11.80 20.80 A 5.60 5.60 0 0 1 6.20 15.20 L 6.20 12.80 A 5.60 5.60 0 0 1 11.80 7.20 Z',
          fill: 'url(#gicon-bug-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 11.80 7.20 L 12.20 7.20 A 5.60 5.60 0 0 1 17.80 12.80 L 17.80 15.20 A 5.60 5.60 0 0 1 12.20 20.80 L 11.80 20.80 A 5.60 5.60 0 0 1 6.20 15.20 L 6.20 12.80 A 5.60 5.60 0 0 1 11.80 7.20 Z M 11.80 7.95 A 4.85 4.85 0 0 0 6.95 12.80 L 6.95 15.20 A 4.85 4.85 0 0 0 11.80 20.05 L 12.20 20.05 A 4.85 4.85 0 0 0 17.05 15.20 L 17.05 12.80 A 4.85 4.85 0 0 0 12.20 7.95 Z',
          fill: 'url(#gicon-bug-off-glass-r0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.06 4.54 L 19.46 20.94 A 1.05 1.05 0 0 0 20.94 19.46 L 4.54 3.06 A 1.05 1.05 0 0 0 3.06 4.54 Z',
      fill: 'url(#gicon-bug-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
