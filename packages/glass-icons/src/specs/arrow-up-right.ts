import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'arrow-up-right',
  name: 'Arrow up right',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-arrow-up-right-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-up-right-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.28 18.68 Q 6.31 19.71 7.33 18.68 L 14.71 11.31 Q 15.24 10.78 15.77 11.31 L 17.12 12.65 Q 17.89 13.43 17.98 12.33 L 18.49 6.10 Q 18.60 4.80 17.30 4.91 L 11.07 5.42 Q 9.97 5.51 10.75 6.28 L 12.09 7.63 Q 12.62 8.16 12.09 8.69 L 4.72 16.07 Q 3.69 17.09 4.72 18.12 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-arrow-up-right-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.28 18.68 Q 6.31 19.71 7.33 18.68 L 14.71 11.31 Q 15.24 10.78 15.77 11.31 L 17.12 12.65 Q 17.89 13.43 17.98 12.33 L 18.49 6.10 Q 18.60 4.80 17.30 4.91 L 11.07 5.42 Q 9.97 5.51 10.75 6.28 L 12.09 7.63 Q 12.62 8.16 12.09 8.69 L 4.72 16.07 Q 3.69 17.09 4.72 18.12 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-right-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.5,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-right-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 19.71,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-arrow-up-right-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 14.04,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-up-right-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.48 19.88 Q 7.47 20.87 8.46 19.88 L 15.62 12.73 Q 16.15 12.20 16.68 12.73 L 17.95 14.00 Q 18.69 14.74 18.78 13.70 L 19.29 7.65 Q 19.40 6.40 18.15 6.51 L 12.10 7.02 Q 11.06 7.11 11.80 7.85 L 13.07 9.12 Q 13.60 9.65 13.07 10.18 L 5.92 17.34 Q 4.93 18.33 5.92 19.32 Z',
          fill: 'url(#gicon-arrow-up-right-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-arrow-up-right-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-arrow-up-right-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.48 19.88 Q 7.47 20.87 8.46 19.88 L 15.62 12.73 Q 16.15 12.20 16.68 12.73 L 17.95 14.00 Q 18.69 14.74 18.78 13.70 L 19.29 7.65 Q 19.40 6.40 18.15 6.51 L 12.10 7.02 Q 11.06 7.11 11.80 7.85 L 13.07 9.12 Q 13.60 9.65 13.07 10.18 L 5.92 17.34 Q 4.93 18.33 5.92 19.32 Z',
              fill: 'url(#gicon-arrow-up-right-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.28 18.68 Q 6.31 19.71 7.33 18.68 L 14.71 11.31 Q 15.24 10.78 15.77 11.31 L 17.12 12.65 Q 17.89 13.43 17.98 12.33 L 18.49 6.10 Q 18.60 4.80 17.30 4.91 L 11.07 5.42 Q 9.97 5.51 10.75 6.28 L 12.09 7.63 Q 12.62 8.16 12.09 8.69 L 4.72 16.07 Q 3.69 17.09 4.72 18.12 Z',
      fill: 'url(#gicon-arrow-up-right-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.28 18.68 Q 6.31 19.71 7.33 18.68 L 14.71 11.31 Q 15.24 10.78 15.77 11.31 L 17.12 12.65 Q 17.89 13.43 17.98 12.33 L 18.49 6.10 Q 18.60 4.80 17.30 4.91 L 11.07 5.42 Q 9.97 5.51 10.75 6.28 L 12.09 7.63 Q 12.62 8.16 12.09 8.69 L 4.72 16.07 Q 3.69 17.09 4.72 18.12 Z M 5.41 17.75 Q 4.75 17.09 5.41 16.44 L 13.44 8.41 Q 13.69 8.16 13.44 7.91 L 12.06 6.53 Q 11.65 6.12 12.22 6.08 L 17.01 5.68 Q 17.78 5.62 17.72 6.39 L 17.32 11.18 Q 17.28 11.75 16.87 11.34 L 15.49 9.96 Q 15.24 9.71 14.99 9.96 L 6.96 17.99 Q 6.31 18.65 5.65 17.99 Z',
      fill: 'url(#gicon-arrow-up-right-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
