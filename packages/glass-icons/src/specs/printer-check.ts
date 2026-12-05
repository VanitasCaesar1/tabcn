import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'printer-check',
  name: 'Printer check',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-printer-check-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-printer-check-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 7.60 L 18.80 7.60 A 2.80 2.80 0 0 1 21.60 10.40 L 21.60 14.00 A 2.80 2.80 0 0 1 18.80 16.80 L 5.20 16.80 A 2.80 2.80 0 0 1 2.40 14.00 L 2.40 10.40 A 2.80 2.80 0 0 1 5.20 7.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-printer-check-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 7.60 L 18.80 7.60 A 2.80 2.80 0 0 1 21.60 10.40 L 21.60 14.00 A 2.80 2.80 0 0 1 18.80 16.80 L 5.20 16.80 A 2.80 2.80 0 0 1 2.40 14.00 L 2.40 10.40 A 2.80 2.80 0 0 1 5.20 7.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-printer-check-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-printer-check-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-printer-check-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 13.3,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-printer-check-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-printer-check-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.4,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-printer-check-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.00 2.40 L 16.00 2.40 A 1.60 1.60 0 0 1 17.60 4.00 L 17.60 7.00 A 1.60 1.60 0 0 1 16.00 8.60 L 8.00 8.60 A 1.60 1.60 0 0 1 6.40 7.00 L 6.40 4.00 A 1.60 1.60 0 0 1 8.00 2.40 Z M 8.00 15.20 L 16.00 15.20 A 1.60 1.60 0 0 1 17.60 16.80 L 17.60 19.40 A 1.60 1.60 0 0 1 16.00 21.00 L 8.00 21.00 A 1.60 1.60 0 0 1 6.40 19.40 L 6.40 16.80 A 1.60 1.60 0 0 1 8.00 15.20 Z M 5.85 8.35 L 19.45 8.35 A 2.80 2.80 0 0 1 22.25 11.15 L 22.25 14.75 A 2.80 2.80 0 0 1 19.45 17.55 L 5.85 17.55 A 2.80 2.80 0 0 1 3.05 14.75 L 3.05 11.15 A 2.80 2.80 0 0 1 5.85 8.35 Z',
          fill: 'url(#gicon-printer-check-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-printer-check-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-printer-check-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.00 2.40 L 16.00 2.40 A 1.60 1.60 0 0 1 17.60 4.00 L 17.60 7.00 A 1.60 1.60 0 0 1 16.00 8.60 L 8.00 8.60 A 1.60 1.60 0 0 1 6.40 7.00 L 6.40 4.00 A 1.60 1.60 0 0 1 8.00 2.40 Z M 8.00 15.20 L 16.00 15.20 A 1.60 1.60 0 0 1 17.60 16.80 L 17.60 19.40 A 1.60 1.60 0 0 1 16.00 21.00 L 8.00 21.00 A 1.60 1.60 0 0 1 6.40 19.40 L 6.40 16.80 A 1.60 1.60 0 0 1 8.00 15.20 Z M 5.85 8.35 L 19.45 8.35 A 2.80 2.80 0 0 1 22.25 11.15 L 22.25 14.75 A 2.80 2.80 0 0 1 19.45 17.55 L 5.85 17.55 A 2.80 2.80 0 0 1 3.05 14.75 L 3.05 11.15 A 2.80 2.80 0 0 1 5.85 8.35 Z',
              fill: 'url(#gicon-printer-check-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 7.60 L 18.80 7.60 A 2.80 2.80 0 0 1 21.60 10.40 L 21.60 14.00 A 2.80 2.80 0 0 1 18.80 16.80 L 5.20 16.80 A 2.80 2.80 0 0 1 2.40 14.00 L 2.40 10.40 A 2.80 2.80 0 0 1 5.20 7.60 Z',
      fill: 'url(#gicon-printer-check-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 7.60 L 18.80 7.60 A 2.80 2.80 0 0 1 21.60 10.40 L 21.60 14.00 A 2.80 2.80 0 0 1 18.80 16.80 L 5.20 16.80 A 2.80 2.80 0 0 1 2.40 14.00 L 2.40 10.40 A 2.80 2.80 0 0 1 5.20 7.60 Z M 5.20 8.35 A 2.05 2.05 0 0 0 3.15 10.40 L 3.15 14.00 A 2.05 2.05 0 0 0 5.20 16.05 L 18.80 16.05 A 2.05 2.05 0 0 0 20.85 14.00 L 20.85 10.40 A 2.05 2.05 0 0 0 18.80 8.35 Z',
      fill: 'url(#gicon-printer-check-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.00 17.60 A 4.00 4.00 0 1 1 22.00 17.60 A 4.00 4.00 0 1 1 14.00 17.60 Z',
      fill: 'url(#gicon-printer-check-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 16.41 17.37 L 17.47 18.43 L 19.66 16.04 A 0.55 0.55 0 0 1 20.48 16.78 L 17.84 19.66 Q 17.51 20.03 17.16 19.68 L 15.63 18.15 A 0.55 0.55 0 0 1 16.41 17.37 Z',
      fill: 'url(#gicon-printer-check-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
