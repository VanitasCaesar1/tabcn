import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-down-left',
  name: 'Arrow down left',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-down-left-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-down-left-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 18.32 5.12 Q 17.29 4.09 16.27 5.12 L 8.69 12.69 Q 8.16 13.22 7.63 12.69 L 6.28 11.35 Q 5.51 10.57 5.42 11.67 L 4.91 17.90 Q 4.80 19.20 6.10 19.09 L 12.33 18.58 Q 13.43 18.49 12.65 17.72 L 11.31 16.37 Q 10.78 15.84 11.31 15.31 L 18.88 7.73 Q 19.91 6.71 18.88 5.68 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-down-left-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 18.32 5.12 Q 17.29 4.09 16.27 5.12 L 8.69 12.69 Q 8.16 13.22 7.63 12.69 L 6.28 11.35 Q 5.51 10.57 5.42 11.67 L 4.91 17.90 Q 4.80 19.20 6.10 19.09 L 12.33 18.58 Q 13.43 18.49 12.65 17.72 L 11.31 16.37 Q 10.78 15.84 11.31 15.31 L 18.88 7.73 Q 19.91 6.71 18.88 5.68 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-down-left-glass-b0',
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
      id: 'gicon-arrow-down-left-glass-g0',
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
      id: 'gicon-arrow-down-left-glass-r0',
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
      mask: 'url(#gicon-arrow-down-left-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 19.32 4.12 Q 18.33 3.13 17.34 4.12 L 9.98 11.47 Q 9.45 12.00 8.92 11.47 L 7.65 10.20 Q 6.91 9.46 6.82 10.50 L 6.31 16.55 Q 6.20 17.80 7.45 17.69 L 13.50 17.18 Q 14.54 17.09 13.80 16.35 L 12.53 15.08 Q 12.00 14.55 12.53 14.02 L 19.88 6.66 Q 20.87 5.67 19.88 4.68 Z',
          fill: 'url(#gicon-arrow-down-left-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-down-left-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-down-left-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 19.32 4.12 Q 18.33 3.13 17.34 4.12 L 9.98 11.47 Q 9.45 12.00 8.92 11.47 L 7.65 10.20 Q 6.91 9.46 6.82 10.50 L 6.31 16.55 Q 6.20 17.80 7.45 17.69 L 13.50 17.18 Q 14.54 17.09 13.80 16.35 L 12.53 15.08 Q 12.00 14.55 12.53 14.02 L 19.88 6.66 Q 20.87 5.67 19.88 4.68 Z',
              fill: 'url(#gicon-arrow-down-left-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 18.32 5.12 Q 17.29 4.09 16.27 5.12 L 8.69 12.69 Q 8.16 13.22 7.63 12.69 L 6.28 11.35 Q 5.51 10.57 5.42 11.67 L 4.91 17.90 Q 4.80 19.20 6.10 19.09 L 12.33 18.58 Q 13.43 18.49 12.65 17.72 L 11.31 16.37 Q 10.78 15.84 11.31 15.31 L 18.88 7.73 Q 19.91 6.71 18.88 5.68 Z',
      fill: 'url(#gicon-arrow-down-left-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 18.32 5.12 Q 17.29 4.09 16.27 5.12 L 8.69 12.69 Q 8.16 13.22 7.63 12.69 L 6.28 11.35 Q 5.51 10.57 5.42 11.67 L 4.91 17.90 Q 4.80 19.20 6.10 19.09 L 12.33 18.58 Q 13.43 18.49 12.65 17.72 L 11.31 16.37 Q 10.78 15.84 11.31 15.31 L 18.88 7.73 Q 19.91 6.71 18.88 5.68 Z M 18.19 6.05 Q 18.85 6.71 18.19 7.36 L 9.96 15.59 Q 9.71 15.84 9.96 16.09 L 11.34 17.47 Q 11.75 17.88 11.18 17.92 L 6.39 18.32 Q 5.62 18.38 5.68 17.61 L 6.08 12.82 Q 6.12 12.25 6.53 12.66 L 7.91 14.04 Q 8.16 14.29 8.41 14.04 L 16.64 5.81 Q 17.29 5.15 17.95 5.81 Z',
      fill: 'url(#gicon-arrow-down-left-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
