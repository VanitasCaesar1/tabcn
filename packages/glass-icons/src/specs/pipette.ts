import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'pipette',
  name: 'Pipette',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-pipette-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-pipette-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.30 20.20 Q 3.50 20.50 3.80 19.70 L 5.18 16.04 Q 5.50 15.20 6.14 14.56 L 11.28 9.42 Q 12.20 8.50 13.12 9.42 L 14.58 10.88 Q 15.50 11.80 14.58 12.72 L 9.44 17.86 Q 8.80 18.50 7.96 18.82 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-pipette-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.30 20.20 Q 3.50 20.50 3.80 19.70 L 5.18 16.04 Q 5.50 15.20 6.14 14.56 L 11.28 9.42 Q 12.20 8.50 13.12 9.42 L 14.58 10.88 Q 15.50 11.80 14.58 12.72 L 9.44 17.86 Q 8.80 18.50 7.96 18.82 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pipette-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.55,
      x2: 0,
      y2: 21.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pipette-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.5,
      x2: 0,
      y2: 20.5,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pipette-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.5,
      x2: 0,
      y2: 15.94,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-pipette-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.5,
      x2: 0,
      y2: 18.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-pipette-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 16.67 11.07 L 20.67 7.07 A 2.65 2.65 0 0 0 16.93 3.33 L 12.93 7.33 A 2.65 2.65 0 0 0 16.67 11.07 Z M 11.15 8.85 L 15.15 12.85 A 1.20 1.20 0 0 0 16.85 11.15 L 12.85 7.15 A 1.20 1.20 0 0 0 11.15 8.85 Z M 4.95 20.95 Q 4.15 21.25 4.45 20.45 L 5.83 16.79 Q 6.15 15.95 6.79 15.31 L 11.93 10.17 Q 12.85 9.25 13.77 10.17 L 15.23 11.63 Q 16.15 12.55 15.23 13.47 L 10.09 18.61 Q 9.45 19.25 8.61 19.57 Z',
          fill: 'url(#gicon-pipette-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-pipette-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-pipette-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 16.67 11.07 L 20.67 7.07 A 2.65 2.65 0 0 0 16.93 3.33 L 12.93 7.33 A 2.65 2.65 0 0 0 16.67 11.07 Z M 11.15 8.85 L 15.15 12.85 A 1.20 1.20 0 0 0 16.85 11.15 L 12.85 7.15 A 1.20 1.20 0 0 0 11.15 8.85 Z M 4.95 20.95 Q 4.15 21.25 4.45 20.45 L 5.83 16.79 Q 6.15 15.95 6.79 15.31 L 11.93 10.17 Q 12.85 9.25 13.77 10.17 L 15.23 11.63 Q 16.15 12.55 15.23 13.47 L 10.09 18.61 Q 9.45 19.25 8.61 19.57 Z',
              fill: 'url(#gicon-pipette-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.30 20.20 Q 3.50 20.50 3.80 19.70 L 5.18 16.04 Q 5.50 15.20 6.14 14.56 L 11.28 9.42 Q 12.20 8.50 13.12 9.42 L 14.58 10.88 Q 15.50 11.80 14.58 12.72 L 9.44 17.86 Q 8.80 18.50 7.96 18.82 Z',
      fill: 'url(#gicon-pipette-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.30 20.20 Q 3.50 20.50 3.80 19.70 L 5.18 16.04 Q 5.50 15.20 6.14 14.56 L 11.28 9.42 Q 12.20 8.50 13.12 9.42 L 14.58 10.88 Q 15.50 11.80 14.58 12.72 L 9.44 17.86 Q 8.80 18.50 7.96 18.82 Z M 8.03 17.99 Q 8.38 17.86 8.65 17.59 L 13.89 12.35 Q 14.44 11.80 13.89 11.25 L 12.75 10.11 Q 12.20 9.56 11.65 10.11 L 6.41 15.35 Q 6.14 15.62 6.01 15.97 L 4.91 18.89 Q 4.79 19.21 5.11 19.09 Z',
      fill: 'url(#gicon-pipette-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.44 17.84 L 11.24 14.04 A 0.90 0.90 0 0 0 9.96 12.76 L 6.16 16.56 A 0.90 0.90 0 0 0 7.44 17.84 Z',
      fill: 'url(#gicon-pipette-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
