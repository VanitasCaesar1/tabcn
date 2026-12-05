import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'file-check',
  name: 'File check',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-file-check-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-file-check-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.10 3.60 L 15.30 3.60 A 3.10 3.10 0 0 1 18.40 6.70 L 18.40 18.50 A 3.10 3.10 0 0 1 15.30 21.60 L 7.10 21.60 A 3.10 3.10 0 0 1 4.00 18.50 L 4.00 6.70 A 3.10 3.10 0 0 1 7.10 3.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-file-check-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.10 3.60 L 15.30 3.60 A 3.10 3.10 0 0 1 18.40 6.70 L 18.40 18.50 A 3.10 3.10 0 0 1 15.30 21.60 L 7.10 21.60 A 3.10 3.10 0 0 1 4.00 18.50 L 4.00 6.70 A 3.10 3.10 0 0 1 7.10 3.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-check-glass-b0',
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
      id: 'gicon-file-check-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-check-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 14.76,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-check-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 16.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-file-check-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.20 2.20 L 16.80 2.20 A 3.00 3.00 0 0 1 19.80 5.20 L 19.80 16.80 A 3.00 3.00 0 0 1 16.80 19.80 L 9.20 19.80 A 3.00 3.00 0 0 1 6.20 16.80 L 6.20 5.20 A 3.00 3.00 0 0 1 9.20 2.20 Z',
          fill: 'url(#gicon-file-check-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-file-check-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-file-check-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.20 2.20 L 16.80 2.20 A 3.00 3.00 0 0 1 19.80 5.20 L 19.80 16.80 A 3.00 3.00 0 0 1 16.80 19.80 L 9.20 19.80 A 3.00 3.00 0 0 1 6.20 16.80 L 6.20 5.20 A 3.00 3.00 0 0 1 9.20 2.20 Z',
              fill: 'url(#gicon-file-check-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.10 3.60 L 15.30 3.60 A 3.10 3.10 0 0 1 18.40 6.70 L 18.40 18.50 A 3.10 3.10 0 0 1 15.30 21.60 L 7.10 21.60 A 3.10 3.10 0 0 1 4.00 18.50 L 4.00 6.70 A 3.10 3.10 0 0 1 7.10 3.60 Z',
      fill: 'url(#gicon-file-check-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.10 3.60 L 15.30 3.60 A 3.10 3.10 0 0 1 18.40 6.70 L 18.40 18.50 A 3.10 3.10 0 0 1 15.30 21.60 L 7.10 21.60 A 3.10 3.10 0 0 1 4.00 18.50 L 4.00 6.70 A 3.10 3.10 0 0 1 7.10 3.60 Z M 7.10 4.35 A 2.35 2.35 0 0 0 4.75 6.70 L 4.75 18.50 A 2.35 2.35 0 0 0 7.10 20.85 L 15.30 20.85 A 2.35 2.35 0 0 0 17.65 18.50 L 17.65 6.70 A 2.35 2.35 0 0 0 15.30 4.35 Z',
      fill: 'url(#gicon-file-check-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.64 12.32 L 10.37 14.04 L 13.87 10.20 A 0.82 0.82 0 0 1 15.08 11.31 L 10.92 15.86 Q 10.42 16.41 9.90 15.89 L 7.49 13.47 A 0.82 0.82 0 0 1 8.64 12.32 Z',
      fill: 'url(#gicon-file-check-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
