import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'merge',
  name: 'Merge',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-merge-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-merge-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.60 9.00 Q 10.60 9.00 10.60 10.00 L 10.60 15.35 Q 10.60 15.80 10.15 15.80 L 8.95 15.80 Q 8.20 15.80 8.68 16.38 L 11.52 19.82 Q 12.00 20.40 12.48 19.82 L 15.32 16.38 Q 15.80 15.80 15.05 15.80 L 13.85 15.80 Q 13.40 15.80 13.40 15.35 L 13.40 10.00 Q 13.40 9.00 12.40 9.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-merge-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.60 9.00 Q 10.60 9.00 10.60 10.00 L 10.60 15.35 Q 10.60 15.80 10.15 15.80 L 8.95 15.80 Q 8.20 15.80 8.68 16.38 L 11.52 19.82 Q 12.00 20.40 12.48 19.82 L 15.32 16.38 Q 15.80 15.80 15.05 15.80 L 13.85 15.80 Q 13.40 15.80 13.40 15.35 L 13.40 10.00 Q 13.40 9.00 12.40 9.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-merge-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 12.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-merge-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-merge-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-merge-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9,
      x2: 0,
      y2: 16.07,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-merge-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.29 5.06 L 11.09 12.26 A 1.25 1.25 0 0 0 12.91 10.54 L 6.11 3.34 A 1.25 1.25 0 0 0 4.29 5.06 Z M 17.89 3.34 L 11.09 10.54 A 1.25 1.25 0 0 0 12.91 12.26 L 19.71 5.06 A 1.25 1.25 0 0 0 17.89 3.34 Z',
          fill: 'url(#gicon-merge-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-merge-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.40 9.80 Q 11.40 9.80 11.40 10.80 L 11.40 16.15 Q 11.40 16.60 10.95 16.60 L 9.85 16.60 Q 9.10 16.60 9.57 17.18 L 12.23 20.42 Q 12.70 21.00 13.17 20.42 L 15.83 17.18 Q 16.30 16.60 15.55 16.60 L 14.45 16.60 Q 14.00 16.60 14.00 16.15 L 14.00 10.80 Q 14.00 9.80 13.00 9.80 Z',
          fill: 'url(#gicon-merge-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-merge-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-merge-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.29 5.06 L 11.09 12.26 A 1.25 1.25 0 0 0 12.91 10.54 L 6.11 3.34 A 1.25 1.25 0 0 0 4.29 5.06 Z M 17.89 3.34 L 11.09 10.54 A 1.25 1.25 0 0 0 12.91 12.26 L 19.71 5.06 A 1.25 1.25 0 0 0 17.89 3.34 Z',
              fill: 'url(#gicon-merge-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 12.40 9.80 Q 11.40 9.80 11.40 10.80 L 11.40 16.15 Q 11.40 16.60 10.95 16.60 L 9.85 16.60 Q 9.10 16.60 9.57 17.18 L 12.23 20.42 Q 12.70 21.00 13.17 20.42 L 15.83 17.18 Q 16.30 16.60 15.55 16.60 L 14.45 16.60 Q 14.00 16.60 14.00 16.15 L 14.00 10.80 Q 14.00 9.80 13.00 9.80 Z',
              fill: 'url(#gicon-merge-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.60 9.00 Q 10.60 9.00 10.60 10.00 L 10.60 15.35 Q 10.60 15.80 10.15 15.80 L 8.95 15.80 Q 8.20 15.80 8.68 16.38 L 11.52 19.82 Q 12.00 20.40 12.48 19.82 L 15.32 16.38 Q 15.80 15.80 15.05 15.80 L 13.85 15.80 Q 13.40 15.80 13.40 15.35 L 13.40 10.00 Q 13.40 9.00 12.40 9.00 Z',
      fill: 'url(#gicon-merge-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.60 9.00 Q 10.60 9.00 10.60 10.00 L 10.60 15.35 Q 10.60 15.80 10.15 15.80 L 8.95 15.80 Q 8.20 15.80 8.68 16.38 L 11.52 19.82 Q 12.00 20.40 12.48 19.82 L 15.32 16.38 Q 15.80 15.80 15.05 15.80 L 13.85 15.80 Q 13.40 15.80 13.40 15.35 L 13.40 10.00 Q 13.40 9.00 12.40 9.00 Z M 12.18 9.75 Q 12.65 9.75 12.65 10.22 L 12.65 16.20 Q 12.65 16.55 13.00 16.55 L 13.86 16.55 Q 14.21 16.55 13.98 16.82 L 12.22 18.95 Q 12.00 19.22 11.78 18.95 L 10.02 16.82 Q 9.79 16.55 10.14 16.55 L 11.00 16.55 Q 11.35 16.55 11.35 16.20 L 11.35 10.22 Q 11.35 9.75 11.82 9.75 Z',
      fill: 'url(#gicon-merge-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
