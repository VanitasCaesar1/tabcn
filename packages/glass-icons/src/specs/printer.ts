import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'printer',
  name: 'Printer',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-printer-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-printer-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.60 7.20 L 18.40 7.20 A 3.20 3.20 0 0 1 21.60 10.40 L 21.60 13.80 A 3.20 3.20 0 0 1 18.40 17.00 L 5.60 17.00 A 3.20 3.20 0 0 1 2.40 13.80 L 2.40 10.40 A 3.20 3.20 0 0 1 5.60 7.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-printer-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.60 7.20 L 18.40 7.20 A 3.20 3.20 0 0 1 21.60 10.40 L 21.60 13.80 A 3.20 3.20 0 0 1 18.40 17.00 L 5.60 17.00 A 3.20 3.20 0 0 1 2.40 13.80 L 2.40 10.40 A 3.20 3.20 0 0 1 5.60 7.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-printer-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 17.75,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-printer-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-printer-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 17,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-printer-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 13.28,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-printer-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.25,
      x2: 0,
      y2: 12.55,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-printer-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.00 2.40 L 16.00 2.40 A 1.80 1.80 0 0 1 17.80 4.20 L 17.80 6.60 A 1.80 1.80 0 0 1 16.00 8.40 L 8.00 8.40 A 1.80 1.80 0 0 1 6.20 6.60 L 6.20 4.20 A 1.80 1.80 0 0 1 8.00 2.40 Z M 6.25 7.95 L 19.05 7.95 A 3.20 3.20 0 0 1 22.25 11.15 L 22.25 14.55 A 3.20 3.20 0 0 1 19.05 17.75 L 6.25 17.75 A 3.20 3.20 0 0 1 3.05 14.55 L 3.05 11.15 A 3.20 3.20 0 0 1 6.25 7.95 Z',
          fill: 'url(#gicon-printer-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-printer-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.20 14.40 L 15.80 14.40 A 1.80 1.80 0 0 1 17.60 16.20 L 17.60 19.80 A 1.80 1.80 0 0 1 15.80 21.60 L 8.20 21.60 A 1.80 1.80 0 0 1 6.40 19.80 L 6.40 16.20 A 1.80 1.80 0 0 1 8.20 14.40 Z',
          fill: 'url(#gicon-printer-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-printer-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-printer-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.00 2.40 L 16.00 2.40 A 1.80 1.80 0 0 1 17.80 4.20 L 17.80 6.60 A 1.80 1.80 0 0 1 16.00 8.40 L 8.00 8.40 A 1.80 1.80 0 0 1 6.20 6.60 L 6.20 4.20 A 1.80 1.80 0 0 1 8.00 2.40 Z M 6.25 7.95 L 19.05 7.95 A 3.20 3.20 0 0 1 22.25 11.15 L 22.25 14.55 A 3.20 3.20 0 0 1 19.05 17.75 L 6.25 17.75 A 3.20 3.20 0 0 1 3.05 14.55 L 3.05 11.15 A 3.20 3.20 0 0 1 6.25 7.95 Z',
              fill: 'url(#gicon-printer-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 8.20 14.40 L 15.80 14.40 A 1.80 1.80 0 0 1 17.60 16.20 L 17.60 19.80 A 1.80 1.80 0 0 1 15.80 21.60 L 8.20 21.60 A 1.80 1.80 0 0 1 6.40 19.80 L 6.40 16.20 A 1.80 1.80 0 0 1 8.20 14.40 Z',
              fill: 'url(#gicon-printer-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.60 7.20 L 18.40 7.20 A 3.20 3.20 0 0 1 21.60 10.40 L 21.60 13.80 A 3.20 3.20 0 0 1 18.40 17.00 L 5.60 17.00 A 3.20 3.20 0 0 1 2.40 13.80 L 2.40 10.40 A 3.20 3.20 0 0 1 5.60 7.20 Z',
      fill: 'url(#gicon-printer-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 7.20 L 18.40 7.20 A 3.20 3.20 0 0 1 21.60 10.40 L 21.60 13.80 A 3.20 3.20 0 0 1 18.40 17.00 L 5.60 17.00 A 3.20 3.20 0 0 1 2.40 13.80 L 2.40 10.40 A 3.20 3.20 0 0 1 5.60 7.20 Z M 5.60 7.95 A 2.45 2.45 0 0 0 3.15 10.40 L 3.15 13.80 A 2.45 2.45 0 0 0 5.60 16.25 L 18.40 16.25 A 2.45 2.45 0 0 0 20.85 13.80 L 20.85 10.40 A 2.45 2.45 0 0 0 18.40 7.95 Z',
      fill: 'url(#gicon-printer-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 16.05 11.40 A 1.15 1.15 0 1 1 18.35 11.40 A 1.15 1.15 0 1 1 16.05 11.40 Z',
      fill: 'url(#gicon-printer-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
