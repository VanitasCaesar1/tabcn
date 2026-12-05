import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'beer',
  name: 'Beer',
  category: 'Food & drink',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-beer-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-beer-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.44 9.00 Q 4.40 7.60 5.80 7.60 L 15.80 7.60 Q 17.20 7.60 17.16 9.00 L 16.87 18.60 Q 16.80 21.00 14.40 21.00 L 7.20 21.00 Q 4.80 21.00 4.73 18.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-beer-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.44 9.00 Q 4.40 7.60 5.80 7.60 L 15.80 7.60 Q 17.20 7.60 17.16 9.00 L 16.87 18.60 Q 16.80 21.00 14.40 21.00 L 7.20 21.00 Q 4.80 21.00 4.73 18.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-beer-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.65,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-beer-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-beer-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 15.91,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-beer-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.4,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-beer-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 16.80 9.05 A 4.75 4.75 0 0 1 16.80 18.55 A 1.35 1.35 0 0 1 16.80 15.85 A 2.05 2.05 0 0 0 16.80 11.75 A 1.35 1.35 0 0 1 16.80 9.05 Z M 4.80 6.00 A 2.60 2.60 0 1 1 10.00 6.00 A 2.60 2.60 0 1 1 4.80 6.00 Z M 8.20 5.20 A 2.80 2.80 0 1 1 13.80 5.20 A 2.80 2.80 0 1 1 8.20 5.20 Z M 12.00 6.00 A 2.60 2.60 0 1 1 17.20 6.00 A 2.60 2.60 0 1 1 12.00 6.00 Z M 4.99 9.65 Q 4.95 8.25 6.35 8.25 L 16.35 8.25 Q 17.75 8.25 17.71 9.65 L 17.42 19.25 Q 17.35 21.65 14.95 21.65 L 7.75 21.65 Q 5.35 21.65 5.28 19.25 Z',
          fill: 'url(#gicon-beer-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-beer-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-beer-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 16.80 9.05 A 4.75 4.75 0 0 1 16.80 18.55 A 1.35 1.35 0 0 1 16.80 15.85 A 2.05 2.05 0 0 0 16.80 11.75 A 1.35 1.35 0 0 1 16.80 9.05 Z M 4.80 6.00 A 2.60 2.60 0 1 1 10.00 6.00 A 2.60 2.60 0 1 1 4.80 6.00 Z M 8.20 5.20 A 2.80 2.80 0 1 1 13.80 5.20 A 2.80 2.80 0 1 1 8.20 5.20 Z M 12.00 6.00 A 2.60 2.60 0 1 1 17.20 6.00 A 2.60 2.60 0 1 1 12.00 6.00 Z M 4.99 9.65 Q 4.95 8.25 6.35 8.25 L 16.35 8.25 Q 17.75 8.25 17.71 9.65 L 17.42 19.25 Q 17.35 21.65 14.95 21.65 L 7.75 21.65 Q 5.35 21.65 5.28 19.25 Z',
              fill: 'url(#gicon-beer-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.44 9.00 Q 4.40 7.60 5.80 7.60 L 15.80 7.60 Q 17.20 7.60 17.16 9.00 L 16.87 18.60 Q 16.80 21.00 14.40 21.00 L 7.20 21.00 Q 4.80 21.00 4.73 18.60 Z',
      fill: 'url(#gicon-beer-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.44 9.00 Q 4.40 7.60 5.80 7.60 L 15.80 7.60 Q 17.20 7.60 17.16 9.00 L 16.87 18.60 Q 16.80 21.00 14.40 21.00 L 7.20 21.00 Q 4.80 21.00 4.73 18.60 Z M 5.47 18.38 Q 5.53 20.25 7.40 20.25 L 14.20 20.25 Q 16.07 20.25 16.13 18.38 L 16.40 9.22 Q 16.43 8.35 15.55 8.35 L 6.05 8.35 Q 5.17 8.35 5.20 9.22 Z',
      fill: 'url(#gicon-beer-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.60 11.40 L 8.60 11.40 A 0.80 0.80 0 0 1 9.40 12.20 L 9.40 16.80 A 0.80 0.80 0 0 1 8.60 17.60 L 8.60 17.60 A 0.80 0.80 0 0 1 7.80 16.80 L 7.80 12.20 A 0.80 0.80 0 0 1 8.60 11.40 Z M 12.60 11.40 L 12.60 11.40 A 0.80 0.80 0 0 1 13.40 12.20 L 13.40 16.80 A 0.80 0.80 0 0 1 12.60 17.60 L 12.60 17.60 A 0.80 0.80 0 0 1 11.80 16.80 L 11.80 12.20 A 0.80 0.80 0 0 1 12.60 11.40 Z',
      fill: 'url(#gicon-beer-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
