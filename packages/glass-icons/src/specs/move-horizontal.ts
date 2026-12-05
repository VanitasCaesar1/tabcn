import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'move-horizontal',
  name: 'Move horizontal',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-move-horizontal-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-move-horizontal-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.52 11.53 Q 3.00 12.00 3.52 12.47 L 6.68 15.33 Q 7.20 15.80 7.20 15.10 L 7.20 13.75 Q 7.20 13.35 7.60 13.35 L 16.40 13.35 Q 16.80 13.35 16.80 13.75 L 16.80 15.10 Q 16.80 15.80 17.32 15.33 L 20.48 12.47 Q 21.00 12.00 20.48 11.53 L 17.32 8.67 Q 16.80 8.20 16.80 8.90 L 16.80 10.25 Q 16.80 10.65 16.40 10.65 L 7.60 10.65 Q 7.20 10.65 7.20 10.25 L 7.20 8.90 Q 7.20 8.20 6.68 8.67 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-move-horizontal-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.52 11.53 Q 3.00 12.00 3.52 12.47 L 6.68 15.33 Q 7.20 15.80 7.20 15.10 L 7.20 13.75 Q 7.20 13.35 7.60 13.35 L 16.40 13.35 Q 16.80 13.35 16.80 13.75 L 16.80 15.10 Q 16.80 15.80 17.32 15.33 L 20.48 12.47 Q 21.00 12.00 20.48 11.53 L 17.32 8.67 Q 16.80 8.20 16.80 8.90 L 16.80 10.25 Q 16.80 10.65 16.40 10.65 L 7.60 10.65 Q 7.20 10.65 7.20 10.25 L 7.20 8.90 Q 7.20 8.20 6.68 8.67 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-move-horizontal-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.9,
      x2: 0,
      y2: 16.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-move-horizontal-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-move-horizontal-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 12.91,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-move-horizontal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.17 12.28 Q 3.65 12.75 4.17 13.22 L 7.33 16.08 Q 7.85 16.55 7.85 15.85 L 7.85 14.50 Q 7.85 14.10 8.25 14.10 L 17.05 14.10 Q 17.45 14.10 17.45 14.50 L 17.45 15.85 Q 17.45 16.55 17.97 16.08 L 21.13 13.22 Q 21.65 12.75 21.13 12.28 L 17.97 9.42 Q 17.45 8.95 17.45 9.65 L 17.45 11.00 Q 17.45 11.40 17.05 11.40 L 8.25 11.40 Q 7.85 11.40 7.85 11.00 L 7.85 9.65 Q 7.85 8.95 7.33 9.42 Z',
          fill: 'url(#gicon-move-horizontal-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-move-horizontal-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-move-horizontal-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.17 12.28 Q 3.65 12.75 4.17 13.22 L 7.33 16.08 Q 7.85 16.55 7.85 15.85 L 7.85 14.50 Q 7.85 14.10 8.25 14.10 L 17.05 14.10 Q 17.45 14.10 17.45 14.50 L 17.45 15.85 Q 17.45 16.55 17.97 16.08 L 21.13 13.22 Q 21.65 12.75 21.13 12.28 L 17.97 9.42 Q 17.45 8.95 17.45 9.65 L 17.45 11.00 Q 17.45 11.40 17.05 11.40 L 8.25 11.40 Q 7.85 11.40 7.85 11.00 L 7.85 9.65 Q 7.85 8.95 7.33 9.42 Z',
              fill: 'url(#gicon-move-horizontal-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.52 11.53 Q 3.00 12.00 3.52 12.47 L 6.68 15.33 Q 7.20 15.80 7.20 15.10 L 7.20 13.75 Q 7.20 13.35 7.60 13.35 L 16.40 13.35 Q 16.80 13.35 16.80 13.75 L 16.80 15.10 Q 16.80 15.80 17.32 15.33 L 20.48 12.47 Q 21.00 12.00 20.48 11.53 L 17.32 8.67 Q 16.80 8.20 16.80 8.90 L 16.80 10.25 Q 16.80 10.65 16.40 10.65 L 7.60 10.65 Q 7.20 10.65 7.20 10.25 L 7.20 8.90 Q 7.20 8.20 6.68 8.67 Z',
      fill: 'url(#gicon-move-horizontal-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.52 11.53 Q 3.00 12.00 3.52 12.47 L 6.68 15.33 Q 7.20 15.80 7.20 15.10 L 7.20 13.75 Q 7.20 13.35 7.60 13.35 L 16.40 13.35 Q 16.80 13.35 16.80 13.75 L 16.80 15.10 Q 16.80 15.80 17.32 15.33 L 20.48 12.47 Q 21.00 12.00 20.48 11.53 L 17.32 8.67 Q 16.80 8.20 16.80 8.90 L 16.80 10.25 Q 16.80 10.65 16.40 10.65 L 7.60 10.65 Q 7.20 10.65 7.20 10.25 L 7.20 8.90 Q 7.20 8.20 6.68 8.67 Z M 6.19 10.12 Q 6.45 9.89 6.45 10.24 L 6.45 11.05 Q 6.45 11.40 6.80 11.40 L 17.20 11.40 Q 17.55 11.40 17.55 11.05 L 17.55 10.24 Q 17.55 9.89 17.81 10.12 L 19.62 11.77 Q 19.88 12.00 19.62 12.23 L 17.81 13.88 Q 17.55 14.11 17.55 13.76 L 17.55 12.95 Q 17.55 12.60 17.20 12.60 L 6.80 12.60 Q 6.45 12.60 6.45 12.95 L 6.45 13.76 Q 6.45 14.11 6.19 13.88 L 4.38 12.23 Q 4.12 12.00 4.38 11.77 Z',
      fill: 'url(#gicon-move-horizontal-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
