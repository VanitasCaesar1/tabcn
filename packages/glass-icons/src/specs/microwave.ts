import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'microwave',
  name: 'Microwave',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-microwave-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-microwave-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 4.80 L 18.60 4.80 A 3.00 3.00 0 0 1 21.60 7.80 L 21.60 15.40 A 3.00 3.00 0 0 1 18.60 18.40 L 5.40 18.40 A 3.00 3.00 0 0 1 2.40 15.40 L 2.40 7.80 A 3.00 3.00 0 0 1 5.40 4.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-microwave-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 4.80 L 18.60 4.80 A 3.00 3.00 0 0 1 21.60 7.80 L 21.60 15.40 A 3.00 3.00 0 0 1 18.60 18.40 L 5.40 18.40 A 3.00 3.00 0 0 1 2.40 15.40 L 2.40 7.80 A 3.00 3.00 0 0 1 5.40 4.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-microwave-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-microwave-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 18.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-microwave-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 13.23,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-microwave-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-microwave-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10,
      x2: 0,
      y2: 13.4,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-microwave-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.30 17.60 L 7.50 17.60 A 0.90 0.90 0 0 1 8.40 18.50 L 8.40 18.70 A 0.90 0.90 0 0 1 7.50 19.60 L 6.30 19.60 A 0.90 0.90 0 0 1 5.40 18.70 L 5.40 18.50 A 0.90 0.90 0 0 1 6.30 17.60 Z M 16.50 17.60 L 17.70 17.60 A 0.90 0.90 0 0 1 18.60 18.50 L 18.60 18.70 A 0.90 0.90 0 0 1 17.70 19.60 L 16.50 19.60 A 0.90 0.90 0 0 1 15.60 18.70 L 15.60 18.50 A 0.90 0.90 0 0 1 16.50 17.60 Z M 6.00 5.40 L 19.20 5.40 A 3.00 3.00 0 0 1 22.20 8.40 L 22.20 16.00 A 3.00 3.00 0 0 1 19.20 19.00 L 6.00 19.00 A 3.00 3.00 0 0 1 3.00 16.00 L 3.00 8.40 A 3.00 3.00 0 0 1 6.00 5.40 Z',
          fill: 'url(#gicon-microwave-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-microwave-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-microwave-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.30 17.60 L 7.50 17.60 A 0.90 0.90 0 0 1 8.40 18.50 L 8.40 18.70 A 0.90 0.90 0 0 1 7.50 19.60 L 6.30 19.60 A 0.90 0.90 0 0 1 5.40 18.70 L 5.40 18.50 A 0.90 0.90 0 0 1 6.30 17.60 Z M 16.50 17.60 L 17.70 17.60 A 0.90 0.90 0 0 1 18.60 18.50 L 18.60 18.70 A 0.90 0.90 0 0 1 17.70 19.60 L 16.50 19.60 A 0.90 0.90 0 0 1 15.60 18.70 L 15.60 18.50 A 0.90 0.90 0 0 1 16.50 17.60 Z M 6.00 5.40 L 19.20 5.40 A 3.00 3.00 0 0 1 22.20 8.40 L 22.20 16.00 A 3.00 3.00 0 0 1 19.20 19.00 L 6.00 19.00 A 3.00 3.00 0 0 1 3.00 16.00 L 3.00 8.40 A 3.00 3.00 0 0 1 6.00 5.40 Z',
              fill: 'url(#gicon-microwave-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.40 4.80 L 18.60 4.80 A 3.00 3.00 0 0 1 21.60 7.80 L 21.60 15.40 A 3.00 3.00 0 0 1 18.60 18.40 L 5.40 18.40 A 3.00 3.00 0 0 1 2.40 15.40 L 2.40 7.80 A 3.00 3.00 0 0 1 5.40 4.80 Z',
      fill: 'url(#gicon-microwave-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 4.80 L 18.60 4.80 A 3.00 3.00 0 0 1 21.60 7.80 L 21.60 15.40 A 3.00 3.00 0 0 1 18.60 18.40 L 5.40 18.40 A 3.00 3.00 0 0 1 2.40 15.40 L 2.40 7.80 A 3.00 3.00 0 0 1 5.40 4.80 Z M 5.40 5.55 A 2.25 2.25 0 0 0 3.15 7.80 L 3.15 15.40 A 2.25 2.25 0 0 0 5.40 17.65 L 18.60 17.65 A 2.25 2.25 0 0 0 20.85 15.40 L 20.85 7.80 A 2.25 2.25 0 0 0 18.60 5.55 Z',
      fill: 'url(#gicon-microwave-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.20 7.20 L 13.40 7.20 A 1.60 1.60 0 0 1 15.00 8.80 L 15.00 14.40 A 1.60 1.60 0 0 1 13.40 16.00 L 6.20 16.00 A 1.60 1.60 0 0 1 4.60 14.40 L 4.60 8.80 A 1.60 1.60 0 0 1 6.20 7.20 Z M 16.55 9.20 A 1.45 1.45 0 1 1 19.45 9.20 A 1.45 1.45 0 1 1 16.55 9.20 Z M 17.70 12.60 L 18.30 12.60 A 0.90 0.90 0 0 1 19.20 13.50 L 19.20 14.90 A 0.90 0.90 0 0 1 18.30 15.80 L 17.70 15.80 A 0.90 0.90 0 0 1 16.80 14.90 L 16.80 13.50 A 0.90 0.90 0 0 1 17.70 12.60 Z',
      fill: 'url(#gicon-microwave-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.35 11.49 L 8.36 9.73 L 11.16 11.73 L 12.35 10.69 A 0.68 0.68 0 0 1 13.25 11.71 L 11.24 13.47 L 8.44 11.47 L 7.25 12.51 A 0.68 0.68 0 0 1 6.35 11.49 Z',
      fill: 'url(#gicon-microwave-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
