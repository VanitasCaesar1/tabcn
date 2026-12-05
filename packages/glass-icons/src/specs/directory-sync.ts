import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'directory-sync',
  name: 'Directory sync',
  category: 'Users',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-directory-sync-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-directory-sync-glass-out',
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
          d: 'M 5.60 2.60 L 14.60 2.60 A 3.00 3.00 0 0 1 17.60 5.60 L 17.60 17.20 A 3.00 3.00 0 0 1 14.60 20.20 L 5.60 20.20 A 3.00 3.00 0 0 1 2.60 17.20 L 2.60 5.60 A 3.00 3.00 0 0 1 5.60 2.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-directory-sync-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.60 2.60 L 14.60 2.60 A 3.00 3.00 0 0 1 17.60 5.60 L 17.60 17.20 A 3.00 3.00 0 0 1 14.60 20.20 L 5.60 20.20 A 3.00 3.00 0 0 1 2.60 17.20 L 2.60 5.60 A 3.00 3.00 0 0 1 5.60 2.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-directory-sync-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 21.0,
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
      id: 'gicon-directory-sync-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 20.2,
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
      id: 'gicon-directory-sync-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 13.51,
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
      id: 'gicon-directory-sync-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.05,
      x2: 0,
      y2: 18.0,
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
      id: 'gicon-directory-sync-glass-f1',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.55,
      x2: 0,
      y2: 22.05,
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
      id: 'gicon-directory-sync-glass-f2',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.7,
      x2: 0,
      y2: 20.9,
      stops: [
        {
          stopColor: '#fbfbfc',
          stopOpacity: 0.96,
        },
        {
          offset: '1',
          stopColor: '#d9d9de',
          stopOpacity: 0.96,
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-directory-sync-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.40 3.40 L 15.40 3.40 A 3.00 3.00 0 0 1 18.40 6.40 L 18.40 18.00 A 3.00 3.00 0 0 1 15.40 21.00 L 6.40 21.00 A 3.00 3.00 0 0 1 3.40 18.00 L 3.40 6.40 A 3.00 3.00 0 0 1 6.40 3.40 Z',
          fill: 'url(#gicon-directory-sync-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-directory-sync-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-directory-sync-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.40 3.40 L 15.40 3.40 A 3.00 3.00 0 0 1 18.40 6.40 L 18.40 18.00 A 3.00 3.00 0 0 1 15.40 21.00 L 6.40 21.00 A 3.00 3.00 0 0 1 3.40 18.00 L 3.40 6.40 A 3.00 3.00 0 0 1 6.40 3.40 Z',
              fill: 'url(#gicon-directory-sync-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.60 2.60 L 14.60 2.60 A 3.00 3.00 0 0 1 17.60 5.60 L 17.60 17.20 A 3.00 3.00 0 0 1 14.60 20.20 L 5.60 20.20 A 3.00 3.00 0 0 1 2.60 17.20 L 2.60 5.60 A 3.00 3.00 0 0 1 5.60 2.60 Z',
      fill: 'url(#gicon-directory-sync-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.60 2.60 L 14.60 2.60 A 3.00 3.00 0 0 1 17.60 5.60 L 17.60 17.20 A 3.00 3.00 0 0 1 14.60 20.20 L 5.60 20.20 A 3.00 3.00 0 0 1 2.60 17.20 L 2.60 5.60 A 3.00 3.00 0 0 1 5.60 2.60 Z M 5.60 3.35 A 2.25 2.25 0 0 0 3.35 5.60 L 3.35 17.20 A 2.25 2.25 0 0 0 5.60 19.45 L 14.60 19.45 A 2.25 2.25 0 0 0 16.85 17.20 L 16.85 5.60 A 2.25 2.25 0 0 0 14.60 3.35 Z',
      fill: 'url(#gicon-directory-sync-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.05 6.20 A 1.15 1.15 0 1 1 7.35 6.20 A 1.15 1.15 0 1 1 5.05 6.20 Z M 4.85 9.20 Q 4.40 9.20 4.40 8.75 L 4.40 8.59 Q 4.40 8.10 4.86 7.91 L 5.13 7.80 Q 5.50 7.65 5.90 7.65 L 6.50 7.65 Q 6.90 7.65 7.27 7.80 L 7.54 7.91 Q 8.00 8.10 8.00 8.59 L 8.00 8.75 Q 8.00 9.20 7.55 9.20 Z M 10.02 6.50 L 14.38 6.50 A 0.82 0.82 0 0 1 15.20 7.32 L 15.20 7.33 A 0.82 0.82 0 0 1 14.38 8.15 L 10.02 8.15 A 0.82 0.82 0 0 1 9.20 7.33 L 9.20 7.32 A 0.82 0.82 0 0 1 10.02 6.50 Z M 5.05 11.80 A 1.15 1.15 0 1 1 7.35 11.80 A 1.15 1.15 0 1 1 5.05 11.80 Z M 4.85 14.80 Q 4.40 14.80 4.40 14.35 L 4.40 14.20 Q 4.40 13.70 4.86 13.51 L 5.13 13.40 Q 5.50 13.25 5.90 13.25 L 6.50 13.25 Q 6.90 13.25 7.27 13.40 L 7.54 13.51 Q 8.00 13.70 8.00 14.20 L 8.00 14.35 Q 8.00 14.80 7.55 14.80 Z M 10.02 12.10 L 12.78 12.10 A 0.82 0.82 0 0 1 13.60 12.92 L 13.60 12.93 A 0.82 0.82 0 0 1 12.78 13.75 L 10.02 13.75 A 0.82 0.82 0 0 1 9.20 12.93 L 9.20 12.92 A 0.82 0.82 0 0 1 10.02 12.10 Z M 5.10 16.90 A 1.10 1.10 0 1 1 7.30 16.90 A 1.10 1.10 0 1 1 5.10 16.90 Z M 10.00 16.10 L 11.40 16.10 A 0.80 0.80 0 0 1 12.20 16.90 L 12.20 16.90 A 0.80 0.80 0 0 1 11.40 17.70 L 10.00 17.70 A 0.80 0.80 0 0 1 9.20 16.90 L 9.20 16.90 A 0.80 0.80 0 0 1 10.00 16.10 Z',
      fill: 'url(#gicon-directory-sync-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.55 17.30 A 4.75 4.75 0 1 1 22.05 17.30 A 4.75 4.75 0 1 1 12.55 17.30 Z',
      fill: 'url(#gicon-directory-sync-glass-f1)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.63 16.05 A 2.95 2.95 0 0 1 19.39 15.21 A 0.50 0.50 0 0 1 18.68 15.92 A 1.95 1.95 0 0 0 15.53 16.48 A 0.50 0.50 0 0 1 14.63 16.05 Z M 19.77 16.50 Q 19.99 16.52 19.97 16.30 L 19.86 14.97 Q 19.85 14.75 19.69 14.91 L 18.37 16.23 Q 18.22 16.38 18.44 16.40 Z M 19.97 18.55 A 2.95 2.95 0 0 1 15.21 19.39 A 0.50 0.50 0 0 1 15.92 18.68 A 1.95 1.95 0 0 0 19.07 18.12 A 0.50 0.50 0 0 1 19.97 18.55 Z M 14.83 18.10 Q 14.61 18.08 14.63 18.30 L 14.74 19.63 Q 14.75 19.85 14.91 19.69 L 16.23 18.37 Q 16.38 18.22 16.16 18.20 Z',
      fill: 'url(#gicon-directory-sync-glass-f2)',
      fillRule: 'nonzero',
    },
  ],
};
