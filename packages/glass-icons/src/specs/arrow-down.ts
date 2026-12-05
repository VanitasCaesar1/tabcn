import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-down',
  name: 'Arrow down',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-down-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-down-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 11.20 3.60 Q 9.75 3.60 9.75 5.05 L 9.75 13.65 Q 9.75 14.40 9.00 14.40 L 7.10 14.40 Q 6.00 14.40 6.71 15.24 L 10.76 20.01 Q 11.60 21.00 12.44 20.01 L 16.49 15.24 Q 17.20 14.40 16.10 14.40 L 14.20 14.40 Q 13.45 14.40 13.45 13.65 L 13.45 5.05 Q 13.45 3.60 12.00 3.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-down-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 11.20 3.60 Q 9.75 3.60 9.75 5.05 L 9.75 13.65 Q 9.75 14.40 9.00 14.40 L 7.10 14.40 Q 6.00 14.40 6.71 15.24 L 10.76 20.01 Q 11.60 21.00 12.44 20.01 L 16.49 15.24 Q 17.20 14.40 16.10 14.40 L 14.20 14.40 Q 13.45 14.40 13.45 13.65 L 13.45 5.05 Q 13.45 3.60 12.00 3.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-down-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-down-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-down-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 14.39,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-down-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.80 2.60 Q 11.40 2.60 11.40 4.00 L 11.40 12.25 Q 11.40 13.00 10.65 13.00 L 8.85 13.00 Q 7.80 13.00 8.48 13.80 L 12.39 18.44 Q 13.20 19.40 14.01 18.44 L 17.92 13.80 Q 18.60 13.00 17.55 13.00 L 15.75 13.00 Q 15.00 13.00 15.00 12.25 L 15.00 4.00 Q 15.00 2.60 13.60 2.60 Z',
          fill: 'url(#gicon-arrow-down-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-down-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-down-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.80 2.60 Q 11.40 2.60 11.40 4.00 L 11.40 12.25 Q 11.40 13.00 10.65 13.00 L 8.85 13.00 Q 7.80 13.00 8.48 13.80 L 12.39 18.44 Q 13.20 19.40 14.01 18.44 L 17.92 13.80 Q 18.60 13.00 17.55 13.00 L 15.75 13.00 Q 15.00 13.00 15.00 12.25 L 15.00 4.00 Q 15.00 2.60 13.60 2.60 Z',
              fill: 'url(#gicon-arrow-down-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 11.20 3.60 Q 9.75 3.60 9.75 5.05 L 9.75 13.65 Q 9.75 14.40 9.00 14.40 L 7.10 14.40 Q 6.00 14.40 6.71 15.24 L 10.76 20.01 Q 11.60 21.00 12.44 20.01 L 16.49 15.24 Q 17.20 14.40 16.10 14.40 L 14.20 14.40 Q 13.45 14.40 13.45 13.65 L 13.45 5.05 Q 13.45 3.60 12.00 3.60 Z',
      fill: 'url(#gicon-arrow-down-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.20 3.60 Q 9.75 3.60 9.75 5.05 L 9.75 13.65 Q 9.75 14.40 9.00 14.40 L 7.10 14.40 Q 6.00 14.40 6.71 15.24 L 10.76 20.01 Q 11.60 21.00 12.44 20.01 L 16.49 15.24 Q 17.20 14.40 16.10 14.40 L 14.20 14.40 Q 13.45 14.40 13.45 13.65 L 13.45 5.05 Q 13.45 3.60 12.00 3.60 Z M 11.77 4.35 Q 12.70 4.35 12.70 5.27 L 12.70 14.80 Q 12.70 15.15 13.05 15.15 L 15.01 15.15 Q 15.58 15.15 15.21 15.59 L 12.10 19.25 Q 11.60 19.84 11.10 19.25 L 7.99 15.59 Q 7.62 15.15 8.19 15.15 L 10.15 15.15 Q 10.50 15.15 10.50 14.80 L 10.50 5.27 Q 10.50 4.35 11.43 4.35 Z',
      fill: 'url(#gicon-arrow-down-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
