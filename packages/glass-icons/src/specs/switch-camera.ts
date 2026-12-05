import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'switch-camera',
  name: 'Switch camera',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-switch-camera-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-switch-camera-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.80 13.00 A 5.20 5.20 0 1 1 17.20 13.00 A 5.20 5.20 0 1 1 6.80 13.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-switch-camera-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.80 13.00 A 5.20 5.20 0 1 1 17.20 13.00 A 5.20 5.20 0 1 1 6.80 13.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-switch-camera-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-switch-camera-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-switch-camera-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.8,
      x2: 0,
      y2: 14.25,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-switch-camera-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.8,
      x2: 0,
      y2: 16.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-switch-camera-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.80 6.00 Q 6.80 6.00 7.37 5.18 L 7.80 4.55 Q 8.60 3.40 10.00 3.40 L 14.00 3.40 Q 15.40 3.40 16.20 4.55 L 16.63 5.18 Q 17.20 6.00 18.20 6.00 L 19.62 6.00 Q 21.60 6.00 21.60 9.00 L 21.60 17.20 Q 21.60 20.20 18.60 20.20 L 5.40 20.20 Q 2.40 20.20 2.40 17.20 L 2.40 9.00 Q 2.40 6.00 4.38 6.00 Z',
          fill: 'url(#gicon-switch-camera-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-switch-camera-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-switch-camera-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.80 6.00 Q 6.80 6.00 7.37 5.18 L 7.80 4.55 Q 8.60 3.40 10.00 3.40 L 14.00 3.40 Q 15.40 3.40 16.20 4.55 L 16.63 5.18 Q 17.20 6.00 18.20 6.00 L 19.62 6.00 Q 21.60 6.00 21.60 9.00 L 21.60 17.20 Q 21.60 20.20 18.60 20.20 L 5.40 20.20 Q 2.40 20.20 2.40 17.20 L 2.40 9.00 Q 2.40 6.00 4.38 6.00 Z',
              fill: 'url(#gicon-switch-camera-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.80 13.00 A 5.20 5.20 0 1 1 17.20 13.00 A 5.20 5.20 0 1 1 6.80 13.00 Z',
      fill: 'url(#gicon-switch-camera-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.80 13.00 A 5.20 5.20 0 1 1 17.20 13.00 A 5.20 5.20 0 1 1 6.80 13.00 Z M 7.55 13.00 A 4.45 4.45 0 1 0 16.45 13.00 A 4.45 4.45 0 1 0 7.55 13.00 Z',
      fill: 'url(#gicon-switch-camera-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.19 11.69 A 3.10 3.10 0 0 1 14.93 11.99 L 15.92 11.65 L 14.37 13.63 L 12.71 12.76 L 13.70 12.41 A 1.80 1.80 0 0 0 10.37 12.24 A 0.65 0.65 0 0 1 9.19 11.69 Z',
      fill: 'url(#gicon-switch-camera-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
