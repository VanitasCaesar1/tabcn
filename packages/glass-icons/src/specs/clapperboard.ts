import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'clapperboard',
  name: 'Clapperboard',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-clapperboard-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-clapperboard-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.80 9.20 L 18.20 9.20 A 3.20 3.20 0 0 1 21.40 12.40 L 21.40 18.20 A 3.20 3.20 0 0 1 18.20 21.40 L 5.80 21.40 A 3.20 3.20 0 0 1 2.60 18.20 L 2.60 12.40 A 3.20 3.20 0 0 1 5.80 9.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-clapperboard-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 9.20 L 18.20 9.20 A 3.20 3.20 0 0 1 21.40 12.40 L 21.40 18.20 A 3.20 3.20 0 0 1 18.20 21.40 L 5.80 21.40 A 3.20 3.20 0 0 1 2.60 18.20 L 2.60 12.40 A 3.20 3.20 0 0 1 5.80 9.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clapperboard-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clapperboard-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clapperboard-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.2,
      x2: 0,
      y2: 16.76,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-clapperboard-glass-f0',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.1,
      x2: 0,
      y2: 8.4,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-clapperboard-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.85 6.78 Q 2.60 5.20 4.18 4.93 L 18.82 2.47 Q 20.40 2.20 20.71 3.77 L 21.20 6.22 Q 21.40 7.20 20.41 7.36 L 4.39 10.04 Q 3.40 10.20 3.24 9.21 Z M 6.40 9.80 L 18.80 9.80 A 3.20 3.20 0 0 1 22.00 13.00 L 22.00 18.80 A 3.20 3.20 0 0 1 18.80 22.00 L 6.40 22.00 A 3.20 3.20 0 0 1 3.20 18.80 L 3.20 13.00 A 3.20 3.20 0 0 1 6.40 9.80 Z',
          fill: 'url(#gicon-clapperboard-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-clapperboard-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-clapperboard-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.85 6.78 Q 2.60 5.20 4.18 4.93 L 18.82 2.47 Q 20.40 2.20 20.71 3.77 L 21.20 6.22 Q 21.40 7.20 20.41 7.36 L 4.39 10.04 Q 3.40 10.20 3.24 9.21 Z M 6.40 9.80 L 18.80 9.80 A 3.20 3.20 0 0 1 22.00 13.00 L 22.00 18.80 A 3.20 3.20 0 0 1 18.80 22.00 L 6.40 22.00 A 3.20 3.20 0 0 1 3.20 18.80 L 3.20 13.00 A 3.20 3.20 0 0 1 6.40 9.80 Z',
              fill: 'url(#gicon-clapperboard-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.80 9.20 L 18.20 9.20 A 3.20 3.20 0 0 1 21.40 12.40 L 21.40 18.20 A 3.20 3.20 0 0 1 18.20 21.40 L 5.80 21.40 A 3.20 3.20 0 0 1 2.60 18.20 L 2.60 12.40 A 3.20 3.20 0 0 1 5.80 9.20 Z',
      fill: 'url(#gicon-clapperboard-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 9.20 L 18.20 9.20 A 3.20 3.20 0 0 1 21.40 12.40 L 21.40 18.20 A 3.20 3.20 0 0 1 18.20 21.40 L 5.80 21.40 A 3.20 3.20 0 0 1 2.60 18.20 L 2.60 12.40 A 3.20 3.20 0 0 1 5.80 9.20 Z M 5.80 9.95 A 2.45 2.45 0 0 0 3.35 12.40 L 3.35 18.20 A 2.45 2.45 0 0 0 5.80 20.65 L 18.20 20.65 A 2.45 2.45 0 0 0 20.65 18.20 L 20.65 12.40 A 2.45 2.45 0 0 0 18.20 9.95 Z',
      fill: 'url(#gicon-clapperboard-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.06 5.62 L 7.86 8.82 A 0.85 0.85 0 0 0 9.34 7.98 L 7.54 4.78 A 0.85 0.85 0 0 0 6.06 5.62 Z M 12.46 4.52 L 14.26 7.72 A 0.85 0.85 0 0 0 15.74 6.88 L 13.94 3.68 A 0.85 0.85 0 0 0 12.46 4.52 Z',
      fill: 'url(#gicon-clapperboard-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
