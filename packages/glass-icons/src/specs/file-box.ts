import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'file-box',
  name: 'File box',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-file-box-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-file-box-glass-out',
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
      id: 'gicon-file-box-glass-in',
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
      id: 'gicon-file-box-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-box-glass-g0',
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
      id: 'gicon-file-box-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 14.44,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-box-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.4,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-box-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.1,
      x2: 0,
      y2: 15.8,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-file-box-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.80 2.20 L 16.40 2.20 A 3.00 3.00 0 0 1 19.40 5.20 L 19.40 16.80 A 3.00 3.00 0 0 1 16.40 19.80 L 8.80 19.80 A 3.00 3.00 0 0 1 5.80 16.80 L 5.80 5.20 A 3.00 3.00 0 0 1 8.80 2.20 Z',
          fill: 'url(#gicon-file-box-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-file-box-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-file-box-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.80 2.20 L 16.40 2.20 A 3.00 3.00 0 0 1 19.40 5.20 L 19.40 16.80 A 3.00 3.00 0 0 1 16.40 19.80 L 8.80 19.80 A 3.00 3.00 0 0 1 5.80 16.80 L 5.80 5.20 A 3.00 3.00 0 0 1 8.80 2.20 Z',
              fill: 'url(#gicon-file-box-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z',
      fill: 'url(#gicon-file-box-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z M 6.60 4.15 A 2.25 2.25 0 0 0 4.35 6.40 L 4.35 18.20 A 2.25 2.25 0 0 0 6.60 20.45 L 14.80 20.45 A 2.25 2.25 0 0 0 17.05 18.20 L 17.05 6.40 A 2.25 2.25 0 0 0 14.80 4.15 Z',
      fill: 'url(#gicon-file-box-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.92 8.86 Q 10.70 8.40 11.48 8.86 L 13.32 9.94 Q 14.10 10.40 14.10 11.30 L 14.10 13.50 Q 14.10 14.40 13.32 14.86 L 11.48 15.94 Q 10.70 16.40 9.92 15.94 L 8.08 14.86 Q 7.30 14.40 7.30 13.50 L 7.30 11.30 Q 7.30 10.40 8.08 9.94 Z',
      fill: 'url(#gicon-file-box-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.07 10.22 L 10.70 11.67 L 13.33 10.22 A 0.55 0.55 0 0 1 13.87 11.18 L 10.70 12.93 L 7.53 11.18 A 0.55 0.55 0 0 1 8.07 10.22 Z M 10.70 12.20 L 10.70 12.20 A 0.55 0.55 0 0 1 11.25 12.75 L 11.25 15.25 A 0.55 0.55 0 0 1 10.70 15.80 L 10.70 15.80 A 0.55 0.55 0 0 1 10.15 15.25 L 10.15 12.75 A 0.55 0.55 0 0 1 10.70 12.20 Z',
      fill: 'url(#gicon-file-box-glass-f1)',
      fillRule: 'nonzero',
    },
  ],
};
