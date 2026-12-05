import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-right-from-line',
  name: 'Arrow right from line',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-right-from-line-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-right-from-line-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.40 12.40 Q 7.40 13.40 8.40 13.40 L 15.45 13.40 Q 15.90 13.40 15.90 13.85 L 15.90 15.25 Q 15.90 16.00 16.46 15.50 L 19.84 12.50 Q 20.40 12.00 19.84 11.50 L 16.46 8.50 Q 15.90 8.00 15.90 8.75 L 15.90 10.15 Q 15.90 10.60 15.45 10.60 L 8.40 10.60 Q 7.40 10.60 7.40 11.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-right-from-line-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.40 12.40 Q 7.40 13.40 8.40 13.40 L 15.45 13.40 Q 15.90 13.40 15.90 13.85 L 15.90 15.25 Q 15.90 16.00 16.46 15.50 L 19.84 12.50 Q 20.40 12.00 19.84 11.50 L 16.46 8.50 Q 15.90 8.00 15.90 8.75 L 15.90 10.15 Q 15.90 10.60 15.45 10.60 L 8.40 10.60 Q 7.40 10.60 7.40 11.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-right-from-line-glass-b0',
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
      id: 'gicon-arrow-right-from-line-glass-g0',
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
      id: 'gicon-arrow-right-from-line-glass-r0',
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
      mask: 'url(#gicon-arrow-right-from-line-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.10 4.00 L 4.10 4.00 A 1.30 1.30 0 0 1 5.40 5.30 L 5.40 18.70 A 1.30 1.30 0 0 1 4.10 20.00 L 4.10 20.00 A 1.30 1.30 0 0 1 2.80 18.70 L 2.80 5.30 A 1.30 1.30 0 0 1 4.10 4.00 Z M 8.10 13.05 Q 8.10 14.05 9.10 14.05 L 16.25 14.05 Q 16.70 14.05 16.70 14.50 L 16.70 15.75 Q 16.70 16.50 17.27 16.01 L 20.53 13.19 Q 21.10 12.70 20.53 12.21 L 17.27 9.39 Q 16.70 8.90 16.70 9.65 L 16.70 10.90 Q 16.70 11.35 16.25 11.35 L 9.10 11.35 Q 8.10 11.35 8.10 12.35 Z',
          fill: 'url(#gicon-arrow-right-from-line-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-right-from-line-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-right-from-line-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.10 4.00 L 4.10 4.00 A 1.30 1.30 0 0 1 5.40 5.30 L 5.40 18.70 A 1.30 1.30 0 0 1 4.10 20.00 L 4.10 20.00 A 1.30 1.30 0 0 1 2.80 18.70 L 2.80 5.30 A 1.30 1.30 0 0 1 4.10 4.00 Z M 8.10 13.05 Q 8.10 14.05 9.10 14.05 L 16.25 14.05 Q 16.70 14.05 16.70 14.50 L 16.70 15.75 Q 16.70 16.50 17.27 16.01 L 20.53 13.19 Q 21.10 12.70 20.53 12.21 L 17.27 9.39 Q 16.70 8.90 16.70 9.65 L 16.70 10.90 Q 16.70 11.35 16.25 11.35 L 9.10 11.35 Q 8.10 11.35 8.10 12.35 Z',
              fill: 'url(#gicon-arrow-right-from-line-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.40 12.40 Q 7.40 13.40 8.40 13.40 L 15.45 13.40 Q 15.90 13.40 15.90 13.85 L 15.90 15.25 Q 15.90 16.00 16.46 15.50 L 19.84 12.50 Q 20.40 12.00 19.84 11.50 L 16.46 8.50 Q 15.90 8.00 15.90 8.75 L 15.90 10.15 Q 15.90 10.60 15.45 10.60 L 8.40 10.60 Q 7.40 10.60 7.40 11.60 Z',
      fill: 'url(#gicon-arrow-right-from-line-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.40 12.40 Q 7.40 13.40 8.40 13.40 L 15.45 13.40 Q 15.90 13.40 15.90 13.85 L 15.90 15.25 Q 15.90 16.00 16.46 15.50 L 19.84 12.50 Q 20.40 12.00 19.84 11.50 L 16.46 8.50 Q 15.90 8.00 15.90 8.75 L 15.90 10.15 Q 15.90 10.60 15.45 10.60 L 8.40 10.60 Q 7.40 10.60 7.40 11.60 Z M 8.15 11.82 Q 8.15 11.35 8.62 11.35 L 16.30 11.35 Q 16.65 11.35 16.65 11.00 L 16.65 10.02 Q 16.65 9.67 16.91 9.90 L 19.01 11.77 Q 19.27 12.00 19.01 12.23 L 16.91 14.10 Q 16.65 14.33 16.65 13.98 L 16.65 13.00 Q 16.65 12.65 16.30 12.65 L 8.62 12.65 Q 8.15 12.65 8.15 12.18 Z',
      fill: 'url(#gicon-arrow-right-from-line-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
