import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bus-front',
  name: 'Bus front',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bus-front-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bus-front-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.80 3.60 L 16.20 3.60 A 3.20 3.20 0 0 1 19.40 6.80 L 19.40 14.80 A 3.20 3.20 0 0 1 16.20 18.00 L 7.80 18.00 A 3.20 3.20 0 0 1 4.60 14.80 L 4.60 6.80 A 3.20 3.20 0 0 1 7.80 3.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bus-front-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.80 3.60 L 16.20 3.60 A 3.20 3.20 0 0 1 19.40 6.80 L 19.40 14.80 A 3.20 3.20 0 0 1 16.20 18.00 L 7.80 18.00 A 3.20 3.20 0 0 1 4.60 14.80 L 4.60 6.80 A 3.20 3.20 0 0 1 7.80 3.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bus-front-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bus-front-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bus-front-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 12.53,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bus-front-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 16.45,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bus-front-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.20 7.60 L 3.40 7.60 A 1.00 1.00 0 0 1 4.40 8.60 L 4.40 10.20 A 1.00 1.00 0 0 1 3.40 11.20 L 3.20 11.20 A 1.00 1.00 0 0 1 2.20 10.20 L 2.20 8.60 A 1.00 1.00 0 0 1 3.20 7.60 Z M 20.60 7.60 L 20.80 7.60 A 1.00 1.00 0 0 1 21.80 8.60 L 21.80 10.20 A 1.00 1.00 0 0 1 20.80 11.20 L 20.60 11.20 A 1.00 1.00 0 0 1 19.60 10.20 L 19.60 8.60 A 1.00 1.00 0 0 1 20.60 7.60 Z M 6.80 17.40 L 7.40 17.40 A 1.20 1.20 0 0 1 8.60 18.60 L 8.60 20.40 A 1.20 1.20 0 0 1 7.40 21.60 L 6.80 21.60 A 1.20 1.20 0 0 1 5.60 20.40 L 5.60 18.60 A 1.20 1.20 0 0 1 6.80 17.40 Z M 16.60 17.40 L 17.20 17.40 A 1.20 1.20 0 0 1 18.40 18.60 L 18.40 20.40 A 1.20 1.20 0 0 1 17.20 21.60 L 16.60 21.60 A 1.20 1.20 0 0 1 15.40 20.40 L 15.40 18.60 A 1.20 1.20 0 0 1 16.60 17.40 Z M 8.40 4.20 L 16.80 4.20 A 3.20 3.20 0 0 1 20.00 7.40 L 20.00 15.40 A 3.20 3.20 0 0 1 16.80 18.60 L 8.40 18.60 A 3.20 3.20 0 0 1 5.20 15.40 L 5.20 7.40 A 3.20 3.20 0 0 1 8.40 4.20 Z',
          fill: 'url(#gicon-bus-front-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bus-front-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bus-front-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.20 7.60 L 3.40 7.60 A 1.00 1.00 0 0 1 4.40 8.60 L 4.40 10.20 A 1.00 1.00 0 0 1 3.40 11.20 L 3.20 11.20 A 1.00 1.00 0 0 1 2.20 10.20 L 2.20 8.60 A 1.00 1.00 0 0 1 3.20 7.60 Z M 20.60 7.60 L 20.80 7.60 A 1.00 1.00 0 0 1 21.80 8.60 L 21.80 10.20 A 1.00 1.00 0 0 1 20.80 11.20 L 20.60 11.20 A 1.00 1.00 0 0 1 19.60 10.20 L 19.60 8.60 A 1.00 1.00 0 0 1 20.60 7.60 Z M 6.80 17.40 L 7.40 17.40 A 1.20 1.20 0 0 1 8.60 18.60 L 8.60 20.40 A 1.20 1.20 0 0 1 7.40 21.60 L 6.80 21.60 A 1.20 1.20 0 0 1 5.60 20.40 L 5.60 18.60 A 1.20 1.20 0 0 1 6.80 17.40 Z M 16.60 17.40 L 17.20 17.40 A 1.20 1.20 0 0 1 18.40 18.60 L 18.40 20.40 A 1.20 1.20 0 0 1 17.20 21.60 L 16.60 21.60 A 1.20 1.20 0 0 1 15.40 20.40 L 15.40 18.60 A 1.20 1.20 0 0 1 16.60 17.40 Z M 8.40 4.20 L 16.80 4.20 A 3.20 3.20 0 0 1 20.00 7.40 L 20.00 15.40 A 3.20 3.20 0 0 1 16.80 18.60 L 8.40 18.60 A 3.20 3.20 0 0 1 5.20 15.40 L 5.20 7.40 A 3.20 3.20 0 0 1 8.40 4.20 Z',
              fill: 'url(#gicon-bus-front-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.80 3.60 L 16.20 3.60 A 3.20 3.20 0 0 1 19.40 6.80 L 19.40 14.80 A 3.20 3.20 0 0 1 16.20 18.00 L 7.80 18.00 A 3.20 3.20 0 0 1 4.60 14.80 L 4.60 6.80 A 3.20 3.20 0 0 1 7.80 3.60 Z',
      fill: 'url(#gicon-bus-front-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.80 3.60 L 16.20 3.60 A 3.20 3.20 0 0 1 19.40 6.80 L 19.40 14.80 A 3.20 3.20 0 0 1 16.20 18.00 L 7.80 18.00 A 3.20 3.20 0 0 1 4.60 14.80 L 4.60 6.80 A 3.20 3.20 0 0 1 7.80 3.60 Z M 7.80 4.35 A 2.45 2.45 0 0 0 5.35 6.80 L 5.35 14.80 A 2.45 2.45 0 0 0 7.80 17.25 L 16.20 17.25 A 2.45 2.45 0 0 0 18.65 14.80 L 18.65 6.80 A 2.45 2.45 0 0 0 16.20 4.35 Z',
      fill: 'url(#gicon-bus-front-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.30 5.20 L 14.70 5.20 A 0.70 0.70 0 0 1 15.40 5.90 L 15.40 5.90 A 0.70 0.70 0 0 1 14.70 6.60 L 9.30 6.60 A 0.70 0.70 0 0 1 8.60 5.90 L 8.60 5.90 A 0.70 0.70 0 0 1 9.30 5.20 Z M 7.90 7.60 L 16.10 7.60 A 1.30 1.30 0 0 1 17.40 8.90 L 17.40 11.50 A 1.30 1.30 0 0 1 16.10 12.80 L 7.90 12.80 A 1.30 1.30 0 0 1 6.60 11.50 L 6.60 8.90 A 1.30 1.30 0 0 1 7.90 7.60 Z M 6.55 15.20 A 1.25 1.25 0 1 1 9.05 15.20 A 1.25 1.25 0 1 1 6.55 15.20 Z M 14.95 15.20 A 1.25 1.25 0 1 1 17.45 15.20 A 1.25 1.25 0 1 1 14.95 15.20 Z',
      fill: 'url(#gicon-bus-front-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
