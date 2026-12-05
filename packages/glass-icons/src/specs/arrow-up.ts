import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-up',
  name: 'Arrow up',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-up-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-up-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.00 20.40 Q 13.45 20.40 13.45 18.95 L 13.45 10.35 Q 13.45 9.60 14.20 9.60 L 16.10 9.60 Q 17.20 9.60 16.49 8.76 L 12.44 3.99 Q 11.60 3.00 10.76 3.99 L 6.71 8.76 Q 6.00 9.60 7.10 9.60 L 9.00 9.60 Q 9.75 9.60 9.75 10.35 L 9.75 18.95 Q 9.75 20.40 11.20 20.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-up-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.00 20.40 Q 13.45 20.40 13.45 18.95 L 13.45 10.35 Q 13.45 9.60 14.20 9.60 L 16.10 9.60 Q 17.20 9.60 16.49 8.76 L 12.44 3.99 Q 11.60 3.00 10.76 3.99 L 6.71 8.76 Q 6.00 9.60 7.10 9.60 L 9.00 9.60 Q 9.75 9.60 9.75 10.35 L 9.75 18.95 Q 9.75 20.40 11.20 20.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 24.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 20.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 13.79,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-up-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 13.60 21.40 Q 15.00 21.40 15.00 20.00 L 15.00 11.75 Q 15.00 11.00 15.75 11.00 L 17.55 11.00 Q 18.60 11.00 17.92 10.20 L 14.01 5.56 Q 13.20 4.60 12.39 5.56 L 8.48 10.20 Q 7.80 11.00 8.85 11.00 L 10.65 11.00 Q 11.40 11.00 11.40 11.75 L 11.40 20.00 Q 11.40 21.40 12.80 21.40 Z',
          fill: 'url(#gicon-arrow-up-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-up-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-up-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 13.60 21.40 Q 15.00 21.40 15.00 20.00 L 15.00 11.75 Q 15.00 11.00 15.75 11.00 L 17.55 11.00 Q 18.60 11.00 17.92 10.20 L 14.01 5.56 Q 13.20 4.60 12.39 5.56 L 8.48 10.20 Q 7.80 11.00 8.85 11.00 L 10.65 11.00 Q 11.40 11.00 11.40 11.75 L 11.40 20.00 Q 11.40 21.40 12.80 21.40 Z',
              fill: 'url(#gicon-arrow-up-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.00 20.40 Q 13.45 20.40 13.45 18.95 L 13.45 10.35 Q 13.45 9.60 14.20 9.60 L 16.10 9.60 Q 17.20 9.60 16.49 8.76 L 12.44 3.99 Q 11.60 3.00 10.76 3.99 L 6.71 8.76 Q 6.00 9.60 7.10 9.60 L 9.00 9.60 Q 9.75 9.60 9.75 10.35 L 9.75 18.95 Q 9.75 20.40 11.20 20.40 Z',
      fill: 'url(#gicon-arrow-up-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 20.40 Q 13.45 20.40 13.45 18.95 L 13.45 10.35 Q 13.45 9.60 14.20 9.60 L 16.10 9.60 Q 17.20 9.60 16.49 8.76 L 12.44 3.99 Q 11.60 3.00 10.76 3.99 L 6.71 8.76 Q 6.00 9.60 7.10 9.60 L 9.00 9.60 Q 9.75 9.60 9.75 10.35 L 9.75 18.95 Q 9.75 20.40 11.20 20.40 Z M 11.43 19.65 Q 10.50 19.65 10.50 18.72 L 10.50 9.20 Q 10.50 8.85 10.15 8.85 L 8.19 8.85 Q 7.62 8.85 7.99 8.41 L 11.10 4.75 Q 11.60 4.16 12.10 4.75 L 15.21 8.41 Q 15.58 8.85 15.01 8.85 L 13.05 8.85 Q 12.70 8.85 12.70 9.20 L 12.70 18.72 Q 12.70 19.65 11.77 19.65 Z',
      fill: 'url(#gicon-arrow-up-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
