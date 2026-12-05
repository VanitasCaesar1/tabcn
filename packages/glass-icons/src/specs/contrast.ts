import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'contrast',
  name: 'Contrast',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-contrast-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-contrast-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.00 4.25 Q 12.00 3.90 12.00 3.90 L 12.00 3.90 Q 12.00 3.90 12.35 3.95 L 13.75 4.13 Q 14.10 4.18 14.42 4.31 L 15.73 4.85 Q 16.05 4.99 16.33 5.20 L 17.45 6.06 Q 17.73 6.27 17.94 6.55 L 18.80 7.67 Q 19.01 7.95 19.15 8.27 L 19.69 9.58 Q 19.82 9.90 19.87 10.25 L 20.05 11.65 Q 20.10 12.00 20.05 12.35 L 19.87 13.75 Q 19.82 14.10 19.69 14.42 L 19.15 15.73 Q 19.01 16.05 18.80 16.33 L 17.94 17.45 Q 17.73 17.73 17.45 17.94 L 16.33 18.80 Q 16.05 19.01 15.73 19.15 L 14.42 19.69 Q 14.10 19.82 13.75 19.87 L 12.35 20.05 Q 12.00 20.10 12.00 19.75 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-contrast-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.00 4.25 Q 12.00 3.90 12.00 3.90 L 12.00 3.90 Q 12.00 3.90 12.35 3.95 L 13.75 4.13 Q 14.10 4.18 14.42 4.31 L 15.73 4.85 Q 16.05 4.99 16.33 5.20 L 17.45 6.06 Q 17.73 6.27 17.94 6.55 L 18.80 7.67 Q 19.01 7.95 19.15 8.27 L 19.69 9.58 Q 19.82 9.90 19.87 10.25 L 20.05 11.65 Q 20.10 12.00 20.05 12.35 L 19.87 13.75 Q 19.82 14.10 19.69 14.42 L 19.15 15.73 Q 19.01 16.05 18.80 16.33 L 17.94 17.45 Q 17.73 17.73 17.45 17.94 L 16.33 18.80 Q 16.05 19.01 15.73 19.15 L 14.42 19.69 Q 14.10 19.82 13.75 19.87 L 12.35 20.05 Q 12.00 20.10 12.00 19.75 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-contrast-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.35,
      x2: 0,
      y2: 21.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-contrast-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 20.1,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-contrast-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.9,
      x2: 0,
      y2: 13.94,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-contrast-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
          fill: 'url(#gicon-contrast-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-contrast-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-contrast-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.35 12.00 A 9.65 9.65 0 1 1 21.65 12.00 A 9.65 9.65 0 1 1 2.35 12.00 Z',
              fill: 'url(#gicon-contrast-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.00 4.25 Q 12.00 3.90 12.00 3.90 L 12.00 3.90 Q 12.00 3.90 12.35 3.95 L 13.75 4.13 Q 14.10 4.18 14.42 4.31 L 15.73 4.85 Q 16.05 4.99 16.33 5.20 L 17.45 6.06 Q 17.73 6.27 17.94 6.55 L 18.80 7.67 Q 19.01 7.95 19.15 8.27 L 19.69 9.58 Q 19.82 9.90 19.87 10.25 L 20.05 11.65 Q 20.10 12.00 20.05 12.35 L 19.87 13.75 Q 19.82 14.10 19.69 14.42 L 19.15 15.73 Q 19.01 16.05 18.80 16.33 L 17.94 17.45 Q 17.73 17.73 17.45 17.94 L 16.33 18.80 Q 16.05 19.01 15.73 19.15 L 14.42 19.69 Q 14.10 19.82 13.75 19.87 L 12.35 20.05 Q 12.00 20.10 12.00 19.75 Z',
      fill: 'url(#gicon-contrast-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 4.25 Q 12.00 3.90 12.00 3.90 L 12.00 3.90 Q 12.00 3.90 12.35 3.95 L 13.75 4.13 Q 14.10 4.18 14.42 4.31 L 15.73 4.85 Q 16.05 4.99 16.33 5.20 L 17.45 6.06 Q 17.73 6.27 17.94 6.55 L 18.80 7.67 Q 19.01 7.95 19.15 8.27 L 19.69 9.58 Q 19.82 9.90 19.87 10.25 L 20.05 11.65 Q 20.10 12.00 20.05 12.35 L 19.87 13.75 Q 19.82 14.10 19.69 14.42 L 19.15 15.73 Q 19.01 16.05 18.80 16.33 L 17.94 17.45 Q 17.73 17.73 17.45 17.94 L 16.33 18.80 Q 16.05 19.01 15.73 19.15 L 14.42 19.69 Q 14.10 19.82 13.75 19.87 L 12.35 20.05 Q 12.00 20.10 12.00 19.75 Z M 12.73 18.90 Q 12.75 19.24 13.10 19.20 L 13.55 19.14 Q 13.90 19.09 14.22 18.96 L 15.35 18.49 Q 15.67 18.36 15.95 18.15 L 16.91 17.41 Q 17.19 17.19 17.41 16.91 L 18.15 15.95 Q 18.36 15.67 18.49 15.35 L 18.96 14.22 Q 19.09 13.90 19.14 13.55 L 19.30 12.35 Q 19.34 12.00 19.30 11.65 L 19.14 10.45 Q 19.09 10.10 18.96 9.78 L 18.49 8.65 Q 18.36 8.33 18.15 8.05 L 17.41 7.09 Q 17.19 6.81 16.91 6.59 L 15.95 5.85 Q 15.67 5.64 15.35 5.51 L 14.22 5.04 Q 13.90 4.91 13.55 4.86 L 12.25 4.69 Q 11.90 4.64 11.95 4.31 L 11.96 4.23 Q 12.00 3.90 12.02 4.25 Z',
      fill: 'url(#gicon-contrast-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
