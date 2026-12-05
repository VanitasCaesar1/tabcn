import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'settings',
  name: 'Settings',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-settings-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-settings-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.40 12.00 A 6.60 6.60 0 1 1 18.60 12.00 A 6.60 6.60 0 1 1 5.40 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-settings-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.40 12.00 A 6.60 6.60 0 1 1 18.60 12.00 A 6.60 6.60 0 1 1 5.40 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-settings-glass-b0',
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
      id: 'gicon-settings-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 18.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-settings-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 13.58,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-settings-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.55,
      x2: 0,
      y2: 14.45,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-settings-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.35 4.71 Q 12.00 4.65 12.40 4.08 L 13.27 2.85 Q 13.76 2.16 14.57 2.40 L 15.19 2.59 Q 16.01 2.84 16.03 3.69 L 16.07 5.19 Q 16.08 5.89 16.58 6.30 L 16.70 6.39 Q 17.20 6.80 17.89 6.68 L 19.37 6.43 Q 20.20 6.28 20.60 7.03 L 20.91 7.61 Q 21.31 8.36 20.73 8.97 L 19.69 10.06 Q 19.21 10.57 19.27 11.21 L 19.29 11.35 Q 19.35 12.00 19.92 12.40 L 21.15 13.27 Q 21.84 13.76 21.60 14.57 L 21.41 15.19 Q 21.16 16.01 20.31 16.03 L 18.81 16.07 Q 18.11 16.08 17.70 16.58 L 17.61 16.70 Q 17.20 17.20 17.32 17.89 L 17.57 19.37 Q 17.72 20.20 16.97 20.60 L 16.39 20.91 Q 15.64 21.31 15.03 20.73 L 13.94 19.69 Q 13.43 19.21 12.79 19.27 L 12.65 19.29 Q 12.00 19.35 11.60 19.92 L 10.73 21.15 Q 10.24 21.84 9.43 21.60 L 8.81 21.41 Q 7.99 21.16 7.97 20.31 L 7.93 18.81 Q 7.92 18.11 7.42 17.70 L 7.30 17.61 Q 6.80 17.20 6.11 17.32 L 4.63 17.57 Q 3.80 17.72 3.40 16.97 L 3.09 16.39 Q 2.69 15.64 3.27 15.03 L 4.31 13.94 Q 4.79 13.43 4.73 12.79 L 4.71 12.65 Q 4.65 12.00 4.08 11.60 L 2.85 10.73 Q 2.16 10.24 2.40 9.43 L 2.59 8.81 Q 2.84 7.99 3.69 7.97 L 5.19 7.93 Q 5.89 7.92 6.30 7.42 L 6.39 7.30 Q 6.80 6.80 6.68 6.11 L 6.43 4.63 Q 6.28 3.80 7.03 3.40 L 7.61 3.09 Q 8.36 2.69 8.97 3.27 L 10.06 4.31 Q 10.57 4.79 11.21 4.73 Z',
          fill: 'url(#gicon-settings-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-settings-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-settings-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.35 4.71 Q 12.00 4.65 12.40 4.08 L 13.27 2.85 Q 13.76 2.16 14.57 2.40 L 15.19 2.59 Q 16.01 2.84 16.03 3.69 L 16.07 5.19 Q 16.08 5.89 16.58 6.30 L 16.70 6.39 Q 17.20 6.80 17.89 6.68 L 19.37 6.43 Q 20.20 6.28 20.60 7.03 L 20.91 7.61 Q 21.31 8.36 20.73 8.97 L 19.69 10.06 Q 19.21 10.57 19.27 11.21 L 19.29 11.35 Q 19.35 12.00 19.92 12.40 L 21.15 13.27 Q 21.84 13.76 21.60 14.57 L 21.41 15.19 Q 21.16 16.01 20.31 16.03 L 18.81 16.07 Q 18.11 16.08 17.70 16.58 L 17.61 16.70 Q 17.20 17.20 17.32 17.89 L 17.57 19.37 Q 17.72 20.20 16.97 20.60 L 16.39 20.91 Q 15.64 21.31 15.03 20.73 L 13.94 19.69 Q 13.43 19.21 12.79 19.27 L 12.65 19.29 Q 12.00 19.35 11.60 19.92 L 10.73 21.15 Q 10.24 21.84 9.43 21.60 L 8.81 21.41 Q 7.99 21.16 7.97 20.31 L 7.93 18.81 Q 7.92 18.11 7.42 17.70 L 7.30 17.61 Q 6.80 17.20 6.11 17.32 L 4.63 17.57 Q 3.80 17.72 3.40 16.97 L 3.09 16.39 Q 2.69 15.64 3.27 15.03 L 4.31 13.94 Q 4.79 13.43 4.73 12.79 L 4.71 12.65 Q 4.65 12.00 4.08 11.60 L 2.85 10.73 Q 2.16 10.24 2.40 9.43 L 2.59 8.81 Q 2.84 7.99 3.69 7.97 L 5.19 7.93 Q 5.89 7.92 6.30 7.42 L 6.39 7.30 Q 6.80 6.80 6.68 6.11 L 6.43 4.63 Q 6.28 3.80 7.03 3.40 L 7.61 3.09 Q 8.36 2.69 8.97 3.27 L 10.06 4.31 Q 10.57 4.79 11.21 4.73 Z',
              fill: 'url(#gicon-settings-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.40 12.00 A 6.60 6.60 0 1 1 18.60 12.00 A 6.60 6.60 0 1 1 5.40 12.00 Z',
      fill: 'url(#gicon-settings-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.40 12.00 A 6.60 6.60 0 1 1 18.60 12.00 A 6.60 6.60 0 1 1 5.40 12.00 Z M 6.15 12.00 A 5.85 5.85 0 1 0 17.85 12.00 A 5.85 5.85 0 1 0 6.15 12.00 Z',
      fill: 'url(#gicon-settings-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.55 12.00 A 2.45 2.45 0 1 1 14.45 12.00 A 2.45 2.45 0 1 1 9.55 12.00 Z',
      fill: 'url(#gicon-settings-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
