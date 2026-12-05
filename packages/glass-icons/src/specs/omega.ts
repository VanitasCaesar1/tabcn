import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'omega',
  name: 'Omega',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-omega-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-omega-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.40 16.35 L 4.99 16.35 L 3.03 10.49 L 6.61 3.34 L 12.00 2.11 L 17.39 3.34 L 20.97 10.49 L 19.01 16.35 L 20.60 16.35 A 1.45 1.45 0 0 1 20.60 19.25 L 17.00 19.25 L 15.62 17.34 L 17.83 10.71 L 15.41 5.86 L 12.00 5.09 L 8.59 5.86 L 6.17 10.71 L 8.38 17.34 L 7.00 19.25 L 3.40 19.25 A 1.45 1.45 0 0 1 3.40 16.35 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-omega-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.40 16.35 L 4.99 16.35 L 3.03 10.49 L 6.61 3.34 L 12.00 2.11 L 17.39 3.34 L 20.97 10.49 L 19.01 16.35 L 20.60 16.35 A 1.45 1.45 0 0 1 20.60 19.25 L 17.00 19.25 L 15.62 17.34 L 17.83 10.71 L 15.41 5.86 L 12.00 5.09 L 8.59 5.86 L 6.17 10.71 L 8.38 17.34 L 7.00 19.25 L 3.40 19.25 A 1.45 1.45 0 0 1 3.40 16.35 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-omega-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.9,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-omega-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 19.3,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-omega-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 12.8,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-omega-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.40 16.35 L 4.99 16.35 L 3.03 10.49 L 6.61 3.34 L 12.00 2.11 L 17.39 3.34 L 20.97 10.49 L 19.01 16.35 L 20.60 16.35 A 1.45 1.45 0 0 1 20.60 19.25 L 17.00 19.25 L 15.62 17.34 L 17.83 10.71 L 15.41 5.86 L 12.00 5.09 L 8.59 5.86 L 6.17 10.71 L 8.38 17.34 L 7.00 19.25 L 3.40 19.25 A 1.45 1.45 0 0 1 3.40 16.35 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-omega-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.05 17.10 L 5.64 17.10 L 3.68 11.24 L 7.26 4.09 L 12.65 2.86 L 18.04 4.09 L 21.62 11.24 L 19.66 17.10 L 21.25 17.10 A 1.45 1.45 0 0 1 21.25 20.00 L 17.65 20.00 L 16.27 18.09 L 18.48 11.46 L 16.06 6.61 L 12.65 5.84 L 9.24 6.61 L 6.82 11.46 L 9.03 18.09 L 7.65 20.00 L 4.05 20.00 A 1.45 1.45 0 0 1 4.05 17.10 Z',
          fill: 'url(#gicon-omega-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-omega-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-omega-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.05 17.10 L 5.64 17.10 L 3.68 11.24 L 7.26 4.09 L 12.65 2.86 L 18.04 4.09 L 21.62 11.24 L 19.66 17.10 L 21.25 17.10 A 1.45 1.45 0 0 1 21.25 20.00 L 17.65 20.00 L 16.27 18.09 L 18.48 11.46 L 16.06 6.61 L 12.65 5.84 L 9.24 6.61 L 6.82 11.46 L 9.03 18.09 L 7.65 20.00 L 4.05 20.00 A 1.45 1.45 0 0 1 4.05 17.10 Z',
              fill: 'url(#gicon-omega-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.40 16.35 L 4.99 16.35 L 3.03 10.49 L 6.61 3.34 L 12.00 2.11 L 17.39 3.34 L 20.97 10.49 L 19.01 16.35 L 20.60 16.35 A 1.45 1.45 0 0 1 20.60 19.25 L 17.00 19.25 L 15.62 17.34 L 17.83 10.71 L 15.41 5.86 L 12.00 5.09 L 8.59 5.86 L 6.17 10.71 L 8.38 17.34 L 7.00 19.25 L 3.40 19.25 A 1.45 1.45 0 0 1 3.40 16.35 Z',
      fill: 'url(#gicon-omega-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-omega-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 3.40 16.35 L 4.99 16.35 L 3.03 10.49 L 6.61 3.34 L 12.00 2.11 L 17.39 3.34 L 20.97 10.49 L 19.01 16.35 L 20.60 16.35 A 1.45 1.45 0 0 1 20.60 19.25 L 17.00 19.25 L 15.62 17.34 L 17.83 10.71 L 15.41 5.86 L 12.00 5.09 L 8.59 5.86 L 6.17 10.71 L 8.38 17.34 L 7.00 19.25 L 3.40 19.25 A 1.45 1.45 0 0 1 3.40 16.35 Z',
          fill: 'none',
          stroke: 'url(#gicon-omega-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
