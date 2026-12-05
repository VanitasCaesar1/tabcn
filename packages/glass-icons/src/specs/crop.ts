import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'crop',
  name: 'Crop',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-crop-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-crop-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.00 4.30 Q 6.00 2.80 7.50 2.80 L 7.90 2.80 Q 9.40 2.80 9.40 4.30 L 9.40 13.60 Q 9.40 14.60 10.40 14.60 L 19.70 14.60 Q 21.20 14.60 21.20 16.10 L 21.20 16.50 Q 21.20 18.00 19.70 18.00 L 8.40 18.00 Q 6.00 18.00 6.00 15.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-crop-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.00 4.30 Q 6.00 2.80 7.50 2.80 L 7.90 2.80 Q 9.40 2.80 9.40 4.30 L 9.40 13.60 Q 9.40 14.60 10.40 14.60 L 19.70 14.60 Q 21.20 14.60 21.20 16.10 L 21.20 16.50 Q 21.20 18.00 19.70 18.00 L 8.40 18.00 Q 6.00 18.00 6.00 15.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-crop-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-crop-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-crop-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 12.22,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-crop-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.80 7.50 Q 2.80 6.00 4.30 6.00 L 15.60 6.00 Q 18.00 6.00 18.00 8.40 L 18.00 19.70 Q 18.00 21.20 16.50 21.20 L 16.10 21.20 Q 14.60 21.20 14.60 19.70 L 14.60 10.40 Q 14.60 9.40 13.60 9.40 L 4.30 9.40 Q 2.80 9.40 2.80 7.90 Z',
          fill: 'url(#gicon-crop-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-crop-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-crop-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.80 7.50 Q 2.80 6.00 4.30 6.00 L 15.60 6.00 Q 18.00 6.00 18.00 8.40 L 18.00 19.70 Q 18.00 21.20 16.50 21.20 L 16.10 21.20 Q 14.60 21.20 14.60 19.70 L 14.60 10.40 Q 14.60 9.40 13.60 9.40 L 4.30 9.40 Q 2.80 9.40 2.80 7.90 Z',
              fill: 'url(#gicon-crop-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.00 4.30 Q 6.00 2.80 7.50 2.80 L 7.90 2.80 Q 9.40 2.80 9.40 4.30 L 9.40 13.60 Q 9.40 14.60 10.40 14.60 L 19.70 14.60 Q 21.20 14.60 21.20 16.10 L 21.20 16.50 Q 21.20 18.00 19.70 18.00 L 8.40 18.00 Q 6.00 18.00 6.00 15.60 Z',
      fill: 'url(#gicon-crop-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.00 4.30 Q 6.00 2.80 7.50 2.80 L 7.90 2.80 Q 9.40 2.80 9.40 4.30 L 9.40 13.60 Q 9.40 14.60 10.40 14.60 L 19.70 14.60 Q 21.20 14.60 21.20 16.10 L 21.20 16.50 Q 21.20 18.00 19.70 18.00 L 8.40 18.00 Q 6.00 18.00 6.00 15.60 Z M 6.75 15.38 Q 6.75 17.25 8.63 17.25 L 19.47 17.25 Q 20.45 17.25 20.45 16.39 L 20.45 16.20 Q 20.45 15.35 19.47 15.35 L 9.12 15.35 Q 8.65 15.35 8.65 14.88 L 8.65 4.53 Q 8.65 3.55 7.79 3.55 L 7.61 3.55 Q 6.75 3.55 6.75 4.53 Z',
      fill: 'url(#gicon-crop-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
