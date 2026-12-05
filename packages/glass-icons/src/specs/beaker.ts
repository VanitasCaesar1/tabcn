import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'beaker',
  name: 'Beaker',
  category: 'Science',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-beaker-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-beaker-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.49 5.84 Q 3.00 5.20 3.80 5.20 L 17.20 5.20 Q 18.60 5.20 18.60 6.60 L 18.60 18.20 Q 18.60 20.20 16.60 20.20 L 7.60 20.20 Q 5.60 20.20 5.60 18.20 L 5.60 9.60 Q 5.60 8.60 4.99 7.81 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-beaker-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.49 5.84 Q 3.00 5.20 3.80 5.20 L 17.20 5.20 Q 18.60 5.20 18.60 6.60 L 18.60 18.20 Q 18.60 20.20 16.60 20.20 L 7.60 20.20 Q 5.60 20.20 5.60 18.20 L 5.60 9.60 Q 5.60 8.60 4.99 7.81 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-beaker-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-beaker-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-beaker-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 14.5,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-beaker-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-beaker-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.80 3.20 L 18.20 3.20 A 1.20 1.20 0 0 1 19.40 4.40 L 19.40 4.40 A 1.20 1.20 0 0 1 18.20 5.60 L 3.80 5.60 A 1.20 1.20 0 0 1 2.60 4.40 L 2.60 4.40 A 1.20 1.20 0 0 1 3.80 3.20 Z M 4.04 6.54 Q 3.55 5.90 4.35 5.90 L 17.75 5.90 Q 19.15 5.90 19.15 7.30 L 19.15 18.90 Q 19.15 20.90 17.15 20.90 L 8.15 20.90 Q 6.15 20.90 6.15 18.90 L 6.15 10.30 Q 6.15 9.30 5.54 8.51 Z',
          fill: 'url(#gicon-beaker-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-beaker-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-beaker-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.80 3.20 L 18.20 3.20 A 1.20 1.20 0 0 1 19.40 4.40 L 19.40 4.40 A 1.20 1.20 0 0 1 18.20 5.60 L 3.80 5.60 A 1.20 1.20 0 0 1 2.60 4.40 L 2.60 4.40 A 1.20 1.20 0 0 1 3.80 3.20 Z M 4.04 6.54 Q 3.55 5.90 4.35 5.90 L 17.75 5.90 Q 19.15 5.90 19.15 7.30 L 19.15 18.90 Q 19.15 20.90 17.15 20.90 L 8.15 20.90 Q 6.15 20.90 6.15 18.90 L 6.15 10.30 Q 6.15 9.30 5.54 8.51 Z',
              fill: 'url(#gicon-beaker-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.49 5.84 Q 3.00 5.20 3.80 5.20 L 17.20 5.20 Q 18.60 5.20 18.60 6.60 L 18.60 18.20 Q 18.60 20.20 16.60 20.20 L 7.60 20.20 Q 5.60 20.20 5.60 18.20 L 5.60 9.60 Q 5.60 8.60 4.99 7.81 Z',
      fill: 'url(#gicon-beaker-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.49 5.84 Q 3.00 5.20 3.80 5.20 L 17.20 5.20 Q 18.60 5.20 18.60 6.60 L 18.60 18.20 Q 18.60 20.20 16.60 20.20 L 7.60 20.20 Q 5.60 20.20 5.60 18.20 L 5.60 9.60 Q 5.60 8.60 4.99 7.81 Z M 6.06 7.97 Q 6.35 8.35 6.35 8.82 L 6.35 17.97 Q 6.35 19.45 7.82 19.45 L 16.38 19.45 Q 17.85 19.45 17.85 17.97 L 17.85 6.83 Q 17.85 5.95 16.98 5.95 L 4.87 5.95 Q 4.52 5.95 4.73 6.23 Z',
      fill: 'url(#gicon-beaker-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.80 13.40 L 15.20 13.40 A 1.40 1.40 0 0 1 16.60 14.80 L 16.60 16.80 A 1.40 1.40 0 0 1 15.20 18.20 L 8.80 18.20 A 1.40 1.40 0 0 1 7.40 16.80 L 7.40 14.80 A 1.40 1.40 0 0 1 8.80 13.40 Z M 8.10 8.80 L 10.50 8.80 A 0.70 0.70 0 0 1 11.20 9.50 L 11.20 9.50 A 0.70 0.70 0 0 1 10.50 10.20 L 8.10 10.20 A 0.70 0.70 0 0 1 7.40 9.50 L 7.40 9.50 A 0.70 0.70 0 0 1 8.10 8.80 Z M 8.10 11.20 L 9.70 11.20 A 0.70 0.70 0 0 1 10.40 11.90 L 10.40 11.90 A 0.70 0.70 0 0 1 9.70 12.60 L 8.10 12.60 A 0.70 0.70 0 0 1 7.40 11.90 L 7.40 11.90 A 0.70 0.70 0 0 1 8.10 11.20 Z',
      fill: 'url(#gicon-beaker-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
