import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'play',
  name: 'Play',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-play-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-play-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.00 8.85 Q 9.00 7.20 10.42 8.03 L 15.78 11.17 Q 17.20 12.00 15.78 12.83 L 10.42 15.97 Q 9.00 16.80 9.00 15.15 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-play-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.00 8.85 Q 9.00 7.20 10.42 8.03 L 15.78 11.17 Q 17.20 12.00 15.78 12.83 L 10.42 15.97 Q 9.00 16.80 9.00 15.15 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-play-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-play-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-play-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 13.15,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-play-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.40 12.00 A 9.60 9.60 0 1 1 21.60 12.00 A 9.60 9.60 0 1 1 2.40 12.00 Z',
          fill: 'url(#gicon-play-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-play-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-play-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.40 12.00 A 9.60 9.60 0 1 1 21.60 12.00 A 9.60 9.60 0 1 1 2.40 12.00 Z',
              fill: 'url(#gicon-play-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.00 8.85 Q 9.00 7.20 10.42 8.03 L 15.78 11.17 Q 17.20 12.00 15.78 12.83 L 10.42 15.97 Q 9.00 16.80 9.00 15.15 Z',
      fill: 'url(#gicon-play-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.00 8.85 Q 9.00 7.20 10.42 8.03 L 15.78 11.17 Q 17.20 12.00 15.78 12.83 L 10.42 15.97 Q 9.00 16.80 9.00 15.15 Z M 9.75 14.37 Q 9.75 15.49 10.72 14.92 L 14.74 12.57 Q 15.72 12.00 14.74 11.43 L 10.72 9.08 Q 9.75 8.51 9.75 9.63 Z',
      fill: 'url(#gicon-play-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
