import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'hourglass',
  name: 'Hourglass',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-hourglass-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-hourglass-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.89 5.96 Q 5.60 4.80 6.80 4.80 L 17.20 4.80 Q 18.40 4.80 18.11 5.96 L 17.59 8.05 Q 17.20 9.60 15.87 10.49 L 14.27 11.56 Q 13.60 12.00 14.27 12.44 L 15.87 13.51 Q 17.20 14.40 17.59 15.95 L 18.11 18.04 Q 18.40 19.20 17.20 19.20 L 6.80 19.20 Q 5.60 19.20 5.89 18.04 L 6.41 15.95 Q 6.80 14.40 8.13 13.51 L 9.73 12.44 Q 10.40 12.00 9.73 11.56 L 8.13 10.49 Q 6.80 9.60 6.41 8.05 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-hourglass-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.89 5.96 Q 5.60 4.80 6.80 4.80 L 17.20 4.80 Q 18.40 4.80 18.11 5.96 L 17.59 8.05 Q 17.20 9.60 15.87 10.49 L 14.27 11.56 Q 13.60 12.00 14.27 12.44 L 15.87 13.51 Q 17.20 14.40 17.59 15.95 L 18.11 18.04 Q 18.40 19.20 17.20 19.20 L 6.80 19.20 Q 5.60 19.20 5.89 18.04 L 6.41 15.95 Q 6.80 14.40 8.13 13.51 L 9.73 12.44 Q 10.40 12.00 9.73 11.56 L 8.13 10.49 Q 6.80 9.60 6.41 8.05 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hourglass-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hourglass-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hourglass-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 13.73,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hourglass-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.6,
      x2: 0,
      y2: 18.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-hourglass-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.80 2.40 L 18.20 2.40 A 1.40 1.40 0 0 1 19.60 3.80 L 19.60 3.80 A 1.40 1.40 0 0 1 18.20 5.20 L 5.80 5.20 A 1.40 1.40 0 0 1 4.40 3.80 L 4.40 3.80 A 1.40 1.40 0 0 1 5.80 2.40 Z M 5.80 18.80 L 18.20 18.80 A 1.40 1.40 0 0 1 19.60 20.20 L 19.60 20.20 A 1.40 1.40 0 0 1 18.20 21.60 L 5.80 21.60 A 1.40 1.40 0 0 1 4.40 20.20 L 4.40 20.20 A 1.40 1.40 0 0 1 5.80 18.80 Z',
          fill: 'url(#gicon-hourglass-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-hourglass-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-hourglass-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.80 2.40 L 18.20 2.40 A 1.40 1.40 0 0 1 19.60 3.80 L 19.60 3.80 A 1.40 1.40 0 0 1 18.20 5.20 L 5.80 5.20 A 1.40 1.40 0 0 1 4.40 3.80 L 4.40 3.80 A 1.40 1.40 0 0 1 5.80 2.40 Z M 5.80 18.80 L 18.20 18.80 A 1.40 1.40 0 0 1 19.60 20.20 L 19.60 20.20 A 1.40 1.40 0 0 1 18.20 21.60 L 5.80 21.60 A 1.40 1.40 0 0 1 4.40 20.20 L 4.40 20.20 A 1.40 1.40 0 0 1 5.80 18.80 Z',
              fill: 'url(#gicon-hourglass-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.89 5.96 Q 5.60 4.80 6.80 4.80 L 17.20 4.80 Q 18.40 4.80 18.11 5.96 L 17.59 8.05 Q 17.20 9.60 15.87 10.49 L 14.27 11.56 Q 13.60 12.00 14.27 12.44 L 15.87 13.51 Q 17.20 14.40 17.59 15.95 L 18.11 18.04 Q 18.40 19.20 17.20 19.20 L 6.80 19.20 Q 5.60 19.20 5.89 18.04 L 6.41 15.95 Q 6.80 14.40 8.13 13.51 L 9.73 12.44 Q 10.40 12.00 9.73 11.56 L 8.13 10.49 Q 6.80 9.60 6.41 8.05 Z',
      fill: 'url(#gicon-hourglass-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.89 5.96 Q 5.60 4.80 6.80 4.80 L 17.20 4.80 Q 18.40 4.80 18.11 5.96 L 17.59 8.05 Q 17.20 9.60 15.87 10.49 L 14.27 11.56 Q 13.60 12.00 14.27 12.44 L 15.87 13.51 Q 17.20 14.40 17.59 15.95 L 18.11 18.04 Q 18.40 19.20 17.20 19.20 L 6.80 19.20 Q 5.60 19.20 5.89 18.04 L 6.41 15.95 Q 6.80 14.40 8.13 13.51 L 9.73 12.44 Q 10.40 12.00 9.73 11.56 L 8.13 10.49 Q 6.80 9.60 6.41 8.05 Z M 7.20 8.09 Q 7.46 9.14 8.35 9.73 L 11.46 11.81 Q 11.75 12.00 11.46 12.19 L 8.35 14.27 Q 7.46 14.86 7.20 15.91 L 6.72 17.80 Q 6.56 18.45 7.24 18.45 L 16.76 18.45 Q 17.44 18.45 17.28 17.80 L 16.80 15.91 Q 16.54 14.86 15.65 14.27 L 12.54 12.19 Q 12.25 12.00 12.54 11.81 L 15.65 9.73 Q 16.54 9.14 16.80 8.09 L 17.28 6.20 Q 17.44 5.55 16.76 5.55 L 7.24 5.55 Q 6.56 5.55 6.72 6.20 Z',
      fill: 'url(#gicon-hourglass-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.30 18.40 Q 8.40 18.40 9.02 17.75 L 11.38 15.25 Q 12.00 14.60 12.62 15.25 L 14.98 17.75 Q 15.60 18.40 14.70 18.40 Z',
      fill: 'url(#gicon-hourglass-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
