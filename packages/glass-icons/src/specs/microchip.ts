import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'microchip',
  name: 'Microchip',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-microchip-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-microchip-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.20 2.80 L 15.80 2.80 A 2.80 2.80 0 0 1 18.60 5.60 L 18.60 18.40 A 2.80 2.80 0 0 1 15.80 21.20 L 8.20 21.20 A 2.80 2.80 0 0 1 5.40 18.40 L 5.40 5.60 A 2.80 2.80 0 0 1 8.20 2.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-microchip-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.20 2.80 L 15.80 2.80 A 2.80 2.80 0 0 1 18.60 5.60 L 18.60 18.40 A 2.80 2.80 0 0 1 15.80 21.20 L 8.20 21.20 A 2.80 2.80 0 0 1 5.40 18.40 L 5.40 5.60 A 2.80 2.80 0 0 1 8.20 2.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-microchip-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-microchip-glass-g0',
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
      id: 'gicon-microchip-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 14.21,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-microchip-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.05,
      x2: 0,
      y2: 17.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-microchip-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.30 5.00 L 5.90 5.00 A 0.90 0.90 0 0 1 6.80 5.90 L 6.80 5.90 A 0.90 0.90 0 0 1 5.90 6.80 L 3.30 6.80 A 0.90 0.90 0 0 1 2.40 5.90 L 2.40 5.90 A 0.90 0.90 0 0 1 3.30 5.00 Z M 18.10 5.00 L 20.70 5.00 A 0.90 0.90 0 0 1 21.60 5.90 L 21.60 5.90 A 0.90 0.90 0 0 1 20.70 6.80 L 18.10 6.80 A 0.90 0.90 0 0 1 17.20 5.90 L 17.20 5.90 A 0.90 0.90 0 0 1 18.10 5.00 Z M 3.30 9.00 L 5.90 9.00 A 0.90 0.90 0 0 1 6.80 9.90 L 6.80 9.90 A 0.90 0.90 0 0 1 5.90 10.80 L 3.30 10.80 A 0.90 0.90 0 0 1 2.40 9.90 L 2.40 9.90 A 0.90 0.90 0 0 1 3.30 9.00 Z M 18.10 9.00 L 20.70 9.00 A 0.90 0.90 0 0 1 21.60 9.90 L 21.60 9.90 A 0.90 0.90 0 0 1 20.70 10.80 L 18.10 10.80 A 0.90 0.90 0 0 1 17.20 9.90 L 17.20 9.90 A 0.90 0.90 0 0 1 18.10 9.00 Z M 3.30 13.00 L 5.90 13.00 A 0.90 0.90 0 0 1 6.80 13.90 L 6.80 13.90 A 0.90 0.90 0 0 1 5.90 14.80 L 3.30 14.80 A 0.90 0.90 0 0 1 2.40 13.90 L 2.40 13.90 A 0.90 0.90 0 0 1 3.30 13.00 Z M 18.10 13.00 L 20.70 13.00 A 0.90 0.90 0 0 1 21.60 13.90 L 21.60 13.90 A 0.90 0.90 0 0 1 20.70 14.80 L 18.10 14.80 A 0.90 0.90 0 0 1 17.20 13.90 L 17.20 13.90 A 0.90 0.90 0 0 1 18.10 13.00 Z M 3.30 17.00 L 5.90 17.00 A 0.90 0.90 0 0 1 6.80 17.90 L 6.80 17.90 A 0.90 0.90 0 0 1 5.90 18.80 L 3.30 18.80 A 0.90 0.90 0 0 1 2.40 17.90 L 2.40 17.90 A 0.90 0.90 0 0 1 3.30 17.00 Z M 18.10 17.00 L 20.70 17.00 A 0.90 0.90 0 0 1 21.60 17.90 L 21.60 17.90 A 0.90 0.90 0 0 1 20.70 18.80 L 18.10 18.80 A 0.90 0.90 0 0 1 17.20 17.90 L 17.20 17.90 A 0.90 0.90 0 0 1 18.10 17.00 Z',
          fill: 'url(#gicon-microchip-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-microchip-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-microchip-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.30 5.00 L 5.90 5.00 A 0.90 0.90 0 0 1 6.80 5.90 L 6.80 5.90 A 0.90 0.90 0 0 1 5.90 6.80 L 3.30 6.80 A 0.90 0.90 0 0 1 2.40 5.90 L 2.40 5.90 A 0.90 0.90 0 0 1 3.30 5.00 Z M 18.10 5.00 L 20.70 5.00 A 0.90 0.90 0 0 1 21.60 5.90 L 21.60 5.90 A 0.90 0.90 0 0 1 20.70 6.80 L 18.10 6.80 A 0.90 0.90 0 0 1 17.20 5.90 L 17.20 5.90 A 0.90 0.90 0 0 1 18.10 5.00 Z M 3.30 9.00 L 5.90 9.00 A 0.90 0.90 0 0 1 6.80 9.90 L 6.80 9.90 A 0.90 0.90 0 0 1 5.90 10.80 L 3.30 10.80 A 0.90 0.90 0 0 1 2.40 9.90 L 2.40 9.90 A 0.90 0.90 0 0 1 3.30 9.00 Z M 18.10 9.00 L 20.70 9.00 A 0.90 0.90 0 0 1 21.60 9.90 L 21.60 9.90 A 0.90 0.90 0 0 1 20.70 10.80 L 18.10 10.80 A 0.90 0.90 0 0 1 17.20 9.90 L 17.20 9.90 A 0.90 0.90 0 0 1 18.10 9.00 Z M 3.30 13.00 L 5.90 13.00 A 0.90 0.90 0 0 1 6.80 13.90 L 6.80 13.90 A 0.90 0.90 0 0 1 5.90 14.80 L 3.30 14.80 A 0.90 0.90 0 0 1 2.40 13.90 L 2.40 13.90 A 0.90 0.90 0 0 1 3.30 13.00 Z M 18.10 13.00 L 20.70 13.00 A 0.90 0.90 0 0 1 21.60 13.90 L 21.60 13.90 A 0.90 0.90 0 0 1 20.70 14.80 L 18.10 14.80 A 0.90 0.90 0 0 1 17.20 13.90 L 17.20 13.90 A 0.90 0.90 0 0 1 18.10 13.00 Z M 3.30 17.00 L 5.90 17.00 A 0.90 0.90 0 0 1 6.80 17.90 L 6.80 17.90 A 0.90 0.90 0 0 1 5.90 18.80 L 3.30 18.80 A 0.90 0.90 0 0 1 2.40 17.90 L 2.40 17.90 A 0.90 0.90 0 0 1 3.30 17.00 Z M 18.10 17.00 L 20.70 17.00 A 0.90 0.90 0 0 1 21.60 17.90 L 21.60 17.90 A 0.90 0.90 0 0 1 20.70 18.80 L 18.10 18.80 A 0.90 0.90 0 0 1 17.20 17.90 L 17.20 17.90 A 0.90 0.90 0 0 1 18.10 17.00 Z',
              fill: 'url(#gicon-microchip-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.20 2.80 L 15.80 2.80 A 2.80 2.80 0 0 1 18.60 5.60 L 18.60 18.40 A 2.80 2.80 0 0 1 15.80 21.20 L 8.20 21.20 A 2.80 2.80 0 0 1 5.40 18.40 L 5.40 5.60 A 2.80 2.80 0 0 1 8.20 2.80 Z',
      fill: 'url(#gicon-microchip-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.20 2.80 L 15.80 2.80 A 2.80 2.80 0 0 1 18.60 5.60 L 18.60 18.40 A 2.80 2.80 0 0 1 15.80 21.20 L 8.20 21.20 A 2.80 2.80 0 0 1 5.40 18.40 L 5.40 5.60 A 2.80 2.80 0 0 1 8.20 2.80 Z M 8.20 3.55 A 2.05 2.05 0 0 0 6.15 5.60 L 6.15 18.40 A 2.05 2.05 0 0 0 8.20 20.45 L 15.80 20.45 A 2.05 2.05 0 0 0 17.85 18.40 L 17.85 5.60 A 2.05 2.05 0 0 0 15.80 3.55 Z',
      fill: 'url(#gicon-microchip-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.65 5.40 A 1.35 1.35 0 1 1 13.35 5.40 A 1.35 1.35 0 1 1 10.65 5.40 Z M 9.80 9.20 L 14.20 9.20 A 1.60 1.60 0 0 1 15.80 10.80 L 15.80 15.80 A 1.60 1.60 0 0 1 14.20 17.40 L 9.80 17.40 A 1.60 1.60 0 0 1 8.20 15.80 L 8.20 10.80 A 1.60 1.60 0 0 1 9.80 9.20 Z',
      fill: 'url(#gicon-microchip-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
