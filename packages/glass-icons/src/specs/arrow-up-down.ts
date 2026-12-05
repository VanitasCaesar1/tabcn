import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-up-down',
  name: 'Arrow up down',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-up-down-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-up-down-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 16.15 4.40 Q 14.85 4.40 14.85 5.70 L 14.85 14.05 Q 14.85 14.70 14.20 14.70 L 13.30 14.70 Q 12.40 14.70 12.97 15.40 L 15.67 18.71 Q 16.40 19.60 17.13 18.71 L 19.83 15.40 Q 20.40 14.70 19.50 14.70 L 18.60 14.70 Q 17.95 14.70 17.95 14.05 L 17.95 5.70 Q 17.95 4.40 16.65 4.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-up-down-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 16.15 4.40 Q 14.85 4.40 14.85 5.70 L 14.85 14.05 Q 14.85 14.70 14.20 14.70 L 13.30 14.70 Q 12.40 14.70 12.97 15.40 L 15.67 18.71 Q 16.40 19.60 17.13 18.71 L 19.83 15.40 Q 20.40 14.70 19.50 14.70 L 18.60 14.70 Q 17.95 14.70 17.95 14.05 L 17.95 5.70 Q 17.95 4.40 16.65 4.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-down-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-down-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-down-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-down-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.82,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-up-down-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.45 19.60 Q 8.65 19.60 8.65 18.40 L 8.65 9.85 Q 8.65 9.20 9.30 9.20 L 10.20 9.20 Q 11.10 9.20 10.53 8.50 L 7.89 5.25 Q 7.20 4.40 6.51 5.25 L 3.87 8.50 Q 3.30 9.20 4.20 9.20 L 5.10 9.20 Q 5.75 9.20 5.75 9.85 L 5.75 18.40 Q 5.75 19.60 6.95 19.60 Z',
          fill: 'url(#gicon-arrow-up-down-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-up-down-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 17.45 3.60 Q 16.25 3.60 16.25 4.80 L 16.25 13.75 Q 16.25 14.40 15.60 14.40 L 15.00 14.40 Q 14.10 14.40 14.66 15.10 L 16.92 17.94 Q 17.60 18.80 18.28 17.94 L 20.54 15.10 Q 21.10 14.40 20.20 14.40 L 19.60 14.40 Q 18.95 14.40 18.95 13.75 L 18.95 4.80 Q 18.95 3.60 17.75 3.60 Z',
          fill: 'url(#gicon-arrow-up-down-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-up-down-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-up-down-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.45 19.60 Q 8.65 19.60 8.65 18.40 L 8.65 9.85 Q 8.65 9.20 9.30 9.20 L 10.20 9.20 Q 11.10 9.20 10.53 8.50 L 7.89 5.25 Q 7.20 4.40 6.51 5.25 L 3.87 8.50 Q 3.30 9.20 4.20 9.20 L 5.10 9.20 Q 5.75 9.20 5.75 9.85 L 5.75 18.40 Q 5.75 19.60 6.95 19.60 Z',
              fill: 'url(#gicon-arrow-up-down-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 17.45 3.60 Q 16.25 3.60 16.25 4.80 L 16.25 13.75 Q 16.25 14.40 15.60 14.40 L 15.00 14.40 Q 14.10 14.40 14.66 15.10 L 16.92 17.94 Q 17.60 18.80 18.28 17.94 L 20.54 15.10 Q 21.10 14.40 20.20 14.40 L 19.60 14.40 Q 18.95 14.40 18.95 13.75 L 18.95 4.80 Q 18.95 3.60 17.75 3.60 Z',
              fill: 'url(#gicon-arrow-up-down-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 16.15 4.40 Q 14.85 4.40 14.85 5.70 L 14.85 14.05 Q 14.85 14.70 14.20 14.70 L 13.30 14.70 Q 12.40 14.70 12.97 15.40 L 15.67 18.71 Q 16.40 19.60 17.13 18.71 L 19.83 15.40 Q 20.40 14.70 19.50 14.70 L 18.60 14.70 Q 17.95 14.70 17.95 14.05 L 17.95 5.70 Q 17.95 4.40 16.65 4.40 Z',
      fill: 'url(#gicon-arrow-up-down-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 16.15 4.40 Q 14.85 4.40 14.85 5.70 L 14.85 14.05 Q 14.85 14.70 14.20 14.70 L 13.30 14.70 Q 12.40 14.70 12.97 15.40 L 15.67 18.71 Q 16.40 19.60 17.13 18.71 L 19.83 15.40 Q 20.40 14.70 19.50 14.70 L 18.60 14.70 Q 17.95 14.70 17.95 14.05 L 17.95 5.70 Q 17.95 4.40 16.65 4.40 Z M 16.48 5.15 Q 17.20 5.15 17.20 5.93 L 17.20 15.10 Q 17.20 15.45 17.55 15.45 L 18.44 15.45 Q 18.82 15.45 18.58 15.74 L 16.80 17.93 Q 16.40 18.41 16.00 17.93 L 14.22 15.74 Q 13.98 15.45 14.36 15.45 L 15.25 15.45 Q 15.60 15.45 15.60 15.10 L 15.60 5.93 Q 15.60 5.15 16.32 5.15 Z',
      fill: 'url(#gicon-arrow-up-down-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
