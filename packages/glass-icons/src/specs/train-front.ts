import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'train-front',
  name: 'Train front',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-train-front-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-train-front-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.80 3.20 L 14.80 3.20 A 3.80 3.80 0 0 1 18.60 7.00 L 18.60 14.20 A 3.80 3.80 0 0 1 14.80 18.00 L 8.80 18.00 A 3.80 3.80 0 0 1 5.00 14.20 L 5.00 7.00 A 3.80 3.80 0 0 1 8.80 3.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-train-front-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.80 3.20 L 14.80 3.20 A 3.80 3.80 0 0 1 18.60 7.00 L 18.60 14.20 A 3.80 3.80 0 0 1 14.80 18.00 L 8.80 18.00 A 3.80 3.80 0 0 1 5.00 14.20 L 5.00 7.00 A 3.80 3.80 0 0 1 8.80 3.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-train-front-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-train-front-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-train-front-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 12.38,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-train-front-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 15.85,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-train-front-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.18 18.55 L 6.78 21.95 A 0.95 0.95 0 0 1 5.22 20.85 L 7.62 17.45 A 0.95 0.95 0 0 1 9.18 18.55 Z M 16.38 17.45 L 18.78 20.85 A 0.95 0.95 0 0 1 17.22 21.95 L 14.82 18.55 A 0.95 0.95 0 0 1 16.38 17.45 Z M 5.55 19.20 L 18.45 19.20 A 0.75 0.75 0 0 1 19.20 19.95 L 19.20 19.95 A 0.75 0.75 0 0 1 18.45 20.70 L 5.55 20.70 A 0.75 0.75 0 0 1 4.80 19.95 L 4.80 19.95 A 0.75 0.75 0 0 1 5.55 19.20 Z M 9.40 3.80 L 15.40 3.80 A 3.80 3.80 0 0 1 19.20 7.60 L 19.20 14.80 A 3.80 3.80 0 0 1 15.40 18.60 L 9.40 18.60 A 3.80 3.80 0 0 1 5.60 14.80 L 5.60 7.60 A 3.80 3.80 0 0 1 9.40 3.80 Z',
          fill: 'url(#gicon-train-front-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-train-front-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-train-front-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.18 18.55 L 6.78 21.95 A 0.95 0.95 0 0 1 5.22 20.85 L 7.62 17.45 A 0.95 0.95 0 0 1 9.18 18.55 Z M 16.38 17.45 L 18.78 20.85 A 0.95 0.95 0 0 1 17.22 21.95 L 14.82 18.55 A 0.95 0.95 0 0 1 16.38 17.45 Z M 5.55 19.20 L 18.45 19.20 A 0.75 0.75 0 0 1 19.20 19.95 L 19.20 19.95 A 0.75 0.75 0 0 1 18.45 20.70 L 5.55 20.70 A 0.75 0.75 0 0 1 4.80 19.95 L 4.80 19.95 A 0.75 0.75 0 0 1 5.55 19.20 Z M 9.40 3.80 L 15.40 3.80 A 3.80 3.80 0 0 1 19.20 7.60 L 19.20 14.80 A 3.80 3.80 0 0 1 15.40 18.60 L 9.40 18.60 A 3.80 3.80 0 0 1 5.60 14.80 L 5.60 7.60 A 3.80 3.80 0 0 1 9.40 3.80 Z',
              fill: 'url(#gicon-train-front-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.80 3.20 L 14.80 3.20 A 3.80 3.80 0 0 1 18.60 7.00 L 18.60 14.20 A 3.80 3.80 0 0 1 14.80 18.00 L 8.80 18.00 A 3.80 3.80 0 0 1 5.00 14.20 L 5.00 7.00 A 3.80 3.80 0 0 1 8.80 3.20 Z',
      fill: 'url(#gicon-train-front-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.80 3.20 L 14.80 3.20 A 3.80 3.80 0 0 1 18.60 7.00 L 18.60 14.20 A 3.80 3.80 0 0 1 14.80 18.00 L 8.80 18.00 A 3.80 3.80 0 0 1 5.00 14.20 L 5.00 7.00 A 3.80 3.80 0 0 1 8.80 3.20 Z M 8.80 3.95 A 3.05 3.05 0 0 0 5.75 7.00 L 5.75 14.20 A 3.05 3.05 0 0 0 8.80 17.25 L 14.80 17.25 A 3.05 3.05 0 0 0 17.85 14.20 L 17.85 7.00 A 3.05 3.05 0 0 0 14.80 3.95 Z',
      fill: 'url(#gicon-train-front-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.40 5.60 L 15.20 5.60 A 1.40 1.40 0 0 1 16.60 7.00 L 16.60 9.40 A 1.40 1.40 0 0 1 15.20 10.80 L 8.40 10.80 A 1.40 1.40 0 0 1 7.00 9.40 L 7.00 7.00 A 1.40 1.40 0 0 1 8.40 5.60 Z M 7.15 14.60 A 1.25 1.25 0 1 1 9.65 14.60 A 1.25 1.25 0 1 1 7.15 14.60 Z M 13.95 14.60 A 1.25 1.25 0 1 1 16.45 14.60 A 1.25 1.25 0 1 1 13.95 14.60 Z',
      fill: 'url(#gicon-train-front-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
