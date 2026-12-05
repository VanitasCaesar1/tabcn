import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'japanese-yen',
  name: 'Japanese yen',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-japanese-yen-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-japanese-yen-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.19 4.33 Q 4.60 3.40 5.70 3.40 L 6.80 3.40 Q 7.80 3.40 8.31 4.26 L 11.74 9.97 Q 12.00 10.40 12.26 9.97 L 15.69 4.26 Q 16.20 3.40 17.20 3.40 L 18.30 3.40 Q 19.40 3.40 18.81 4.33 L 13.97 12.01 Q 13.60 12.60 13.60 13.30 L 13.60 19.40 Q 13.60 20.60 12.40 20.60 L 11.60 20.60 Q 10.40 20.60 10.40 19.40 L 10.40 13.30 Q 10.40 12.60 10.03 12.01 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-japanese-yen-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.19 4.33 Q 4.60 3.40 5.70 3.40 L 6.80 3.40 Q 7.80 3.40 8.31 4.26 L 11.74 9.97 Q 12.00 10.40 12.26 9.97 L 15.69 4.26 Q 16.20 3.40 17.20 3.40 L 18.30 3.40 Q 19.40 3.40 18.81 4.33 L 13.97 12.01 Q 13.60 12.60 13.60 13.30 L 13.60 19.40 Q 13.60 20.60 12.40 20.60 L 11.60 20.60 Q 10.40 20.60 10.40 19.40 L 10.40 13.30 Q 10.40 12.60 10.03 12.01 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-japanese-yen-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.4,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-japanese-yen-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.3,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-japanese-yen-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-japanese-yen-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 14.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-japanese-yen-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.90 12.40 L 17.10 12.40 A 1.10 1.10 0 0 1 18.20 13.50 L 18.20 13.50 A 1.10 1.10 0 0 1 17.10 14.60 L 6.90 14.60 A 1.10 1.10 0 0 1 5.80 13.50 L 5.80 13.50 A 1.10 1.10 0 0 1 6.90 12.40 Z M 6.90 16.00 L 17.10 16.00 A 1.10 1.10 0 0 1 18.20 17.10 L 18.20 17.10 A 1.10 1.10 0 0 1 17.10 18.20 L 6.90 18.20 A 1.10 1.10 0 0 1 5.80 17.10 L 5.80 17.10 A 1.10 1.10 0 0 1 6.90 16.00 Z',
          fill: 'url(#gicon-japanese-yen-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-japanese-yen-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.04 5.23 Q 5.45 4.30 6.55 4.30 L 7.65 4.30 Q 8.65 4.30 9.16 5.16 L 12.59 10.87 Q 12.85 11.30 13.11 10.87 L 16.54 5.16 Q 17.05 4.30 18.05 4.30 L 19.15 4.30 Q 20.25 4.30 19.66 5.23 L 14.82 12.91 Q 14.45 13.50 14.45 14.20 L 14.45 20.30 Q 14.45 21.50 13.25 21.50 L 12.45 21.50 Q 11.25 21.50 11.25 20.30 L 11.25 14.20 Q 11.25 13.50 10.88 12.91 Z',
          fill: 'url(#gicon-japanese-yen-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-japanese-yen-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-japanese-yen-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.90 12.40 L 17.10 12.40 A 1.10 1.10 0 0 1 18.20 13.50 L 18.20 13.50 A 1.10 1.10 0 0 1 17.10 14.60 L 6.90 14.60 A 1.10 1.10 0 0 1 5.80 13.50 L 5.80 13.50 A 1.10 1.10 0 0 1 6.90 12.40 Z M 6.90 16.00 L 17.10 16.00 A 1.10 1.10 0 0 1 18.20 17.10 L 18.20 17.10 A 1.10 1.10 0 0 1 17.10 18.20 L 6.90 18.20 A 1.10 1.10 0 0 1 5.80 17.10 L 5.80 17.10 A 1.10 1.10 0 0 1 6.90 16.00 Z',
              fill: 'url(#gicon-japanese-yen-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 6.04 5.23 Q 5.45 4.30 6.55 4.30 L 7.65 4.30 Q 8.65 4.30 9.16 5.16 L 12.59 10.87 Q 12.85 11.30 13.11 10.87 L 16.54 5.16 Q 17.05 4.30 18.05 4.30 L 19.15 4.30 Q 20.25 4.30 19.66 5.23 L 14.82 12.91 Q 14.45 13.50 14.45 14.20 L 14.45 20.30 Q 14.45 21.50 13.25 21.50 L 12.45 21.50 Q 11.25 21.50 11.25 20.30 L 11.25 14.20 Q 11.25 13.50 10.88 12.91 Z',
              fill: 'url(#gicon-japanese-yen-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.19 4.33 Q 4.60 3.40 5.70 3.40 L 6.80 3.40 Q 7.80 3.40 8.31 4.26 L 11.74 9.97 Q 12.00 10.40 12.26 9.97 L 15.69 4.26 Q 16.20 3.40 17.20 3.40 L 18.30 3.40 Q 19.40 3.40 18.81 4.33 L 13.97 12.01 Q 13.60 12.60 13.60 13.30 L 13.60 19.40 Q 13.60 20.60 12.40 20.60 L 11.60 20.60 Q 10.40 20.60 10.40 19.40 L 10.40 13.30 Q 10.40 12.60 10.03 12.01 Z',
      fill: 'url(#gicon-japanese-yen-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.19 4.33 Q 4.60 3.40 5.70 3.40 L 6.80 3.40 Q 7.80 3.40 8.31 4.26 L 11.74 9.97 Q 12.00 10.40 12.26 9.97 L 15.69 4.26 Q 16.20 3.40 17.20 3.40 L 18.30 3.40 Q 19.40 3.40 18.81 4.33 L 13.97 12.01 Q 13.60 12.60 13.60 13.30 L 13.60 19.40 Q 13.60 20.60 12.40 20.60 L 11.60 20.60 Q 10.40 20.60 10.40 19.40 L 10.40 13.30 Q 10.40 12.60 10.03 12.01 Z M 10.96 12.09 Q 11.15 12.38 11.15 12.73 L 11.15 19.18 Q 11.15 19.85 11.83 19.85 L 12.17 19.85 Q 12.85 19.85 12.85 19.18 L 12.85 12.73 Q 12.85 12.38 13.04 12.09 L 17.73 4.64 Q 18.04 4.15 17.47 4.15 L 17.10 4.15 Q 16.62 4.15 16.38 4.56 L 12.18 11.56 Q 12.00 11.86 11.82 11.56 L 7.62 4.56 Q 7.38 4.15 6.90 4.15 L 6.53 4.15 Q 5.96 4.15 6.27 4.64 Z',
      fill: 'url(#gicon-japanese-yen-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
