import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'scan',
  name: 'Scan',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-scan-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-scan-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.40 5.80 L 15.60 5.80 A 2.60 2.60 0 0 1 18.20 8.40 L 18.20 15.60 A 2.60 2.60 0 0 1 15.60 18.20 L 8.40 18.20 A 2.60 2.60 0 0 1 5.80 15.60 L 5.80 8.40 A 2.60 2.60 0 0 1 8.40 5.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-scan-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.40 5.80 L 15.60 5.80 A 2.60 2.60 0 0 1 18.20 8.40 L 18.20 15.60 A 2.60 2.60 0 0 1 15.60 18.20 L 8.40 18.20 A 2.60 2.60 0 0 1 5.80 15.60 L 5.80 8.40 A 2.60 2.60 0 0 1 8.40 5.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.15,
      x2: 0,
      y2: 11,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13,
      x2: 0,
      y2: 24.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 13.49,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-scan-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.2,
      x2: 0,
      y2: 12.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-scan-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.15 8.20 L 2.15 2.15 L 8.20 2.15 A 1.05 1.05 0 0 1 8.20 4.25 L 4.25 4.25 L 4.25 8.20 A 1.05 1.05 0 0 1 2.15 8.20 Z M 15.80 2.15 L 21.85 2.15 L 21.85 8.20 A 1.05 1.05 0 0 1 19.75 8.20 L 19.75 4.25 L 15.80 4.25 A 1.05 1.05 0 0 1 15.80 2.15 Z',
          fill: 'url(#gicon-scan-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-scan-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 21.85 15.80 L 21.85 21.85 L 15.80 21.85 A 1.05 1.05 0 0 1 15.80 19.75 L 19.75 19.75 L 19.75 15.80 A 1.05 1.05 0 0 1 21.85 15.80 Z M 8.20 21.85 L 2.15 21.85 L 2.15 15.80 A 1.05 1.05 0 0 1 4.25 15.80 L 4.25 19.75 L 8.20 19.75 A 1.05 1.05 0 0 1 8.20 21.85 Z',
          fill: 'url(#gicon-scan-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-scan-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-scan-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.15 8.20 L 2.15 2.15 L 8.20 2.15 A 1.05 1.05 0 0 1 8.20 4.25 L 4.25 4.25 L 4.25 8.20 A 1.05 1.05 0 0 1 2.15 8.20 Z M 15.80 2.15 L 21.85 2.15 L 21.85 8.20 A 1.05 1.05 0 0 1 19.75 8.20 L 19.75 4.25 L 15.80 4.25 A 1.05 1.05 0 0 1 15.80 2.15 Z',
              fill: 'url(#gicon-scan-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 21.85 15.80 L 21.85 21.85 L 15.80 21.85 A 1.05 1.05 0 0 1 15.80 19.75 L 19.75 19.75 L 19.75 15.80 A 1.05 1.05 0 0 1 21.85 15.80 Z M 8.20 21.85 L 2.15 21.85 L 2.15 15.80 A 1.05 1.05 0 0 1 4.25 15.80 L 4.25 19.75 L 8.20 19.75 A 1.05 1.05 0 0 1 8.20 21.85 Z',
              fill: 'url(#gicon-scan-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.40 5.80 L 15.60 5.80 A 2.60 2.60 0 0 1 18.20 8.40 L 18.20 15.60 A 2.60 2.60 0 0 1 15.60 18.20 L 8.40 18.20 A 2.60 2.60 0 0 1 5.80 15.60 L 5.80 8.40 A 2.60 2.60 0 0 1 8.40 5.80 Z',
      fill: 'url(#gicon-scan-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.40 5.80 L 15.60 5.80 A 2.60 2.60 0 0 1 18.20 8.40 L 18.20 15.60 A 2.60 2.60 0 0 1 15.60 18.20 L 8.40 18.20 A 2.60 2.60 0 0 1 5.80 15.60 L 5.80 8.40 A 2.60 2.60 0 0 1 8.40 5.80 Z M 8.40 6.55 A 1.85 1.85 0 0 0 6.55 8.40 L 6.55 15.60 A 1.85 1.85 0 0 0 8.40 17.45 L 15.60 17.45 A 1.85 1.85 0 0 0 17.45 15.60 L 17.45 8.40 A 1.85 1.85 0 0 0 15.60 6.55 Z',
      fill: 'url(#gicon-scan-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.80 11.20 L 19.20 11.20 A 0.80 0.80 0 0 1 20.00 12.00 L 20.00 12.00 A 0.80 0.80 0 0 1 19.20 12.80 L 4.80 12.80 A 0.80 0.80 0 0 1 4.00 12.00 L 4.00 12.00 A 0.80 0.80 0 0 1 4.80 11.20 Z',
      fill: 'url(#gicon-scan-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
