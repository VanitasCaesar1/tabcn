import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'airplay',
  name: 'AirPlay',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-airplay-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-airplay-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.21 14.89 Q 12.00 13.80 12.79 14.89 L 16.41 19.91 Q 17.20 21.00 15.85 21.00 L 8.15 21.00 Q 6.80 21.00 7.59 19.91 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-airplay-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.21 14.89 Q 12.00 13.80 12.79 14.89 L 16.41 19.91 Q 17.20 21.00 15.85 21.00 L 8.15 21.00 Q 6.80 21.00 7.59 19.91 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-airplay-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-airplay-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.2,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-airplay-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.8,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-airplay-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.8,
      x2: 0,
      y2: 18.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-airplay-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.20 15.63 Q 8.20 16.80 6.90 16.80 L 5.01 16.80 Q 2.40 16.80 2.40 13.40 L 2.40 6.60 Q 2.40 3.20 5.80 3.20 L 18.20 3.20 Q 21.60 3.20 21.60 6.60 L 21.60 13.40 Q 21.60 16.80 18.99 16.80 L 17.10 16.80 Q 15.80 16.80 15.80 15.63 L 15.80 15.20 Q 15.80 14.20 16.80 14.20 L 17.56 14.20 Q 19.00 14.20 19.00 12.20 L 19.00 7.80 Q 19.00 5.80 17.00 5.80 L 7.00 5.80 Q 5.00 5.80 5.00 7.80 L 5.00 12.20 Q 5.00 14.20 6.44 14.20 L 7.20 14.20 Q 8.20 14.20 8.20 15.20 Z',
          fill: 'url(#gicon-airplay-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-airplay-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.28 13.28 Q 12.00 12.20 12.72 13.28 L 16.08 18.32 Q 16.80 19.40 15.50 19.40 L 8.50 19.40 Q 7.20 19.40 7.92 18.32 Z',
          fill: 'url(#gicon-airplay-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-airplay-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-airplay-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.20 15.63 Q 8.20 16.80 6.90 16.80 L 5.01 16.80 Q 2.40 16.80 2.40 13.40 L 2.40 6.60 Q 2.40 3.20 5.80 3.20 L 18.20 3.20 Q 21.60 3.20 21.60 6.60 L 21.60 13.40 Q 21.60 16.80 18.99 16.80 L 17.10 16.80 Q 15.80 16.80 15.80 15.63 L 15.80 15.20 Q 15.80 14.20 16.80 14.20 L 17.56 14.20 Q 19.00 14.20 19.00 12.20 L 19.00 7.80 Q 19.00 5.80 17.00 5.80 L 7.00 5.80 Q 5.00 5.80 5.00 7.80 L 5.00 12.20 Q 5.00 14.20 6.44 14.20 L 7.20 14.20 Q 8.20 14.20 8.20 15.20 Z',
              fill: 'url(#gicon-airplay-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 11.28 13.28 Q 12.00 12.20 12.72 13.28 L 16.08 18.32 Q 16.80 19.40 15.50 19.40 L 8.50 19.40 Q 7.20 19.40 7.92 18.32 Z',
              fill: 'url(#gicon-airplay-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.21 14.89 Q 12.00 13.80 12.79 14.89 L 16.41 19.91 Q 17.20 21.00 15.85 21.00 L 8.15 21.00 Q 6.80 21.00 7.59 19.91 Z',
      fill: 'url(#gicon-airplay-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.21 14.89 Q 12.00 13.80 12.79 14.89 L 16.41 19.91 Q 17.20 21.00 15.85 21.00 L 8.15 21.00 Q 6.80 21.00 7.59 19.91 Z M 8.75 19.58 Q 8.27 20.25 9.09 20.25 L 14.91 20.25 Q 15.73 20.25 15.25 19.58 L 12.48 15.75 Q 12.00 15.08 11.52 15.75 Z',
      fill: 'url(#gicon-airplay-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
