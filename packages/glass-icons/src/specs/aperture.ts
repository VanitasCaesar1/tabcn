import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'aperture',
  name: 'Aperture',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-aperture-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-aperture-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.20 12.00 A 7.80 7.80 0 1 1 19.80 12.00 A 7.80 7.80 0 1 1 4.20 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-aperture-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.20 12.00 A 7.80 7.80 0 1 1 19.80 12.00 A 7.80 7.80 0 1 1 4.20 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-aperture-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.3,
      x2: 0,
      y2: 21.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-aperture-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-aperture-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 13.87,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-aperture-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-aperture-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.30 12.00 A 9.70 9.70 0 1 1 21.70 12.00 A 9.70 9.70 0 1 1 2.30 12.00 Z',
          fill: 'url(#gicon-aperture-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-aperture-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-aperture-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.30 12.00 A 9.70 9.70 0 1 1 21.70 12.00 A 9.70 9.70 0 1 1 2.30 12.00 Z',
              fill: 'url(#gicon-aperture-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.20 12.00 A 7.80 7.80 0 1 1 19.80 12.00 A 7.80 7.80 0 1 1 4.20 12.00 Z',
      fill: 'url(#gicon-aperture-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.20 12.00 A 7.80 7.80 0 1 1 19.80 12.00 A 7.80 7.80 0 1 1 4.20 12.00 Z M 4.95 12.00 A 7.05 7.05 0 1 0 19.05 12.00 A 7.05 7.05 0 1 0 4.95 12.00 Z',
      fill: 'url(#gicon-aperture-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.11 11.69 L 11.86 15.59 A 0.62 0.62 0 0 0 12.94 16.21 L 15.19 12.31 A 0.62 0.62 0 0 0 14.11 11.69 Z M 13.32 13.67 L 8.82 13.67 A 0.62 0.62 0 0 0 8.82 14.91 L 13.32 14.91 A 0.62 0.62 0 0 0 13.32 13.67 Z M 11.21 13.98 L 8.96 10.09 A 0.62 0.62 0 0 0 7.89 10.71 L 10.14 14.60 A 0.62 0.62 0 0 0 11.21 13.98 Z M 9.89 12.31 L 12.14 8.41 A 0.62 0.62 0 0 0 11.06 7.79 L 8.81 11.69 A 0.62 0.62 0 0 0 9.89 12.31 Z M 10.67 10.33 L 15.17 10.33 A 0.62 0.62 0 0 0 15.17 9.09 L 10.67 9.09 A 0.62 0.62 0 0 0 10.67 10.33 Z M 12.79 10.02 L 15.04 13.91 A 0.62 0.62 0 0 0 16.11 13.29 L 13.86 9.40 A 0.62 0.62 0 0 0 12.79 10.02 Z',
      fill: 'url(#gicon-aperture-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
