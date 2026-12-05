import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-left',
  name: 'Arrow left',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-left-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-left-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 20.20 11.20 Q 20.20 9.75 18.75 9.75 L 10.35 9.75 Q 9.60 9.75 9.60 9.00 L 9.60 7.10 Q 9.60 6.00 8.76 6.71 L 3.99 10.76 Q 3.00 11.60 3.99 12.44 L 8.76 16.49 Q 9.60 17.20 9.60 16.10 L 9.60 14.20 Q 9.60 13.45 10.35 13.45 L 18.75 13.45 Q 20.20 13.45 20.20 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-left-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 20.20 11.20 Q 20.20 9.75 18.75 9.75 L 10.35 9.75 Q 9.60 9.75 9.60 9.00 L 9.60 7.10 Q 9.60 6.00 8.76 6.71 L 3.99 10.76 Q 3.00 11.60 3.99 12.44 L 8.76 16.49 Q 9.60 17.20 9.60 16.10 L 9.60 14.20 Q 9.60 13.45 10.35 13.45 L 18.75 13.45 Q 20.20 13.45 20.20 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-left-glass-b0',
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
      id: 'gicon-arrow-left-glass-g0',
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
      id: 'gicon-arrow-left-glass-r0',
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
      mask: 'url(#gicon-arrow-left-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 21.40 12.80 Q 21.40 11.40 20.00 11.40 L 11.75 11.40 Q 11.00 11.40 11.00 10.65 L 11.00 8.85 Q 11.00 7.80 10.20 8.48 L 5.56 12.39 Q 4.60 13.20 5.56 14.01 L 10.20 17.92 Q 11.00 18.60 11.00 17.55 L 11.00 15.75 Q 11.00 15.00 11.75 15.00 L 20.00 15.00 Q 21.40 15.00 21.40 13.60 Z',
          fill: 'url(#gicon-arrow-left-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-left-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-left-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 21.40 12.80 Q 21.40 11.40 20.00 11.40 L 11.75 11.40 Q 11.00 11.40 11.00 10.65 L 11.00 8.85 Q 11.00 7.80 10.20 8.48 L 5.56 12.39 Q 4.60 13.20 5.56 14.01 L 10.20 17.92 Q 11.00 18.60 11.00 17.55 L 11.00 15.75 Q 11.00 15.00 11.75 15.00 L 20.00 15.00 Q 21.40 15.00 21.40 13.60 Z',
              fill: 'url(#gicon-arrow-left-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 20.20 11.20 Q 20.20 9.75 18.75 9.75 L 10.35 9.75 Q 9.60 9.75 9.60 9.00 L 9.60 7.10 Q 9.60 6.00 8.76 6.71 L 3.99 10.76 Q 3.00 11.60 3.99 12.44 L 8.76 16.49 Q 9.60 17.20 9.60 16.10 L 9.60 14.20 Q 9.60 13.45 10.35 13.45 L 18.75 13.45 Q 20.20 13.45 20.20 12.00 Z',
      fill: 'url(#gicon-arrow-left-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 20.20 11.20 Q 20.20 9.75 18.75 9.75 L 10.35 9.75 Q 9.60 9.75 9.60 9.00 L 9.60 7.10 Q 9.60 6.00 8.76 6.71 L 3.99 10.76 Q 3.00 11.60 3.99 12.44 L 8.76 16.49 Q 9.60 17.20 9.60 16.10 L 9.60 14.20 Q 9.60 13.45 10.35 13.45 L 18.75 13.45 Q 20.20 13.45 20.20 12.00 Z M 19.45 11.77 Q 19.45 12.70 18.52 12.70 L 9.20 12.70 Q 8.85 12.70 8.85 13.05 L 8.85 15.01 Q 8.85 15.58 8.41 15.21 L 4.75 12.10 Q 4.16 11.60 4.75 11.10 L 8.41 7.99 Q 8.85 7.62 8.85 8.19 L 8.85 10.15 Q 8.85 10.50 9.20 10.50 L 18.52 10.50 Q 19.45 10.50 19.45 11.43 Z',
      fill: 'url(#gicon-arrow-left-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
