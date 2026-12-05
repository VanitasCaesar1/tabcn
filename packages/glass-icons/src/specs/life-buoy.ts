import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'life-buoy',
  name: 'Life buoy',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-life-buoy-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-life-buoy-glass-out',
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
          d: 'M 2.55 11.60 A 9.10 9.10 0 1 1 20.75 11.60 A 9.10 9.10 0 1 1 2.55 11.60 Z M 7.50 11.60 A 4.15 4.15 0 1 0 15.80 11.60 A 4.15 4.15 0 1 0 7.50 11.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-life-buoy-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.55 11.60 A 9.10 9.10 0 1 1 20.75 11.60 A 9.10 9.10 0 1 1 2.55 11.60 Z M 7.50 11.60 A 4.15 4.15 0 1 0 15.80 11.60 A 4.15 4.15 0 1 0 7.50 11.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-life-buoy-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.3,
      x2: 0,
      y2: 21.5,
      stops: [
        {
          stopColor: '#6c6c72',
          stopOpacity: 1,
        },
        {
          offset: '1',
          stopColor: '#2d2d32',
          stopOpacity: 1,
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-life-buoy-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.5,
      x2: 0,
      y2: 20.7,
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
      id: 'gicon-life-buoy-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.5,
      x2: 0,
      y2: 13.78,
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
      id: 'gicon-life-buoy-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 18.4,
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
      mask: 'url(#gicon-life-buoy-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.25 12.40 A 9.10 9.10 0 1 1 21.45 12.40 A 9.10 9.10 0 1 1 3.25 12.40 Z M 8.20 12.40 A 4.15 4.15 0 1 0 16.50 12.40 A 4.15 4.15 0 1 0 8.20 12.40 Z',
          fill: 'url(#gicon-life-buoy-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-life-buoy-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-life-buoy-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.25 12.40 A 9.10 9.10 0 1 1 21.45 12.40 A 9.10 9.10 0 1 1 3.25 12.40 Z M 8.20 12.40 A 4.15 4.15 0 1 0 16.50 12.40 A 4.15 4.15 0 1 0 8.20 12.40 Z',
              fill: 'url(#gicon-life-buoy-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.55 11.60 A 9.10 9.10 0 1 1 20.75 11.60 A 9.10 9.10 0 1 1 2.55 11.60 Z M 7.50 11.60 A 4.15 4.15 0 1 0 15.80 11.60 A 4.15 4.15 0 1 0 7.50 11.60 Z',
      fill: 'url(#gicon-life-buoy-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.55 11.60 A 9.10 9.10 0 1 1 20.75 11.60 A 9.10 9.10 0 1 1 2.55 11.60 Z M 3.30 11.60 A 8.35 8.35 0 1 0 20.00 11.60 A 8.35 8.35 0 1 0 3.30 11.60 Z M 6.75 11.60 A 4.90 4.90 0 1 1 16.55 11.60 A 4.90 4.90 0 1 1 6.75 11.60 Z M 7.50 11.60 A 4.15 4.15 0 1 0 15.80 11.60 A 4.15 4.15 0 1 0 7.50 11.60 Z',
      fill: 'url(#gicon-life-buoy-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.16 15.88 L 16.64 18.35 A 1.25 1.25 0 0 1 18.40 16.59 L 15.93 14.11 A 1.25 1.25 0 0 1 14.16 15.88 Z M 7.37 14.11 L 4.90 16.59 A 1.25 1.25 0 0 1 6.66 18.35 L 9.14 15.88 A 1.25 1.25 0 0 1 7.37 14.11 Z M 9.14 7.32 L 6.66 4.85 A 1.25 1.25 0 0 1 4.90 6.61 L 7.37 9.09 A 1.25 1.25 0 0 1 9.14 7.32 Z M 15.93 9.09 L 18.40 6.61 A 1.25 1.25 0 0 1 16.64 4.85 L 14.16 7.32 A 1.25 1.25 0 0 1 15.93 9.09 Z',
      fill: 'url(#gicon-life-buoy-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
