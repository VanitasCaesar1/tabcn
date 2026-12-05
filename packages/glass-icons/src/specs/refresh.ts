import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'refresh',
  name: 'Refresh',
  category: 'Arrows & navigation',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-refresh-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-refresh-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.35 9.19 A 9.10 9.10 0 0 1 18.32 5.45 L 19.57 4.16 L 19.43 10.42 L 14.99 8.91 L 16.24 7.61 A 6.10 6.10 0 0 0 6.20 10.11 A 1.50 1.50 0 0 1 3.35 9.19 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-refresh-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.35 9.19 A 9.10 9.10 0 0 1 18.32 5.45 L 19.57 4.16 L 19.43 10.42 L 14.99 8.91 L 16.24 7.61 A 6.10 6.10 0 0 0 6.20 10.11 A 1.50 1.50 0 0 1 3.35 9.19 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-refresh-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 24.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-refresh-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 14,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-refresh-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.1,
      x2: 0,
      y2: 11.11,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-refresh-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.1,
      x2: 0,
      y2: 7.3,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-refresh-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.35 9.19 A 9.10 9.10 0 0 1 18.32 5.45 L 19.57 4.16 L 19.43 10.42 L 14.99 8.91 L 16.24 7.61 A 6.10 6.10 0 0 0 6.20 10.11 A 1.50 1.50 0 0 1 3.35 9.19 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-refresh-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 20.51 14.77 A 8.95 8.95 0 0 1 5.78 18.44 L 4.53 19.73 L 4.57 13.58 L 8.91 15.20 L 7.66 16.50 A 6.25 6.25 0 0 0 17.94 13.93 A 1.35 1.35 0 0 1 20.51 14.77 Z',
          fill: 'url(#gicon-refresh-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-refresh-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.78 8.61 A 8.75 8.75 0 0 1 18.08 5.31 L 19.05 4.30 L 19.37 9.76 L 15.51 7.97 L 16.48 6.96 A 6.45 6.45 0 0 0 5.94 9.39 A 1.15 1.15 0 0 1 3.78 8.61 Z',
          fill: 'url(#gicon-refresh-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-refresh-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-refresh-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 20.51 14.77 A 8.95 8.95 0 0 1 5.78 18.44 L 4.53 19.73 L 4.57 13.58 L 8.91 15.20 L 7.66 16.50 A 6.25 6.25 0 0 0 17.94 13.93 A 1.35 1.35 0 0 1 20.51 14.77 Z',
              fill: 'url(#gicon-refresh-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 3.78 8.61 A 8.75 8.75 0 0 1 18.08 5.31 L 19.05 4.30 L 19.37 9.76 L 15.51 7.97 L 16.48 6.96 A 6.45 6.45 0 0 0 5.94 9.39 A 1.15 1.15 0 0 1 3.78 8.61 Z',
              fill: 'url(#gicon-refresh-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.35 9.19 A 9.10 9.10 0 0 1 18.32 5.45 L 19.57 4.16 L 19.43 10.42 L 14.99 8.91 L 16.24 7.61 A 6.10 6.10 0 0 0 6.20 10.11 A 1.50 1.50 0 0 1 3.35 9.19 Z',
      fill: 'url(#gicon-refresh-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-refresh-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 3.35 9.19 A 9.10 9.10 0 0 1 18.32 5.45 L 19.57 4.16 L 19.43 10.42 L 14.99 8.91 L 16.24 7.61 A 6.10 6.10 0 0 0 6.20 10.11 A 1.50 1.50 0 0 1 3.35 9.19 Z',
          fill: 'none',
          stroke: 'url(#gicon-refresh-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
