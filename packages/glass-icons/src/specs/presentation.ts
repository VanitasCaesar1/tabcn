import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'presentation',
  name: 'Presentation',
  category: 'Data & charts',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-presentation-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-presentation-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.80 4.40 L 18.20 4.40 A 2.60 2.60 0 0 1 20.80 7.00 L 20.80 13.60 A 2.60 2.60 0 0 1 18.20 16.20 L 5.80 16.20 A 2.60 2.60 0 0 1 3.20 13.60 L 3.20 7.00 A 2.60 2.60 0 0 1 5.80 4.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-presentation-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 4.40 L 18.20 4.40 A 2.60 2.60 0 0 1 20.80 7.00 L 20.80 13.60 A 2.60 2.60 0 0 1 18.20 16.20 L 5.80 16.20 A 2.60 2.60 0 0 1 3.20 13.60 L 3.20 7.00 A 2.60 2.60 0 0 1 5.80 4.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-presentation-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-presentation-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 16.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-presentation-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 11.72,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-presentation-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.5,
      x2: 0,
      y2: 13.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-presentation-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.60 2.60 L 20.40 2.60 A 1.40 1.40 0 0 1 21.80 4.00 L 21.80 4.00 A 1.40 1.40 0 0 1 20.40 5.40 L 3.60 5.40 A 1.40 1.40 0 0 1 2.20 4.00 L 2.20 4.00 A 1.40 1.40 0 0 1 3.60 2.60 Z M 11.07 14.33 L 6.47 20.73 A 1.15 1.15 0 0 0 8.33 22.07 L 12.93 15.67 A 1.15 1.15 0 0 0 11.07 14.33 Z M 11.07 15.67 L 15.67 22.07 A 1.15 1.15 0 0 0 17.53 20.73 L 12.93 14.33 A 1.15 1.15 0 0 0 11.07 15.67 Z M 10.85 14.50 L 10.85 21.40 A 1.15 1.15 0 0 0 13.15 21.40 L 13.15 14.50 A 1.15 1.15 0 0 0 10.85 14.50 Z',
          fill: 'url(#gicon-presentation-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-presentation-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-presentation-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.60 2.60 L 20.40 2.60 A 1.40 1.40 0 0 1 21.80 4.00 L 21.80 4.00 A 1.40 1.40 0 0 1 20.40 5.40 L 3.60 5.40 A 1.40 1.40 0 0 1 2.20 4.00 L 2.20 4.00 A 1.40 1.40 0 0 1 3.60 2.60 Z M 11.07 14.33 L 6.47 20.73 A 1.15 1.15 0 0 0 8.33 22.07 L 12.93 15.67 A 1.15 1.15 0 0 0 11.07 14.33 Z M 11.07 15.67 L 15.67 22.07 A 1.15 1.15 0 0 0 17.53 20.73 L 12.93 14.33 A 1.15 1.15 0 0 0 11.07 15.67 Z M 10.85 14.50 L 10.85 21.40 A 1.15 1.15 0 0 0 13.15 21.40 L 13.15 14.50 A 1.15 1.15 0 0 0 10.85 14.50 Z',
              fill: 'url(#gicon-presentation-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.80 4.40 L 18.20 4.40 A 2.60 2.60 0 0 1 20.80 7.00 L 20.80 13.60 A 2.60 2.60 0 0 1 18.20 16.20 L 5.80 16.20 A 2.60 2.60 0 0 1 3.20 13.60 L 3.20 7.00 A 2.60 2.60 0 0 1 5.80 4.40 Z',
      fill: 'url(#gicon-presentation-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 4.40 L 18.20 4.40 A 2.60 2.60 0 0 1 20.80 7.00 L 20.80 13.60 A 2.60 2.60 0 0 1 18.20 16.20 L 5.80 16.20 A 2.60 2.60 0 0 1 3.20 13.60 L 3.20 7.00 A 2.60 2.60 0 0 1 5.80 4.40 Z M 5.80 5.15 A 1.85 1.85 0 0 0 3.95 7.00 L 3.95 13.60 A 1.85 1.85 0 0 0 5.80 15.45 L 18.20 15.45 A 1.85 1.85 0 0 0 20.05 13.60 L 20.05 7.00 A 1.85 1.85 0 0 0 18.20 5.15 Z',
      fill: 'url(#gicon-presentation-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 11.53 L 9.72 8.07 L 12.73 10.07 L 16.61 6.72 A 0.90 0.90 0 0 1 17.79 8.08 L 12.87 12.33 L 9.88 10.33 L 7.00 12.87 A 0.90 0.90 0 0 1 5.80 11.53 Z',
      fill: 'url(#gicon-presentation-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
