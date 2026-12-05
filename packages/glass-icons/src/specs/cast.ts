import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'cast',
  name: 'Cast',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-cast-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-cast-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.60 7.40 Q 2.60 4.40 5.60 4.40 L 17.00 4.40 Q 20.00 4.40 20.00 7.40 L 20.00 15.40 Q 20.00 18.40 17.00 18.40 L 12.00 18.40 Q 10.60 18.40 10.60 17.00 L 10.60 14.00 Q 10.60 11.80 8.40 11.80 L 4.00 11.80 Q 2.60 11.80 2.60 10.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-cast-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.60 7.40 Q 2.60 4.40 5.60 4.40 L 17.00 4.40 Q 20.00 4.40 20.00 7.40 L 20.00 15.40 Q 20.00 18.40 17.00 18.40 L 12.00 18.40 Q 10.60 18.40 10.60 17.00 L 10.60 14.00 Q 10.60 11.80 8.40 11.80 L 4.00 11.80 Q 2.60 11.80 2.60 10.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cast-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 17.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cast-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 18.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cast-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.08,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-cast-glass-f0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-cast-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.60 3.20 L 18.60 3.20 A 3.20 3.20 0 0 1 21.80 6.40 L 21.80 14.20 A 3.20 3.20 0 0 1 18.60 17.40 L 7.60 17.40 A 3.20 3.20 0 0 1 4.40 14.20 L 4.40 6.40 A 3.20 3.20 0 0 1 7.60 3.20 Z',
          fill: 'url(#gicon-cast-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-cast-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-cast-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.60 3.20 L 18.60 3.20 A 3.20 3.20 0 0 1 21.80 6.40 L 21.80 14.20 A 3.20 3.20 0 0 1 18.60 17.40 L 7.60 17.40 A 3.20 3.20 0 0 1 4.40 14.20 L 4.40 6.40 A 3.20 3.20 0 0 1 7.60 3.20 Z',
              fill: 'url(#gicon-cast-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.60 7.40 Q 2.60 4.40 5.60 4.40 L 17.00 4.40 Q 20.00 4.40 20.00 7.40 L 20.00 15.40 Q 20.00 18.40 17.00 18.40 L 12.00 18.40 Q 10.60 18.40 10.60 17.00 L 10.60 14.00 Q 10.60 11.80 8.40 11.80 L 4.00 11.80 Q 2.60 11.80 2.60 10.40 Z',
      fill: 'url(#gicon-cast-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.60 7.40 Q 2.60 4.40 5.60 4.40 L 17.00 4.40 Q 20.00 4.40 20.00 7.40 L 20.00 15.40 Q 20.00 18.40 17.00 18.40 L 12.00 18.40 Q 10.60 18.40 10.60 17.00 L 10.60 14.00 Q 10.60 11.80 8.40 11.80 L 4.00 11.80 Q 2.60 11.80 2.60 10.40 Z M 3.35 10.18 Q 3.35 11.05 4.22 11.05 L 9.67 11.05 Q 11.35 11.05 11.35 12.73 L 11.35 16.77 Q 11.35 17.65 12.22 17.65 L 16.77 17.65 Q 19.25 17.65 19.25 15.17 L 19.25 7.62 Q 19.25 5.15 16.77 5.15 L 5.83 5.15 Q 3.35 5.15 3.35 7.62 Z',
      fill: 'url(#gicon-cast-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.10 18.60 A 1.30 1.30 0 1 1 5.70 18.60 A 1.30 1.30 0 1 1 3.10 18.60 Z M 4.33 14.26 A 4.75 4.75 0 0 1 8.74 18.67 A 0.85 0.85 0 0 1 7.04 18.79 A 3.05 3.05 0 0 0 4.21 15.96 A 0.85 0.85 0 0 1 4.33 14.26 Z M 4.52 11.57 A 7.45 7.45 0 0 1 11.43 18.48 A 0.85 0.85 0 0 1 9.74 18.60 A 5.75 5.75 0 0 0 4.40 13.26 A 0.85 0.85 0 0 1 4.52 11.57 Z',
      fill: 'url(#gicon-cast-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
