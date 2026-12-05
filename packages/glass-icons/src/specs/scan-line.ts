import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'scan-line',
  name: 'Scan line',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-scan-line-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-scan-line-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.90 10.50 L 20.10 10.50 A 1.50 1.50 0 0 1 21.60 12.00 L 21.60 12.00 A 1.50 1.50 0 0 1 20.10 13.50 L 3.90 13.50 A 1.50 1.50 0 0 1 2.40 12.00 L 2.40 12.00 A 1.50 1.50 0 0 1 3.90 10.50 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-scan-line-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.90 10.50 L 20.10 10.50 A 1.50 1.50 0 0 1 21.60 12.00 L 21.60 12.00 A 1.50 1.50 0 0 1 20.10 13.50 L 3.90 13.50 A 1.50 1.50 0 0 1 2.40 12.00 L 2.40 12.00 A 1.50 1.50 0 0 1 3.90 10.50 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-line-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-line-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.5,
      x2: 0,
      y2: 13.5,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-line-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.5,
      x2: 0,
      y2: 12.36,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-scan-line-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.40 8.20 L 2.40 3.20 L 7.80 3.20 A 1.20 1.20 0 0 1 7.80 5.60 L 4.80 5.60 L 4.80 8.20 A 1.20 1.20 0 0 1 2.40 8.20 Z M 16.20 3.20 L 21.60 3.20 L 21.60 8.20 A 1.20 1.20 0 0 1 19.20 8.20 L 19.20 5.60 L 16.20 5.60 A 1.20 1.20 0 0 1 16.20 3.20 Z M 4.80 15.80 L 4.80 18.40 L 7.80 18.40 A 1.20 1.20 0 0 1 7.80 20.80 L 2.40 20.80 L 2.40 15.80 A 1.20 1.20 0 0 1 4.80 15.80 Z M 16.20 18.40 L 19.20 18.40 L 19.20 15.80 A 1.20 1.20 0 0 1 21.60 15.80 L 21.60 20.80 L 16.20 20.80 A 1.20 1.20 0 0 1 16.20 18.40 Z M 4.50 11.10 L 20.70 11.10 A 1.50 1.50 0 0 1 22.20 12.60 L 22.20 12.60 A 1.50 1.50 0 0 1 20.70 14.10 L 4.50 14.10 A 1.50 1.50 0 0 1 3.00 12.60 L 3.00 12.60 A 1.50 1.50 0 0 1 4.50 11.10 Z',
          fill: 'url(#gicon-scan-line-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-scan-line-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-scan-line-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.40 8.20 L 2.40 3.20 L 7.80 3.20 A 1.20 1.20 0 0 1 7.80 5.60 L 4.80 5.60 L 4.80 8.20 A 1.20 1.20 0 0 1 2.40 8.20 Z M 16.20 3.20 L 21.60 3.20 L 21.60 8.20 A 1.20 1.20 0 0 1 19.20 8.20 L 19.20 5.60 L 16.20 5.60 A 1.20 1.20 0 0 1 16.20 3.20 Z M 4.80 15.80 L 4.80 18.40 L 7.80 18.40 A 1.20 1.20 0 0 1 7.80 20.80 L 2.40 20.80 L 2.40 15.80 A 1.20 1.20 0 0 1 4.80 15.80 Z M 16.20 18.40 L 19.20 18.40 L 19.20 15.80 A 1.20 1.20 0 0 1 21.60 15.80 L 21.60 20.80 L 16.20 20.80 A 1.20 1.20 0 0 1 16.20 18.40 Z M 4.50 11.10 L 20.70 11.10 A 1.50 1.50 0 0 1 22.20 12.60 L 22.20 12.60 A 1.50 1.50 0 0 1 20.70 14.10 L 4.50 14.10 A 1.50 1.50 0 0 1 3.00 12.60 L 3.00 12.60 A 1.50 1.50 0 0 1 4.50 11.10 Z',
              fill: 'url(#gicon-scan-line-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.90 10.50 L 20.10 10.50 A 1.50 1.50 0 0 1 21.60 12.00 L 21.60 12.00 A 1.50 1.50 0 0 1 20.10 13.50 L 3.90 13.50 A 1.50 1.50 0 0 1 2.40 12.00 L 2.40 12.00 A 1.50 1.50 0 0 1 3.90 10.50 Z',
      fill: 'url(#gicon-scan-line-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.90 10.50 L 20.10 10.50 A 1.50 1.50 0 0 1 21.60 12.00 L 21.60 12.00 A 1.50 1.50 0 0 1 20.10 13.50 L 3.90 13.50 A 1.50 1.50 0 0 1 2.40 12.00 L 2.40 12.00 A 1.50 1.50 0 0 1 3.90 10.50 Z M 3.90 11.25 A 0.75 0.75 0 0 0 3.15 12.00 L 3.15 12.00 A 0.75 0.75 0 0 0 3.90 12.75 L 20.10 12.75 A 0.75 0.75 0 0 0 20.85 12.00 L 20.85 12.00 A 0.75 0.75 0 0 0 20.10 11.25 Z',
      fill: 'url(#gicon-scan-line-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
