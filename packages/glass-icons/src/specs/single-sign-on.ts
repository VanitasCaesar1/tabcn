import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'single-sign-on',
  name: 'Single sign-on',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-single-sign-on-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-single-sign-on-glass-out',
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
          d: 'M 5.00 8.20 L 19.00 8.20 A 2.80 2.80 0 0 1 21.80 11.00 L 21.80 17.80 A 2.80 2.80 0 0 1 19.00 20.60 L 5.00 20.60 A 2.80 2.80 0 0 1 2.20 17.80 L 2.20 11.00 A 2.80 2.80 0 0 1 5.00 8.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-single-sign-on-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.00 8.20 L 19.00 8.20 A 2.80 2.80 0 0 1 21.80 11.00 L 21.80 17.80 A 2.80 2.80 0 0 1 19.00 20.60 L 5.00 20.60 A 2.80 2.80 0 0 1 2.20 17.80 L 2.20 11.00 A 2.80 2.80 0 0 1 5.00 8.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-single-sign-on-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 10.7,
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
      id: 'gicon-single-sign-on-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 20.6,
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
      id: 'gicon-single-sign-on-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 15.89,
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
      id: 'gicon-single-sign-on-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.6,
      x2: 0,
      y2: 18.2,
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
      mask: 'url(#gicon-single-sign-on-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.95 2.20 L 17.05 2.20 A 1.15 1.15 0 0 1 18.20 3.35 L 18.20 3.35 A 1.15 1.15 0 0 1 17.05 4.50 L 6.95 4.50 A 1.15 1.15 0 0 1 5.80 3.35 L 5.80 3.35 A 1.15 1.15 0 0 1 6.95 2.20 Z M 5.90 5.20 L 18.10 5.20 A 1.90 1.90 0 0 1 20.00 7.10 L 20.00 8.80 A 1.90 1.90 0 0 1 18.10 10.70 L 5.90 10.70 A 1.90 1.90 0 0 1 4.00 8.80 L 4.00 7.10 A 1.90 1.90 0 0 1 5.90 5.20 Z',
          fill: 'url(#gicon-single-sign-on-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-single-sign-on-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-single-sign-on-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.95 2.20 L 17.05 2.20 A 1.15 1.15 0 0 1 18.20 3.35 L 18.20 3.35 A 1.15 1.15 0 0 1 17.05 4.50 L 6.95 4.50 A 1.15 1.15 0 0 1 5.80 3.35 L 5.80 3.35 A 1.15 1.15 0 0 1 6.95 2.20 Z M 5.90 5.20 L 18.10 5.20 A 1.90 1.90 0 0 1 20.00 7.10 L 20.00 8.80 A 1.90 1.90 0 0 1 18.10 10.70 L 5.90 10.70 A 1.90 1.90 0 0 1 4.00 8.80 L 4.00 7.10 A 1.90 1.90 0 0 1 5.90 5.20 Z',
              fill: 'url(#gicon-single-sign-on-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.00 8.20 L 19.00 8.20 A 2.80 2.80 0 0 1 21.80 11.00 L 21.80 17.80 A 2.80 2.80 0 0 1 19.00 20.60 L 5.00 20.60 A 2.80 2.80 0 0 1 2.20 17.80 L 2.20 11.00 A 2.80 2.80 0 0 1 5.00 8.20 Z',
      fill: 'url(#gicon-single-sign-on-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.00 8.20 L 19.00 8.20 A 2.80 2.80 0 0 1 21.80 11.00 L 21.80 17.80 A 2.80 2.80 0 0 1 19.00 20.60 L 5.00 20.60 A 2.80 2.80 0 0 1 2.20 17.80 L 2.20 11.00 A 2.80 2.80 0 0 1 5.00 8.20 Z M 5.00 8.95 A 2.05 2.05 0 0 0 2.95 11.00 L 2.95 17.80 A 2.05 2.05 0 0 0 5.00 19.85 L 19.00 19.85 A 2.05 2.05 0 0 0 21.05 17.80 L 21.05 11.00 A 2.05 2.05 0 0 0 19.00 8.95 Z',
      fill: 'url(#gicon-single-sign-on-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.05 10.15 A 0.55 0.55 0 1 1 5.15 10.15 A 0.55 0.55 0 1 1 4.05 10.15 Z M 5.75 10.15 A 0.55 0.55 0 1 1 6.85 10.15 A 0.55 0.55 0 1 1 5.75 10.15 Z M 7.45 10.15 A 0.55 0.55 0 1 1 8.55 10.15 A 0.55 0.55 0 1 1 7.45 10.15 Z M 4.70 15.30 A 2.70 2.70 0 1 1 10.10 15.30 A 2.70 2.70 0 1 1 4.70 15.30 Z M 6.35 15.30 A 1.05 1.05 0 1 0 8.45 15.30 A 1.05 1.05 0 1 0 6.35 15.30 Z M 10.10 14.40 L 18.40 14.40 A 0.90 0.90 0 0 1 19.30 15.30 L 19.30 15.30 A 0.90 0.90 0 0 1 18.40 16.20 L 10.10 16.20 A 0.90 0.90 0 0 1 9.20 15.30 L 9.20 15.30 A 0.90 0.90 0 0 1 10.10 14.40 Z M 15.65 15.30 L 15.70 15.30 A 0.85 0.85 0 0 1 16.55 16.15 L 16.55 17.35 A 0.85 0.85 0 0 1 15.70 18.20 L 15.65 18.20 A 0.85 0.85 0 0 1 14.80 17.35 L 14.80 16.15 A 0.85 0.85 0 0 1 15.65 15.30 Z M 18.40 15.30 L 18.45 15.30 A 0.85 0.85 0 0 1 19.30 16.15 L 19.30 17.35 A 0.85 0.85 0 0 1 18.45 18.20 L 18.40 18.20 A 0.85 0.85 0 0 1 17.55 17.35 L 17.55 16.15 A 0.85 0.85 0 0 1 18.40 15.30 Z',
      fill: 'url(#gicon-single-sign-on-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
