import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mail-check',
  name: 'Mail check',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mail-check-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mail-check-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.95 7.02 Q 5.50 4.50 8.30 4.50 L 15.70 4.50 Q 18.50 4.50 18.05 7.02 L 17.75 8.72 Q 17.50 10.10 16.33 10.87 L 13.84 12.50 Q 12.00 13.70 10.16 12.50 L 7.67 10.87 Q 6.50 10.10 6.25 8.72 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mail-check-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.95 7.02 Q 5.50 4.50 8.30 4.50 L 15.70 4.50 Q 18.50 4.50 18.05 7.02 L 17.75 8.72 Q 17.50 10.10 16.33 10.87 L 13.84 12.50 Q 12.00 13.70 10.16 12.50 L 7.67 10.87 Q 6.50 10.10 6.25 8.72 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mail-check-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.5,
      x2: 0,
      y2: 19.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mail-check-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.5,
      x2: 0,
      y2: 13.7,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mail-check-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.5,
      x2: 0,
      y2: 10.2,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mail-check-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.5,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mail-check-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.3,
      x2: 0,
      y2: 19.7,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-mail-check-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.74 4.50 L 18.26 4.50 A 3.74 3.74 0 0 1 22.00 8.24 L 22.00 15.76 A 3.74 3.74 0 0 1 18.26 19.50 L 5.74 19.50 A 3.74 3.74 0 0 1 2.00 15.76 L 2.00 8.24 A 3.74 3.74 0 0 1 5.74 4.50 Z',
          fill: 'url(#gicon-mail-check-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-mail-check-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-mail-check-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.74 4.50 L 18.26 4.50 A 3.74 3.74 0 0 1 22.00 8.24 L 22.00 15.76 A 3.74 3.74 0 0 1 18.26 19.50 L 5.74 19.50 A 3.74 3.74 0 0 1 2.00 15.76 L 2.00 8.24 A 3.74 3.74 0 0 1 5.74 4.50 Z',
              fill: 'url(#gicon-mail-check-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.95 7.02 Q 5.50 4.50 8.30 4.50 L 15.70 4.50 Q 18.50 4.50 18.05 7.02 L 17.75 8.72 Q 17.50 10.10 16.33 10.87 L 13.84 12.50 Q 12.00 13.70 10.16 12.50 L 7.67 10.87 Q 6.50 10.10 6.25 8.72 Z',
      fill: 'url(#gicon-mail-check-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.95 7.02 Q 5.50 4.50 8.30 4.50 L 15.70 4.50 Q 18.50 4.50 18.05 7.02 L 17.75 8.72 Q 17.50 10.10 16.33 10.87 L 13.84 12.50 Q 12.00 13.70 10.16 12.50 L 7.67 10.87 Q 6.50 10.10 6.25 8.72 Z M 7.03 8.79 Q 7.18 9.65 7.91 10.13 L 10.60 11.89 Q 12.00 12.80 13.40 11.89 L 16.09 10.13 Q 16.82 9.65 16.97 8.79 L 17.25 7.23 Q 17.60 5.25 15.33 5.25 L 8.67 5.25 Q 6.40 5.25 6.75 7.23 Z',
      fill: 'url(#gicon-mail-check-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.00 17.50 A 4.00 4.00 0 1 1 22.00 17.50 A 4.00 4.00 0 1 1 14.00 17.50 Z',
      fill: 'url(#gicon-mail-check-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 16.41 17.27 L 17.47 18.33 L 19.66 15.94 A 0.55 0.55 0 0 1 20.48 16.68 L 17.84 19.56 Q 17.51 19.93 17.16 19.58 L 15.63 18.05 A 0.55 0.55 0 0 1 16.41 17.27 Z',
      fill: 'url(#gicon-mail-check-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
