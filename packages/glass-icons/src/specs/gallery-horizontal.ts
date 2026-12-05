import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'gallery-horizontal',
  name: 'Gallery horizontal',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-gallery-horizontal-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-gallery-horizontal-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.20 3.40 L 14.80 3.40 A 2.40 2.40 0 0 1 17.20 5.80 L 17.20 18.20 A 2.40 2.40 0 0 1 14.80 20.60 L 9.20 20.60 A 2.40 2.40 0 0 1 6.80 18.20 L 6.80 5.80 A 2.40 2.40 0 0 1 9.20 3.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-gallery-horizontal-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.20 3.40 L 14.80 3.40 A 2.40 2.40 0 0 1 17.20 5.80 L 17.20 18.20 A 2.40 2.40 0 0 1 14.80 20.60 L 9.20 20.60 A 2.40 2.40 0 0 1 6.80 18.20 L 6.80 5.80 A 2.40 2.40 0 0 1 9.20 3.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gallery-horizontal-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gallery-horizontal-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gallery-horizontal-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 14.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-gallery-horizontal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.80 5.20 L 5.20 5.20 A 1.60 1.60 0 0 1 6.80 6.80 L 6.80 17.20 A 1.60 1.60 0 0 1 5.20 18.80 L 3.80 18.80 A 1.60 1.60 0 0 1 2.20 17.20 L 2.20 6.80 A 1.60 1.60 0 0 1 3.80 5.20 Z M 18.80 5.20 L 20.20 5.20 A 1.60 1.60 0 0 1 21.80 6.80 L 21.80 17.20 A 1.60 1.60 0 0 1 20.20 18.80 L 18.80 18.80 A 1.60 1.60 0 0 1 17.20 17.20 L 17.20 6.80 A 1.60 1.60 0 0 1 18.80 5.20 Z M 9.80 4.00 L 15.40 4.00 A 2.40 2.40 0 0 1 17.80 6.40 L 17.80 18.80 A 2.40 2.40 0 0 1 15.40 21.20 L 9.80 21.20 A 2.40 2.40 0 0 1 7.40 18.80 L 7.40 6.40 A 2.40 2.40 0 0 1 9.80 4.00 Z',
          fill: 'url(#gicon-gallery-horizontal-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-gallery-horizontal-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-gallery-horizontal-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.80 5.20 L 5.20 5.20 A 1.60 1.60 0 0 1 6.80 6.80 L 6.80 17.20 A 1.60 1.60 0 0 1 5.20 18.80 L 3.80 18.80 A 1.60 1.60 0 0 1 2.20 17.20 L 2.20 6.80 A 1.60 1.60 0 0 1 3.80 5.20 Z M 18.80 5.20 L 20.20 5.20 A 1.60 1.60 0 0 1 21.80 6.80 L 21.80 17.20 A 1.60 1.60 0 0 1 20.20 18.80 L 18.80 18.80 A 1.60 1.60 0 0 1 17.20 17.20 L 17.20 6.80 A 1.60 1.60 0 0 1 18.80 5.20 Z M 9.80 4.00 L 15.40 4.00 A 2.40 2.40 0 0 1 17.80 6.40 L 17.80 18.80 A 2.40 2.40 0 0 1 15.40 21.20 L 9.80 21.20 A 2.40 2.40 0 0 1 7.40 18.80 L 7.40 6.40 A 2.40 2.40 0 0 1 9.80 4.00 Z',
              fill: 'url(#gicon-gallery-horizontal-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.20 3.40 L 14.80 3.40 A 2.40 2.40 0 0 1 17.20 5.80 L 17.20 18.20 A 2.40 2.40 0 0 1 14.80 20.60 L 9.20 20.60 A 2.40 2.40 0 0 1 6.80 18.20 L 6.80 5.80 A 2.40 2.40 0 0 1 9.20 3.40 Z',
      fill: 'url(#gicon-gallery-horizontal-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.20 3.40 L 14.80 3.40 A 2.40 2.40 0 0 1 17.20 5.80 L 17.20 18.20 A 2.40 2.40 0 0 1 14.80 20.60 L 9.20 20.60 A 2.40 2.40 0 0 1 6.80 18.20 L 6.80 5.80 A 2.40 2.40 0 0 1 9.20 3.40 Z M 9.20 4.15 A 1.65 1.65 0 0 0 7.55 5.80 L 7.55 18.20 A 1.65 1.65 0 0 0 9.20 19.85 L 14.80 19.85 A 1.65 1.65 0 0 0 16.45 18.20 L 16.45 5.80 A 1.65 1.65 0 0 0 14.80 4.15 Z',
      fill: 'url(#gicon-gallery-horizontal-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
