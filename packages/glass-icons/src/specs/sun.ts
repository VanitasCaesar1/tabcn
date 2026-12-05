import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'sun',
  name: 'Sun',
  category: 'Weather',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-sun-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-sun-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.90 12.00 A 6.10 6.10 0 1 1 18.10 12.00 A 6.10 6.10 0 1 1 5.90 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-sun-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.90 12.00 A 6.10 6.10 0 1 1 18.10 12.00 A 6.10 6.10 0 1 1 5.90 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sun-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.65,
      x2: 0,
      y2: 22.35,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sun-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.9,
      x2: 0,
      y2: 18.1,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sun-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.9,
      x2: 0,
      y2: 13.46,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-sun-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 18.40 13.15 L 21.20 13.15 A 1.15 1.15 0 0 0 21.20 10.85 L 18.40 10.85 A 1.15 1.15 0 0 0 18.40 13.15 Z M 15.71 17.34 L 17.69 19.32 A 1.15 1.15 0 0 0 19.32 17.69 L 17.34 15.71 A 1.15 1.15 0 0 0 15.71 17.34 Z M 10.85 18.40 L 10.85 21.20 A 1.15 1.15 0 0 0 13.15 21.20 L 13.15 18.40 A 1.15 1.15 0 0 0 10.85 18.40 Z M 6.66 15.71 L 4.68 17.69 A 1.15 1.15 0 0 0 6.31 19.32 L 8.29 17.34 A 1.15 1.15 0 0 0 6.66 15.71 Z M 5.60 10.85 L 2.80 10.85 A 1.15 1.15 0 0 0 2.80 13.15 L 5.60 13.15 A 1.15 1.15 0 0 0 5.60 10.85 Z M 8.29 6.66 L 6.31 4.68 A 1.15 1.15 0 0 0 4.68 6.31 L 6.66 8.29 A 1.15 1.15 0 0 0 8.29 6.66 Z M 13.15 5.60 L 13.15 2.80 A 1.15 1.15 0 0 0 10.85 2.80 L 10.85 5.60 A 1.15 1.15 0 0 0 13.15 5.60 Z M 17.34 8.29 L 19.32 6.31 A 1.15 1.15 0 0 0 17.69 4.68 L 15.71 6.66 A 1.15 1.15 0 0 0 17.34 8.29 Z',
          fill: 'url(#gicon-sun-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-sun-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-sun-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 18.40 13.15 L 21.20 13.15 A 1.15 1.15 0 0 0 21.20 10.85 L 18.40 10.85 A 1.15 1.15 0 0 0 18.40 13.15 Z M 15.71 17.34 L 17.69 19.32 A 1.15 1.15 0 0 0 19.32 17.69 L 17.34 15.71 A 1.15 1.15 0 0 0 15.71 17.34 Z M 10.85 18.40 L 10.85 21.20 A 1.15 1.15 0 0 0 13.15 21.20 L 13.15 18.40 A 1.15 1.15 0 0 0 10.85 18.40 Z M 6.66 15.71 L 4.68 17.69 A 1.15 1.15 0 0 0 6.31 19.32 L 8.29 17.34 A 1.15 1.15 0 0 0 6.66 15.71 Z M 5.60 10.85 L 2.80 10.85 A 1.15 1.15 0 0 0 2.80 13.15 L 5.60 13.15 A 1.15 1.15 0 0 0 5.60 10.85 Z M 8.29 6.66 L 6.31 4.68 A 1.15 1.15 0 0 0 4.68 6.31 L 6.66 8.29 A 1.15 1.15 0 0 0 8.29 6.66 Z M 13.15 5.60 L 13.15 2.80 A 1.15 1.15 0 0 0 10.85 2.80 L 10.85 5.60 A 1.15 1.15 0 0 0 13.15 5.60 Z M 17.34 8.29 L 19.32 6.31 A 1.15 1.15 0 0 0 17.69 4.68 L 15.71 6.66 A 1.15 1.15 0 0 0 17.34 8.29 Z',
              fill: 'url(#gicon-sun-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.90 12.00 A 6.10 6.10 0 1 1 18.10 12.00 A 6.10 6.10 0 1 1 5.90 12.00 Z',
      fill: 'url(#gicon-sun-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.90 12.00 A 6.10 6.10 0 1 1 18.10 12.00 A 6.10 6.10 0 1 1 5.90 12.00 Z M 6.65 12.00 A 5.35 5.35 0 1 0 17.35 12.00 A 5.35 5.35 0 1 0 6.65 12.00 Z',
      fill: 'url(#gicon-sun-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
