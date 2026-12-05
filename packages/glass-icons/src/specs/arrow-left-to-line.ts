import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-left-to-line',
  name: 'Arrow left to line',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-left-to-line-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-left-to-line-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 20.40 11.60 Q 20.40 10.60 19.40 10.60 L 12.35 10.60 Q 11.90 10.60 11.90 10.15 L 11.90 8.75 Q 11.90 8.00 11.34 8.50 L 7.96 11.50 Q 7.40 12.00 7.96 12.50 L 11.34 15.50 Q 11.90 16.00 11.90 15.25 L 11.90 13.85 Q 11.90 13.40 12.35 13.40 L 19.40 13.40 Q 20.40 13.40 20.40 12.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-left-to-line-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 20.40 11.60 Q 20.40 10.60 19.40 10.60 L 12.35 10.60 Q 11.90 10.60 11.90 10.15 L 11.90 8.75 Q 11.90 8.00 11.34 8.50 L 7.96 11.50 Q 7.40 12.00 7.96 12.50 L 11.34 15.50 Q 11.90 16.00 11.90 15.25 L 11.90 13.85 Q 11.90 13.40 12.35 13.40 L 19.40 13.40 Q 20.40 13.40 20.40 12.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-left-to-line-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-left-to-line-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-left-to-line-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8,
      x2: 0,
      y2: 12.96,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-left-to-line-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.10 4.00 L 4.10 4.00 A 1.30 1.30 0 0 1 5.40 5.30 L 5.40 18.70 A 1.30 1.30 0 0 1 4.10 20.00 L 4.10 20.00 A 1.30 1.30 0 0 1 2.80 18.70 L 2.80 5.30 A 1.30 1.30 0 0 1 4.10 4.00 Z M 21.10 12.35 Q 21.10 11.35 20.10 11.35 L 12.95 11.35 Q 12.50 11.35 12.50 10.90 L 12.50 9.65 Q 12.50 8.90 11.93 9.39 L 8.67 12.21 Q 8.10 12.70 8.67 13.19 L 11.93 16.01 Q 12.50 16.50 12.50 15.75 L 12.50 14.50 Q 12.50 14.05 12.95 14.05 L 20.10 14.05 Q 21.10 14.05 21.10 13.05 Z',
          fill: 'url(#gicon-arrow-left-to-line-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-left-to-line-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-left-to-line-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.10 4.00 L 4.10 4.00 A 1.30 1.30 0 0 1 5.40 5.30 L 5.40 18.70 A 1.30 1.30 0 0 1 4.10 20.00 L 4.10 20.00 A 1.30 1.30 0 0 1 2.80 18.70 L 2.80 5.30 A 1.30 1.30 0 0 1 4.10 4.00 Z M 21.10 12.35 Q 21.10 11.35 20.10 11.35 L 12.95 11.35 Q 12.50 11.35 12.50 10.90 L 12.50 9.65 Q 12.50 8.90 11.93 9.39 L 8.67 12.21 Q 8.10 12.70 8.67 13.19 L 11.93 16.01 Q 12.50 16.50 12.50 15.75 L 12.50 14.50 Q 12.50 14.05 12.95 14.05 L 20.10 14.05 Q 21.10 14.05 21.10 13.05 Z',
              fill: 'url(#gicon-arrow-left-to-line-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 20.40 11.60 Q 20.40 10.60 19.40 10.60 L 12.35 10.60 Q 11.90 10.60 11.90 10.15 L 11.90 8.75 Q 11.90 8.00 11.34 8.50 L 7.96 11.50 Q 7.40 12.00 7.96 12.50 L 11.34 15.50 Q 11.90 16.00 11.90 15.25 L 11.90 13.85 Q 11.90 13.40 12.35 13.40 L 19.40 13.40 Q 20.40 13.40 20.40 12.40 Z',
      fill: 'url(#gicon-arrow-left-to-line-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 20.40 11.60 Q 20.40 10.60 19.40 10.60 L 12.35 10.60 Q 11.90 10.60 11.90 10.15 L 11.90 8.75 Q 11.90 8.00 11.34 8.50 L 7.96 11.50 Q 7.40 12.00 7.96 12.50 L 11.34 15.50 Q 11.90 16.00 11.90 15.25 L 11.90 13.85 Q 11.90 13.40 12.35 13.40 L 19.40 13.40 Q 20.40 13.40 20.40 12.40 Z M 19.65 12.18 Q 19.65 12.65 19.17 12.65 L 11.50 12.65 Q 11.15 12.65 11.15 13.00 L 11.15 13.98 Q 11.15 14.33 10.89 14.10 L 8.79 12.23 Q 8.53 12.00 8.79 11.77 L 10.89 9.90 Q 11.15 9.67 11.15 10.02 L 11.15 11.00 Q 11.15 11.35 11.50 11.35 L 19.17 11.35 Q 19.65 11.35 19.65 11.82 Z',
      fill: 'url(#gicon-arrow-left-to-line-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
