import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'parking-circle',
  name: 'Parking circle',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-parking-circle-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-parking-circle-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-parking-circle-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-parking-circle-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.35,
      x2: 0,
      y2: 21.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-parking-circle-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 20.1,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-parking-circle-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 13.94,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-parking-circle-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.45,
      x2: 0,
      y2: 16.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-parking-circle-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
          fill: 'url(#gicon-parking-circle-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-parking-circle-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-parking-circle-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
              fill: 'url(#gicon-parking-circle-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z',
      fill: 'url(#gicon-parking-circle-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.90 12.00 A 8.10 8.10 0 1 1 20.10 12.00 A 8.10 8.10 0 1 1 3.90 12.00 Z M 4.65 12.00 A 7.35 7.35 0 1 0 19.35 12.00 A 7.35 7.35 0 1 0 4.65 12.00 Z',
      fill: 'url(#gicon-parking-circle-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.60 7.45 L 9.60 7.45 A 1.00 1.00 0 0 1 10.60 8.45 L 10.60 15.65 A 1.00 1.00 0 0 1 9.60 16.65 L 9.60 16.65 A 1.00 1.00 0 0 1 8.60 15.65 L 8.60 8.45 A 1.00 1.00 0 0 1 9.60 7.45 Z M 11.40 7.45 A 2.95 2.95 0 0 1 11.40 13.35 A 0.95 0.95 0 0 1 11.40 11.45 A 1.05 1.05 0 0 0 11.40 9.35 A 0.95 0.95 0 0 1 11.40 7.45 Z M 9.65 7.45 L 10.95 7.45 A 0.85 0.85 0 0 1 11.80 8.30 L 11.80 8.50 A 0.85 0.85 0 0 1 10.95 9.35 L 9.65 9.35 A 0.85 0.85 0 0 1 8.80 8.50 L 8.80 8.30 A 0.85 0.85 0 0 1 9.65 7.45 Z M 9.65 11.45 L 10.95 11.45 A 0.85 0.85 0 0 1 11.80 12.30 L 11.80 12.50 A 0.85 0.85 0 0 1 10.95 13.35 L 9.65 13.35 A 0.85 0.85 0 0 1 8.80 12.50 L 8.80 12.30 A 0.85 0.85 0 0 1 9.65 11.45 Z',
      fill: 'url(#gicon-parking-circle-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
