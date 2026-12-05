import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'volume',
  name: 'Volume',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-volume-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-volume-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.40 10.40 Q 6.40 8.60 8.20 8.60 L 10.20 8.60 Q 11.00 8.60 11.66 8.15 L 16.91 4.61 Q 18.40 3.60 18.40 5.40 L 18.40 18.60 Q 18.40 20.40 16.91 19.39 L 11.66 15.85 Q 11.00 15.40 10.20 15.40 L 8.20 15.40 Q 6.40 15.40 6.40 13.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-volume-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.40 10.40 Q 6.40 8.60 8.20 8.60 L 10.20 8.60 Q 11.00 8.60 11.66 8.15 L 16.91 4.61 Q 18.40 3.60 18.40 5.40 L 18.40 18.60 Q 18.40 20.40 16.91 19.39 L 11.66 15.85 Q 11.00 15.40 10.20 15.40 L 8.20 15.40 Q 6.40 15.40 6.40 13.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.35,
      x2: 0,
      y2: 21.15,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-volume-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 14.02,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-volume-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.80 7.60 L 11.40 7.60 A 2.80 2.80 0 0 1 14.20 10.40 L 14.20 13.60 A 2.80 2.80 0 0 1 11.40 16.40 L 6.80 16.40 A 2.80 2.80 0 0 1 4.00 13.60 L 4.00 10.40 A 2.80 2.80 0 0 1 6.80 7.60 Z M 7.05 11.15 Q 7.05 9.35 8.85 9.35 L 10.85 9.35 Q 11.65 9.35 12.31 8.90 L 17.56 5.36 Q 19.05 4.35 19.05 6.15 L 19.05 19.35 Q 19.05 21.15 17.56 20.14 L 12.31 16.60 Q 11.65 16.15 10.85 16.15 L 8.85 16.15 Q 7.05 16.15 7.05 14.35 Z',
          fill: 'url(#gicon-volume-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-volume-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-volume-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.80 7.60 L 11.40 7.60 A 2.80 2.80 0 0 1 14.20 10.40 L 14.20 13.60 A 2.80 2.80 0 0 1 11.40 16.40 L 6.80 16.40 A 2.80 2.80 0 0 1 4.00 13.60 L 4.00 10.40 A 2.80 2.80 0 0 1 6.80 7.60 Z M 7.05 11.15 Q 7.05 9.35 8.85 9.35 L 10.85 9.35 Q 11.65 9.35 12.31 8.90 L 17.56 5.36 Q 19.05 4.35 19.05 6.15 L 19.05 19.35 Q 19.05 21.15 17.56 20.14 L 12.31 16.60 Q 11.65 16.15 10.85 16.15 L 8.85 16.15 Q 7.05 16.15 7.05 14.35 Z',
              fill: 'url(#gicon-volume-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.40 10.40 Q 6.40 8.60 8.20 8.60 L 10.20 8.60 Q 11.00 8.60 11.66 8.15 L 16.91 4.61 Q 18.40 3.60 18.40 5.40 L 18.40 18.60 Q 18.40 20.40 16.91 19.39 L 11.66 15.85 Q 11.00 15.40 10.20 15.40 L 8.20 15.40 Q 6.40 15.40 6.40 13.60 Z',
      fill: 'url(#gicon-volume-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 10.40 Q 6.40 8.60 8.20 8.60 L 10.20 8.60 Q 11.00 8.60 11.66 8.15 L 16.91 4.61 Q 18.40 3.60 18.40 5.40 L 18.40 18.60 Q 18.40 20.40 16.91 19.39 L 11.66 15.85 Q 11.00 15.40 10.20 15.40 L 8.20 15.40 Q 6.40 15.40 6.40 13.60 Z M 7.15 13.38 Q 7.15 14.65 8.43 14.65 L 10.88 14.65 Q 11.23 14.65 11.52 14.85 L 16.59 18.27 Q 17.65 18.99 17.65 17.71 L 17.65 6.29 Q 17.65 5.01 16.59 5.73 L 11.52 9.15 Q 11.23 9.35 10.88 9.35 L 8.43 9.35 Q 7.15 9.35 7.15 10.62 Z',
      fill: 'url(#gicon-volume-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
