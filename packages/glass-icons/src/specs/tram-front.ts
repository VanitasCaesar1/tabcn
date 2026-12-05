import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'tram-front',
  name: 'Tram front',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-tram-front-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-tram-front-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.60 4.80 L 15.20 4.80 A 3.40 3.40 0 0 1 18.60 8.20 L 18.60 14.80 A 3.40 3.40 0 0 1 15.20 18.20 L 8.60 18.20 A 3.40 3.40 0 0 1 5.20 14.80 L 5.20 8.20 A 3.40 3.40 0 0 1 8.60 4.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-tram-front-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.60 4.80 L 15.20 4.80 A 3.40 3.40 0 0 1 18.60 8.20 L 18.60 14.80 A 3.40 3.40 0 0 1 15.20 18.20 L 8.60 18.20 A 3.40 3.40 0 0 1 5.20 14.80 L 5.20 8.20 A 3.40 3.40 0 0 1 8.60 4.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tram-front-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tram-front-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tram-front-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 13.11,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tram-front-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-tram-front-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.15 2.00 L 15.85 2.00 A 0.75 0.75 0 0 1 16.60 2.75 L 16.60 2.75 A 0.75 0.75 0 0 1 15.85 3.50 L 8.15 3.50 A 0.75 0.75 0 0 1 7.40 2.75 L 7.40 2.75 A 0.75 0.75 0 0 1 8.15 2.00 Z M 9.93 2.27 L 12.00 4.34 L 14.07 2.27 A 0.75 0.75 0 0 1 15.13 3.33 L 12.00 6.46 L 8.87 3.33 A 0.75 0.75 0 0 1 9.93 2.27 Z M 9.31 19.16 L 7.11 21.96 A 0.90 0.90 0 0 1 5.69 20.84 L 7.89 18.04 A 0.90 0.90 0 0 1 9.31 19.16 Z M 16.11 18.04 L 18.31 20.84 A 0.90 0.90 0 0 1 16.89 21.96 L 14.69 19.16 A 0.90 0.90 0 0 1 16.11 18.04 Z M 9.20 5.40 L 15.80 5.40 A 3.40 3.40 0 0 1 19.20 8.80 L 19.20 15.40 A 3.40 3.40 0 0 1 15.80 18.80 L 9.20 18.80 A 3.40 3.40 0 0 1 5.80 15.40 L 5.80 8.80 A 3.40 3.40 0 0 1 9.20 5.40 Z',
          fill: 'url(#gicon-tram-front-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tram-front-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-tram-front-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.15 2.00 L 15.85 2.00 A 0.75 0.75 0 0 1 16.60 2.75 L 16.60 2.75 A 0.75 0.75 0 0 1 15.85 3.50 L 8.15 3.50 A 0.75 0.75 0 0 1 7.40 2.75 L 7.40 2.75 A 0.75 0.75 0 0 1 8.15 2.00 Z M 9.93 2.27 L 12.00 4.34 L 14.07 2.27 A 0.75 0.75 0 0 1 15.13 3.33 L 12.00 6.46 L 8.87 3.33 A 0.75 0.75 0 0 1 9.93 2.27 Z M 9.31 19.16 L 7.11 21.96 A 0.90 0.90 0 0 1 5.69 20.84 L 7.89 18.04 A 0.90 0.90 0 0 1 9.31 19.16 Z M 16.11 18.04 L 18.31 20.84 A 0.90 0.90 0 0 1 16.89 21.96 L 14.69 19.16 A 0.90 0.90 0 0 1 16.11 18.04 Z M 9.20 5.40 L 15.80 5.40 A 3.40 3.40 0 0 1 19.20 8.80 L 19.20 15.40 A 3.40 3.40 0 0 1 15.80 18.80 L 9.20 18.80 A 3.40 3.40 0 0 1 5.80 15.40 L 5.80 8.80 A 3.40 3.40 0 0 1 9.20 5.40 Z',
              fill: 'url(#gicon-tram-front-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.60 4.80 L 15.20 4.80 A 3.40 3.40 0 0 1 18.60 8.20 L 18.60 14.80 A 3.40 3.40 0 0 1 15.20 18.20 L 8.60 18.20 A 3.40 3.40 0 0 1 5.20 14.80 L 5.20 8.20 A 3.40 3.40 0 0 1 8.60 4.80 Z',
      fill: 'url(#gicon-tram-front-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.60 4.80 L 15.20 4.80 A 3.40 3.40 0 0 1 18.60 8.20 L 18.60 14.80 A 3.40 3.40 0 0 1 15.20 18.20 L 8.60 18.20 A 3.40 3.40 0 0 1 5.20 14.80 L 5.20 8.20 A 3.40 3.40 0 0 1 8.60 4.80 Z M 8.60 5.55 A 2.65 2.65 0 0 0 5.95 8.20 L 5.95 14.80 A 2.65 2.65 0 0 0 8.60 17.45 L 15.20 17.45 A 2.65 2.65 0 0 0 17.85 14.80 L 17.85 8.20 A 2.65 2.65 0 0 0 15.20 5.55 Z',
      fill: 'url(#gicon-tram-front-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.50 7.20 L 15.30 7.20 A 1.30 1.30 0 0 1 16.60 8.50 L 16.60 10.50 A 1.30 1.30 0 0 1 15.30 11.80 L 8.50 11.80 A 1.30 1.30 0 0 1 7.20 10.50 L 7.20 8.50 A 1.30 1.30 0 0 1 8.50 7.20 Z M 7.20 15.20 A 1.20 1.20 0 1 1 9.60 15.20 A 1.20 1.20 0 1 1 7.20 15.20 Z M 14.20 15.20 A 1.20 1.20 0 1 1 16.60 15.20 A 1.20 1.20 0 1 1 14.20 15.20 Z',
      fill: 'url(#gicon-tram-front-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
