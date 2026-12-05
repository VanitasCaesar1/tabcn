import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'underline',
  name: 'Underline',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-underline-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-underline-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.10 4.20 L 8.10 9.69 L 8.25 10.81 L 8.64 11.74 L 9.25 12.55 L 10.06 13.16 L 10.99 13.55 L 12.00 13.69 L 13.01 13.55 L 13.94 13.16 L 14.75 12.55 L 15.36 11.74 L 15.75 10.81 L 15.90 9.69 L 15.90 4.20 A 1.70 1.70 0 0 1 19.30 4.20 L 19.30 9.91 L 19.07 11.69 L 18.33 13.46 L 17.17 14.97 L 15.66 16.13 L 13.89 16.87 L 12.00 17.11 L 10.11 16.87 L 8.34 16.13 L 6.83 14.97 L 5.67 13.46 L 4.93 11.69 L 4.70 9.91 L 4.70 4.20 A 1.70 1.70 0 0 1 8.10 4.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-underline-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.10 4.20 L 8.10 9.69 L 8.25 10.81 L 8.64 11.74 L 9.25 12.55 L 10.06 13.16 L 10.99 13.55 L 12.00 13.69 L 13.01 13.55 L 13.94 13.16 L 14.75 12.55 L 15.36 11.74 L 15.75 10.81 L 15.90 9.69 L 15.90 4.20 A 1.70 1.70 0 0 1 19.30 4.20 L 19.30 9.91 L 19.07 11.69 L 18.33 13.46 L 17.17 14.97 L 15.66 16.13 L 13.89 16.87 L 12.00 17.11 L 10.11 16.87 L 8.34 16.13 L 6.83 14.97 L 5.67 13.46 L 4.93 11.69 L 4.70 9.91 L 4.70 4.20 A 1.70 1.70 0 0 1 8.10 4.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-underline-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 18.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-underline-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16.5,
      x2: 0,
      y2: 23,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-underline-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.5,
      x2: 0,
      y2: 17.1,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-underline-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.5,
      x2: 0,
      y2: 11.55,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-underline-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.10 4.20 L 8.10 9.69 L 8.25 10.81 L 8.64 11.74 L 9.25 12.55 L 10.06 13.16 L 10.99 13.55 L 12.00 13.69 L 13.01 13.55 L 13.94 13.16 L 14.75 12.55 L 15.36 11.74 L 15.75 10.81 L 15.90 9.69 L 15.90 4.20 A 1.70 1.70 0 0 1 19.30 4.20 L 19.30 9.91 L 19.07 11.69 L 18.33 13.46 L 17.17 14.97 L 15.66 16.13 L 13.89 16.87 L 12.00 17.11 L 10.11 16.87 L 8.34 16.13 L 6.83 14.97 L 5.67 13.46 L 4.93 11.69 L 4.70 9.91 L 4.70 4.20 A 1.70 1.70 0 0 1 8.10 4.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-underline-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.00 5.20 L 9.00 10.70 L 9.15 11.86 L 9.56 12.84 L 10.21 13.69 L 11.06 14.34 L 12.04 14.75 L 13.10 14.89 L 14.16 14.75 L 15.14 14.34 L 15.99 13.69 L 16.64 12.84 L 17.05 11.86 L 17.20 10.70 L 17.20 5.20 A 1.50 1.50 0 0 1 20.20 5.20 L 20.20 10.90 L 19.97 12.64 L 19.26 14.36 L 18.13 15.83 L 16.66 16.96 L 14.94 17.67 L 13.10 17.91 L 11.26 17.67 L 9.54 16.96 L 8.07 15.83 L 6.94 14.36 L 6.23 12.64 L 6.00 10.90 L 6.00 5.20 A 1.50 1.50 0 0 1 9.00 5.20 Z',
          fill: 'url(#gicon-underline-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-underline-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.75 18.20 L 18.25 18.20 A 1.35 1.35 0 0 1 19.60 19.55 L 19.60 19.55 A 1.35 1.35 0 0 1 18.25 20.90 L 5.75 20.90 A 1.35 1.35 0 0 1 4.40 19.55 L 4.40 19.55 A 1.35 1.35 0 0 1 5.75 18.20 Z',
          fill: 'url(#gicon-underline-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-underline-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-underline-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.00 5.20 L 9.00 10.70 L 9.15 11.86 L 9.56 12.84 L 10.21 13.69 L 11.06 14.34 L 12.04 14.75 L 13.10 14.89 L 14.16 14.75 L 15.14 14.34 L 15.99 13.69 L 16.64 12.84 L 17.05 11.86 L 17.20 10.70 L 17.20 5.20 A 1.50 1.50 0 0 1 20.20 5.20 L 20.20 10.90 L 19.97 12.64 L 19.26 14.36 L 18.13 15.83 L 16.66 16.96 L 14.94 17.67 L 13.10 17.91 L 11.26 17.67 L 9.54 16.96 L 8.07 15.83 L 6.94 14.36 L 6.23 12.64 L 6.00 10.90 L 6.00 5.20 A 1.50 1.50 0 0 1 9.00 5.20 Z',
              fill: 'url(#gicon-underline-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 5.75 18.20 L 18.25 18.20 A 1.35 1.35 0 0 1 19.60 19.55 L 19.60 19.55 A 1.35 1.35 0 0 1 18.25 20.90 L 5.75 20.90 A 1.35 1.35 0 0 1 4.40 19.55 L 4.40 19.55 A 1.35 1.35 0 0 1 5.75 18.20 Z',
              fill: 'url(#gicon-underline-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.10 4.20 L 8.10 9.69 L 8.25 10.81 L 8.64 11.74 L 9.25 12.55 L 10.06 13.16 L 10.99 13.55 L 12.00 13.69 L 13.01 13.55 L 13.94 13.16 L 14.75 12.55 L 15.36 11.74 L 15.75 10.81 L 15.90 9.69 L 15.90 4.20 A 1.70 1.70 0 0 1 19.30 4.20 L 19.30 9.91 L 19.07 11.69 L 18.33 13.46 L 17.17 14.97 L 15.66 16.13 L 13.89 16.87 L 12.00 17.11 L 10.11 16.87 L 8.34 16.13 L 6.83 14.97 L 5.67 13.46 L 4.93 11.69 L 4.70 9.91 L 4.70 4.20 A 1.70 1.70 0 0 1 8.10 4.20 Z',
      fill: 'url(#gicon-underline-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-underline-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 8.10 4.20 L 8.10 9.69 L 8.25 10.81 L 8.64 11.74 L 9.25 12.55 L 10.06 13.16 L 10.99 13.55 L 12.00 13.69 L 13.01 13.55 L 13.94 13.16 L 14.75 12.55 L 15.36 11.74 L 15.75 10.81 L 15.90 9.69 L 15.90 4.20 A 1.70 1.70 0 0 1 19.30 4.20 L 19.30 9.91 L 19.07 11.69 L 18.33 13.46 L 17.17 14.97 L 15.66 16.13 L 13.89 16.87 L 12.00 17.11 L 10.11 16.87 L 8.34 16.13 L 6.83 14.97 L 5.67 13.46 L 4.93 11.69 L 4.70 9.91 L 4.70 4.20 A 1.70 1.70 0 0 1 8.10 4.20 Z',
          fill: 'none',
          stroke: 'url(#gicon-underline-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
