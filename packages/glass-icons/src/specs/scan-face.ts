import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'scan-face',
  name: 'Scan face',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-scan-face-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-scan-face-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.20 5.40 L 14.80 5.40 A 3.80 3.80 0 0 1 18.60 9.20 L 18.60 14.80 A 3.80 3.80 0 0 1 14.80 18.60 L 9.20 18.60 A 3.80 3.80 0 0 1 5.40 14.80 L 5.40 9.20 A 3.80 3.80 0 0 1 9.20 5.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-scan-face-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.20 5.40 L 14.80 5.40 A 3.80 3.80 0 0 1 18.60 9.20 L 18.60 14.80 A 3.80 3.80 0 0 1 14.80 18.60 L 9.20 18.60 A 3.80 3.80 0 0 1 5.40 14.80 L 5.40 9.20 A 3.80 3.80 0 0 1 9.20 5.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-face-glass-b0',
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
      id: 'gicon-scan-face-glass-b1',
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
      id: 'gicon-scan-face-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 18.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-face-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 13.58,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-face-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 15.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-scan-face-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.00 7.80 L 2.00 2.00 L 7.80 2.00 A 1.00 1.00 0 0 1 7.80 4.00 L 4.00 4.00 L 4.00 7.80 A 1.00 1.00 0 0 1 2.00 7.80 Z M 16.20 2.00 L 22.00 2.00 L 22.00 7.80 A 1.00 1.00 0 0 1 20.00 7.80 L 20.00 4.00 L 16.20 4.00 A 1.00 1.00 0 0 1 16.20 2.00 Z',
          fill: 'url(#gicon-scan-face-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-scan-face-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 22.00 16.20 L 22.00 22.00 L 16.20 22.00 A 1.00 1.00 0 0 1 16.20 20.00 L 20.00 20.00 L 20.00 16.20 A 1.00 1.00 0 0 1 22.00 16.20 Z M 7.80 22.00 L 2.00 22.00 L 2.00 16.20 A 1.00 1.00 0 0 1 4.00 16.20 L 4.00 20.00 L 7.80 20.00 A 1.00 1.00 0 0 1 7.80 22.00 Z',
          fill: 'url(#gicon-scan-face-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-scan-face-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-scan-face-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.00 7.80 L 2.00 2.00 L 7.80 2.00 A 1.00 1.00 0 0 1 7.80 4.00 L 4.00 4.00 L 4.00 7.80 A 1.00 1.00 0 0 1 2.00 7.80 Z M 16.20 2.00 L 22.00 2.00 L 22.00 7.80 A 1.00 1.00 0 0 1 20.00 7.80 L 20.00 4.00 L 16.20 4.00 A 1.00 1.00 0 0 1 16.20 2.00 Z',
              fill: 'url(#gicon-scan-face-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 22.00 16.20 L 22.00 22.00 L 16.20 22.00 A 1.00 1.00 0 0 1 16.20 20.00 L 20.00 20.00 L 20.00 16.20 A 1.00 1.00 0 0 1 22.00 16.20 Z M 7.80 22.00 L 2.00 22.00 L 2.00 16.20 A 1.00 1.00 0 0 1 4.00 16.20 L 4.00 20.00 L 7.80 20.00 A 1.00 1.00 0 0 1 7.80 22.00 Z',
              fill: 'url(#gicon-scan-face-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.20 5.40 L 14.80 5.40 A 3.80 3.80 0 0 1 18.60 9.20 L 18.60 14.80 A 3.80 3.80 0 0 1 14.80 18.60 L 9.20 18.60 A 3.80 3.80 0 0 1 5.40 14.80 L 5.40 9.20 A 3.80 3.80 0 0 1 9.20 5.40 Z',
      fill: 'url(#gicon-scan-face-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.20 5.40 L 14.80 5.40 A 3.80 3.80 0 0 1 18.60 9.20 L 18.60 14.80 A 3.80 3.80 0 0 1 14.80 18.60 L 9.20 18.60 A 3.80 3.80 0 0 1 5.40 14.80 L 5.40 9.20 A 3.80 3.80 0 0 1 9.20 5.40 Z M 9.20 6.15 A 3.05 3.05 0 0 0 6.15 9.20 L 6.15 14.80 A 3.05 3.05 0 0 0 9.20 17.85 L 14.80 17.85 A 3.05 3.05 0 0 0 17.85 14.80 L 17.85 9.20 A 3.05 3.05 0 0 0 14.80 6.15 Z',
      fill: 'url(#gicon-scan-face-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.30 10.40 A 1.00 1.00 0 1 1 10.30 10.40 A 1.00 1.00 0 1 1 8.30 10.40 Z M 13.70 10.40 A 1.00 1.00 0 1 1 15.70 10.40 A 1.00 1.00 0 1 1 13.70 10.40 Z M 15.01 13.80 A 3.32 3.32 0 0 1 8.99 13.80 A 0.72 0.72 0 0 1 10.30 13.19 A 1.88 1.88 0 0 0 13.70 13.19 A 0.72 0.72 0 0 1 15.01 13.80 Z',
      fill: 'url(#gicon-scan-face-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
