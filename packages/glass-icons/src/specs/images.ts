import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'images',
  name: 'Images',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-images-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-images-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 7.00 L 14.80 7.00 A 3.00 3.00 0 0 1 17.80 10.00 L 17.80 18.40 A 3.00 3.00 0 0 1 14.80 21.40 L 5.40 21.40 A 3.00 3.00 0 0 1 2.40 18.40 L 2.40 10.00 A 3.00 3.00 0 0 1 5.40 7.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-images-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 7.00 L 14.80 7.00 A 3.00 3.00 0 0 1 17.80 10.00 L 17.80 18.40 A 3.00 3.00 0 0 1 14.80 21.40 L 5.40 21.40 A 3.00 3.00 0 0 1 2.40 18.40 L 2.40 10.00 A 3.00 3.00 0 0 1 5.40 7.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-images-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-images-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-images-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7,
      x2: 0,
      y2: 15.93,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-images-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-images-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.20 2.40 L 18.60 2.40 A 3.00 3.00 0 0 1 21.60 5.40 L 21.60 14.00 A 3.00 3.00 0 0 1 18.60 17.00 L 9.20 17.00 A 3.00 3.00 0 0 1 6.20 14.00 L 6.20 5.40 A 3.00 3.00 0 0 1 9.20 2.40 Z M 6.00 7.60 L 15.40 7.60 A 3.00 3.00 0 0 1 18.40 10.60 L 18.40 19.00 A 3.00 3.00 0 0 1 15.40 22.00 L 6.00 22.00 A 3.00 3.00 0 0 1 3.00 19.00 L 3.00 10.60 A 3.00 3.00 0 0 1 6.00 7.60 Z',
          fill: 'url(#gicon-images-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-images-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-images-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.20 2.40 L 18.60 2.40 A 3.00 3.00 0 0 1 21.60 5.40 L 21.60 14.00 A 3.00 3.00 0 0 1 18.60 17.00 L 9.20 17.00 A 3.00 3.00 0 0 1 6.20 14.00 L 6.20 5.40 A 3.00 3.00 0 0 1 9.20 2.40 Z M 6.00 7.60 L 15.40 7.60 A 3.00 3.00 0 0 1 18.40 10.60 L 18.40 19.00 A 3.00 3.00 0 0 1 15.40 22.00 L 6.00 22.00 A 3.00 3.00 0 0 1 3.00 19.00 L 3.00 10.60 A 3.00 3.00 0 0 1 6.00 7.60 Z',
              fill: 'url(#gicon-images-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.40 7.00 L 14.80 7.00 A 3.00 3.00 0 0 1 17.80 10.00 L 17.80 18.40 A 3.00 3.00 0 0 1 14.80 21.40 L 5.40 21.40 A 3.00 3.00 0 0 1 2.40 18.40 L 2.40 10.00 A 3.00 3.00 0 0 1 5.40 7.00 Z',
      fill: 'url(#gicon-images-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 7.00 L 14.80 7.00 A 3.00 3.00 0 0 1 17.80 10.00 L 17.80 18.40 A 3.00 3.00 0 0 1 14.80 21.40 L 5.40 21.40 A 3.00 3.00 0 0 1 2.40 18.40 L 2.40 10.00 A 3.00 3.00 0 0 1 5.40 7.00 Z M 5.40 7.75 A 2.25 2.25 0 0 0 3.15 10.00 L 3.15 18.40 A 2.25 2.25 0 0 0 5.40 20.65 L 14.80 20.65 A 2.25 2.25 0 0 0 17.05 18.40 L 17.05 10.00 A 2.25 2.25 0 0 0 14.80 7.75 Z',
      fill: 'url(#gicon-images-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 10.80 A 1.40 1.40 0 1 1 8.20 10.80 A 1.40 1.40 0 1 1 5.40 10.80 Z M 5.00 19.60 Q 4.20 19.60 4.70 18.98 L 8.50 14.22 Q 9.00 13.60 9.57 14.17 L 11.63 16.23 Q 12.20 16.80 12.77 16.23 L 13.63 15.37 Q 14.20 14.80 14.48 15.55 L 15.72 18.85 Q 16.00 19.60 15.20 19.60 Z',
      fill: 'url(#gicon-images-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
