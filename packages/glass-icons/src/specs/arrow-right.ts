import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-right',
  name: 'Arrow right',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-right-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-right-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.80 12.00 Q 3.80 13.45 5.25 13.45 L 13.65 13.45 Q 14.40 13.45 14.40 14.20 L 14.40 16.10 Q 14.40 17.20 15.24 16.49 L 20.01 12.44 Q 21.00 11.60 20.01 10.76 L 15.24 6.71 Q 14.40 6.00 14.40 7.10 L 14.40 9.00 Q 14.40 9.75 13.65 9.75 L 5.25 9.75 Q 3.80 9.75 3.80 11.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-right-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.80 12.00 Q 3.80 13.45 5.25 13.45 L 13.65 13.45 Q 14.40 13.45 14.40 14.20 L 14.40 16.10 Q 14.40 17.20 15.24 16.49 L 20.01 12.44 Q 21.00 11.60 20.01 10.76 L 15.24 6.71 Q 14.40 6.00 14.40 7.10 L 14.40 9.00 Q 14.40 9.75 13.65 9.75 L 5.25 9.75 Q 3.80 9.75 3.80 11.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-right-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.5,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-right-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-right-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 12.94,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-right-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.60 13.60 Q 2.60 15.00 4.00 15.00 L 12.25 15.00 Q 13.00 15.00 13.00 15.75 L 13.00 17.55 Q 13.00 18.60 13.80 17.92 L 18.44 14.01 Q 19.40 13.20 18.44 12.39 L 13.80 8.48 Q 13.00 7.80 13.00 8.85 L 13.00 10.65 Q 13.00 11.40 12.25 11.40 L 4.00 11.40 Q 2.60 11.40 2.60 12.80 Z',
          fill: 'url(#gicon-arrow-right-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-right-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-right-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.60 13.60 Q 2.60 15.00 4.00 15.00 L 12.25 15.00 Q 13.00 15.00 13.00 15.75 L 13.00 17.55 Q 13.00 18.60 13.80 17.92 L 18.44 14.01 Q 19.40 13.20 18.44 12.39 L 13.80 8.48 Q 13.00 7.80 13.00 8.85 L 13.00 10.65 Q 13.00 11.40 12.25 11.40 L 4.00 11.40 Q 2.60 11.40 2.60 12.80 Z',
              fill: 'url(#gicon-arrow-right-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.80 12.00 Q 3.80 13.45 5.25 13.45 L 13.65 13.45 Q 14.40 13.45 14.40 14.20 L 14.40 16.10 Q 14.40 17.20 15.24 16.49 L 20.01 12.44 Q 21.00 11.60 20.01 10.76 L 15.24 6.71 Q 14.40 6.00 14.40 7.10 L 14.40 9.00 Q 14.40 9.75 13.65 9.75 L 5.25 9.75 Q 3.80 9.75 3.80 11.20 Z',
      fill: 'url(#gicon-arrow-right-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.80 12.00 Q 3.80 13.45 5.25 13.45 L 13.65 13.45 Q 14.40 13.45 14.40 14.20 L 14.40 16.10 Q 14.40 17.20 15.24 16.49 L 20.01 12.44 Q 21.00 11.60 20.01 10.76 L 15.24 6.71 Q 14.40 6.00 14.40 7.10 L 14.40 9.00 Q 14.40 9.75 13.65 9.75 L 5.25 9.75 Q 3.80 9.75 3.80 11.20 Z M 4.55 11.43 Q 4.55 10.50 5.47 10.50 L 14.80 10.50 Q 15.15 10.50 15.15 10.15 L 15.15 8.19 Q 15.15 7.62 15.59 7.99 L 19.25 11.10 Q 19.84 11.60 19.25 12.10 L 15.59 15.21 Q 15.15 15.58 15.15 15.01 L 15.15 13.05 Q 15.15 12.70 14.80 12.70 L 5.47 12.70 Q 4.55 12.70 4.55 11.77 Z',
      fill: 'url(#gicon-arrow-right-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
