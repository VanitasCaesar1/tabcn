import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'eye',
  name: 'Eye',
  category: 'Interface',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-eye-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-eye-glass-out',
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
          d: 'M 2.80 10.75 Q 7.42 4.80 11.65 4.80 Q 15.88 4.80 20.50 10.75 Q 21.40 11.60 20.50 12.45 Q 15.88 18.40 11.65 18.40 Q 7.42 18.40 2.80 12.45 Q 1.90 11.60 2.80 10.75 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-eye-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.80 10.75 Q 7.42 4.80 11.65 4.80 Q 15.88 4.80 20.50 10.75 Q 21.40 11.60 20.50 12.45 Q 15.88 18.40 11.65 18.40 Q 7.42 18.40 2.80 12.45 Q 1.90 11.60 2.80 10.75 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-eye-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 19.2,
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
      id: 'gicon-eye-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 18.4,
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
      id: 'gicon-eye-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 13.23,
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
      tag: 'mask',
      id: 'gicon-eye-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.80 10.75 Q 7.42 4.80 11.65 4.80 Q 15.88 4.80 20.50 10.75 Q 21.40 11.60 20.50 12.45 Q 15.88 18.40 11.65 18.40 Q 7.42 18.40 2.80 12.45 Q 1.90 11.60 2.80 10.75 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-eye-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.35,
      x2: 0,
      y2: 14.85,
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
      mask: 'url(#gicon-eye-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.50 11.55 Q 8.12 5.60 12.35 5.60 Q 16.58 5.60 21.20 11.55 Q 22.10 12.40 21.20 13.25 Q 16.58 19.20 12.35 19.20 Q 8.12 19.20 3.50 13.25 Q 2.60 12.40 3.50 11.55 Z',
          fill: 'url(#gicon-eye-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-eye-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-eye-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.50 11.55 Q 8.12 5.60 12.35 5.60 Q 16.58 5.60 21.20 11.55 Q 22.10 12.40 21.20 13.25 Q 16.58 19.20 12.35 19.20 Q 8.12 19.20 3.50 13.25 Q 2.60 12.40 3.50 11.55 Z',
              fill: 'url(#gicon-eye-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.80 10.75 Q 7.42 4.80 11.65 4.80 Q 15.88 4.80 20.50 10.75 Q 21.40 11.60 20.50 12.45 Q 15.88 18.40 11.65 18.40 Q 7.42 18.40 2.80 12.45 Q 1.90 11.60 2.80 10.75 Z',
      fill: 'url(#gicon-eye-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-eye-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 2.80 10.75 Q 7.42 4.80 11.65 4.80 Q 15.88 4.80 20.50 10.75 Q 21.40 11.60 20.50 12.45 Q 15.88 18.40 11.65 18.40 Q 7.42 18.40 2.80 12.45 Q 1.90 11.60 2.80 10.75 Z',
          fill: 'none',
          stroke: 'url(#gicon-eye-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.40 11.60 A 3.25 3.25 0 1 1 14.90 11.60 A 3.25 3.25 0 1 1 8.40 11.60 Z',
      fill: 'url(#gicon-eye-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
