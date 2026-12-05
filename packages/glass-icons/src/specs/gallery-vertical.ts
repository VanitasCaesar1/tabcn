import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'gallery-vertical',
  name: 'Gallery vertical',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-gallery-vertical-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-gallery-vertical-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.80 6.80 L 18.20 6.80 A 2.40 2.40 0 0 1 20.60 9.20 L 20.60 14.80 A 2.40 2.40 0 0 1 18.20 17.20 L 5.80 17.20 A 2.40 2.40 0 0 1 3.40 14.80 L 3.40 9.20 A 2.40 2.40 0 0 1 5.80 6.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-gallery-vertical-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 6.80 L 18.20 6.80 A 2.40 2.40 0 0 1 20.60 9.20 L 20.60 14.80 A 2.40 2.40 0 0 1 18.20 17.20 L 5.80 17.20 A 2.40 2.40 0 0 1 3.40 14.80 L 3.40 9.20 A 2.40 2.40 0 0 1 5.80 6.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gallery-vertical-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gallery-vertical-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gallery-vertical-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 13.25,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-gallery-vertical-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.80 2.20 L 17.20 2.20 A 1.60 1.60 0 0 1 18.80 3.80 L 18.80 5.20 A 1.60 1.60 0 0 1 17.20 6.80 L 6.80 6.80 A 1.60 1.60 0 0 1 5.20 5.20 L 5.20 3.80 A 1.60 1.60 0 0 1 6.80 2.20 Z M 6.80 17.20 L 17.20 17.20 A 1.60 1.60 0 0 1 18.80 18.80 L 18.80 20.20 A 1.60 1.60 0 0 1 17.20 21.80 L 6.80 21.80 A 1.60 1.60 0 0 1 5.20 20.20 L 5.20 18.80 A 1.60 1.60 0 0 1 6.80 17.20 Z M 6.40 7.40 L 18.80 7.40 A 2.40 2.40 0 0 1 21.20 9.80 L 21.20 15.40 A 2.40 2.40 0 0 1 18.80 17.80 L 6.40 17.80 A 2.40 2.40 0 0 1 4.00 15.40 L 4.00 9.80 A 2.40 2.40 0 0 1 6.40 7.40 Z',
          fill: 'url(#gicon-gallery-vertical-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-gallery-vertical-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-gallery-vertical-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.80 2.20 L 17.20 2.20 A 1.60 1.60 0 0 1 18.80 3.80 L 18.80 5.20 A 1.60 1.60 0 0 1 17.20 6.80 L 6.80 6.80 A 1.60 1.60 0 0 1 5.20 5.20 L 5.20 3.80 A 1.60 1.60 0 0 1 6.80 2.20 Z M 6.80 17.20 L 17.20 17.20 A 1.60 1.60 0 0 1 18.80 18.80 L 18.80 20.20 A 1.60 1.60 0 0 1 17.20 21.80 L 6.80 21.80 A 1.60 1.60 0 0 1 5.20 20.20 L 5.20 18.80 A 1.60 1.60 0 0 1 6.80 17.20 Z M 6.40 7.40 L 18.80 7.40 A 2.40 2.40 0 0 1 21.20 9.80 L 21.20 15.40 A 2.40 2.40 0 0 1 18.80 17.80 L 6.40 17.80 A 2.40 2.40 0 0 1 4.00 15.40 L 4.00 9.80 A 2.40 2.40 0 0 1 6.40 7.40 Z',
              fill: 'url(#gicon-gallery-vertical-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.80 6.80 L 18.20 6.80 A 2.40 2.40 0 0 1 20.60 9.20 L 20.60 14.80 A 2.40 2.40 0 0 1 18.20 17.20 L 5.80 17.20 A 2.40 2.40 0 0 1 3.40 14.80 L 3.40 9.20 A 2.40 2.40 0 0 1 5.80 6.80 Z',
      fill: 'url(#gicon-gallery-vertical-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 6.80 L 18.20 6.80 A 2.40 2.40 0 0 1 20.60 9.20 L 20.60 14.80 A 2.40 2.40 0 0 1 18.20 17.20 L 5.80 17.20 A 2.40 2.40 0 0 1 3.40 14.80 L 3.40 9.20 A 2.40 2.40 0 0 1 5.80 6.80 Z M 5.80 7.55 A 1.65 1.65 0 0 0 4.15 9.20 L 4.15 14.80 A 1.65 1.65 0 0 0 5.80 16.45 L 18.20 16.45 A 1.65 1.65 0 0 0 19.85 14.80 L 19.85 9.20 A 1.65 1.65 0 0 0 18.20 7.55 Z',
      fill: 'url(#gicon-gallery-vertical-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
