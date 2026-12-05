import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'authenticator',
  name: 'Authenticator',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-authenticator-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-authenticator-glass-out',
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
          d: 'M 8.20 3.50 L 15.80 3.50 A 2.20 2.20 0 0 1 18.00 5.70 L 18.00 18.30 A 2.20 2.20 0 0 1 15.80 20.50 L 8.20 20.50 A 2.20 2.20 0 0 1 6.00 18.30 L 6.00 5.70 A 2.20 2.20 0 0 1 8.20 3.50 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-authenticator-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.20 3.50 L 15.80 3.50 A 2.20 2.20 0 0 1 18.00 5.70 L 18.00 18.30 A 2.20 2.20 0 0 1 15.80 20.50 L 8.20 20.50 A 2.20 2.20 0 0 1 6.00 18.30 L 6.00 5.70 A 2.20 2.20 0 0 1 8.20 3.50 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-authenticator-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.8,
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
      id: 'gicon-authenticator-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 20.5,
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
      id: 'gicon-authenticator-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 14.04,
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
      id: 'gicon-authenticator-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.7,
      x2: 0,
      y2: 17.5,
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
      mask: 'url(#gicon-authenticator-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.10 2.20 L 15.90 2.20 A 3.20 3.20 0 0 1 19.10 5.40 L 19.10 18.60 A 3.20 3.20 0 0 1 15.90 21.80 L 8.10 21.80 A 3.20 3.20 0 0 1 4.90 18.60 L 4.90 5.40 A 3.20 3.20 0 0 1 8.10 2.20 Z',
          fill: 'url(#gicon-authenticator-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-authenticator-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-authenticator-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.10 2.20 L 15.90 2.20 A 3.20 3.20 0 0 1 19.10 5.40 L 19.10 18.60 A 3.20 3.20 0 0 1 15.90 21.80 L 8.10 21.80 A 3.20 3.20 0 0 1 4.90 18.60 L 4.90 5.40 A 3.20 3.20 0 0 1 8.10 2.20 Z',
              fill: 'url(#gicon-authenticator-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.20 3.50 L 15.80 3.50 A 2.20 2.20 0 0 1 18.00 5.70 L 18.00 18.30 A 2.20 2.20 0 0 1 15.80 20.50 L 8.20 20.50 A 2.20 2.20 0 0 1 6.00 18.30 L 6.00 5.70 A 2.20 2.20 0 0 1 8.20 3.50 Z',
      fill: 'url(#gicon-authenticator-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.20 3.50 L 15.80 3.50 A 2.20 2.20 0 0 1 18.00 5.70 L 18.00 18.30 A 2.20 2.20 0 0 1 15.80 20.50 L 8.20 20.50 A 2.20 2.20 0 0 1 6.00 18.30 L 6.00 5.70 A 2.20 2.20 0 0 1 8.20 3.50 Z M 8.20 4.25 A 1.45 1.45 0 0 0 6.75 5.70 L 6.75 18.30 A 1.45 1.45 0 0 0 8.20 19.75 L 15.80 19.75 A 1.45 1.45 0 0 0 17.25 18.30 L 17.25 5.70 A 1.45 1.45 0 0 0 15.80 4.25 Z',
      fill: 'url(#gicon-authenticator-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.92 4.70 L 13.08 4.70 A 0.42 0.42 0 0 1 13.50 5.12 L 13.50 5.13 A 0.42 0.42 0 0 1 13.08 5.55 L 10.92 5.55 A 0.42 0.42 0 0 1 10.50 5.13 L 10.50 5.12 A 0.42 0.42 0 0 1 10.92 4.70 Z M 12.84 6.98 A 3.23 3.23 0 1 1 8.88 9.26 A 0.58 0.58 0 0 1 10.00 9.56 A 2.07 2.07 0 1 0 12.54 8.10 A 0.58 0.58 0 0 1 12.84 6.98 Z M 11.58 8.85 L 11.58 10.15 A 0.42 0.42 0 0 1 12.42 10.15 L 12.42 8.85 A 0.42 0.42 0 0 1 11.58 8.85 Z M 11.79 10.51 L 12.84 11.11 A 0.42 0.42 0 0 1 13.26 10.39 L 12.21 9.79 A 0.42 0.42 0 0 1 11.79 10.51 Z M 7.75 14.90 L 7.75 14.90 A 0.45 0.45 0 0 1 8.20 15.35 L 8.20 17.05 A 0.45 0.45 0 0 1 7.75 17.50 L 7.75 17.50 A 0.45 0.45 0 0 1 7.30 17.05 L 7.30 15.35 A 0.45 0.45 0 0 1 7.75 14.90 Z M 9.20 14.90 L 9.20 14.90 A 0.45 0.45 0 0 1 9.65 15.35 L 9.65 17.05 A 0.45 0.45 0 0 1 9.20 17.50 L 9.20 17.50 A 0.45 0.45 0 0 1 8.75 17.05 L 8.75 15.35 A 0.45 0.45 0 0 1 9.20 14.90 Z M 10.65 14.90 L 10.65 14.90 A 0.45 0.45 0 0 1 11.10 15.35 L 11.10 17.05 A 0.45 0.45 0 0 1 10.65 17.50 L 10.65 17.50 A 0.45 0.45 0 0 1 10.20 17.05 L 10.20 15.35 A 0.45 0.45 0 0 1 10.65 14.90 Z M 13.35 14.90 L 13.35 14.90 A 0.45 0.45 0 0 1 13.80 15.35 L 13.80 17.05 A 0.45 0.45 0 0 1 13.35 17.50 L 13.35 17.50 A 0.45 0.45 0 0 1 12.90 17.05 L 12.90 15.35 A 0.45 0.45 0 0 1 13.35 14.90 Z M 14.80 14.90 L 14.80 14.90 A 0.45 0.45 0 0 1 15.25 15.35 L 15.25 17.05 A 0.45 0.45 0 0 1 14.80 17.50 L 14.80 17.50 A 0.45 0.45 0 0 1 14.35 17.05 L 14.35 15.35 A 0.45 0.45 0 0 1 14.80 14.90 Z M 16.25 14.90 L 16.25 14.90 A 0.45 0.45 0 0 1 16.70 15.35 L 16.70 17.05 A 0.45 0.45 0 0 1 16.25 17.50 L 16.25 17.50 A 0.45 0.45 0 0 1 15.80 17.05 L 15.80 15.35 A 0.45 0.45 0 0 1 16.25 14.90 Z',
      fill: 'url(#gicon-authenticator-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
