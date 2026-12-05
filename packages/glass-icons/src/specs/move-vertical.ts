import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'move-vertical',
  name: 'Move vertical',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-move-vertical-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-move-vertical-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.47 3.52 Q 12.00 3.00 11.53 3.52 L 8.67 6.68 Q 8.20 7.20 8.90 7.20 L 10.25 7.20 Q 10.65 7.20 10.65 7.60 L 10.65 16.40 Q 10.65 16.80 10.25 16.80 L 8.90 16.80 Q 8.20 16.80 8.67 17.32 L 11.53 20.48 Q 12.00 21.00 12.47 20.48 L 15.33 17.32 Q 15.80 16.80 15.10 16.80 L 13.75 16.80 Q 13.35 16.80 13.35 16.40 L 13.35 7.60 Q 13.35 7.20 13.75 7.20 L 15.10 7.20 Q 15.80 7.20 15.33 6.68 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-move-vertical-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.47 3.52 Q 12.00 3.00 11.53 3.52 L 8.67 6.68 Q 8.20 7.20 8.90 7.20 L 10.25 7.20 Q 10.65 7.20 10.65 7.60 L 10.65 16.40 Q 10.65 16.80 10.25 16.80 L 8.90 16.80 Q 8.20 16.80 8.67 17.32 L 11.53 20.48 Q 12.00 21.00 12.47 20.48 L 15.33 17.32 Q 15.80 16.80 15.10 16.80 L 13.75 16.80 Q 13.35 16.80 13.35 16.40 L 13.35 7.60 Q 13.35 7.20 13.75 7.20 L 15.10 7.20 Q 15.80 7.20 15.33 6.68 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-move-vertical-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.75,
      x2: 0,
      y2: 21.75,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-move-vertical-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-move-vertical-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.16,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-move-vertical-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 13.12 4.27 Q 12.65 3.75 12.18 4.27 L 9.32 7.43 Q 8.85 7.95 9.55 7.95 L 10.90 7.95 Q 11.30 7.95 11.30 8.35 L 11.30 17.15 Q 11.30 17.55 10.90 17.55 L 9.55 17.55 Q 8.85 17.55 9.32 18.07 L 12.18 21.23 Q 12.65 21.75 13.12 21.23 L 15.98 18.07 Q 16.45 17.55 15.75 17.55 L 14.40 17.55 Q 14.00 17.55 14.00 17.15 L 14.00 8.35 Q 14.00 7.95 14.40 7.95 L 15.75 7.95 Q 16.45 7.95 15.98 7.43 Z',
          fill: 'url(#gicon-move-vertical-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-move-vertical-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-move-vertical-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 13.12 4.27 Q 12.65 3.75 12.18 4.27 L 9.32 7.43 Q 8.85 7.95 9.55 7.95 L 10.90 7.95 Q 11.30 7.95 11.30 8.35 L 11.30 17.15 Q 11.30 17.55 10.90 17.55 L 9.55 17.55 Q 8.85 17.55 9.32 18.07 L 12.18 21.23 Q 12.65 21.75 13.12 21.23 L 15.98 18.07 Q 16.45 17.55 15.75 17.55 L 14.40 17.55 Q 14.00 17.55 14.00 17.15 L 14.00 8.35 Q 14.00 7.95 14.40 7.95 L 15.75 7.95 Q 16.45 7.95 15.98 7.43 Z',
              fill: 'url(#gicon-move-vertical-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.47 3.52 Q 12.00 3.00 11.53 3.52 L 8.67 6.68 Q 8.20 7.20 8.90 7.20 L 10.25 7.20 Q 10.65 7.20 10.65 7.60 L 10.65 16.40 Q 10.65 16.80 10.25 16.80 L 8.90 16.80 Q 8.20 16.80 8.67 17.32 L 11.53 20.48 Q 12.00 21.00 12.47 20.48 L 15.33 17.32 Q 15.80 16.80 15.10 16.80 L 13.75 16.80 Q 13.35 16.80 13.35 16.40 L 13.35 7.60 Q 13.35 7.20 13.75 7.20 L 15.10 7.20 Q 15.80 7.20 15.33 6.68 Z',
      fill: 'url(#gicon-move-vertical-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.47 3.52 Q 12.00 3.00 11.53 3.52 L 8.67 6.68 Q 8.20 7.20 8.90 7.20 L 10.25 7.20 Q 10.65 7.20 10.65 7.60 L 10.65 16.40 Q 10.65 16.80 10.25 16.80 L 8.90 16.80 Q 8.20 16.80 8.67 17.32 L 11.53 20.48 Q 12.00 21.00 12.47 20.48 L 15.33 17.32 Q 15.80 16.80 15.10 16.80 L 13.75 16.80 Q 13.35 16.80 13.35 16.40 L 13.35 7.60 Q 13.35 7.20 13.75 7.20 L 15.10 7.20 Q 15.80 7.20 15.33 6.68 Z M 13.88 6.19 Q 14.11 6.45 13.76 6.45 L 12.95 6.45 Q 12.60 6.45 12.60 6.80 L 12.60 17.20 Q 12.60 17.55 12.95 17.55 L 13.76 17.55 Q 14.11 17.55 13.88 17.81 L 12.23 19.62 Q 12.00 19.88 11.77 19.62 L 10.12 17.81 Q 9.89 17.55 10.24 17.55 L 11.05 17.55 Q 11.40 17.55 11.40 17.20 L 11.40 6.80 Q 11.40 6.45 11.05 6.45 L 10.24 6.45 Q 9.89 6.45 10.12 6.19 L 11.77 4.38 Q 12.00 4.12 12.23 4.38 Z',
      fill: 'url(#gicon-move-vertical-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
