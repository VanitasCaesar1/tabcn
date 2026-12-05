import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'euro',
  name: 'Euro',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-euro-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-euro-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 18.68 18.50 A 8.25 8.25 0 1 1 18.68 5.50 A 1.45 1.45 0 0 1 16.89 7.78 A 5.35 5.35 0 1 0 16.89 16.22 A 1.45 1.45 0 0 1 18.68 18.50 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-euro-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 18.68 18.50 A 8.25 8.25 0 1 1 18.68 5.50 A 1.45 1.45 0 0 1 16.89 7.78 A 5.35 5.35 0 1 0 16.89 16.22 A 1.45 1.45 0 0 1 18.68 18.50 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-euro-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-euro-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-euro-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.76,
      x2: 0,
      y2: 20.24,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-euro-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.76,
      x2: 0,
      y2: 13.98,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-euro-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.35 8.80 L 12.65 8.80 A 1.15 1.15 0 0 1 13.80 9.95 L 13.80 9.95 A 1.15 1.15 0 0 1 12.65 11.10 L 4.35 11.10 A 1.15 1.15 0 0 1 3.20 9.95 L 3.20 9.95 A 1.15 1.15 0 0 1 4.35 8.80 Z M 4.35 12.90 L 11.25 12.90 A 1.15 1.15 0 0 1 12.40 14.05 L 12.40 14.05 A 1.15 1.15 0 0 1 11.25 15.20 L 4.35 15.20 A 1.15 1.15 0 0 1 3.20 14.05 L 3.20 14.05 A 1.15 1.15 0 0 1 4.35 12.90 Z',
          fill: 'url(#gicon-euro-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-euro-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 19.45 19.31 A 8.20 8.20 0 1 1 19.45 6.39 A 1.40 1.40 0 0 1 17.72 8.59 A 5.40 5.40 0 1 0 17.72 17.11 A 1.40 1.40 0 0 1 19.45 19.31 Z',
          fill: 'url(#gicon-euro-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-euro-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-euro-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.35 8.80 L 12.65 8.80 A 1.15 1.15 0 0 1 13.80 9.95 L 13.80 9.95 A 1.15 1.15 0 0 1 12.65 11.10 L 4.35 11.10 A 1.15 1.15 0 0 1 3.20 9.95 L 3.20 9.95 A 1.15 1.15 0 0 1 4.35 8.80 Z M 4.35 12.90 L 11.25 12.90 A 1.15 1.15 0 0 1 12.40 14.05 L 12.40 14.05 A 1.15 1.15 0 0 1 11.25 15.20 L 4.35 15.20 A 1.15 1.15 0 0 1 3.20 14.05 L 3.20 14.05 A 1.15 1.15 0 0 1 4.35 12.90 Z',
              fill: 'url(#gicon-euro-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 19.45 19.31 A 8.20 8.20 0 1 1 19.45 6.39 A 1.40 1.40 0 0 1 17.72 8.59 A 5.40 5.40 0 1 0 17.72 17.11 A 1.40 1.40 0 0 1 19.45 19.31 Z',
              fill: 'url(#gicon-euro-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 18.68 18.50 A 8.25 8.25 0 1 1 18.68 5.50 A 1.45 1.45 0 0 1 16.89 7.78 A 5.35 5.35 0 1 0 16.89 16.22 A 1.45 1.45 0 0 1 18.68 18.50 Z',
      fill: 'url(#gicon-euro-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 18.68 18.50 A 8.25 8.25 0 1 1 18.68 5.50 A 1.45 1.45 0 0 1 16.89 7.78 A 5.35 5.35 0 1 0 16.89 16.22 A 1.45 1.45 0 0 1 18.68 18.50 Z M 18.22 17.91 A 0.70 0.70 0 0 0 17.36 16.81 A 6.10 6.10 0 1 1 17.36 7.19 A 0.70 0.70 0 0 0 18.22 6.09 A 7.50 7.50 0 1 0 18.22 17.91 Z',
      fill: 'url(#gicon-euro-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
