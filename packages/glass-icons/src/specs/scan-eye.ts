import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'scan-eye',
  name: 'Scan eye',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-scan-eye-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-scan-eye-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.32 13.06 Q 4.40 12.00 5.32 10.94 L 6.96 9.06 Q 8.40 7.40 10.60 7.40 L 13.40 7.40 Q 15.60 7.40 17.04 9.06 L 18.68 10.94 Q 19.60 12.00 18.68 13.06 L 17.04 14.94 Q 15.60 16.60 13.40 16.60 L 10.60 16.60 Q 8.40 16.60 6.96 14.94 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-scan-eye-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.32 13.06 Q 4.40 12.00 5.32 10.94 L 6.96 9.06 Q 8.40 7.40 10.60 7.40 L 13.40 7.40 Q 15.60 7.40 17.04 9.06 L 18.68 10.94 Q 19.60 12.00 18.68 13.06 L 17.04 14.94 Q 15.60 16.60 13.40 16.60 L 10.60 16.60 Q 8.40 16.60 6.96 14.94 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-eye-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-eye-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-eye-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.4,
      x2: 0,
      y2: 16.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-eye-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.4,
      x2: 0,
      y2: 13.1,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-eye-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.75,
      x2: 0,
      y2: 14.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-scan-eye-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.00 7.80 L 2.00 2.00 L 7.80 2.00 A 1.00 1.00 0 0 1 7.80 4.00 L 4.00 4.00 L 4.00 7.80 A 1.00 1.00 0 0 1 2.00 7.80 Z M 16.20 2.00 L 22.00 2.00 L 22.00 7.80 A 1.00 1.00 0 0 1 20.00 7.80 L 20.00 4.00 L 16.20 4.00 A 1.00 1.00 0 0 1 16.20 2.00 Z',
          fill: 'url(#gicon-scan-eye-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-scan-eye-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 22.00 16.20 L 22.00 22.00 L 16.20 22.00 A 1.00 1.00 0 0 1 16.20 20.00 L 20.00 20.00 L 20.00 16.20 A 1.00 1.00 0 0 1 22.00 16.20 Z M 7.80 22.00 L 2.00 22.00 L 2.00 16.20 A 1.00 1.00 0 0 1 4.00 16.20 L 4.00 20.00 L 7.80 20.00 A 1.00 1.00 0 0 1 7.80 22.00 Z',
          fill: 'url(#gicon-scan-eye-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-scan-eye-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-scan-eye-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.00 7.80 L 2.00 2.00 L 7.80 2.00 A 1.00 1.00 0 0 1 7.80 4.00 L 4.00 4.00 L 4.00 7.80 A 1.00 1.00 0 0 1 2.00 7.80 Z M 16.20 2.00 L 22.00 2.00 L 22.00 7.80 A 1.00 1.00 0 0 1 20.00 7.80 L 20.00 4.00 L 16.20 4.00 A 1.00 1.00 0 0 1 16.20 2.00 Z',
              fill: 'url(#gicon-scan-eye-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 22.00 16.20 L 22.00 22.00 L 16.20 22.00 A 1.00 1.00 0 0 1 16.20 20.00 L 20.00 20.00 L 20.00 16.20 A 1.00 1.00 0 0 1 22.00 16.20 Z M 7.80 22.00 L 2.00 22.00 L 2.00 16.20 A 1.00 1.00 0 0 1 4.00 16.20 L 4.00 20.00 L 7.80 20.00 A 1.00 1.00 0 0 1 7.80 22.00 Z',
              fill: 'url(#gicon-scan-eye-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.32 13.06 Q 4.40 12.00 5.32 10.94 L 6.96 9.06 Q 8.40 7.40 10.60 7.40 L 13.40 7.40 Q 15.60 7.40 17.04 9.06 L 18.68 10.94 Q 19.60 12.00 18.68 13.06 L 17.04 14.94 Q 15.60 16.60 13.40 16.60 L 10.60 16.60 Q 8.40 16.60 6.96 14.94 Z',
      fill: 'url(#gicon-scan-eye-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.32 13.06 Q 4.40 12.00 5.32 10.94 L 6.96 9.06 Q 8.40 7.40 10.60 7.40 L 13.40 7.40 Q 15.60 7.40 17.04 9.06 L 18.68 10.94 Q 19.60 12.00 18.68 13.06 L 17.04 14.94 Q 15.60 16.60 13.40 16.60 L 10.60 16.60 Q 8.40 16.60 6.96 14.94 Z M 7.64 14.59 Q 8.74 15.85 10.42 15.85 L 13.58 15.85 Q 15.26 15.85 16.36 14.59 L 18.03 12.66 Q 18.61 12.00 18.03 11.34 L 16.36 9.41 Q 15.26 8.15 13.58 8.15 L 10.42 8.15 Q 8.74 8.15 7.64 9.41 L 5.97 11.34 Q 5.39 12.00 5.97 12.66 Z',
      fill: 'url(#gicon-scan-eye-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.75 12.00 A 2.25 2.25 0 1 1 14.25 12.00 A 2.25 2.25 0 1 1 9.75 12.00 Z',
      fill: 'url(#gicon-scan-eye-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
