import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'tv-minimal-play',
  name: 'TV minimal play',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-tv-minimal-play-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-tv-minimal-play-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 4.00 L 18.60 4.00 A 3.00 3.00 0 0 1 21.60 7.00 L 21.60 14.00 A 3.00 3.00 0 0 1 18.60 17.00 L 5.40 17.00 A 3.00 3.00 0 0 1 2.40 14.00 L 2.40 7.00 A 3.00 3.00 0 0 1 5.40 4.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-tv-minimal-play-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 4.00 L 18.60 4.00 A 3.00 3.00 0 0 1 21.60 7.00 L 21.60 14.00 A 3.00 3.00 0 0 1 18.60 17.00 L 5.40 17.00 A 3.00 3.00 0 0 1 2.40 14.00 L 2.40 7.00 A 3.00 3.00 0 0 1 5.40 4.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tv-minimal-play-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tv-minimal-play-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 17,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tv-minimal-play-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 12.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tv-minimal-play-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 13.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-tv-minimal-play-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.10 18.20 L 14.90 18.20 A 1.10 1.10 0 0 1 16.00 19.30 L 16.00 19.30 A 1.10 1.10 0 0 1 14.90 20.40 L 9.10 20.40 A 1.10 1.10 0 0 1 8.00 19.30 L 8.00 19.30 A 1.10 1.10 0 0 1 9.10 18.20 Z M 6.00 4.60 L 19.20 4.60 A 3.00 3.00 0 0 1 22.20 7.60 L 22.20 14.60 A 3.00 3.00 0 0 1 19.20 17.60 L 6.00 17.60 A 3.00 3.00 0 0 1 3.00 14.60 L 3.00 7.60 A 3.00 3.00 0 0 1 6.00 4.60 Z',
          fill: 'url(#gicon-tv-minimal-play-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tv-minimal-play-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-tv-minimal-play-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.10 18.20 L 14.90 18.20 A 1.10 1.10 0 0 1 16.00 19.30 L 16.00 19.30 A 1.10 1.10 0 0 1 14.90 20.40 L 9.10 20.40 A 1.10 1.10 0 0 1 8.00 19.30 L 8.00 19.30 A 1.10 1.10 0 0 1 9.10 18.20 Z M 6.00 4.60 L 19.20 4.60 A 3.00 3.00 0 0 1 22.20 7.60 L 22.20 14.60 A 3.00 3.00 0 0 1 19.20 17.60 L 6.00 17.60 A 3.00 3.00 0 0 1 3.00 14.60 L 3.00 7.60 A 3.00 3.00 0 0 1 6.00 4.60 Z',
              fill: 'url(#gicon-tv-minimal-play-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.40 4.00 L 18.60 4.00 A 3.00 3.00 0 0 1 21.60 7.00 L 21.60 14.00 A 3.00 3.00 0 0 1 18.60 17.00 L 5.40 17.00 A 3.00 3.00 0 0 1 2.40 14.00 L 2.40 7.00 A 3.00 3.00 0 0 1 5.40 4.00 Z',
      fill: 'url(#gicon-tv-minimal-play-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 4.00 L 18.60 4.00 A 3.00 3.00 0 0 1 21.60 7.00 L 21.60 14.00 A 3.00 3.00 0 0 1 18.60 17.00 L 5.40 17.00 A 3.00 3.00 0 0 1 2.40 14.00 L 2.40 7.00 A 3.00 3.00 0 0 1 5.40 4.00 Z M 5.40 4.75 A 2.25 2.25 0 0 0 3.15 7.00 L 3.15 14.00 A 2.25 2.25 0 0 0 5.40 16.25 L 18.60 16.25 A 2.25 2.25 0 0 0 20.85 14.00 L 20.85 7.00 A 2.25 2.25 0 0 0 18.60 4.75 Z',
      fill: 'url(#gicon-tv-minimal-play-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.00 8.45 Q 10.00 7.60 10.75 8.00 L 14.65 10.10 Q 15.40 10.50 14.65 10.90 L 10.75 13.00 Q 10.00 13.40 10.00 12.55 Z',
      fill: 'url(#gicon-tv-minimal-play-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
