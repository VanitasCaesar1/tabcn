import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'file-image',
  name: 'File image',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-file-image-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-file-image-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-file-image-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-image-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-image-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-image-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 14.44,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-image-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.85,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-file-image-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.80 2.20 L 16.40 2.20 A 3.00 3.00 0 0 1 19.40 5.20 L 19.40 16.80 A 3.00 3.00 0 0 1 16.40 19.80 L 8.80 19.80 A 3.00 3.00 0 0 1 5.80 16.80 L 5.80 5.20 A 3.00 3.00 0 0 1 8.80 2.20 Z',
          fill: 'url(#gicon-file-image-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-file-image-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-file-image-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.80 2.20 L 16.40 2.20 A 3.00 3.00 0 0 1 19.40 5.20 L 19.40 16.80 A 3.00 3.00 0 0 1 16.40 19.80 L 8.80 19.80 A 3.00 3.00 0 0 1 5.80 16.80 L 5.80 5.20 A 3.00 3.00 0 0 1 8.80 2.20 Z',
              fill: 'url(#gicon-file-image-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z',
      fill: 'url(#gicon-file-image-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z M 6.60 4.15 A 2.25 2.25 0 0 0 4.35 6.40 L 4.35 18.20 A 2.25 2.25 0 0 0 6.60 20.45 L 14.80 20.45 A 2.25 2.25 0 0 0 17.05 18.20 L 17.05 6.40 A 2.25 2.25 0 0 0 14.80 4.15 Z',
      fill: 'url(#gicon-file-image-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.00 16.80 Q 6.20 16.80 6.66 16.14 L 8.48 13.54 Q 9.00 12.80 9.62 13.45 L 11.08 14.97 Q 11.50 15.40 11.92 14.98 L 12.83 14.07 Q 13.40 13.50 13.81 14.18 L 14.99 16.12 Q 15.40 16.80 14.60 16.80 Z M 6.65 9.20 A 1.35 1.35 0 1 1 9.35 9.20 A 1.35 1.35 0 1 1 6.65 9.20 Z',
      fill: 'url(#gicon-file-image-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
