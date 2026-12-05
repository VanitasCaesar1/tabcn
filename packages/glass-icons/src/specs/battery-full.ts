import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'battery-full',
  name: 'Battery full',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-battery-full-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-battery-full-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.45 5.65 L 16.15 5.65 A 3.45 3.45 0 0 1 19.60 9.10 L 19.60 14.90 A 3.45 3.45 0 0 1 16.15 18.35 L 5.45 18.35 A 3.45 3.45 0 0 1 2.00 14.90 L 2.00 9.10 A 3.45 3.45 0 0 1 5.45 5.65 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-battery-full-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.45 5.65 L 16.15 5.65 A 3.45 3.45 0 0 1 19.60 9.10 L 19.60 14.90 A 3.45 3.45 0 0 1 16.15 18.35 L 5.45 18.35 A 3.45 3.45 0 0 1 2.00 14.90 L 2.00 9.10 A 3.45 3.45 0 0 1 5.45 5.65 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-battery-full-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 14.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-battery-full-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.65,
      x2: 0,
      y2: 18.35,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-battery-full-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.65,
      x2: 0,
      y2: 13.52,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-battery-full-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.7,
      x2: 0,
      y2: 15.3,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-battery-full-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 19.95 9.40 L 20.65 9.40 A 1.35 1.35 0 0 1 22.00 10.75 L 22.00 13.25 A 1.35 1.35 0 0 1 20.65 14.60 L 19.95 14.60 A 1.35 1.35 0 0 1 18.60 13.25 L 18.60 10.75 A 1.35 1.35 0 0 1 19.95 9.40 Z',
          fill: 'url(#gicon-battery-full-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-battery-full-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-battery-full-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 19.95 9.40 L 20.65 9.40 A 1.35 1.35 0 0 1 22.00 10.75 L 22.00 13.25 A 1.35 1.35 0 0 1 20.65 14.60 L 19.95 14.60 A 1.35 1.35 0 0 1 18.60 13.25 L 18.60 10.75 A 1.35 1.35 0 0 1 19.95 9.40 Z',
              fill: 'url(#gicon-battery-full-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.45 5.65 L 16.15 5.65 A 3.45 3.45 0 0 1 19.60 9.10 L 19.60 14.90 A 3.45 3.45 0 0 1 16.15 18.35 L 5.45 18.35 A 3.45 3.45 0 0 1 2.00 14.90 L 2.00 9.10 A 3.45 3.45 0 0 1 5.45 5.65 Z',
      fill: 'url(#gicon-battery-full-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.45 5.65 L 16.15 5.65 A 3.45 3.45 0 0 1 19.60 9.10 L 19.60 14.90 A 3.45 3.45 0 0 1 16.15 18.35 L 5.45 18.35 A 3.45 3.45 0 0 1 2.00 14.90 L 2.00 9.10 A 3.45 3.45 0 0 1 5.45 5.65 Z M 5.45 6.40 A 2.70 2.70 0 0 0 2.75 9.10 L 2.75 14.90 A 2.70 2.70 0 0 0 5.45 17.60 L 16.15 17.60 A 2.70 2.70 0 0 0 18.85 14.90 L 18.85 9.10 A 2.70 2.70 0 0 0 16.15 6.40 Z',
      fill: 'url(#gicon-battery-full-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 8.70 L 6.30 8.70 A 1.10 1.10 0 0 1 7.40 9.80 L 7.40 14.20 A 1.10 1.10 0 0 1 6.30 15.30 L 5.80 15.30 A 1.10 1.10 0 0 1 4.70 14.20 L 4.70 9.80 A 1.10 1.10 0 0 1 5.80 8.70 Z M 9.70 8.70 L 10.20 8.70 A 1.10 1.10 0 0 1 11.30 9.80 L 11.30 14.20 A 1.10 1.10 0 0 1 10.20 15.30 L 9.70 15.30 A 1.10 1.10 0 0 1 8.60 14.20 L 8.60 9.80 A 1.10 1.10 0 0 1 9.70 8.70 Z M 13.60 8.70 L 14.10 8.70 A 1.10 1.10 0 0 1 15.20 9.80 L 15.20 14.20 A 1.10 1.10 0 0 1 14.10 15.30 L 13.60 15.30 A 1.10 1.10 0 0 1 12.50 14.20 L 12.50 9.80 A 1.10 1.10 0 0 1 13.60 8.70 Z',
      fill: 'url(#gicon-battery-full-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
