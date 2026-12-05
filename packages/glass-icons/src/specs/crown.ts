import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'crown',
  name: 'Crown',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-crown-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-crown-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.83 8.98 Q 2.60 7.60 3.68 8.50 L 6.71 11.02 Q 7.40 11.60 7.90 10.85 L 11.16 6.04 Q 12.00 4.80 12.84 6.04 L 16.10 10.85 Q 16.60 11.60 17.29 11.02 L 20.32 8.50 Q 21.40 7.60 21.17 8.98 L 19.76 17.43 Q 19.40 19.60 17.20 19.60 L 6.80 19.60 Q 4.60 19.60 4.24 17.43 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-crown-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.83 8.98 Q 2.60 7.60 3.68 8.50 L 6.71 11.02 Q 7.40 11.60 7.90 10.85 L 11.16 6.04 Q 12.00 4.80 12.84 6.04 L 16.10 10.85 Q 16.60 11.60 17.29 11.02 L 20.32 8.50 Q 21.40 7.60 21.17 8.98 L 19.76 17.43 Q 19.40 19.60 17.20 19.60 L 6.80 19.60 Q 4.60 19.60 4.24 17.43 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-crown-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.8,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-crown-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-crown-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 13.98,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-crown-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.1,
      x2: 0,
      y2: 17.3,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-crown-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.33 7.39 Q 3.20 6.20 4.05 7.05 L 7.03 10.03 Q 7.60 10.60 8.03 9.92 L 11.25 4.79 Q 12.00 3.60 12.75 4.79 L 15.97 9.92 Q 16.40 10.60 16.97 10.03 L 19.95 7.05 Q 20.80 6.20 20.67 7.39 L 19.71 16.61 Q 19.50 18.60 17.50 18.60 L 6.50 18.60 Q 4.50 18.60 4.29 16.61 Z M 1.45 6.10 A 1.65 1.65 0 1 1 4.75 6.10 A 1.65 1.65 0 1 1 1.45 6.10 Z M 10.25 3.50 A 1.75 1.75 0 1 1 13.75 3.50 A 1.75 1.75 0 1 1 10.25 3.50 Z M 19.25 6.10 A 1.65 1.65 0 1 1 22.55 6.10 A 1.65 1.65 0 1 1 19.25 6.10 Z',
          fill: 'url(#gicon-crown-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-crown-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-crown-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.33 7.39 Q 3.20 6.20 4.05 7.05 L 7.03 10.03 Q 7.60 10.60 8.03 9.92 L 11.25 4.79 Q 12.00 3.60 12.75 4.79 L 15.97 9.92 Q 16.40 10.60 16.97 10.03 L 19.95 7.05 Q 20.80 6.20 20.67 7.39 L 19.71 16.61 Q 19.50 18.60 17.50 18.60 L 6.50 18.60 Q 4.50 18.60 4.29 16.61 Z M 1.45 6.10 A 1.65 1.65 0 1 1 4.75 6.10 A 1.65 1.65 0 1 1 1.45 6.10 Z M 10.25 3.50 A 1.75 1.75 0 1 1 13.75 3.50 A 1.75 1.75 0 1 1 10.25 3.50 Z M 19.25 6.10 A 1.65 1.65 0 1 1 22.55 6.10 A 1.65 1.65 0 1 1 19.25 6.10 Z',
              fill: 'url(#gicon-crown-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.83 8.98 Q 2.60 7.60 3.68 8.50 L 6.71 11.02 Q 7.40 11.60 7.90 10.85 L 11.16 6.04 Q 12.00 4.80 12.84 6.04 L 16.10 10.85 Q 16.60 11.60 17.29 11.02 L 20.32 8.50 Q 21.40 7.60 21.17 8.98 L 19.76 17.43 Q 19.40 19.60 17.20 19.60 L 6.80 19.60 Q 4.60 19.60 4.24 17.43 Z',
      fill: 'url(#gicon-crown-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.83 8.98 Q 2.60 7.60 3.68 8.50 L 6.71 11.02 Q 7.40 11.60 7.90 10.85 L 11.16 6.04 Q 12.00 4.80 12.84 6.04 L 16.10 10.85 Q 16.60 11.60 17.29 11.02 L 20.32 8.50 Q 21.40 7.60 21.17 8.98 L 19.76 17.43 Q 19.40 19.60 17.20 19.60 L 6.80 19.60 Q 4.60 19.60 4.24 17.43 Z M 4.96 17.20 Q 5.24 18.85 6.91 18.85 L 17.09 18.85 Q 18.76 18.85 19.04 17.20 L 20.18 10.33 Q 20.33 9.47 19.66 10.03 L 16.73 12.47 Q 16.44 12.71 16.23 12.40 L 12.55 6.95 Q 12.00 6.14 11.45 6.95 L 7.77 12.40 Q 7.56 12.71 7.27 12.47 L 4.34 10.03 Q 3.67 9.47 3.82 10.33 Z',
      fill: 'url(#gicon-crown-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.45 15.60 L 16.55 15.60 A 0.85 0.85 0 0 1 17.40 16.45 L 17.40 16.45 A 0.85 0.85 0 0 1 16.55 17.30 L 7.45 17.30 A 0.85 0.85 0 0 1 6.60 16.45 L 6.60 16.45 A 0.85 0.85 0 0 1 7.45 15.60 Z M 10.80 12.30 A 1.20 1.20 0 1 1 13.20 12.30 A 1.20 1.20 0 1 1 10.80 12.30 Z',
      fill: 'url(#gicon-crown-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
