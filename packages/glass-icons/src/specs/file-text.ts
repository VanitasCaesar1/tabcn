import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'file-text',
  name: 'File text',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-file-text-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-file-text-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.60 7.00 Q 3.60 4.00 6.60 4.00 L 12.00 4.00 Q 13.20 4.00 14.05 4.85 L 17.35 8.15 Q 18.20 9.00 18.20 10.20 L 18.20 18.80 Q 18.20 21.80 15.20 21.80 L 6.60 21.80 Q 3.60 21.80 3.60 18.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-file-text-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.60 7.00 Q 3.60 4.00 6.60 4.00 L 12.00 4.00 Q 13.20 4.00 14.05 4.85 L 17.35 8.15 Q 18.20 9.00 18.20 10.20 L 18.20 18.80 Q 18.20 21.80 15.20 21.80 L 6.60 21.80 Q 3.60 21.80 3.60 18.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-text-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-text-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-text-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 15.04,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-text-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-text-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.2,
      x2: 0,
      y2: 18.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-file-text-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.20 2.20 L 17.20 2.20 A 3.00 3.00 0 0 1 20.20 5.20 L 20.20 16.60 A 3.00 3.00 0 0 1 17.20 19.60 L 9.20 19.60 A 3.00 3.00 0 0 1 6.20 16.60 L 6.20 5.20 A 3.00 3.00 0 0 1 9.20 2.20 Z',
          fill: 'url(#gicon-file-text-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-file-text-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-file-text-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.20 2.20 L 17.20 2.20 A 3.00 3.00 0 0 1 20.20 5.20 L 20.20 16.60 A 3.00 3.00 0 0 1 17.20 19.60 L 9.20 19.60 A 3.00 3.00 0 0 1 6.20 16.60 L 6.20 5.20 A 3.00 3.00 0 0 1 9.20 2.20 Z',
              fill: 'url(#gicon-file-text-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.60 7.00 Q 3.60 4.00 6.60 4.00 L 12.00 4.00 Q 13.20 4.00 14.05 4.85 L 17.35 8.15 Q 18.20 9.00 18.20 10.20 L 18.20 18.80 Q 18.20 21.80 15.20 21.80 L 6.60 21.80 Q 3.60 21.80 3.60 18.80 Z',
      fill: 'url(#gicon-file-text-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.60 7.00 Q 3.60 4.00 6.60 4.00 L 12.00 4.00 Q 13.20 4.00 14.05 4.85 L 17.35 8.15 Q 18.20 9.00 18.20 10.20 L 18.20 18.80 Q 18.20 21.80 15.20 21.80 L 6.60 21.80 Q 3.60 21.80 3.60 18.80 Z M 4.35 18.57 Q 4.35 21.05 6.82 21.05 L 14.97 21.05 Q 17.45 21.05 17.45 18.58 L 17.45 9.99 Q 17.45 9.31 16.97 8.83 L 13.37 5.23 Q 12.89 4.75 12.21 4.75 L 6.82 4.75 Q 4.35 4.75 4.35 7.22 Z',
      fill: 'url(#gicon-file-text-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.20 5.00 Q 13.20 4.00 13.91 4.71 L 17.49 8.29 Q 18.20 9.00 17.20 9.00 L 14.40 9.00 Q 13.20 9.00 13.20 7.80 Z',
      fill: 'url(#gicon-file-text-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.12 11.20 L 14.28 11.20 A 0.72 0.72 0 0 1 15.00 11.92 L 15.00 11.93 A 0.72 0.72 0 0 1 14.28 12.65 L 7.12 12.65 A 0.72 0.72 0 0 1 6.40 11.93 L 6.40 11.92 A 0.72 0.72 0 0 1 7.12 11.20 Z M 7.12 14.20 L 14.28 14.20 A 0.72 0.72 0 0 1 15.00 14.92 L 15.00 14.93 A 0.72 0.72 0 0 1 14.28 15.65 L 7.12 15.65 A 0.72 0.72 0 0 1 6.40 14.93 L 6.40 14.92 A 0.72 0.72 0 0 1 7.12 14.20 Z M 7.12 17.20 L 11.48 17.20 A 0.72 0.72 0 0 1 12.20 17.92 L 12.20 17.93 A 0.72 0.72 0 0 1 11.48 18.65 L 7.12 18.65 A 0.72 0.72 0 0 1 6.40 17.93 L 6.40 17.92 A 0.72 0.72 0 0 1 7.12 17.20 Z',
      fill: 'url(#gicon-file-text-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
