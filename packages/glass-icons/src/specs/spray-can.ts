import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'spray-can',
  name: 'Spray can',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-spray-can-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-spray-can-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.04 9.97 Q 11.40 8.80 12.80 8.80 L 17.20 8.80 Q 18.60 8.80 18.96 9.97 L 19.05 10.25 Q 19.40 11.40 19.40 12.60 L 19.40 18.60 Q 19.40 20.60 17.40 20.60 L 12.60 20.60 Q 10.60 20.60 10.60 18.60 L 10.60 12.60 Q 10.60 11.40 10.95 10.25 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-spray-can-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.04 9.97 Q 11.40 8.80 12.80 8.80 L 17.20 8.80 Q 18.60 8.80 18.96 9.97 L 19.05 10.25 Q 19.40 11.40 19.40 12.60 L 19.40 18.60 Q 19.40 20.60 17.40 20.60 L 12.60 20.60 Q 10.60 20.60 10.60 18.60 L 10.60 12.60 Q 10.60 11.40 10.95 10.25 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-spray-can-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 21.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-spray-can-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-spray-can-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 16.12,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-spray-can-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.6,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-spray-can-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 14.20 4.20 L 15.80 4.20 A 1.00 1.00 0 0 1 16.80 5.20 L 16.80 7.40 A 1.00 1.00 0 0 1 15.80 8.40 L 14.20 8.40 A 1.00 1.00 0 0 1 13.20 7.40 L 13.20 5.20 A 1.00 1.00 0 0 1 14.20 4.20 Z M 8.45 5.60 A 0.95 0.95 0 1 1 10.35 5.60 A 0.95 0.95 0 1 1 8.45 5.60 Z M 4.85 4.60 A 0.95 0.95 0 1 1 6.75 4.60 A 0.95 0.95 0 1 1 4.85 4.60 Z M 4.85 8.20 A 0.95 0.95 0 1 1 6.75 8.20 A 0.95 0.95 0 1 1 4.85 8.20 Z M 11.64 10.67 Q 12.00 9.50 13.40 9.50 L 17.80 9.50 Q 19.20 9.50 19.56 10.67 L 19.65 10.95 Q 20.00 12.10 20.00 13.30 L 20.00 19.30 Q 20.00 21.30 18.00 21.30 L 13.20 21.30 Q 11.20 21.30 11.20 19.30 L 11.20 13.30 Q 11.20 12.10 11.55 10.95 Z',
          fill: 'url(#gicon-spray-can-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-spray-can-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-spray-can-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 14.20 4.20 L 15.80 4.20 A 1.00 1.00 0 0 1 16.80 5.20 L 16.80 7.40 A 1.00 1.00 0 0 1 15.80 8.40 L 14.20 8.40 A 1.00 1.00 0 0 1 13.20 7.40 L 13.20 5.20 A 1.00 1.00 0 0 1 14.20 4.20 Z M 8.45 5.60 A 0.95 0.95 0 1 1 10.35 5.60 A 0.95 0.95 0 1 1 8.45 5.60 Z M 4.85 4.60 A 0.95 0.95 0 1 1 6.75 4.60 A 0.95 0.95 0 1 1 4.85 4.60 Z M 4.85 8.20 A 0.95 0.95 0 1 1 6.75 8.20 A 0.95 0.95 0 1 1 4.85 8.20 Z M 11.64 10.67 Q 12.00 9.50 13.40 9.50 L 17.80 9.50 Q 19.20 9.50 19.56 10.67 L 19.65 10.95 Q 20.00 12.10 20.00 13.30 L 20.00 19.30 Q 20.00 21.30 18.00 21.30 L 13.20 21.30 Q 11.20 21.30 11.20 19.30 L 11.20 13.30 Q 11.20 12.10 11.55 10.95 Z',
              fill: 'url(#gicon-spray-can-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.04 9.97 Q 11.40 8.80 12.80 8.80 L 17.20 8.80 Q 18.60 8.80 18.96 9.97 L 19.05 10.25 Q 19.40 11.40 19.40 12.60 L 19.40 18.60 Q 19.40 20.60 17.40 20.60 L 12.60 20.60 Q 10.60 20.60 10.60 18.60 L 10.60 12.60 Q 10.60 11.40 10.95 10.25 Z',
      fill: 'url(#gicon-spray-can-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.04 9.97 Q 11.40 8.80 12.80 8.80 L 17.20 8.80 Q 18.60 8.80 18.96 9.97 L 19.05 10.25 Q 19.40 11.40 19.40 12.60 L 19.40 18.60 Q 19.40 20.60 17.40 20.60 L 12.60 20.60 Q 10.60 20.60 10.60 18.60 L 10.60 12.60 Q 10.60 11.40 10.95 10.25 Z M 11.55 10.87 Q 11.35 11.51 11.35 12.19 L 11.35 18.38 Q 11.35 19.85 12.82 19.85 L 17.17 19.85 Q 18.65 19.85 18.65 18.38 L 18.65 12.19 Q 18.65 11.51 18.45 10.87 L 18.30 10.39 Q 18.05 9.55 17.17 9.55 L 12.83 9.55 Q 11.95 9.55 11.70 10.39 Z',
      fill: 'url(#gicon-spray-can-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.40 12.60 L 16.60 12.60 A 1.00 1.00 0 0 1 17.60 13.60 L 17.60 16.20 A 1.00 1.00 0 0 1 16.60 17.20 L 13.40 17.20 A 1.00 1.00 0 0 1 12.40 16.20 L 12.40 13.60 A 1.00 1.00 0 0 1 13.40 12.60 Z',
      fill: 'url(#gicon-spray-can-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
