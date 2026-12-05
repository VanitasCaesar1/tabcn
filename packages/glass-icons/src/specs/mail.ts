import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mail',
  name: 'Mail',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mail-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mail-glass-out',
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
          d: 'M 5.79 6.67 Q 5.45 4.50 7.65 4.50 L 16.35 4.50 Q 18.55 4.50 18.21 6.67 L 17.99 8.12 Q 17.70 10.00 16.11 11.03 L 14.10 12.34 Q 12.00 13.70 9.90 12.34 L 7.89 11.03 Q 6.30 10.00 6.01 8.12 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mail-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.79 6.67 Q 5.45 4.50 7.65 4.50 L 16.35 4.50 Q 18.55 4.50 18.21 6.67 L 17.99 8.12 Q 17.70 10.00 16.11 11.03 L 14.10 12.34 Q 12.00 13.70 9.90 12.34 L 7.89 11.03 Q 6.30 10.00 6.01 8.12 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mail-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.5,
      x2: 0,
      y2: 19.5,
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
      id: 'gicon-mail-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.5,
      x2: 0,
      y2: 13.7,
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
      id: 'gicon-mail-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.5,
      x2: 0,
      y2: 10.2,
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
      mask: 'url(#gicon-mail-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.74 4.50 L 18.26 4.50 A 3.74 3.74 0 0 1 22.00 8.24 L 22.00 15.76 A 3.74 3.74 0 0 1 18.26 19.50 L 5.74 19.50 A 3.74 3.74 0 0 1 2.00 15.76 L 2.00 8.24 A 3.74 3.74 0 0 1 5.74 4.50 Z',
          fill: 'url(#gicon-mail-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-mail-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-mail-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.74 4.50 L 18.26 4.50 A 3.74 3.74 0 0 1 22.00 8.24 L 22.00 15.76 A 3.74 3.74 0 0 1 18.26 19.50 L 5.74 19.50 A 3.74 3.74 0 0 1 2.00 15.76 L 2.00 8.24 A 3.74 3.74 0 0 1 5.74 4.50 Z',
              fill: 'url(#gicon-mail-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.79 6.67 Q 5.45 4.50 7.65 4.50 L 16.35 4.50 Q 18.55 4.50 18.21 6.67 L 17.99 8.12 Q 17.70 10.00 16.11 11.03 L 14.10 12.34 Q 12.00 13.70 9.90 12.34 L 7.89 11.03 Q 6.30 10.00 6.01 8.12 Z',
      fill: 'url(#gicon-mail-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.79 6.67 Q 5.45 4.50 7.65 4.50 L 16.35 4.50 Q 18.55 4.50 18.21 6.67 L 17.99 8.12 Q 17.70 10.00 16.11 11.03 L 14.10 12.34 Q 12.00 13.70 9.90 12.34 L 7.89 11.03 Q 6.30 10.00 6.01 8.12 Z M 6.77 8.12 Q 6.99 9.55 8.21 10.34 L 10.28 11.69 Q 12.00 12.81 13.72 11.69 L 15.79 10.34 Q 17.01 9.55 17.23 8.12 L 17.41 6.98 Q 17.68 5.25 15.93 5.25 L 8.07 5.25 Q 6.32 5.25 6.59 6.98 Z',
      fill: 'url(#gicon-mail-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
