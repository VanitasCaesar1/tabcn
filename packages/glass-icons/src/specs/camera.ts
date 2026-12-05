import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'camera',
  name: 'Camera',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-camera-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-camera-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'rect',
          x: -12,
          y: -12,
          width: 48,
          height: 48,
          fill: '#fff',
        },
        {
          tag: 'path',
          d: 'M 5.80 5.80 L 17.50 5.80 A 3.50 3.50 0 0 1 21.00 9.30 L 21.00 16.50 A 3.50 3.50 0 0 1 17.50 20.00 L 5.80 20.00 A 3.50 3.50 0 0 1 2.30 16.50 L 2.30 9.30 A 3.50 3.50 0 0 1 5.80 5.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-camera-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 5.80 L 17.50 5.80 A 3.50 3.50 0 0 1 21.00 9.30 L 21.00 16.50 A 3.50 3.50 0 0 1 17.50 20.00 L 5.80 20.00 A 3.50 3.50 0 0 1 2.30 16.50 L 2.30 9.30 A 3.50 3.50 0 0 1 5.80 5.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-camera-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 20.65,
      stops: [
        {
          stopColor: '#5b5b5e',
          stopOpacity: 1,
        },
        {
          offset: '1',
          stopColor: '#161617',
          stopOpacity: 1,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-camera-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 20.0,
      stops: [
        {
          stopColor: '#e3e3e5',
          stopOpacity: 0.62,
        },
        {
          offset: '1',
          stopColor: '#bbbbc0',
          stopOpacity: 0.62,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-camera-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 14.6,
      stops: [
        {
          stopColor: '#fff',
        },
        {
          offset: '1',
          stopColor: '#fff',
          stopOpacity: 0,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-camera-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.55,
      x2: 0,
      y2: 16.55,
      stops: [
        {
          stopColor: '#5b5b5e',
          stopOpacity: 1,
        },
        {
          offset: '1',
          stopColor: '#161617',
          stopOpacity: 1,
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-camera-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.90 6.20 Q 8.40 6.20 8.60 5.74 L 9.15 4.51 Q 9.60 3.50 10.70 3.50 L 13.30 3.50 Q 14.40 3.50 14.85 4.51 L 15.40 5.74 Q 15.60 6.20 15.10 6.20 Z M 6.55 6.45 L 18.25 6.45 A 3.50 3.50 0 0 1 21.75 9.95 L 21.75 17.15 A 3.50 3.50 0 0 1 18.25 20.65 L 6.55 20.65 A 3.50 3.50 0 0 1 3.05 17.15 L 3.05 9.95 A 3.50 3.50 0 0 1 6.55 6.45 Z',
          fill: 'url(#gicon-camera-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-camera-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-camera-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.90 6.20 Q 8.40 6.20 8.60 5.74 L 9.15 4.51 Q 9.60 3.50 10.70 3.50 L 13.30 3.50 Q 14.40 3.50 14.85 4.51 L 15.40 5.74 Q 15.60 6.20 15.10 6.20 Z M 6.55 6.45 L 18.25 6.45 A 3.50 3.50 0 0 1 21.75 9.95 L 21.75 17.15 A 3.50 3.50 0 0 1 18.25 20.65 L 6.55 20.65 A 3.50 3.50 0 0 1 3.05 17.15 L 3.05 9.95 A 3.50 3.50 0 0 1 6.55 6.45 Z',
              fill: 'url(#gicon-camera-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.80 5.80 L 17.50 5.80 A 3.50 3.50 0 0 1 21.00 9.30 L 21.00 16.50 A 3.50 3.50 0 0 1 17.50 20.00 L 5.80 20.00 A 3.50 3.50 0 0 1 2.30 16.50 L 2.30 9.30 A 3.50 3.50 0 0 1 5.80 5.80 Z',
      fill: 'url(#gicon-camera-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 5.80 L 17.50 5.80 A 3.50 3.50 0 0 1 21.00 9.30 L 21.00 16.50 A 3.50 3.50 0 0 1 17.50 20.00 L 5.80 20.00 A 3.50 3.50 0 0 1 2.30 16.50 L 2.30 9.30 A 3.50 3.50 0 0 1 5.80 5.80 Z M 5.80 6.55 A 2.75 2.75 0 0 0 3.05 9.30 L 3.05 16.50 A 2.75 2.75 0 0 0 5.80 19.25 L 17.50 19.25 A 2.75 2.75 0 0 0 20.25 16.50 L 20.25 9.30 A 2.75 2.75 0 0 0 17.50 6.55 Z',
      fill: 'url(#gicon-camera-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.20 13.10 A 3.45 3.45 0 1 1 15.10 13.10 A 3.45 3.45 0 1 1 8.20 13.10 Z M 16.85 8.50 A 0.95 0.95 0 1 1 18.75 8.50 A 0.95 0.95 0 1 1 16.85 8.50 Z',
      fill: 'url(#gicon-camera-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
