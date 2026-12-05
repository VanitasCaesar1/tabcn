import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'octagon-alert',
  name: 'Octagon alert',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-octagon-alert-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-octagon-alert-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 19.48 13.90 Q 19.48 15.10 18.63 15.95 L 15.95 18.63 Q 15.10 19.48 13.90 19.48 L 10.10 19.48 Q 8.90 19.48 8.05 18.63 L 5.37 15.95 Q 4.52 15.10 4.52 13.90 L 4.52 10.10 Q 4.52 8.90 5.37 8.05 L 8.05 5.37 Q 8.90 4.52 10.10 4.52 L 13.90 4.52 Q 15.10 4.52 15.95 5.37 L 18.63 8.05 Q 19.48 8.90 19.48 10.10 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-octagon-alert-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 19.48 13.90 Q 19.48 15.10 18.63 15.95 L 15.95 18.63 Q 15.10 19.48 13.90 19.48 L 10.10 19.48 Q 8.90 19.48 8.05 18.63 L 5.37 15.95 Q 4.52 15.10 4.52 13.90 L 4.52 10.10 Q 4.52 8.90 5.37 8.05 L 8.05 5.37 Q 8.90 4.52 10.10 4.52 L 13.90 4.52 Q 15.10 4.52 15.95 5.37 L 18.63 8.05 Q 19.48 8.90 19.48 10.10 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-octagon-alert-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.3,
      x2: 0,
      y2: 21.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-octagon-alert-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.52,
      x2: 0,
      y2: 19.48,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-octagon-alert-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.52,
      x2: 0,
      y2: 13.8,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-octagon-alert-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 16.65,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-octagon-alert-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 20.96 14.31 Q 20.96 15.71 19.97 16.70 L 16.70 19.97 Q 15.71 20.96 14.31 20.96 L 9.69 20.96 Q 8.29 20.96 7.30 19.97 L 4.03 16.70 Q 3.04 15.71 3.04 14.31 L 3.04 9.69 Q 3.04 8.29 4.03 7.30 L 7.30 4.03 Q 8.29 3.04 9.69 3.04 L 14.31 3.04 Q 15.71 3.04 16.70 4.03 L 19.97 7.30 Q 20.96 8.29 20.96 9.69 Z',
          fill: 'url(#gicon-octagon-alert-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-octagon-alert-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-octagon-alert-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 20.96 14.31 Q 20.96 15.71 19.97 16.70 L 16.70 19.97 Q 15.71 20.96 14.31 20.96 L 9.69 20.96 Q 8.29 20.96 7.30 19.97 L 4.03 16.70 Q 3.04 15.71 3.04 14.31 L 3.04 9.69 Q 3.04 8.29 4.03 7.30 L 7.30 4.03 Q 8.29 3.04 9.69 3.04 L 14.31 3.04 Q 15.71 3.04 16.70 4.03 L 19.97 7.30 Q 20.96 8.29 20.96 9.69 Z',
              fill: 'url(#gicon-octagon-alert-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 19.48 13.90 Q 19.48 15.10 18.63 15.95 L 15.95 18.63 Q 15.10 19.48 13.90 19.48 L 10.10 19.48 Q 8.90 19.48 8.05 18.63 L 5.37 15.95 Q 4.52 15.10 4.52 13.90 L 4.52 10.10 Q 4.52 8.90 5.37 8.05 L 8.05 5.37 Q 8.90 4.52 10.10 4.52 L 13.90 4.52 Q 15.10 4.52 15.95 5.37 L 18.63 8.05 Q 19.48 8.90 19.48 10.10 Z',
      fill: 'url(#gicon-octagon-alert-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 19.48 13.90 Q 19.48 15.10 18.63 15.95 L 15.95 18.63 Q 15.10 19.48 13.90 19.48 L 10.10 19.48 Q 8.90 19.48 8.05 18.63 L 5.37 15.95 Q 4.52 15.10 4.52 13.90 L 4.52 10.10 Q 4.52 8.90 5.37 8.05 L 8.05 5.37 Q 8.90 4.52 10.10 4.52 L 13.90 4.52 Q 15.10 4.52 15.95 5.37 L 18.63 8.05 Q 19.48 8.90 19.48 10.10 Z M 18.73 9.89 Q 18.73 9.21 18.26 8.73 L 15.27 5.74 Q 14.79 5.27 14.11 5.27 L 9.89 5.27 Q 9.21 5.27 8.73 5.74 L 5.74 8.73 Q 5.27 9.21 5.27 9.89 L 5.27 14.11 Q 5.27 14.79 5.74 15.27 L 8.73 18.26 Q 9.21 18.73 9.89 18.73 L 14.11 18.73 Q 14.79 18.73 15.27 18.26 L 18.26 15.27 Q 18.73 14.79 18.73 14.11 Z',
      fill: 'url(#gicon-octagon-alert-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 7.60 L 12.00 7.60 A 0.90 0.90 0 0 1 12.90 8.50 L 12.90 12.10 A 0.90 0.90 0 0 1 12.00 13.00 L 12.00 13.00 A 0.90 0.90 0 0 1 11.10 12.10 L 11.10 8.50 A 0.90 0.90 0 0 1 12.00 7.60 Z M 10.95 15.60 A 1.05 1.05 0 1 1 13.05 15.60 A 1.05 1.05 0 1 1 10.95 15.60 Z',
      fill: 'url(#gicon-octagon-alert-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
