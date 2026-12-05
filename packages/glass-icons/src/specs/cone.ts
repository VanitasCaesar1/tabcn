import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'cone',
  name: 'Cone',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-cone-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-cone-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.37 4.05 Q 12.00 2.80 12.63 4.05 L 18.60 15.99 Q 19.40 17.60 18.08 18.83 L 17.72 19.17 Q 16.40 20.40 14.60 20.40 L 9.40 20.40 Q 7.60 20.40 6.28 19.17 L 5.92 18.83 Q 4.60 17.60 5.40 15.99 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-cone-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.37 4.05 Q 12.00 2.80 12.63 4.05 L 18.60 15.99 Q 19.40 17.60 18.08 18.83 L 17.72 19.17 Q 16.40 20.40 14.60 20.40 L 9.40 20.40 Q 7.60 20.40 6.28 19.17 L 5.92 18.83 Q 4.60 17.60 5.40 15.99 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cone-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cone-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cone-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 13.71,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cone-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16.8,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-cone-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.80 16.40 L 17.20 16.40 A 2.40 2.40 0 0 1 19.60 18.80 L 19.60 18.80 A 2.40 2.40 0 0 1 17.20 21.20 L 6.80 21.20 A 2.40 2.40 0 0 1 4.40 18.80 L 4.40 18.80 A 2.40 2.40 0 0 1 6.80 16.40 Z M 11.97 4.75 Q 12.60 3.50 13.23 4.75 L 19.20 16.69 Q 20.00 18.30 18.68 19.53 L 18.32 19.87 Q 17.00 21.10 15.20 21.10 L 10.00 21.10 Q 8.20 21.10 6.88 19.87 L 6.52 19.53 Q 5.20 18.30 6.00 16.69 Z',
          fill: 'url(#gicon-cone-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-cone-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-cone-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.80 16.40 L 17.20 16.40 A 2.40 2.40 0 0 1 19.60 18.80 L 19.60 18.80 A 2.40 2.40 0 0 1 17.20 21.20 L 6.80 21.20 A 2.40 2.40 0 0 1 4.40 18.80 L 4.40 18.80 A 2.40 2.40 0 0 1 6.80 16.40 Z M 11.97 4.75 Q 12.60 3.50 13.23 4.75 L 19.20 16.69 Q 20.00 18.30 18.68 19.53 L 18.32 19.87 Q 17.00 21.10 15.20 21.10 L 10.00 21.10 Q 8.20 21.10 6.88 19.87 L 6.52 19.53 Q 5.20 18.30 6.00 16.69 Z',
              fill: 'url(#gicon-cone-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.37 4.05 Q 12.00 2.80 12.63 4.05 L 18.60 15.99 Q 19.40 17.60 18.08 18.83 L 17.72 19.17 Q 16.40 20.40 14.60 20.40 L 9.40 20.40 Q 7.60 20.40 6.28 19.17 L 5.92 18.83 Q 4.60 17.60 5.40 15.99 Z',
      fill: 'url(#gicon-cone-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.37 4.05 Q 12.00 2.80 12.63 4.05 L 18.60 15.99 Q 19.40 17.60 18.08 18.83 L 17.72 19.17 Q 16.40 20.40 14.60 20.40 L 9.40 20.40 Q 7.60 20.40 6.28 19.17 L 5.92 18.83 Q 4.60 17.60 5.40 15.99 Z M 6.09 16.29 Q 5.52 17.43 6.45 18.30 L 6.96 18.78 Q 7.90 19.65 9.17 19.65 L 14.83 19.65 Q 16.10 19.65 17.04 18.78 L 17.55 18.30 Q 18.48 17.43 17.91 16.29 L 12.39 5.26 Q 12.00 4.48 11.61 5.26 Z',
      fill: 'url(#gicon-cone-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 18.33 17.90 A 8.52 8.52 0 0 1 5.67 17.90 A 0.72 0.72 0 0 1 6.74 16.94 A 7.08 7.08 0 0 0 17.26 16.94 A 0.72 0.72 0 0 1 18.33 17.90 Z',
      fill: 'url(#gicon-cone-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
