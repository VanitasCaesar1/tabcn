import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-up-from-line',
  name: 'Arrow up from line',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-up-from-line-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-up-from-line-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.40 15.80 Q 13.40 15.80 13.40 14.80 L 13.40 8.35 Q 13.40 7.90 13.85 7.90 L 15.25 7.90 Q 16.00 7.90 15.50 7.34 L 12.50 3.96 Q 12.00 3.40 11.50 3.96 L 8.50 7.34 Q 8.00 7.90 8.75 7.90 L 10.15 7.90 Q 10.60 7.90 10.60 8.35 L 10.60 14.80 Q 10.60 15.80 11.60 15.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-up-from-line-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.40 15.80 Q 13.40 15.80 13.40 14.80 L 13.40 8.35 Q 13.40 7.90 13.85 7.90 L 15.25 7.90 Q 16.00 7.90 15.50 7.34 L 12.50 3.96 Q 12.00 3.40 11.50 3.96 L 8.50 7.34 Q 8.00 7.90 8.75 7.90 L 10.15 7.90 Q 10.60 7.90 10.60 8.35 L 10.60 14.80 Q 10.60 15.80 11.60 15.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-from-line-glass-b0',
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
      id: 'gicon-arrow-up-from-line-glass-g0',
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
      id: 'gicon-arrow-up-from-line-glass-r0',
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
      mask: 'url(#gicon-arrow-up-from-line-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.30 18.60 L 18.70 18.60 A 1.30 1.30 0 0 1 20.00 19.90 L 20.00 19.90 A 1.30 1.30 0 0 1 18.70 21.20 L 5.30 21.20 A 1.30 1.30 0 0 1 4.00 19.90 L 4.00 19.90 A 1.30 1.30 0 0 1 5.30 18.60 Z M 13.05 16.50 Q 14.05 16.50 14.05 15.50 L 14.05 8.95 Q 14.05 8.50 14.50 8.50 L 15.75 8.50 Q 16.50 8.50 16.01 7.93 L 13.19 4.67 Q 12.70 4.10 12.21 4.67 L 9.39 7.93 Q 8.90 8.50 9.65 8.50 L 10.90 8.50 Q 11.35 8.50 11.35 8.95 L 11.35 15.50 Q 11.35 16.50 12.35 16.50 Z',
          fill: 'url(#gicon-arrow-up-from-line-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-up-from-line-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-up-from-line-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.30 18.60 L 18.70 18.60 A 1.30 1.30 0 0 1 20.00 19.90 L 20.00 19.90 A 1.30 1.30 0 0 1 18.70 21.20 L 5.30 21.20 A 1.30 1.30 0 0 1 4.00 19.90 L 4.00 19.90 A 1.30 1.30 0 0 1 5.30 18.60 Z M 13.05 16.50 Q 14.05 16.50 14.05 15.50 L 14.05 8.95 Q 14.05 8.50 14.50 8.50 L 15.75 8.50 Q 16.50 8.50 16.01 7.93 L 13.19 4.67 Q 12.70 4.10 12.21 4.67 L 9.39 7.93 Q 8.90 8.50 9.65 8.50 L 10.90 8.50 Q 11.35 8.50 11.35 8.95 L 11.35 15.50 Q 11.35 16.50 12.35 16.50 Z',
              fill: 'url(#gicon-arrow-up-from-line-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.40 15.80 Q 13.40 15.80 13.40 14.80 L 13.40 8.35 Q 13.40 7.90 13.85 7.90 L 15.25 7.90 Q 16.00 7.90 15.50 7.34 L 12.50 3.96 Q 12.00 3.40 11.50 3.96 L 8.50 7.34 Q 8.00 7.90 8.75 7.90 L 10.15 7.90 Q 10.60 7.90 10.60 8.35 L 10.60 14.80 Q 10.60 15.80 11.60 15.80 Z',
      fill: 'url(#gicon-arrow-up-from-line-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.40 15.80 Q 13.40 15.80 13.40 14.80 L 13.40 8.35 Q 13.40 7.90 13.85 7.90 L 15.25 7.90 Q 16.00 7.90 15.50 7.34 L 12.50 3.96 Q 12.00 3.40 11.50 3.96 L 8.50 7.34 Q 8.00 7.90 8.75 7.90 L 10.15 7.90 Q 10.60 7.90 10.60 8.35 L 10.60 14.80 Q 10.60 15.80 11.60 15.80 Z M 11.82 15.05 Q 11.35 15.05 11.35 14.58 L 11.35 7.50 Q 11.35 7.15 11.00 7.15 L 10.02 7.15 Q 9.67 7.15 9.90 6.89 L 11.77 4.79 Q 12.00 4.53 12.23 4.79 L 14.10 6.89 Q 14.33 7.15 13.98 7.15 L 13.00 7.15 Q 12.65 7.15 12.65 7.50 L 12.65 14.58 Q 12.65 15.05 12.18 15.05 Z',
      fill: 'url(#gicon-arrow-up-from-line-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
