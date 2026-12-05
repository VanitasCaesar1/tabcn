import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'package-2',
  name: 'Package 2',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-package-2-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-package-2-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.00 9.80 L 18.00 9.80 A 2.40 2.40 0 0 1 20.40 12.20 L 20.40 17.40 A 2.40 2.40 0 0 1 18.00 19.80 L 6.00 19.80 A 2.40 2.40 0 0 1 3.60 17.40 L 3.60 12.20 A 2.40 2.40 0 0 1 6.00 9.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-package-2-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.00 9.80 L 18.00 9.80 A 2.40 2.40 0 0 1 20.40 12.20 L 20.40 17.40 A 2.40 2.40 0 0 1 18.00 19.80 L 6.00 19.80 A 2.40 2.40 0 0 1 3.60 17.40 L 3.60 12.20 A 2.40 2.40 0 0 1 6.00 9.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-package-2-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-package-2-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-package-2-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 16,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-package-2-glass-f0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 14.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-package-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.61 6.45 Q 4.40 4.40 6.60 4.40 L 17.40 4.40 Q 19.60 4.40 20.39 6.45 L 20.81 7.55 Q 21.60 9.60 21.60 11.80 L 21.60 18.40 Q 21.60 20.60 19.40 20.60 L 4.60 20.60 Q 2.40 20.60 2.40 18.40 L 2.40 11.80 Q 2.40 9.60 3.19 7.55 Z',
          fill: 'url(#gicon-package-2-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-package-2-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-package-2-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.61 6.45 Q 4.40 4.40 6.60 4.40 L 17.40 4.40 Q 19.60 4.40 20.39 6.45 L 20.81 7.55 Q 21.60 9.60 21.60 11.80 L 21.60 18.40 Q 21.60 20.60 19.40 20.60 L 4.60 20.60 Q 2.40 20.60 2.40 18.40 L 2.40 11.80 Q 2.40 9.60 3.19 7.55 Z',
              fill: 'url(#gicon-package-2-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.00 9.80 L 18.00 9.80 A 2.40 2.40 0 0 1 20.40 12.20 L 20.40 17.40 A 2.40 2.40 0 0 1 18.00 19.80 L 6.00 19.80 A 2.40 2.40 0 0 1 3.60 17.40 L 3.60 12.20 A 2.40 2.40 0 0 1 6.00 9.80 Z',
      fill: 'url(#gicon-package-2-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.00 9.80 L 18.00 9.80 A 2.40 2.40 0 0 1 20.40 12.20 L 20.40 17.40 A 2.40 2.40 0 0 1 18.00 19.80 L 6.00 19.80 A 2.40 2.40 0 0 1 3.60 17.40 L 3.60 12.20 A 2.40 2.40 0 0 1 6.00 9.80 Z M 6.00 10.55 A 1.65 1.65 0 0 0 4.35 12.20 L 4.35 17.40 A 1.65 1.65 0 0 0 6.00 19.05 L 18.00 19.05 A 1.65 1.65 0 0 0 19.65 17.40 L 19.65 12.20 A 1.65 1.65 0 0 0 18.00 10.55 Z',
      fill: 'url(#gicon-package-2-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.30 4.40 L 12.70 4.40 A 1.10 1.10 0 0 1 13.80 5.50 L 13.80 13.10 A 1.10 1.10 0 0 1 12.70 14.20 L 11.30 14.20 A 1.10 1.10 0 0 1 10.20 13.10 L 10.20 5.50 A 1.10 1.10 0 0 1 11.30 4.40 Z',
      fill: 'url(#gicon-package-2-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
