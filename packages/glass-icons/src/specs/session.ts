import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'session',
  name: 'Session',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-session-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-session-glass-out',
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
          d: 'M 6.00 4.80 L 17.60 4.80 A 2.00 2.00 0 0 1 19.60 6.80 L 19.60 13.40 A 2.00 2.00 0 0 1 17.60 15.40 L 6.00 15.40 A 2.00 2.00 0 0 1 4.00 13.40 L 4.00 6.80 A 2.00 2.00 0 0 1 6.00 4.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-session-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.00 4.80 L 17.60 4.80 A 2.00 2.00 0 0 1 19.60 6.80 L 19.60 13.40 A 2.00 2.00 0 0 1 17.60 15.40 L 6.00 15.40 A 2.00 2.00 0 0 1 4.00 13.40 L 4.00 6.80 A 2.00 2.00 0 0 1 6.00 4.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-session-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.0,
      x2: 0,
      y2: 21.2,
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
      id: 'gicon-session-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 15.4,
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
      id: 'gicon-session-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 11.37,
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
      id: 'gicon-session-glass-f0',
      role: 'markEdge',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.4,
      x2: 0,
      y2: 21.6,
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
      id: 'gicon-session-glass-f1',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.6,
      x2: 0,
      y2: 20.4,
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
      mask: 'url(#gicon-session-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.40 3.00 L 18.20 3.00 A 3.20 3.20 0 0 1 21.40 6.20 L 21.40 14.00 A 3.20 3.20 0 0 1 18.20 17.20 L 5.40 17.20 A 3.20 3.20 0 0 1 2.20 14.00 L 2.20 6.20 A 3.20 3.20 0 0 1 5.40 3.00 Z M 11.20 16.60 L 12.40 16.60 A 1.00 1.00 0 0 1 13.40 17.60 L 13.40 19.00 A 1.00 1.00 0 0 1 12.40 20.00 L 11.20 20.00 A 1.00 1.00 0 0 1 10.20 19.00 L 10.20 17.60 A 1.00 1.00 0 0 1 11.20 16.60 Z M 7.70 19.00 L 15.90 19.00 A 1.10 1.10 0 0 1 17.00 20.10 L 17.00 20.10 A 1.10 1.10 0 0 1 15.90 21.20 L 7.70 21.20 A 1.10 1.10 0 0 1 6.60 20.10 L 6.60 20.10 A 1.10 1.10 0 0 1 7.70 19.00 Z',
          fill: 'url(#gicon-session-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-session-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-session-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.40 3.00 L 18.20 3.00 A 3.20 3.20 0 0 1 21.40 6.20 L 21.40 14.00 A 3.20 3.20 0 0 1 18.20 17.20 L 5.40 17.20 A 3.20 3.20 0 0 1 2.20 14.00 L 2.20 6.20 A 3.20 3.20 0 0 1 5.40 3.00 Z M 11.20 16.60 L 12.40 16.60 A 1.00 1.00 0 0 1 13.40 17.60 L 13.40 19.00 A 1.00 1.00 0 0 1 12.40 20.00 L 11.20 20.00 A 1.00 1.00 0 0 1 10.20 19.00 L 10.20 17.60 A 1.00 1.00 0 0 1 11.20 16.60 Z M 7.70 19.00 L 15.90 19.00 A 1.10 1.10 0 0 1 17.00 20.10 L 17.00 20.10 A 1.10 1.10 0 0 1 15.90 21.20 L 7.70 21.20 A 1.10 1.10 0 0 1 6.60 20.10 L 6.60 20.10 A 1.10 1.10 0 0 1 7.70 19.00 Z',
              fill: 'url(#gicon-session-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.00 4.80 L 17.60 4.80 A 2.00 2.00 0 0 1 19.60 6.80 L 19.60 13.40 A 2.00 2.00 0 0 1 17.60 15.40 L 6.00 15.40 A 2.00 2.00 0 0 1 4.00 13.40 L 4.00 6.80 A 2.00 2.00 0 0 1 6.00 4.80 Z',
      fill: 'url(#gicon-session-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.00 4.80 L 17.60 4.80 A 2.00 2.00 0 0 1 19.60 6.80 L 19.60 13.40 A 2.00 2.00 0 0 1 17.60 15.40 L 6.00 15.40 A 2.00 2.00 0 0 1 4.00 13.40 L 4.00 6.80 A 2.00 2.00 0 0 1 6.00 4.80 Z M 6.00 5.55 A 1.25 1.25 0 0 0 4.75 6.80 L 4.75 13.40 A 1.25 1.25 0 0 0 6.00 14.65 L 17.60 14.65 A 1.25 1.25 0 0 0 18.85 13.40 L 18.85 6.80 A 1.25 1.25 0 0 0 17.60 5.55 Z',
      fill: 'url(#gicon-session-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.90 17.50 A 4.10 4.10 0 1 1 22.10 17.50 A 4.10 4.10 0 1 1 13.90 17.50 Z',
      fill: 'url(#gicon-session-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 15.10 17.50 A 2.90 2.90 0 1 1 20.90 17.50 A 2.90 2.90 0 1 1 15.10 17.50 Z M 15.95 17.50 A 2.05 2.05 0 1 0 20.05 17.50 A 2.05 2.05 0 1 0 15.95 17.50 Z M 17.56 16.30 L 17.56 17.50 A 0.44 0.44 0 0 1 18.44 17.50 L 18.44 16.30 A 0.44 0.44 0 0 1 17.56 16.30 Z M 17.78 17.88 L 18.73 18.43 A 0.44 0.44 0 0 1 19.17 17.67 L 18.22 17.12 A 0.44 0.44 0 0 1 17.78 17.88 Z',
      fill: 'url(#gicon-session-glass-f1)',
      fillRule: 'nonzero',
    },
  ],
};
