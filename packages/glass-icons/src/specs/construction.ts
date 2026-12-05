import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'construction',
  name: 'Construction',
  category: 'Tools',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-construction-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-construction-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.80 6.60 L 19.20 6.60 A 2.20 2.20 0 0 1 21.40 8.80 L 21.40 12.20 A 2.20 2.20 0 0 1 19.20 14.40 L 4.80 14.40 A 2.20 2.20 0 0 1 2.60 12.20 L 2.60 8.80 A 2.20 2.20 0 0 1 4.80 6.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-construction-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.80 6.60 L 19.20 6.60 A 2.20 2.20 0 0 1 21.40 8.80 L 21.40 12.20 A 2.20 2.20 0 0 1 19.20 14.40 L 4.80 14.40 A 2.20 2.20 0 0 1 2.60 12.20 L 2.60 8.80 A 2.20 2.20 0 0 1 4.80 6.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-construction-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-construction-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.6,
      x2: 0,
      y2: 14.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-construction-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.6,
      x2: 0,
      y2: 11.44,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-construction-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 14,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-construction-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.70 4.20 L 6.70 4.20 A 1.30 1.30 0 0 1 8.00 5.50 L 8.00 19.90 A 1.30 1.30 0 0 1 6.70 21.20 L 6.70 21.20 A 1.30 1.30 0 0 1 5.40 19.90 L 5.40 5.50 A 1.30 1.30 0 0 1 6.70 4.20 Z M 17.30 4.20 L 17.30 4.20 A 1.30 1.30 0 0 1 18.60 5.50 L 18.60 19.90 A 1.30 1.30 0 0 1 17.30 21.20 L 17.30 21.20 A 1.30 1.30 0 0 1 16.00 19.90 L 16.00 5.50 A 1.30 1.30 0 0 1 17.30 4.20 Z M 5.40 7.20 L 19.80 7.20 A 2.20 2.20 0 0 1 22.00 9.40 L 22.00 12.80 A 2.20 2.20 0 0 1 19.80 15.00 L 5.40 15.00 A 2.20 2.20 0 0 1 3.20 12.80 L 3.20 9.40 A 2.20 2.20 0 0 1 5.40 7.20 Z',
          fill: 'url(#gicon-construction-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-construction-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-construction-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.70 4.20 L 6.70 4.20 A 1.30 1.30 0 0 1 8.00 5.50 L 8.00 19.90 A 1.30 1.30 0 0 1 6.70 21.20 L 6.70 21.20 A 1.30 1.30 0 0 1 5.40 19.90 L 5.40 5.50 A 1.30 1.30 0 0 1 6.70 4.20 Z M 17.30 4.20 L 17.30 4.20 A 1.30 1.30 0 0 1 18.60 5.50 L 18.60 19.90 A 1.30 1.30 0 0 1 17.30 21.20 L 17.30 21.20 A 1.30 1.30 0 0 1 16.00 19.90 L 16.00 5.50 A 1.30 1.30 0 0 1 17.30 4.20 Z M 5.40 7.20 L 19.80 7.20 A 2.20 2.20 0 0 1 22.00 9.40 L 22.00 12.80 A 2.20 2.20 0 0 1 19.80 15.00 L 5.40 15.00 A 2.20 2.20 0 0 1 3.20 12.80 L 3.20 9.40 A 2.20 2.20 0 0 1 5.40 7.20 Z',
              fill: 'url(#gicon-construction-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.80 6.60 L 19.20 6.60 A 2.20 2.20 0 0 1 21.40 8.80 L 21.40 12.20 A 2.20 2.20 0 0 1 19.20 14.40 L 4.80 14.40 A 2.20 2.20 0 0 1 2.60 12.20 L 2.60 8.80 A 2.20 2.20 0 0 1 4.80 6.60 Z',
      fill: 'url(#gicon-construction-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.80 6.60 L 19.20 6.60 A 2.20 2.20 0 0 1 21.40 8.80 L 21.40 12.20 A 2.20 2.20 0 0 1 19.20 14.40 L 4.80 14.40 A 2.20 2.20 0 0 1 2.60 12.20 L 2.60 8.80 A 2.20 2.20 0 0 1 4.80 6.60 Z M 4.80 7.35 A 1.45 1.45 0 0 0 3.35 8.80 L 3.35 12.20 A 1.45 1.45 0 0 0 4.80 13.65 L 19.20 13.65 A 1.45 1.45 0 0 0 20.65 12.20 L 20.65 8.80 A 1.45 1.45 0 0 0 19.20 7.35 Z',
      fill: 'url(#gicon-construction-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.00 12.49 L 9.20 7.49 A 0.95 0.95 0 0 1 10.80 8.51 L 7.60 13.51 A 0.95 0.95 0 0 1 6.00 12.49 Z M 10.80 12.49 L 14.00 7.49 A 0.95 0.95 0 0 1 15.60 8.51 L 12.40 13.51 A 0.95 0.95 0 0 1 10.80 12.49 Z M 15.59 12.50 L 18.19 8.30 A 0.95 0.95 0 0 1 19.81 9.30 L 17.21 13.50 A 0.95 0.95 0 0 1 15.59 12.50 Z',
      fill: 'url(#gicon-construction-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
