import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'asterisk',
  name: 'Asterisk',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-asterisk-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-asterisk-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.69 4.01 Q 12.00 2.80 12.31 4.01 L 13.52 8.66 Q 13.65 9.14 14.13 9.01 L 18.76 7.73 Q 19.97 7.40 19.08 8.28 L 15.66 11.65 Q 15.30 12.00 15.66 12.35 L 19.08 15.72 Q 19.97 16.60 18.76 16.27 L 14.13 14.99 Q 13.65 14.86 13.52 15.34 L 12.31 19.99 Q 12.00 21.20 11.69 19.99 L 10.48 15.34 Q 10.35 14.86 9.87 14.99 L 5.24 16.27 Q 4.03 16.60 4.92 15.72 L 8.34 12.35 Q 8.70 12.00 8.34 11.65 L 4.92 8.28 Q 4.03 7.40 5.24 7.73 L 9.87 9.01 Q 10.35 9.14 10.48 8.66 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-asterisk-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.69 4.01 Q 12.00 2.80 12.31 4.01 L 13.52 8.66 Q 13.65 9.14 14.13 9.01 L 18.76 7.73 Q 19.97 7.40 19.08 8.28 L 15.66 11.65 Q 15.30 12.00 15.66 12.35 L 19.08 15.72 Q 19.97 16.60 18.76 16.27 L 14.13 14.99 Q 13.65 14.86 13.52 15.34 L 12.31 19.99 Q 12.00 21.20 11.69 19.99 L 10.48 15.34 Q 10.35 14.86 9.87 14.99 L 5.24 16.27 Q 4.03 16.60 4.92 15.72 L 8.34 12.35 Q 8.70 12.00 8.34 11.65 L 4.92 8.28 Q 4.03 7.40 5.24 7.73 L 9.87 9.01 Q 10.35 9.14 10.48 8.66 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-asterisk-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 21.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-asterisk-glass-g0',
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
      id: 'gicon-asterisk-glass-r0',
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
      mask: 'url(#gicon-asterisk-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.34 4.76 Q 12.65 3.55 12.96 4.76 L 14.17 9.41 Q 14.30 9.89 14.78 9.76 L 19.41 8.48 Q 20.62 8.15 19.73 9.03 L 16.31 12.40 Q 15.95 12.75 16.31 13.10 L 19.73 16.47 Q 20.62 17.35 19.41 17.02 L 14.78 15.74 Q 14.30 15.61 14.17 16.09 L 12.96 20.74 Q 12.65 21.95 12.34 20.74 L 11.13 16.09 Q 11.00 15.61 10.52 15.74 L 5.89 17.02 Q 4.68 17.35 5.57 16.47 L 8.99 13.10 Q 9.35 12.75 8.99 12.40 L 5.57 9.03 Q 4.68 8.15 5.89 8.48 L 10.52 9.76 Q 11.00 9.89 11.13 9.41 Z',
          fill: 'url(#gicon-asterisk-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-asterisk-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-asterisk-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.34 4.76 Q 12.65 3.55 12.96 4.76 L 14.17 9.41 Q 14.30 9.89 14.78 9.76 L 19.41 8.48 Q 20.62 8.15 19.73 9.03 L 16.31 12.40 Q 15.95 12.75 16.31 13.10 L 19.73 16.47 Q 20.62 17.35 19.41 17.02 L 14.78 15.74 Q 14.30 15.61 14.17 16.09 L 12.96 20.74 Q 12.65 21.95 12.34 20.74 L 11.13 16.09 Q 11.00 15.61 10.52 15.74 L 5.89 17.02 Q 4.68 17.35 5.57 16.47 L 8.99 13.10 Q 9.35 12.75 8.99 12.40 L 5.57 9.03 Q 4.68 8.15 5.89 8.48 L 10.52 9.76 Q 11.00 9.89 11.13 9.41 Z',
              fill: 'url(#gicon-asterisk-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.69 4.01 Q 12.00 2.80 12.31 4.01 L 13.52 8.66 Q 13.65 9.14 14.13 9.01 L 18.76 7.73 Q 19.97 7.40 19.08 8.28 L 15.66 11.65 Q 15.30 12.00 15.66 12.35 L 19.08 15.72 Q 19.97 16.60 18.76 16.27 L 14.13 14.99 Q 13.65 14.86 13.52 15.34 L 12.31 19.99 Q 12.00 21.20 11.69 19.99 L 10.48 15.34 Q 10.35 14.86 9.87 14.99 L 5.24 16.27 Q 4.03 16.60 4.92 15.72 L 8.34 12.35 Q 8.70 12.00 8.34 11.65 L 4.92 8.28 Q 4.03 7.40 5.24 7.73 L 9.87 9.01 Q 10.35 9.14 10.48 8.66 Z',
      fill: 'url(#gicon-asterisk-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.69 4.01 Q 12.00 2.80 12.31 4.01 L 13.52 8.66 Q 13.65 9.14 14.13 9.01 L 18.76 7.73 Q 19.97 7.40 19.08 8.28 L 15.66 11.65 Q 15.30 12.00 15.66 12.35 L 19.08 15.72 Q 19.97 16.60 18.76 16.27 L 14.13 14.99 Q 13.65 14.86 13.52 15.34 L 12.31 19.99 Q 12.00 21.20 11.69 19.99 L 10.48 15.34 Q 10.35 14.86 9.87 14.99 L 5.24 16.27 Q 4.03 16.60 4.92 15.72 L 8.34 12.35 Q 8.70 12.00 8.34 11.65 L 4.92 8.28 Q 4.03 7.40 5.24 7.73 L 9.87 9.01 Q 10.35 9.14 10.48 8.66 Z M 10.96 9.73 Q 10.88 10.07 10.55 9.96 L 6.80 8.81 Q 6.11 8.60 6.64 9.09 L 9.51 11.76 Q 9.77 12.00 9.51 12.24 L 6.64 14.91 Q 6.11 15.40 6.80 15.19 L 10.55 14.04 Q 10.88 13.93 10.96 14.27 L 11.84 18.09 Q 12.00 18.80 12.16 18.09 L 13.04 14.27 Q 13.12 13.93 13.45 14.04 L 17.20 15.19 Q 17.89 15.40 17.36 14.91 L 14.49 12.24 Q 14.23 12.00 14.49 11.76 L 17.36 9.09 Q 17.89 8.60 17.20 8.81 L 13.45 9.96 Q 13.12 10.07 13.04 9.73 L 12.16 5.91 Q 12.00 5.20 11.84 5.91 Z',
      fill: 'url(#gicon-asterisk-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
