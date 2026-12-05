import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'check',
  name: 'Check',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-check-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-check-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.42 10.68 L 9.56 13.82 L 15.99 6.79 A 1.55 1.55 0 0 1 18.28 8.88 L 10.60 17.28 Q 9.66 18.30 8.68 17.32 L 4.23 12.87 A 1.55 1.55 0 0 1 6.42 10.68 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-check-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.42 10.68 L 9.56 13.82 L 15.99 6.79 A 1.55 1.55 0 0 1 18.28 8.88 L 10.60 17.28 Q 9.66 18.30 8.68 17.32 L 4.23 12.87 A 1.55 1.55 0 0 1 6.42 10.68 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-check-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-check-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.5,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-check-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.5,
      x2: 0,
      y2: 13.25,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-check-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.25 12.15 L 11.47 15.37 L 17.97 8.26 A 1.45 1.45 0 0 1 20.11 10.22 L 12.44 18.60 Q 11.56 19.56 10.64 18.64 L 6.20 14.20 A 1.45 1.45 0 0 1 8.25 12.15 Z',
          fill: 'url(#gicon-check-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-check-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-check-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.25 12.15 L 11.47 15.37 L 17.97 8.26 A 1.45 1.45 0 0 1 20.11 10.22 L 12.44 18.60 Q 11.56 19.56 10.64 18.64 L 6.20 14.20 A 1.45 1.45 0 0 1 8.25 12.15 Z',
              fill: 'url(#gicon-check-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.42 10.68 L 9.56 13.82 L 15.99 6.79 A 1.55 1.55 0 0 1 18.28 8.88 L 10.60 17.28 Q 9.66 18.30 8.68 17.32 L 4.23 12.87 A 1.55 1.55 0 0 1 6.42 10.68 Z',
      fill: 'url(#gicon-check-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.42 10.68 L 9.56 13.82 L 15.99 6.79 A 1.55 1.55 0 0 1 18.28 8.88 L 10.60 17.28 Q 9.66 18.30 8.68 17.32 L 4.23 12.87 A 1.55 1.55 0 0 1 6.42 10.68 Z M 5.89 11.21 A 0.80 0.80 0 0 0 4.76 12.34 L 9.13 16.71 Q 9.64 17.22 10.12 16.69 L 17.73 8.38 A 0.80 0.80 0 0 0 16.55 7.30 L 9.59 14.91 Z',
      fill: 'url(#gicon-check-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
