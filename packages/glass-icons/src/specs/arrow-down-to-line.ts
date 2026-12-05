import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-down-to-line',
  name: 'Arrow down to line',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-down-to-line-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-down-to-line-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.60 3.40 Q 10.60 3.40 10.60 4.40 L 10.60 10.85 Q 10.60 11.30 10.15 11.30 L 8.75 11.30 Q 8.00 11.30 8.50 11.86 L 11.50 15.24 Q 12.00 15.80 12.50 15.24 L 15.50 11.86 Q 16.00 11.30 15.25 11.30 L 13.85 11.30 Q 13.40 11.30 13.40 10.85 L 13.40 4.40 Q 13.40 3.40 12.40 3.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-down-to-line-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.60 3.40 Q 10.60 3.40 10.60 4.40 L 10.60 10.85 Q 10.60 11.30 10.15 11.30 L 8.75 11.30 Q 8.00 11.30 8.50 11.86 L 11.50 15.24 Q 12.00 15.80 12.50 15.24 L 15.50 11.86 Q 16.00 11.30 15.25 11.30 L 13.85 11.30 Q 13.40 11.30 13.40 10.85 L 13.40 4.40 Q 13.40 3.40 12.40 3.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-down-to-line-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.1,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-down-to-line-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-down-to-line-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 11.09,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-down-to-line-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.30 18.60 L 18.70 18.60 A 1.30 1.30 0 0 1 20.00 19.90 L 20.00 19.90 A 1.30 1.30 0 0 1 18.70 21.20 L 5.30 21.20 A 1.30 1.30 0 0 1 4.00 19.90 L 4.00 19.90 A 1.30 1.30 0 0 1 5.30 18.60 Z M 12.35 4.10 Q 11.35 4.10 11.35 5.10 L 11.35 11.65 Q 11.35 12.10 10.90 12.10 L 9.65 12.10 Q 8.90 12.10 9.39 12.67 L 12.21 15.93 Q 12.70 16.50 13.19 15.93 L 16.01 12.67 Q 16.50 12.10 15.75 12.10 L 14.50 12.10 Q 14.05 12.10 14.05 11.65 L 14.05 5.10 Q 14.05 4.10 13.05 4.10 Z',
          fill: 'url(#gicon-arrow-down-to-line-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-down-to-line-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-down-to-line-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.30 18.60 L 18.70 18.60 A 1.30 1.30 0 0 1 20.00 19.90 L 20.00 19.90 A 1.30 1.30 0 0 1 18.70 21.20 L 5.30 21.20 A 1.30 1.30 0 0 1 4.00 19.90 L 4.00 19.90 A 1.30 1.30 0 0 1 5.30 18.60 Z M 12.35 4.10 Q 11.35 4.10 11.35 5.10 L 11.35 11.65 Q 11.35 12.10 10.90 12.10 L 9.65 12.10 Q 8.90 12.10 9.39 12.67 L 12.21 15.93 Q 12.70 16.50 13.19 15.93 L 16.01 12.67 Q 16.50 12.10 15.75 12.10 L 14.50 12.10 Q 14.05 12.10 14.05 11.65 L 14.05 5.10 Q 14.05 4.10 13.05 4.10 Z',
              fill: 'url(#gicon-arrow-down-to-line-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.60 3.40 Q 10.60 3.40 10.60 4.40 L 10.60 10.85 Q 10.60 11.30 10.15 11.30 L 8.75 11.30 Q 8.00 11.30 8.50 11.86 L 11.50 15.24 Q 12.00 15.80 12.50 15.24 L 15.50 11.86 Q 16.00 11.30 15.25 11.30 L 13.85 11.30 Q 13.40 11.30 13.40 10.85 L 13.40 4.40 Q 13.40 3.40 12.40 3.40 Z',
      fill: 'url(#gicon-arrow-down-to-line-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.60 3.40 Q 10.60 3.40 10.60 4.40 L 10.60 10.85 Q 10.60 11.30 10.15 11.30 L 8.75 11.30 Q 8.00 11.30 8.50 11.86 L 11.50 15.24 Q 12.00 15.80 12.50 15.24 L 15.50 11.86 Q 16.00 11.30 15.25 11.30 L 13.85 11.30 Q 13.40 11.30 13.40 10.85 L 13.40 4.40 Q 13.40 3.40 12.40 3.40 Z M 12.18 4.15 Q 12.65 4.15 12.65 4.63 L 12.65 11.70 Q 12.65 12.05 13.00 12.05 L 13.98 12.05 Q 14.33 12.05 14.10 12.31 L 12.23 14.41 Q 12.00 14.67 11.77 14.41 L 9.90 12.31 Q 9.67 12.05 10.02 12.05 L 11.00 12.05 Q 11.35 12.05 11.35 11.70 L 11.35 4.62 Q 11.35 4.15 11.82 4.15 Z',
      fill: 'url(#gicon-arrow-down-to-line-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
