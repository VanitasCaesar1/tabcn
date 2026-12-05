import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'wand-sparkles',
  name: 'Wand sparkles',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-wand-sparkles-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-wand-sparkles-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.25 19.45 Q 3.40 18.60 4.25 17.75 L 16.35 5.65 Q 17.20 4.80 18.05 5.65 L 18.75 6.35 Q 19.60 7.20 18.75 8.05 L 6.65 20.15 Q 5.80 21.00 4.95 20.15 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-wand-sparkles-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.25 19.45 Q 3.40 18.60 4.25 17.75 L 16.35 5.65 Q 17.20 4.80 18.05 5.65 L 18.75 6.35 Q 19.60 7.20 18.75 8.05 L 6.65 20.15 Q 5.80 21.00 4.95 20.15 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wand-sparkles-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 21.7,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wand-sparkles-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wand-sparkles-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 14.84,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wand-sparkles-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 10.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-wand-sparkles-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.90 20.15 Q 4.05 19.30 4.90 18.45 L 17.00 6.35 Q 17.85 5.50 18.70 6.35 L 19.40 7.05 Q 20.25 7.90 19.40 8.75 L 7.30 20.85 Q 6.45 21.70 5.60 20.85 Z M 7.10 4.53 Q 7.20 4.20 7.30 4.53 L 7.85 6.30 Q 7.91 6.49 8.10 6.55 L 9.87 7.10 Q 10.20 7.20 9.87 7.30 L 8.10 7.85 Q 7.91 7.91 7.85 8.10 L 7.30 9.87 Q 7.20 10.20 7.10 9.87 L 6.55 8.10 Q 6.49 7.91 6.30 7.85 L 4.53 7.30 Q 4.20 7.20 4.53 7.10 L 6.30 6.55 Q 6.49 6.49 6.55 6.30 Z M 18.51 13.21 Q 18.60 12.90 18.69 13.21 L 19.18 14.79 Q 19.24 14.96 19.41 15.02 L 20.99 15.51 Q 21.30 15.60 20.99 15.69 L 19.41 16.18 Q 19.24 16.24 19.18 16.41 L 18.69 17.99 Q 18.60 18.30 18.51 17.99 L 18.02 16.41 Q 17.96 16.24 17.79 16.18 L 16.21 15.69 Q 15.90 15.60 16.21 15.51 L 17.79 15.02 Q 17.96 14.96 18.02 14.79 Z',
          fill: 'url(#gicon-wand-sparkles-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wand-sparkles-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-wand-sparkles-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.90 20.15 Q 4.05 19.30 4.90 18.45 L 17.00 6.35 Q 17.85 5.50 18.70 6.35 L 19.40 7.05 Q 20.25 7.90 19.40 8.75 L 7.30 20.85 Q 6.45 21.70 5.60 20.85 Z M 7.10 4.53 Q 7.20 4.20 7.30 4.53 L 7.85 6.30 Q 7.91 6.49 8.10 6.55 L 9.87 7.10 Q 10.20 7.20 9.87 7.30 L 8.10 7.85 Q 7.91 7.91 7.85 8.10 L 7.30 9.87 Q 7.20 10.20 7.10 9.87 L 6.55 8.10 Q 6.49 7.91 6.30 7.85 L 4.53 7.30 Q 4.20 7.20 4.53 7.10 L 6.30 6.55 Q 6.49 6.49 6.55 6.30 Z M 18.51 13.21 Q 18.60 12.90 18.69 13.21 L 19.18 14.79 Q 19.24 14.96 19.41 15.02 L 20.99 15.51 Q 21.30 15.60 20.99 15.69 L 19.41 16.18 Q 19.24 16.24 19.18 16.41 L 18.69 17.99 Q 18.60 18.30 18.51 17.99 L 18.02 16.41 Q 17.96 16.24 17.79 16.18 L 16.21 15.69 Q 15.90 15.60 16.21 15.51 L 17.79 15.02 Q 17.96 14.96 18.02 14.79 Z',
              fill: 'url(#gicon-wand-sparkles-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.25 19.45 Q 3.40 18.60 4.25 17.75 L 16.35 5.65 Q 17.20 4.80 18.05 5.65 L 18.75 6.35 Q 19.60 7.20 18.75 8.05 L 6.65 20.15 Q 5.80 21.00 4.95 20.15 Z',
      fill: 'url(#gicon-wand-sparkles-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.25 19.45 Q 3.40 18.60 4.25 17.75 L 16.35 5.65 Q 17.20 4.80 18.05 5.65 L 18.75 6.35 Q 19.60 7.20 18.75 8.05 L 6.65 20.15 Q 5.80 21.00 4.95 20.15 Z M 5.32 19.46 Q 5.80 19.94 6.28 19.46 L 18.06 7.68 Q 18.54 7.20 18.06 6.72 L 17.68 6.34 Q 17.20 5.86 16.72 6.34 L 4.94 18.12 Q 4.46 18.60 4.94 19.08 Z',
      fill: 'url(#gicon-wand-sparkles-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.91 8.51 Q 14.20 7.80 14.91 7.09 L 16.49 5.51 Q 17.20 4.80 17.91 5.51 L 18.89 6.49 Q 19.60 7.20 18.89 7.91 L 17.31 9.49 Q 16.60 10.20 15.89 9.49 Z',
      fill: 'url(#gicon-wand-sparkles-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
