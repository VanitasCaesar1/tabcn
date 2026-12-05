import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'tv-minimal',
  name: 'TV minimal',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-tv-minimal-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-tv-minimal-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.20 5.40 L 17.80 5.40 A 2.00 2.00 0 0 1 19.80 7.40 L 19.80 13.40 A 2.00 2.00 0 0 1 17.80 15.40 L 6.20 15.40 A 2.00 2.00 0 0 1 4.20 13.40 L 4.20 7.40 A 2.00 2.00 0 0 1 6.20 5.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-tv-minimal-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.20 5.40 L 17.80 5.40 A 2.00 2.00 0 0 1 19.80 7.40 L 19.80 13.40 A 2.00 2.00 0 0 1 17.80 15.40 L 6.20 15.40 A 2.00 2.00 0 0 1 4.20 13.40 L 4.20 7.40 A 2.00 2.00 0 0 1 6.20 5.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tv-minimal-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tv-minimal-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 15.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-tv-minimal-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 11.6,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-tv-minimal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.40 3.60 L 18.60 3.60 A 3.00 3.00 0 0 1 21.60 6.60 L 21.60 14.20 A 3.00 3.00 0 0 1 18.60 17.20 L 5.40 17.20 A 3.00 3.00 0 0 1 2.40 14.20 L 2.40 6.60 A 3.00 3.00 0 0 1 5.40 3.60 Z M 7.40 18.60 L 16.60 18.60 A 1.00 1.00 0 0 1 17.60 19.60 L 17.60 19.60 A 1.00 1.00 0 0 1 16.60 20.60 L 7.40 20.60 A 1.00 1.00 0 0 1 6.40 19.60 L 6.40 19.60 A 1.00 1.00 0 0 1 7.40 18.60 Z M 11.60 16.60 L 12.40 16.60 A 0.80 0.80 0 0 1 13.20 17.40 L 13.20 18.40 A 0.80 0.80 0 0 1 12.40 19.20 L 11.60 19.20 A 0.80 0.80 0 0 1 10.80 18.40 L 10.80 17.40 A 0.80 0.80 0 0 1 11.60 16.60 Z',
          fill: 'url(#gicon-tv-minimal-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-tv-minimal-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-tv-minimal-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.40 3.60 L 18.60 3.60 A 3.00 3.00 0 0 1 21.60 6.60 L 21.60 14.20 A 3.00 3.00 0 0 1 18.60 17.20 L 5.40 17.20 A 3.00 3.00 0 0 1 2.40 14.20 L 2.40 6.60 A 3.00 3.00 0 0 1 5.40 3.60 Z M 7.40 18.60 L 16.60 18.60 A 1.00 1.00 0 0 1 17.60 19.60 L 17.60 19.60 A 1.00 1.00 0 0 1 16.60 20.60 L 7.40 20.60 A 1.00 1.00 0 0 1 6.40 19.60 L 6.40 19.60 A 1.00 1.00 0 0 1 7.40 18.60 Z M 11.60 16.60 L 12.40 16.60 A 0.80 0.80 0 0 1 13.20 17.40 L 13.20 18.40 A 0.80 0.80 0 0 1 12.40 19.20 L 11.60 19.20 A 0.80 0.80 0 0 1 10.80 18.40 L 10.80 17.40 A 0.80 0.80 0 0 1 11.60 16.60 Z',
              fill: 'url(#gicon-tv-minimal-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.20 5.40 L 17.80 5.40 A 2.00 2.00 0 0 1 19.80 7.40 L 19.80 13.40 A 2.00 2.00 0 0 1 17.80 15.40 L 6.20 15.40 A 2.00 2.00 0 0 1 4.20 13.40 L 4.20 7.40 A 2.00 2.00 0 0 1 6.20 5.40 Z',
      fill: 'url(#gicon-tv-minimal-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.20 5.40 L 17.80 5.40 A 2.00 2.00 0 0 1 19.80 7.40 L 19.80 13.40 A 2.00 2.00 0 0 1 17.80 15.40 L 6.20 15.40 A 2.00 2.00 0 0 1 4.20 13.40 L 4.20 7.40 A 2.00 2.00 0 0 1 6.20 5.40 Z M 6.20 6.15 A 1.25 1.25 0 0 0 4.95 7.40 L 4.95 13.40 A 1.25 1.25 0 0 0 6.20 14.65 L 17.80 14.65 A 1.25 1.25 0 0 0 19.05 13.40 L 19.05 7.40 A 1.25 1.25 0 0 0 17.80 6.15 Z',
      fill: 'url(#gicon-tv-minimal-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
