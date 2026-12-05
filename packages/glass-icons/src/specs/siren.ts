import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'siren',
  name: 'Siren',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-siren-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-siren-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.40 12.19 Q 6.60 10.60 7.15 9.10 L 7.48 8.18 Q 8.20 6.20 10.80 6.20 L 13.20 6.20 Q 15.80 6.20 16.52 8.18 L 16.85 9.10 Q 17.40 10.60 17.60 12.19 L 18.20 16.81 Q 18.40 18.40 16.80 18.40 L 7.20 18.40 Q 5.60 18.40 5.80 16.81 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-siren-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.40 12.19 Q 6.60 10.60 7.15 9.10 L 7.48 8.18 Q 8.20 6.20 10.80 6.20 L 13.20 6.20 Q 15.80 6.20 16.52 8.18 L 16.85 9.10 Q 17.40 10.60 17.60 12.19 L 18.20 16.81 Q 18.40 18.40 16.80 18.40 L 7.20 18.40 Q 5.60 18.40 5.80 16.81 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-siren-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-siren-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 18.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-siren-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 13.76,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-siren-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11,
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
      mask: 'url(#gicon-siren-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.05 2.00 L 11.05 4.40 A 0.95 0.95 0 0 0 12.95 4.40 L 12.95 2.00 A 0.95 0.95 0 0 0 11.05 2.00 Z M 4.33 5.87 L 6.13 7.67 A 0.95 0.95 0 0 0 7.47 6.33 L 5.67 4.53 A 0.95 0.95 0 0 0 4.33 5.87 Z M 18.33 4.53 L 16.53 6.33 A 0.95 0.95 0 0 0 17.87 7.67 L 19.67 5.87 A 0.95 0.95 0 0 0 18.33 4.53 Z M 4.80 18.00 L 19.20 18.00 A 1.60 1.60 0 0 1 20.80 19.60 L 20.80 19.60 A 1.60 1.60 0 0 1 19.20 21.20 L 4.80 21.20 A 1.60 1.60 0 0 1 3.20 19.60 L 3.20 19.60 A 1.60 1.60 0 0 1 4.80 18.00 Z',
          fill: 'url(#gicon-siren-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-siren-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-siren-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.05 2.00 L 11.05 4.40 A 0.95 0.95 0 0 0 12.95 4.40 L 12.95 2.00 A 0.95 0.95 0 0 0 11.05 2.00 Z M 4.33 5.87 L 6.13 7.67 A 0.95 0.95 0 0 0 7.47 6.33 L 5.67 4.53 A 0.95 0.95 0 0 0 4.33 5.87 Z M 18.33 4.53 L 16.53 6.33 A 0.95 0.95 0 0 0 17.87 7.67 L 19.67 5.87 A 0.95 0.95 0 0 0 18.33 4.53 Z M 4.80 18.00 L 19.20 18.00 A 1.60 1.60 0 0 1 20.80 19.60 L 20.80 19.60 A 1.60 1.60 0 0 1 19.20 21.20 L 4.80 21.20 A 1.60 1.60 0 0 1 3.20 19.60 L 3.20 19.60 A 1.60 1.60 0 0 1 4.80 18.00 Z',
              fill: 'url(#gicon-siren-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.40 12.19 Q 6.60 10.60 7.15 9.10 L 7.48 8.18 Q 8.20 6.20 10.80 6.20 L 13.20 6.20 Q 15.80 6.20 16.52 8.18 L 16.85 9.10 Q 17.40 10.60 17.60 12.19 L 18.20 16.81 Q 18.40 18.40 16.80 18.40 L 7.20 18.40 Q 5.60 18.40 5.80 16.81 Z',
      fill: 'url(#gicon-siren-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 12.19 Q 6.60 10.60 7.15 9.10 L 7.48 8.18 Q 8.20 6.20 10.80 6.20 L 13.20 6.20 Q 15.80 6.20 16.52 8.18 L 16.85 9.10 Q 17.40 10.60 17.60 12.19 L 18.20 16.81 Q 18.40 18.40 16.80 18.40 L 7.20 18.40 Q 5.60 18.40 5.80 16.81 Z M 6.59 16.58 Q 6.45 17.65 7.53 17.65 L 16.47 17.65 Q 17.55 17.65 17.41 16.58 L 16.80 11.84 Q 16.67 10.78 16.30 9.77 L 15.90 8.67 Q 15.27 6.95 13.20 6.95 L 10.80 6.95 Q 8.73 6.95 8.10 8.67 L 7.70 9.77 Q 7.33 10.78 7.20 11.84 Z',
      fill: 'url(#gicon-siren-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.60 11.00 L 10.60 11.00 A 1.00 1.00 0 0 1 11.60 12.00 L 11.60 15.40 A 1.00 1.00 0 0 1 10.60 16.40 L 10.60 16.40 A 1.00 1.00 0 0 1 9.60 15.40 L 9.60 12.00 A 1.00 1.00 0 0 1 10.60 11.00 Z',
      fill: 'url(#gicon-siren-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
