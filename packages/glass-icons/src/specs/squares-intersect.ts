import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'squares-intersect',
  name: 'Squares intersect',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-squares-intersect-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-squares-intersect-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.80 8.80 L 18.40 8.80 A 3.00 3.00 0 0 1 21.40 11.80 L 21.40 18.40 A 3.00 3.00 0 0 1 18.40 21.40 L 11.80 21.40 A 3.00 3.00 0 0 1 8.80 18.40 L 8.80 11.80 A 3.00 3.00 0 0 1 11.80 8.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-squares-intersect-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.80 8.80 L 18.40 8.80 A 3.00 3.00 0 0 1 21.40 11.80 L 21.40 18.40 A 3.00 3.00 0 0 1 18.40 21.40 L 11.80 21.40 A 3.00 3.00 0 0 1 8.80 18.40 L 8.80 11.80 A 3.00 3.00 0 0 1 11.80 8.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-squares-intersect-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 22.1,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-squares-intersect-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-squares-intersect-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.8,
      x2: 0,
      y2: 16.61,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-squares-intersect-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 14.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-squares-intersect-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.60 2.60 L 12.20 2.60 A 3.00 3.00 0 0 1 15.20 5.60 L 15.20 12.20 A 3.00 3.00 0 0 1 12.20 15.20 L 5.60 15.20 A 3.00 3.00 0 0 1 2.60 12.20 L 2.60 5.60 A 3.00 3.00 0 0 1 5.60 2.60 Z M 12.50 9.50 L 19.10 9.50 A 3.00 3.00 0 0 1 22.10 12.50 L 22.10 19.10 A 3.00 3.00 0 0 1 19.10 22.10 L 12.50 22.10 A 3.00 3.00 0 0 1 9.50 19.10 L 9.50 12.50 A 3.00 3.00 0 0 1 12.50 9.50 Z',
          fill: 'url(#gicon-squares-intersect-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-squares-intersect-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-squares-intersect-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.60 2.60 L 12.20 2.60 A 3.00 3.00 0 0 1 15.20 5.60 L 15.20 12.20 A 3.00 3.00 0 0 1 12.20 15.20 L 5.60 15.20 A 3.00 3.00 0 0 1 2.60 12.20 L 2.60 5.60 A 3.00 3.00 0 0 1 5.60 2.60 Z M 12.50 9.50 L 19.10 9.50 A 3.00 3.00 0 0 1 22.10 12.50 L 22.10 19.10 A 3.00 3.00 0 0 1 19.10 22.10 L 12.50 22.10 A 3.00 3.00 0 0 1 9.50 19.10 L 9.50 12.50 A 3.00 3.00 0 0 1 12.50 9.50 Z',
              fill: 'url(#gicon-squares-intersect-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.80 8.80 L 18.40 8.80 A 3.00 3.00 0 0 1 21.40 11.80 L 21.40 18.40 A 3.00 3.00 0 0 1 18.40 21.40 L 11.80 21.40 A 3.00 3.00 0 0 1 8.80 18.40 L 8.80 11.80 A 3.00 3.00 0 0 1 11.80 8.80 Z',
      fill: 'url(#gicon-squares-intersect-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.80 8.80 L 18.40 8.80 A 3.00 3.00 0 0 1 21.40 11.80 L 21.40 18.40 A 3.00 3.00 0 0 1 18.40 21.40 L 11.80 21.40 A 3.00 3.00 0 0 1 8.80 18.40 L 8.80 11.80 A 3.00 3.00 0 0 1 11.80 8.80 Z M 11.80 9.55 A 2.25 2.25 0 0 0 9.55 11.80 L 9.55 18.40 A 2.25 2.25 0 0 0 11.80 20.65 L 18.40 20.65 A 2.25 2.25 0 0 0 20.65 18.40 L 20.65 11.80 A 2.25 2.25 0 0 0 18.40 9.55 Z',
      fill: 'url(#gicon-squares-intersect-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.80 9.20 L 13.00 9.20 A 1.60 1.60 0 0 1 14.60 10.80 L 14.60 13.00 A 1.60 1.60 0 0 1 13.00 14.60 L 10.80 14.60 A 1.60 1.60 0 0 1 9.20 13.00 L 9.20 10.80 A 1.60 1.60 0 0 1 10.80 9.20 Z',
      fill: 'url(#gicon-squares-intersect-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
