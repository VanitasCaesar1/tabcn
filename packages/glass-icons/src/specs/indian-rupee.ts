import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'indian-rupee',
  name: 'Indian rupee',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-indian-rupee-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-indian-rupee-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.20 3.31 L 15.89 6.02 L 14.79 11.53 L 9.71 13.95 L 10.33 13.95 L 17.23 19.34 A 1.35 1.35 0 0 1 15.57 21.46 L 5.57 13.66 L 6.40 11.25 L 9.09 11.25 L 12.41 9.67 L 12.91 7.18 L 10.60 5.49 A 1.35 1.35 0 0 1 12.20 3.31 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-indian-rupee-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.20 3.31 L 15.89 6.02 L 14.79 11.53 L 9.71 13.95 L 10.33 13.95 L 17.23 19.34 A 1.35 1.35 0 0 1 15.57 21.46 L 5.57 13.66 L 6.40 11.25 L 9.09 11.25 L 12.41 9.67 L 12.91 7.18 L 10.60 5.49 A 1.35 1.35 0 0 1 12.20 3.31 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-indian-rupee-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 10.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-indian-rupee-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-indian-rupee-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-indian-rupee-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 14.66,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-indian-rupee-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.20 3.31 L 15.89 6.02 L 14.79 11.53 L 9.71 13.95 L 10.33 13.95 L 17.23 19.34 A 1.35 1.35 0 0 1 15.57 21.46 L 5.57 13.66 L 6.40 11.25 L 9.09 11.25 L 12.41 9.67 L 12.91 7.18 L 10.60 5.49 A 1.35 1.35 0 0 1 12.20 3.31 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-indian-rupee-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.70 3.20 L 17.30 3.20 A 1.30 1.30 0 0 1 18.60 4.50 L 18.60 4.50 A 1.30 1.30 0 0 1 17.30 5.80 L 6.70 5.80 A 1.30 1.30 0 0 1 5.40 4.50 L 5.40 4.50 A 1.30 1.30 0 0 1 6.70 3.20 Z M 6.70 8.20 L 17.30 8.20 A 1.30 1.30 0 0 1 18.60 9.50 L 18.60 9.50 A 1.30 1.30 0 0 1 17.30 10.80 L 6.70 10.80 A 1.30 1.30 0 0 1 5.40 9.50 L 5.40 9.50 A 1.30 1.30 0 0 1 6.70 8.20 Z',
          fill: 'url(#gicon-indian-rupee-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-indian-rupee-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 13.02 4.25 L 16.69 6.94 L 15.60 12.39 L 10.54 14.80 L 11.03 14.80 L 18.05 20.27 A 1.30 1.30 0 0 1 16.45 22.33 L 6.45 14.53 L 7.25 12.20 L 9.96 12.20 L 13.30 10.61 L 13.81 8.06 L 11.48 6.35 A 1.30 1.30 0 0 1 13.02 4.25 Z',
          fill: 'url(#gicon-indian-rupee-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-indian-rupee-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-indian-rupee-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.70 3.20 L 17.30 3.20 A 1.30 1.30 0 0 1 18.60 4.50 L 18.60 4.50 A 1.30 1.30 0 0 1 17.30 5.80 L 6.70 5.80 A 1.30 1.30 0 0 1 5.40 4.50 L 5.40 4.50 A 1.30 1.30 0 0 1 6.70 3.20 Z M 6.70 8.20 L 17.30 8.20 A 1.30 1.30 0 0 1 18.60 9.50 L 18.60 9.50 A 1.30 1.30 0 0 1 17.30 10.80 L 6.70 10.80 A 1.30 1.30 0 0 1 5.40 9.50 L 5.40 9.50 A 1.30 1.30 0 0 1 6.70 8.20 Z',
              fill: 'url(#gicon-indian-rupee-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 13.02 4.25 L 16.69 6.94 L 15.60 12.39 L 10.54 14.80 L 11.03 14.80 L 18.05 20.27 A 1.30 1.30 0 0 1 16.45 22.33 L 6.45 14.53 L 7.25 12.20 L 9.96 12.20 L 13.30 10.61 L 13.81 8.06 L 11.48 6.35 A 1.30 1.30 0 0 1 13.02 4.25 Z',
              fill: 'url(#gicon-indian-rupee-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.20 3.31 L 15.89 6.02 L 14.79 11.53 L 9.71 13.95 L 10.33 13.95 L 17.23 19.34 A 1.35 1.35 0 0 1 15.57 21.46 L 5.57 13.66 L 6.40 11.25 L 9.09 11.25 L 12.41 9.67 L 12.91 7.18 L 10.60 5.49 A 1.35 1.35 0 0 1 12.20 3.31 Z',
      fill: 'url(#gicon-indian-rupee-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-indian-rupee-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 12.20 3.31 L 15.89 6.02 L 14.79 11.53 L 9.71 13.95 L 10.33 13.95 L 17.23 19.34 A 1.35 1.35 0 0 1 15.57 21.46 L 5.57 13.66 L 6.40 11.25 L 9.09 11.25 L 12.41 9.67 L 12.91 7.18 L 10.60 5.49 A 1.35 1.35 0 0 1 12.20 3.31 Z',
          fill: 'none',
          stroke: 'url(#gicon-indian-rupee-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
