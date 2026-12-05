import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-down-right',
  name: 'Arrow down right',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-down-right-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-down-right-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.12 5.68 Q 4.09 6.71 5.12 7.73 L 12.69 15.31 Q 13.22 15.84 12.69 16.37 L 11.35 17.72 Q 10.57 18.49 11.67 18.58 L 17.90 19.09 Q 19.20 19.20 19.09 17.90 L 18.58 11.67 Q 18.49 10.57 17.72 11.35 L 16.37 12.69 Q 15.84 13.22 15.31 12.69 L 7.73 5.12 Q 6.71 4.09 5.68 5.12 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-down-right-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.12 5.68 Q 4.09 6.71 5.12 7.73 L 12.69 15.31 Q 13.22 15.84 12.69 16.37 L 11.35 17.72 Q 10.57 18.49 11.67 18.58 L 17.90 19.09 Q 19.20 19.20 19.09 17.90 L 18.58 11.67 Q 18.49 10.57 17.72 11.35 L 16.37 12.69 Q 15.84 13.22 15.31 12.69 L 7.73 5.12 Q 6.71 4.09 5.68 5.12 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-down-right-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.5,
      x2: 0,
      y2: 20.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-down-right-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.09,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-down-right-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.09,
      x2: 0,
      y2: 13.46,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-down-right-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.12 4.68 Q 3.13 5.67 4.12 6.66 L 11.47 14.02 Q 12.00 14.55 11.47 15.08 L 10.20 16.35 Q 9.46 17.09 10.50 17.18 L 16.55 17.69 Q 17.80 17.80 17.69 16.55 L 17.18 10.50 Q 17.09 9.46 16.35 10.20 L 15.08 11.47 Q 14.55 12.00 14.02 11.47 L 6.66 4.12 Q 5.67 3.13 4.68 4.12 Z',
          fill: 'url(#gicon-arrow-down-right-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-down-right-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-down-right-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.12 4.68 Q 3.13 5.67 4.12 6.66 L 11.47 14.02 Q 12.00 14.55 11.47 15.08 L 10.20 16.35 Q 9.46 17.09 10.50 17.18 L 16.55 17.69 Q 17.80 17.80 17.69 16.55 L 17.18 10.50 Q 17.09 9.46 16.35 10.20 L 15.08 11.47 Q 14.55 12.00 14.02 11.47 L 6.66 4.12 Q 5.67 3.13 4.68 4.12 Z',
              fill: 'url(#gicon-arrow-down-right-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.12 5.68 Q 4.09 6.71 5.12 7.73 L 12.69 15.31 Q 13.22 15.84 12.69 16.37 L 11.35 17.72 Q 10.57 18.49 11.67 18.58 L 17.90 19.09 Q 19.20 19.20 19.09 17.90 L 18.58 11.67 Q 18.49 10.57 17.72 11.35 L 16.37 12.69 Q 15.84 13.22 15.31 12.69 L 7.73 5.12 Q 6.71 4.09 5.68 5.12 Z',
      fill: 'url(#gicon-arrow-down-right-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.12 5.68 Q 4.09 6.71 5.12 7.73 L 12.69 15.31 Q 13.22 15.84 12.69 16.37 L 11.35 17.72 Q 10.57 18.49 11.67 18.58 L 17.90 19.09 Q 19.20 19.20 19.09 17.90 L 18.58 11.67 Q 18.49 10.57 17.72 11.35 L 16.37 12.69 Q 15.84 13.22 15.31 12.69 L 7.73 5.12 Q 6.71 4.09 5.68 5.12 Z M 6.05 5.81 Q 6.71 5.15 7.36 5.81 L 15.59 14.04 Q 15.84 14.29 16.09 14.04 L 17.47 12.66 Q 17.88 12.25 17.92 12.82 L 18.32 17.61 Q 18.38 18.38 17.61 18.32 L 12.82 17.92 Q 12.25 17.88 12.66 17.47 L 14.04 16.09 Q 14.29 15.84 14.04 15.59 L 5.81 7.36 Q 5.15 6.71 5.81 6.05 Z',
      fill: 'url(#gicon-arrow-down-right-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
