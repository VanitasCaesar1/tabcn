import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'squares-unite',
  name: 'Squares unite',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-squares-unite-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-squares-unite-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.80 5.20 Q 2.80 2.80 5.20 2.80 L 12.00 2.80 Q 14.40 2.80 14.40 5.20 L 14.40 8.80 Q 14.40 9.60 15.20 9.60 L 18.80 9.60 Q 21.20 9.60 21.20 12.00 L 21.20 18.80 Q 21.20 21.20 18.80 21.20 L 12.00 21.20 Q 9.60 21.20 9.60 18.80 L 9.60 15.20 Q 9.60 14.40 8.80 14.40 L 5.20 14.40 Q 2.80 14.40 2.80 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-squares-unite-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.80 5.20 Q 2.80 2.80 5.20 2.80 L 12.00 2.80 Q 14.40 2.80 14.40 5.20 L 14.40 8.80 Q 14.40 9.60 15.20 9.60 L 18.80 9.60 Q 21.20 9.60 21.20 12.00 L 21.20 18.80 Q 21.20 21.20 18.80 21.20 L 12.00 21.20 Q 9.60 21.20 9.60 18.80 L 9.60 15.20 Q 9.60 14.40 8.80 14.40 L 5.20 14.40 Q 2.80 14.40 2.80 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-squares-unite-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-squares-unite-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-squares-unite-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 14.21,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-squares-unite-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.50 6.00 Q 3.50 3.60 5.90 3.60 L 12.70 3.60 Q 15.10 3.60 15.10 6.00 L 15.10 9.60 Q 15.10 10.40 15.90 10.40 L 19.50 10.40 Q 21.90 10.40 21.90 12.80 L 21.90 19.60 Q 21.90 22.00 19.50 22.00 L 12.70 22.00 Q 10.30 22.00 10.30 19.60 L 10.30 16.00 Q 10.30 15.20 9.50 15.20 L 5.90 15.20 Q 3.50 15.20 3.50 12.80 Z',
          fill: 'url(#gicon-squares-unite-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-squares-unite-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-squares-unite-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.50 6.00 Q 3.50 3.60 5.90 3.60 L 12.70 3.60 Q 15.10 3.60 15.10 6.00 L 15.10 9.60 Q 15.10 10.40 15.90 10.40 L 19.50 10.40 Q 21.90 10.40 21.90 12.80 L 21.90 19.60 Q 21.90 22.00 19.50 22.00 L 12.70 22.00 Q 10.30 22.00 10.30 19.60 L 10.30 16.00 Q 10.30 15.20 9.50 15.20 L 5.90 15.20 Q 3.50 15.20 3.50 12.80 Z',
              fill: 'url(#gicon-squares-unite-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.80 5.20 Q 2.80 2.80 5.20 2.80 L 12.00 2.80 Q 14.40 2.80 14.40 5.20 L 14.40 8.80 Q 14.40 9.60 15.20 9.60 L 18.80 9.60 Q 21.20 9.60 21.20 12.00 L 21.20 18.80 Q 21.20 21.20 18.80 21.20 L 12.00 21.20 Q 9.60 21.20 9.60 18.80 L 9.60 15.20 Q 9.60 14.40 8.80 14.40 L 5.20 14.40 Q 2.80 14.40 2.80 12.00 Z',
      fill: 'url(#gicon-squares-unite-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.80 5.20 Q 2.80 2.80 5.20 2.80 L 12.00 2.80 Q 14.40 2.80 14.40 5.20 L 14.40 8.80 Q 14.40 9.60 15.20 9.60 L 18.80 9.60 Q 21.20 9.60 21.20 12.00 L 21.20 18.80 Q 21.20 21.20 18.80 21.20 L 12.00 21.20 Q 9.60 21.20 9.60 18.80 L 9.60 15.20 Q 9.60 14.40 8.80 14.40 L 5.20 14.40 Q 2.80 14.40 2.80 12.00 Z M 3.55 11.78 Q 3.55 13.65 5.42 13.65 L 10.00 13.65 Q 10.35 13.65 10.35 14.00 L 10.35 18.57 Q 10.35 20.45 12.22 20.45 L 18.57 20.45 Q 20.45 20.45 20.45 18.57 L 20.45 12.22 Q 20.45 10.35 18.57 10.35 L 14.00 10.35 Q 13.65 10.35 13.65 10.00 L 13.65 5.42 Q 13.65 3.55 11.78 3.55 L 5.42 3.55 Q 3.55 3.55 3.55 5.42 Z',
      fill: 'url(#gicon-squares-unite-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
