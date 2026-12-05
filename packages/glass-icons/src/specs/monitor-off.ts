import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'monitor-off',
  name: 'Monitor off',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-monitor-off-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-monitor-off-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.20 4.80 L 17.80 4.80 A 2.00 2.00 0 0 1 19.80 6.80 L 19.80 13.40 A 2.00 2.00 0 0 1 17.80 15.40 L 6.20 15.40 A 2.00 2.00 0 0 1 4.20 13.40 L 4.20 6.80 A 2.00 2.00 0 0 1 6.20 4.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-monitor-off-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.20 4.80 L 17.80 4.80 A 2.00 2.00 0 0 1 19.80 6.80 L 19.80 13.40 A 2.00 2.00 0 0 1 17.80 15.40 L 6.20 15.40 A 2.00 2.00 0 0 1 4.20 13.40 L 4.20 6.80 A 2.00 2.00 0 0 1 6.20 4.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-monitor-off-glass-cut',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.68 1.12 L 22.28 18.72 A 2.10 2.10 0 0 1 19.32 21.68 L 1.72 4.08 A 2.10 2.10 0 0 1 4.68 1.12 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-monitor-off-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-monitor-off-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 15.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-monitor-off-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 11.37,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-monitor-off-glass-fa0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-monitor-off-glass-cut)',
      children: [
        {
          tag: 'g',
          mask: 'url(#gicon-monitor-off-glass-out)',
          children: [
            {
              tag: 'path',
              d: 'M 5.60 3.00 L 18.40 3.00 A 3.20 3.20 0 0 1 21.60 6.20 L 21.60 14.00 A 3.20 3.20 0 0 1 18.40 17.20 L 5.60 17.20 A 3.20 3.20 0 0 1 2.40 14.00 L 2.40 6.20 A 3.20 3.20 0 0 1 5.60 3.00 Z M 11.40 16.60 L 12.60 16.60 A 1.00 1.00 0 0 1 13.60 17.60 L 13.60 19.00 A 1.00 1.00 0 0 1 12.60 20.00 L 11.40 20.00 A 1.00 1.00 0 0 1 10.40 19.00 L 10.40 17.60 A 1.00 1.00 0 0 1 11.40 16.60 Z M 7.90 19.00 L 16.10 19.00 A 1.10 1.10 0 0 1 17.20 20.10 L 17.20 20.10 A 1.10 1.10 0 0 1 16.10 21.20 L 7.90 21.20 A 1.10 1.10 0 0 1 6.80 20.10 L 6.80 20.10 A 1.10 1.10 0 0 1 7.90 19.00 Z',
              fill: 'url(#gicon-monitor-off-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
        {
          tag: 'g',
          mask: 'url(#gicon-monitor-off-glass-in)',
          children: [
            {
              tag: 'g',
              filter: 'url(#gicon-monitor-off-glass-blur)',
              children: [
                {
                  tag: 'path',
                  d: 'M 5.60 3.00 L 18.40 3.00 A 3.20 3.20 0 0 1 21.60 6.20 L 21.60 14.00 A 3.20 3.20 0 0 1 18.40 17.20 L 5.60 17.20 A 3.20 3.20 0 0 1 2.40 14.00 L 2.40 6.20 A 3.20 3.20 0 0 1 5.60 3.00 Z M 11.40 16.60 L 12.60 16.60 A 1.00 1.00 0 0 1 13.60 17.60 L 13.60 19.00 A 1.00 1.00 0 0 1 12.60 20.00 L 11.40 20.00 A 1.00 1.00 0 0 1 10.40 19.00 L 10.40 17.60 A 1.00 1.00 0 0 1 11.40 16.60 Z M 7.90 19.00 L 16.10 19.00 A 1.10 1.10 0 0 1 17.20 20.10 L 17.20 20.10 A 1.10 1.10 0 0 1 16.10 21.20 L 7.90 21.20 A 1.10 1.10 0 0 1 6.80 20.10 L 6.80 20.10 A 1.10 1.10 0 0 1 7.90 19.00 Z',
                  fill: 'url(#gicon-monitor-off-glass-b0)',
                  fillRule: 'nonzero',
                },
              ],
            },
          ],
        },
        {
          tag: 'path',
          d: 'M 6.20 4.80 L 17.80 4.80 A 2.00 2.00 0 0 1 19.80 6.80 L 19.80 13.40 A 2.00 2.00 0 0 1 17.80 15.40 L 6.20 15.40 A 2.00 2.00 0 0 1 4.20 13.40 L 4.20 6.80 A 2.00 2.00 0 0 1 6.20 4.80 Z',
          fill: 'url(#gicon-monitor-off-glass-g0)',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 6.20 4.80 L 17.80 4.80 A 2.00 2.00 0 0 1 19.80 6.80 L 19.80 13.40 A 2.00 2.00 0 0 1 17.80 15.40 L 6.20 15.40 A 2.00 2.00 0 0 1 4.20 13.40 L 4.20 6.80 A 2.00 2.00 0 0 1 6.20 4.80 Z M 6.20 5.55 A 1.25 1.25 0 0 0 4.95 6.80 L 4.95 13.40 A 1.25 1.25 0 0 0 6.20 14.65 L 17.80 14.65 A 1.25 1.25 0 0 0 19.05 13.40 L 19.05 6.80 A 1.25 1.25 0 0 0 17.80 5.55 Z',
          fill: 'url(#gicon-monitor-off-glass-r0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.51 2.49 L 20.91 18.89 A 1.00 1.00 0 0 1 19.49 20.31 L 3.09 3.91 A 1.00 1.00 0 0 1 4.51 2.49 Z',
      fill: 'url(#gicon-monitor-off-glass-fa0)',
      fillRule: 'evenodd',
    },
  ],
};
