import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'passkey',
  name: 'Passkey',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-passkey-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-passkey-glass-out',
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
          d: 'M 3.95 7.60 A 3.45 3.45 0 1 1 10.85 7.60 A 3.45 3.45 0 1 1 3.95 7.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 4.15 19.20 Q 2.40 19.20 2.40 17.45 L 2.40 17.05 Q 2.40 15.30 3.39 13.86 L 3.61 13.54 Q 4.60 12.10 6.35 12.10 L 8.45 12.10 Q 10.20 12.10 11.19 13.54 L 11.41 13.86 Q 12.40 15.30 12.40 17.05 L 12.40 17.45 Q 12.40 19.20 10.65 19.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 14.25 13.50 L 20.05 13.50 A 1.35 1.35 0 0 1 21.40 14.85 L 21.40 14.85 A 1.35 1.35 0 0 1 20.05 16.20 L 14.25 16.20 A 1.35 1.35 0 0 1 12.90 14.85 L 12.90 14.85 A 1.35 1.35 0 0 1 14.25 13.50 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-passkey-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.95 7.60 A 3.45 3.45 0 1 1 10.85 7.60 A 3.45 3.45 0 1 1 3.95 7.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 4.15 19.20 Q 2.40 19.20 2.40 17.45 L 2.40 17.05 Q 2.40 15.30 3.39 13.86 L 3.61 13.54 Q 4.60 12.10 6.35 12.10 L 8.45 12.10 Q 10.20 12.10 11.19 13.54 L 11.41 13.86 Q 12.40 15.30 12.40 17.05 L 12.40 17.45 Q 12.40 19.20 10.65 19.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
        {
          tag: 'path',
          d: 'M 14.25 13.50 L 20.05 13.50 A 1.35 1.35 0 0 1 21.40 14.85 L 21.40 14.85 A 1.35 1.35 0 0 1 20.05 16.20 L 14.25 16.20 A 1.35 1.35 0 0 1 12.90 14.85 L 12.90 14.85 A 1.35 1.35 0 0 1 14.25 13.50 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-passkey-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.9,
      x2: 0,
      y2: 19.95,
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
      id: 'gicon-passkey-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.15,
      x2: 0,
      y2: 11.05,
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
      id: 'gicon-passkey-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.15,
      x2: 0,
      y2: 8.43,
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
      id: 'gicon-passkey-glass-g1',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.1,
      x2: 0,
      y2: 19.2,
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
      id: 'gicon-passkey-glass-r1',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.1,
      x2: 0,
      y2: 16.5,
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
      id: 'gicon-passkey-glass-g2',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.5,
      x2: 0,
      y2: 16.2,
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
      id: 'gicon-passkey-glass-r2',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.5,
      x2: 0,
      y2: 15.17,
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
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-passkey-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.60 8.35 A 3.45 3.45 0 1 1 11.50 8.35 A 3.45 3.45 0 1 1 4.60 8.35 Z M 4.80 19.95 Q 3.05 19.95 3.05 18.20 L 3.05 17.80 Q 3.05 16.05 4.04 14.61 L 4.26 14.29 Q 5.25 12.85 7.00 12.85 L 9.10 12.85 Q 10.85 12.85 11.84 14.29 L 12.06 14.61 Q 13.05 16.05 13.05 17.80 L 13.05 18.20 Q 13.05 19.95 11.30 19.95 Z M 12.85 14.25 L 20.65 14.25 A 1.35 1.35 0 0 1 22.00 15.60 L 22.00 15.60 A 1.35 1.35 0 0 1 20.65 16.95 L 12.85 16.95 A 1.35 1.35 0 0 1 11.50 15.60 L 11.50 15.60 A 1.35 1.35 0 0 1 12.85 14.25 Z M 17.05 15.40 L 17.15 15.40 A 0.95 0.95 0 0 1 18.10 16.35 L 18.10 18.15 A 0.95 0.95 0 0 1 17.15 19.10 L 17.05 19.10 A 0.95 0.95 0 0 1 16.10 18.15 L 16.10 16.35 A 0.95 0.95 0 0 1 17.05 15.40 Z M 20.45 15.40 L 20.55 15.40 A 0.95 0.95 0 0 1 21.50 16.35 L 21.50 18.15 A 0.95 0.95 0 0 1 20.55 19.10 L 20.45 19.10 A 0.95 0.95 0 0 1 19.50 18.15 L 19.50 16.35 A 0.95 0.95 0 0 1 20.45 15.40 Z',
          fill: 'url(#gicon-passkey-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-passkey-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-passkey-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.60 8.35 A 3.45 3.45 0 1 1 11.50 8.35 A 3.45 3.45 0 1 1 4.60 8.35 Z M 4.80 19.95 Q 3.05 19.95 3.05 18.20 L 3.05 17.80 Q 3.05 16.05 4.04 14.61 L 4.26 14.29 Q 5.25 12.85 7.00 12.85 L 9.10 12.85 Q 10.85 12.85 11.84 14.29 L 12.06 14.61 Q 13.05 16.05 13.05 17.80 L 13.05 18.20 Q 13.05 19.95 11.30 19.95 Z M 12.85 14.25 L 20.65 14.25 A 1.35 1.35 0 0 1 22.00 15.60 L 22.00 15.60 A 1.35 1.35 0 0 1 20.65 16.95 L 12.85 16.95 A 1.35 1.35 0 0 1 11.50 15.60 L 11.50 15.60 A 1.35 1.35 0 0 1 12.85 14.25 Z M 17.05 15.40 L 17.15 15.40 A 0.95 0.95 0 0 1 18.10 16.35 L 18.10 18.15 A 0.95 0.95 0 0 1 17.15 19.10 L 17.05 19.10 A 0.95 0.95 0 0 1 16.10 18.15 L 16.10 16.35 A 0.95 0.95 0 0 1 17.05 15.40 Z M 20.45 15.40 L 20.55 15.40 A 0.95 0.95 0 0 1 21.50 16.35 L 21.50 18.15 A 0.95 0.95 0 0 1 20.55 19.10 L 20.45 19.10 A 0.95 0.95 0 0 1 19.50 18.15 L 19.50 16.35 A 0.95 0.95 0 0 1 20.45 15.40 Z',
              fill: 'url(#gicon-passkey-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.95 7.60 A 3.45 3.45 0 1 1 10.85 7.60 A 3.45 3.45 0 1 1 3.95 7.60 Z',
      fill: 'url(#gicon-passkey-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.95 7.60 A 3.45 3.45 0 1 1 10.85 7.60 A 3.45 3.45 0 1 1 3.95 7.60 Z M 4.70 7.60 A 2.70 2.70 0 1 0 10.10 7.60 A 2.70 2.70 0 1 0 4.70 7.60 Z',
      fill: 'url(#gicon-passkey-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.15 19.20 Q 2.40 19.20 2.40 17.45 L 2.40 17.05 Q 2.40 15.30 3.39 13.86 L 3.61 13.54 Q 4.60 12.10 6.35 12.10 L 8.45 12.10 Q 10.20 12.10 11.19 13.54 L 11.41 13.86 Q 12.40 15.30 12.40 17.05 L 12.40 17.45 Q 12.40 19.20 10.65 19.20 Z',
      fill: 'url(#gicon-passkey-glass-g1)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.15 19.20 Q 2.40 19.20 2.40 17.45 L 2.40 17.05 Q 2.40 15.30 3.39 13.86 L 3.61 13.54 Q 4.60 12.10 6.35 12.10 L 8.45 12.10 Q 10.20 12.10 11.19 13.54 L 11.41 13.86 Q 12.40 15.30 12.40 17.05 L 12.40 17.45 Q 12.40 19.20 10.65 19.20 Z M 10.34 18.45 Q 11.65 18.45 11.65 17.14 L 11.65 16.85 Q 11.65 15.53 10.91 14.45 L 10.64 14.06 Q 9.81 12.85 8.34 12.85 L 6.46 12.85 Q 4.99 12.85 4.16 14.06 L 3.89 14.45 Q 3.15 15.53 3.15 16.85 L 3.15 17.14 Q 3.15 18.45 4.46 18.45 Z',
      fill: 'url(#gicon-passkey-glass-r1)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.25 13.50 L 20.05 13.50 A 1.35 1.35 0 0 1 21.40 14.85 L 21.40 14.85 A 1.35 1.35 0 0 1 20.05 16.20 L 14.25 16.20 A 1.35 1.35 0 0 1 12.90 14.85 L 12.90 14.85 A 1.35 1.35 0 0 1 14.25 13.50 Z',
      fill: 'url(#gicon-passkey-glass-g2)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.25 13.50 L 20.05 13.50 A 1.35 1.35 0 0 1 21.40 14.85 L 21.40 14.85 A 1.35 1.35 0 0 1 20.05 16.20 L 14.25 16.20 A 1.35 1.35 0 0 1 12.90 14.85 L 12.90 14.85 A 1.35 1.35 0 0 1 14.25 13.50 Z M 14.25 14.25 A 0.60 0.60 0 0 0 13.65 14.85 L 13.65 14.85 A 0.60 0.60 0 0 0 14.25 15.45 L 20.05 15.45 A 0.60 0.60 0 0 0 20.65 14.85 L 20.65 14.85 A 0.60 0.60 0 0 0 20.05 14.25 Z',
      fill: 'url(#gicon-passkey-glass-r2)',
      fillRule: 'evenodd',
    },
  ],
};
