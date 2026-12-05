import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-left-right',
  name: 'Arrow left right',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-left-right-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-left-right-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.40 16.65 Q 4.40 17.95 5.70 17.95 L 14.05 17.95 Q 14.70 17.95 14.70 18.60 L 14.70 19.50 Q 14.70 20.40 15.40 19.83 L 18.71 17.13 Q 19.60 16.40 18.71 15.67 L 15.40 12.97 Q 14.70 12.40 14.70 13.30 L 14.70 14.20 Q 14.70 14.85 14.05 14.85 L 5.70 14.85 Q 4.40 14.85 4.40 16.15 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-left-right-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.40 16.65 Q 4.40 17.95 5.70 17.95 L 14.05 17.95 Q 14.70 17.95 14.70 18.60 L 14.70 19.50 Q 14.70 20.40 15.40 19.83 L 18.71 17.13 Q 19.60 16.40 18.71 15.67 L 15.40 12.97 Q 14.70 12.40 14.70 13.30 L 14.70 14.20 Q 14.70 14.85 14.05 14.85 L 5.70 14.85 Q 4.40 14.85 4.40 16.15 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-left-right-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.3,
      x2: 0,
      y2: 11.1,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-left-right-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.5,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-left-right-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.4,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-left-right-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.4,
      x2: 0,
      y2: 17.36,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-left-right-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 19.60 6.95 Q 19.60 5.75 18.40 5.75 L 9.85 5.75 Q 9.20 5.75 9.20 5.10 L 9.20 4.20 Q 9.20 3.30 8.50 3.87 L 5.25 6.51 Q 4.40 7.20 5.25 7.89 L 8.50 10.53 Q 9.20 11.10 9.20 10.20 L 9.20 9.30 Q 9.20 8.65 9.85 8.65 L 18.40 8.65 Q 19.60 8.65 19.60 7.45 Z',
          fill: 'url(#gicon-arrow-left-right-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-left-right-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.60 17.75 Q 3.60 18.95 4.80 18.95 L 13.75 18.95 Q 14.40 18.95 14.40 19.60 L 14.40 20.20 Q 14.40 21.10 15.10 20.54 L 17.94 18.28 Q 18.80 17.60 17.94 16.92 L 15.10 14.66 Q 14.40 14.10 14.40 15.00 L 14.40 15.60 Q 14.40 16.25 13.75 16.25 L 4.80 16.25 Q 3.60 16.25 3.60 17.45 Z',
          fill: 'url(#gicon-arrow-left-right-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-left-right-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-left-right-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 19.60 6.95 Q 19.60 5.75 18.40 5.75 L 9.85 5.75 Q 9.20 5.75 9.20 5.10 L 9.20 4.20 Q 9.20 3.30 8.50 3.87 L 5.25 6.51 Q 4.40 7.20 5.25 7.89 L 8.50 10.53 Q 9.20 11.10 9.20 10.20 L 9.20 9.30 Q 9.20 8.65 9.85 8.65 L 18.40 8.65 Q 19.60 8.65 19.60 7.45 Z',
              fill: 'url(#gicon-arrow-left-right-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 3.60 17.75 Q 3.60 18.95 4.80 18.95 L 13.75 18.95 Q 14.40 18.95 14.40 19.60 L 14.40 20.20 Q 14.40 21.10 15.10 20.54 L 17.94 18.28 Q 18.80 17.60 17.94 16.92 L 15.10 14.66 Q 14.40 14.10 14.40 15.00 L 14.40 15.60 Q 14.40 16.25 13.75 16.25 L 4.80 16.25 Q 3.60 16.25 3.60 17.45 Z',
              fill: 'url(#gicon-arrow-left-right-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.40 16.65 Q 4.40 17.95 5.70 17.95 L 14.05 17.95 Q 14.70 17.95 14.70 18.60 L 14.70 19.50 Q 14.70 20.40 15.40 19.83 L 18.71 17.13 Q 19.60 16.40 18.71 15.67 L 15.40 12.97 Q 14.70 12.40 14.70 13.30 L 14.70 14.20 Q 14.70 14.85 14.05 14.85 L 5.70 14.85 Q 4.40 14.85 4.40 16.15 Z',
      fill: 'url(#gicon-arrow-left-right-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.40 16.65 Q 4.40 17.95 5.70 17.95 L 14.05 17.95 Q 14.70 17.95 14.70 18.60 L 14.70 19.50 Q 14.70 20.40 15.40 19.83 L 18.71 17.13 Q 19.60 16.40 18.71 15.67 L 15.40 12.97 Q 14.70 12.40 14.70 13.30 L 14.70 14.20 Q 14.70 14.85 14.05 14.85 L 5.70 14.85 Q 4.40 14.85 4.40 16.15 Z M 5.15 16.32 Q 5.15 15.60 5.93 15.60 L 15.10 15.60 Q 15.45 15.60 15.45 15.25 L 15.45 14.36 Q 15.45 13.98 15.74 14.22 L 17.93 16.00 Q 18.41 16.40 17.93 16.80 L 15.74 18.58 Q 15.45 18.82 15.45 18.44 L 15.45 17.55 Q 15.45 17.20 15.10 17.20 L 5.93 17.20 Q 5.15 17.20 5.15 16.48 Z',
      fill: 'url(#gicon-arrow-left-right-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
