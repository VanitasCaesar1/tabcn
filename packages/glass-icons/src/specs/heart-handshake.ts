import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'heart-handshake',
  name: 'Heart handshake',
  category: 'Health',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-heart-handshake-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-heart-handshake-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M7.15 6.22C8.82 6.22 10.35 6.97 11.39 8.21C12.42 6.97 13.96 6.22 15.62 6.22C18.69 6.22 21.2 8.73 21.2 11.81C21.2 16.21 16.99 18.75 12.07 20.32C11.63 20.47 11.15 20.47 10.7 20.32C5.79 18.75 1.58 16.21 1.58 11.81C1.58 8.73 4.08 6.22 7.15 6.22Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-heart-handshake-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M7.15 6.22C8.82 6.22 10.35 6.97 11.39 8.21C12.42 6.97 13.96 6.22 15.62 6.22C18.69 6.22 21.2 8.73 21.2 11.81C21.2 16.21 16.99 18.75 12.07 20.32C11.63 20.47 11.15 20.47 10.7 20.32C5.79 18.75 1.58 16.21 1.58 11.81C1.58 8.73 4.08 6.22 7.15 6.22Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-heart-handshake-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.32,
      x2: 0,
      y2: 18.23,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-heart-handshake-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.22,
      x2: 0,
      y2: 20.55,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-heart-handshake-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.22,
      x2: 0,
      y2: 15.1,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-heart-handshake-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.2,
      x2: 0,
      y2: 15.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-heart-handshake-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M8.4 3.32C10.15 3.32 11.77 4.1 12.87 5.39C13.97 4.1 15.6 3.32 17.34 3.32C20.57 3.32 23.2 5.95 23.2 9.18C23.2 13.78 18.78 16.44 13.59 18.08C13.12 18.23 12.63 18.23 12.16 18.08C6.97 16.44 2.55 13.78 2.55 9.18C2.55 5.95 5.17 3.32 8.4 3.32Z',
          fill: 'url(#gicon-heart-handshake-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-heart-handshake-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-heart-handshake-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M8.4 3.32C10.15 3.32 11.77 4.1 12.87 5.39C13.97 4.1 15.6 3.32 17.34 3.32C20.57 3.32 23.2 5.95 23.2 9.18C23.2 13.78 18.78 16.44 13.59 18.08C13.12 18.23 12.63 18.23 12.16 18.08C6.97 16.44 2.55 13.78 2.55 9.18C2.55 5.95 5.17 3.32 8.4 3.32Z',
              fill: 'url(#gicon-heart-handshake-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M7.15 6.22C8.82 6.22 10.35 6.97 11.39 8.21C12.42 6.97 13.96 6.22 15.62 6.22C18.69 6.22 21.2 8.73 21.2 11.81C21.2 16.21 16.99 18.75 12.07 20.32C11.63 20.47 11.15 20.47 10.7 20.32C5.79 18.75 1.58 16.21 1.58 11.81C1.58 8.73 4.08 6.22 7.15 6.22Z',
      fill: 'url(#gicon-heart-handshake-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M7.15 6.97C4.5 6.97 2.33 9.14 2.33 11.81C2.33 15.67 6.08 18.05 10.93 19.6C11.23 19.69 11.55 19.69 11.85 19.6C16.7 18.05 20.45 15.67 20.45 11.81C20.45 9.14 18.28 6.97 15.62 6.97C14.1 6.97 12.69 7.69 11.8 8.87A0.52 0.52 0 0 1 10.97 8.87C10.08 7.69 8.67 6.97 7.15 6.97Z',
      fill: 'url(#gicon-heart-handshake-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.71 11.89 L 10.80 13.98 L 14.29 10.49 A 0.72 0.72 0 0 1 15.31 11.51 L 10.80 16.02 L 7.69 12.91 A 0.72 0.72 0 0 1 8.71 11.89 Z M 12.09 11.71 L 14.09 13.71 A 0.70 0.70 0 0 1 13.11 14.69 L 11.11 12.69 A 0.70 0.70 0 0 1 12.09 11.71 Z',
      fill: 'url(#gicon-heart-handshake-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
