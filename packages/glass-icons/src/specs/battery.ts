import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'battery',
  name: 'Battery',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'custom-battery-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'custom-battery-glass-out',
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
      id: 'custom-battery-glass-in',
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
      id: 'custom-battery-glass-b0',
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
      id: 'custom-battery-glass-g0',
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
      id: 'custom-battery-glass-r0',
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
      id: 'custom-battery-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.9,
      x2: 0,
      y2: 16.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#custom-battery-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 19.95 9.40 L 20.65 9.40 A 1.35 1.35 0 0 1 22.00 10.75 L 22.00 13.25 A 1.35 1.35 0 0 1 20.65 14.60 L 19.95 14.60 A 1.35 1.35 0 0 1 18.60 13.25 L 18.60 10.75 A 1.35 1.35 0 0 1 19.95 9.40 Z',
          fill: 'url(#custom-battery-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#custom-battery-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#custom-battery-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 19.95 9.40 L 20.65 9.40 A 1.35 1.35 0 0 1 22.00 10.75 L 22.00 13.25 A 1.35 1.35 0 0 1 20.65 14.60 L 19.95 14.60 A 1.35 1.35 0 0 1 18.60 13.25 L 18.60 10.75 A 1.35 1.35 0 0 1 19.95 9.40 Z',
              fill: 'url(#custom-battery-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.45 5.65 L 16.15 5.65 A 3.45 3.45 0 0 1 19.60 9.10 L 19.60 14.90 A 3.45 3.45 0 0 1 16.15 18.35 L 5.45 18.35 A 3.45 3.45 0 0 1 2.00 14.90 L 2.00 9.10 A 3.45 3.45 0 0 1 5.45 5.65 Z',
      fill: 'url(#custom-battery-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.45 5.65 L 16.15 5.65 A 3.45 3.45 0 0 1 19.60 9.10 L 19.60 14.90 A 3.45 3.45 0 0 1 16.15 18.35 L 5.45 18.35 A 3.45 3.45 0 0 1 2.00 14.90 L 2.00 9.10 A 3.45 3.45 0 0 1 5.45 5.65 Z M 5.45 6.40 A 2.70 2.70 0 0 0 2.75 9.10 L 2.75 14.90 A 2.70 2.70 0 0 0 5.45 17.60 L 16.15 17.60 A 2.70 2.70 0 0 0 18.85 14.90 L 18.85 9.10 A 2.70 2.70 0 0 0 16.15 6.40 Z',
      fill: 'url(#custom-battery-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.25 8.15 A 0.55 0.55 0 0 1 12.20 8.55 L 11.90 11.15 L 13.75 11.15 A 0.65 0.65 0 0 1 14.24 12.22 L 10.95 16.00 A 0.55 0.55 0 0 1 10.00 15.60 L 10.30 13.00 L 8.45 13.00 A 0.65 0.65 0 0 1 7.96 11.93 Z',
      fill: 'url(#custom-battery-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
