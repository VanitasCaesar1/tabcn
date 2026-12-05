import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'file',
  name: 'File',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-file-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-file-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.80 7.10 Q 3.80 4.20 6.70 4.20 L 12.40 4.20 Q 13.60 4.20 14.45 5.05 L 17.15 7.75 Q 18.00 8.60 18.00 9.80 L 18.00 18.70 Q 18.00 21.60 15.10 21.60 L 6.70 21.60 Q 3.80 21.60 3.80 18.70 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-file-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.80 7.10 Q 3.80 4.20 6.70 4.20 L 12.40 4.20 Q 13.60 4.20 14.45 5.05 L 17.15 7.75 Q 18.00 8.60 18.00 9.80 L 18.00 18.70 Q 18.00 21.60 15.10 21.60 L 6.70 21.60 Q 3.80 21.60 3.80 18.70 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 19.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 14.99,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-file-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.20 2.20 L 17.20 2.20 A 3.00 3.00 0 0 1 20.20 5.20 L 20.20 16.70 A 3.00 3.00 0 0 1 17.20 19.70 L 9.20 19.70 A 3.00 3.00 0 0 1 6.20 16.70 L 6.20 5.20 A 3.00 3.00 0 0 1 9.20 2.20 Z',
          fill: 'url(#gicon-file-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-file-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-file-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.20 2.20 L 17.20 2.20 A 3.00 3.00 0 0 1 20.20 5.20 L 20.20 16.70 A 3.00 3.00 0 0 1 17.20 19.70 L 9.20 19.70 A 3.00 3.00 0 0 1 6.20 16.70 L 6.20 5.20 A 3.00 3.00 0 0 1 9.20 2.20 Z',
              fill: 'url(#gicon-file-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.80 7.10 Q 3.80 4.20 6.70 4.20 L 12.40 4.20 Q 13.60 4.20 14.45 5.05 L 17.15 7.75 Q 18.00 8.60 18.00 9.80 L 18.00 18.70 Q 18.00 21.60 15.10 21.60 L 6.70 21.60 Q 3.80 21.60 3.80 18.70 Z',
      fill: 'url(#gicon-file-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.80 7.10 Q 3.80 4.20 6.70 4.20 L 12.40 4.20 Q 13.60 4.20 14.45 5.05 L 17.15 7.75 Q 18.00 8.60 18.00 9.80 L 18.00 18.70 Q 18.00 21.60 15.10 21.60 L 6.70 21.60 Q 3.80 21.60 3.80 18.70 Z M 4.55 18.47 Q 4.55 20.85 6.92 20.85 L 14.88 20.85 Q 17.25 20.85 17.25 18.47 L 17.25 9.59 Q 17.25 8.91 16.77 8.43 L 13.77 5.43 Q 13.29 4.95 12.61 4.95 L 6.92 4.95 Q 4.55 4.95 4.55 7.33 Z',
      fill: 'url(#gicon-file-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
