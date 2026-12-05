import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'webcam',
  name: 'Webcam',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-webcam-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-webcam-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 10.20 A 6.80 6.80 0 1 1 18.80 10.20 A 6.80 6.80 0 1 1 5.20 10.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-webcam-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 10.20 A 6.80 6.80 0 1 1 18.80 10.20 A 6.80 6.80 0 1 1 5.20 10.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-webcam-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-webcam-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 17,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-webcam-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 11.83,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-webcam-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.8,
      x2: 0,
      y2: 13.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-webcam-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.50 16.40 L 12.50 16.40 A 1.10 1.10 0 0 1 13.60 17.50 L 13.60 19.50 A 1.10 1.10 0 0 1 12.50 20.60 L 11.50 20.60 A 1.10 1.10 0 0 1 10.40 19.50 L 10.40 17.50 A 1.10 1.10 0 0 1 11.50 16.40 Z M 7.60 19.20 L 16.40 19.20 A 1.20 1.20 0 0 1 17.60 20.40 L 17.60 20.40 A 1.20 1.20 0 0 1 16.40 21.60 L 7.60 21.60 A 1.20 1.20 0 0 1 6.40 20.40 L 6.40 20.40 A 1.20 1.20 0 0 1 7.60 19.20 Z M 3.80 10.20 A 8.20 8.20 0 1 1 20.20 10.20 A 8.20 8.20 0 1 1 3.80 10.20 Z',
          fill: 'url(#gicon-webcam-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-webcam-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-webcam-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.50 16.40 L 12.50 16.40 A 1.10 1.10 0 0 1 13.60 17.50 L 13.60 19.50 A 1.10 1.10 0 0 1 12.50 20.60 L 11.50 20.60 A 1.10 1.10 0 0 1 10.40 19.50 L 10.40 17.50 A 1.10 1.10 0 0 1 11.50 16.40 Z M 7.60 19.20 L 16.40 19.20 A 1.20 1.20 0 0 1 17.60 20.40 L 17.60 20.40 A 1.20 1.20 0 0 1 16.40 21.60 L 7.60 21.60 A 1.20 1.20 0 0 1 6.40 20.40 L 6.40 20.40 A 1.20 1.20 0 0 1 7.60 19.20 Z M 3.80 10.20 A 8.20 8.20 0 1 1 20.20 10.20 A 8.20 8.20 0 1 1 3.80 10.20 Z',
              fill: 'url(#gicon-webcam-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 10.20 A 6.80 6.80 0 1 1 18.80 10.20 A 6.80 6.80 0 1 1 5.20 10.20 Z',
      fill: 'url(#gicon-webcam-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 10.20 A 6.80 6.80 0 1 1 18.80 10.20 A 6.80 6.80 0 1 1 5.20 10.20 Z M 5.95 10.20 A 6.05 6.05 0 1 0 18.05 10.20 A 6.05 6.05 0 1 0 5.95 10.20 Z',
      fill: 'url(#gicon-webcam-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.60 10.20 A 3.40 3.40 0 1 1 15.40 10.20 A 3.40 3.40 0 1 1 8.60 10.20 Z M 10.40 10.20 A 1.60 1.60 0 1 0 13.60 10.20 A 1.60 1.60 0 1 0 10.40 10.20 Z M 11.00 10.20 A 1.00 1.00 0 1 1 13.00 10.20 A 1.00 1.00 0 1 1 11.00 10.20 Z',
      fill: 'url(#gicon-webcam-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
