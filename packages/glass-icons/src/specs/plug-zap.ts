import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'plug-zap',
  name: 'Plug zap',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-plug-zap-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-plug-zap-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.19 15.59 Q 6.20 14.60 6.88 13.37 L 10.54 6.73 Q 11.60 4.80 13.16 6.36 L 17.64 10.84 Q 19.20 12.40 17.27 13.46 L 10.63 17.12 Q 9.40 17.80 8.41 16.81 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-plug-zap-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.19 15.59 Q 6.20 14.60 6.88 13.37 L 10.54 6.73 Q 11.60 4.80 13.16 6.36 L 17.64 10.84 Q 19.20 12.40 17.27 13.46 L 10.63 17.12 Q 9.40 17.80 8.41 16.81 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plug-zap-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plug-zap-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plug-zap-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 12.86,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-plug-zap-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 14.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-plug-zap-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 15.61 7.01 L 19.21 3.41 A 1.15 1.15 0 0 0 17.59 1.79 L 13.99 5.39 A 1.15 1.15 0 0 0 15.61 7.01 Z M 18.61 10.01 L 22.21 6.41 A 1.15 1.15 0 0 0 20.59 4.79 L 16.99 8.39 A 1.15 1.15 0 0 0 18.61 10.01 Z M 4.15 21.75 L 8.75 17.15 A 1.35 1.35 0 0 0 6.85 15.25 L 2.25 19.85 A 1.35 1.35 0 0 0 4.15 21.75 Z M 7.84 16.34 Q 6.85 15.35 7.53 14.12 L 11.19 7.48 Q 12.25 5.55 13.81 7.11 L 18.29 11.59 Q 19.85 13.15 17.92 14.21 L 11.28 17.87 Q 10.05 18.55 9.06 17.56 Z',
          fill: 'url(#gicon-plug-zap-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-plug-zap-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-plug-zap-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 15.61 7.01 L 19.21 3.41 A 1.15 1.15 0 0 0 17.59 1.79 L 13.99 5.39 A 1.15 1.15 0 0 0 15.61 7.01 Z M 18.61 10.01 L 22.21 6.41 A 1.15 1.15 0 0 0 20.59 4.79 L 16.99 8.39 A 1.15 1.15 0 0 0 18.61 10.01 Z M 4.15 21.75 L 8.75 17.15 A 1.35 1.35 0 0 0 6.85 15.25 L 2.25 19.85 A 1.35 1.35 0 0 0 4.15 21.75 Z M 7.84 16.34 Q 6.85 15.35 7.53 14.12 L 11.19 7.48 Q 12.25 5.55 13.81 7.11 L 18.29 11.59 Q 19.85 13.15 17.92 14.21 L 11.28 17.87 Q 10.05 18.55 9.06 17.56 Z',
              fill: 'url(#gicon-plug-zap-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.19 15.59 Q 6.20 14.60 6.88 13.37 L 10.54 6.73 Q 11.60 4.80 13.16 6.36 L 17.64 10.84 Q 19.20 12.40 17.27 13.46 L 10.63 17.12 Q 9.40 17.80 8.41 16.81 Z',
      fill: 'url(#gicon-plug-zap-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.19 15.59 Q 6.20 14.60 6.88 13.37 L 10.54 6.73 Q 11.60 4.80 13.16 6.36 L 17.64 10.84 Q 19.20 12.40 17.27 13.46 L 10.63 17.12 Q 9.40 17.80 8.41 16.81 Z M 8.91 16.25 Q 9.53 16.87 10.30 16.45 L 16.50 13.03 Q 17.96 12.22 16.78 11.04 L 12.96 7.22 Q 11.78 6.04 10.97 7.50 L 7.55 13.70 Q 7.13 14.47 7.75 15.09 Z',
      fill: 'url(#gicon-plug-zap-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.40 10.09 Q 11.60 9.80 11.95 9.80 L 13.05 9.80 Q 13.40 9.80 13.23 10.11 L 12.57 11.29 Q 12.40 11.60 12.75 11.60 L 13.85 11.60 Q 14.20 11.60 13.94 11.83 L 10.86 14.57 Q 10.60 14.80 10.71 14.47 L 11.29 12.73 Q 11.40 12.40 11.05 12.40 L 10.15 12.40 Q 9.80 12.40 10.00 12.11 Z',
      fill: 'url(#gicon-plug-zap-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
