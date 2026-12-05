import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'gamepad-2',
  name: 'Gamepad 2',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-gamepad-2-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-gamepad-2-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.05 9.18 Q 3.40 6.20 6.40 6.20 L 17.60 6.20 Q 20.60 6.20 20.95 9.18 L 21.50 13.82 Q 21.80 16.40 19.64 17.12 L 19.09 17.30 Q 17.00 18.00 15.83 16.20 L 15.00 14.92 Q 14.40 14.00 13.30 14.00 L 10.70 14.00 Q 9.60 14.00 9.00 14.92 L 8.17 16.20 Q 7.00 18.00 4.91 17.30 L 4.36 17.12 Q 2.20 16.40 2.50 13.82 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-gamepad-2-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.05 9.18 Q 3.40 6.20 6.40 6.20 L 17.60 6.20 Q 20.60 6.20 20.95 9.18 L 21.50 13.82 Q 21.80 16.40 19.64 17.12 L 19.09 17.30 Q 17.00 18.00 15.83 16.20 L 15.00 14.92 Q 14.40 14.00 13.30 14.00 L 10.70 14.00 Q 9.60 14.00 9.00 14.92 L 8.17 16.20 Q 7.00 18.00 4.91 17.30 L 4.36 17.12 Q 2.20 16.40 2.50 13.82 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gamepad-2-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 21.5,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gamepad-2-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gamepad-2-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 13.52,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gamepad-2-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.3,
      x2: 0,
      y2: 12.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-gamepad-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.87 10.98 Q 3.20 8.20 6.00 8.20 L 18.00 8.20 Q 20.80 8.20 21.13 10.98 L 21.69 15.62 Q 22.00 18.20 19.84 18.83 L 19.31 18.98 Q 17.20 19.60 16.03 17.80 L 15.25 16.61 Q 14.60 15.60 13.40 15.60 L 10.60 15.60 Q 9.40 15.60 8.75 16.61 L 7.97 17.80 Q 6.80 19.60 4.69 18.98 L 4.16 18.83 Q 2.00 18.20 2.31 15.62 Z',
          fill: 'url(#gicon-gamepad-2-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-gamepad-2-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-gamepad-2-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.87 10.98 Q 3.20 8.20 6.00 8.20 L 18.00 8.20 Q 20.80 8.20 21.13 10.98 L 21.69 15.62 Q 22.00 18.20 19.84 18.83 L 19.31 18.98 Q 17.20 19.60 16.03 17.80 L 15.25 16.61 Q 14.60 15.60 13.40 15.60 L 10.60 15.60 Q 9.40 15.60 8.75 16.61 L 7.97 17.80 Q 6.80 19.60 4.69 18.98 L 4.16 18.83 Q 2.00 18.20 2.31 15.62 Z',
              fill: 'url(#gicon-gamepad-2-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.05 9.18 Q 3.40 6.20 6.40 6.20 L 17.60 6.20 Q 20.60 6.20 20.95 9.18 L 21.50 13.82 Q 21.80 16.40 19.64 17.12 L 19.09 17.30 Q 17.00 18.00 15.83 16.20 L 15.00 14.92 Q 14.40 14.00 13.30 14.00 L 10.70 14.00 Q 9.60 14.00 9.00 14.92 L 8.17 16.20 Q 7.00 18.00 4.91 17.30 L 4.36 17.12 Q 2.20 16.40 2.50 13.82 Z',
      fill: 'url(#gicon-gamepad-2-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.05 9.18 Q 3.40 6.20 6.40 6.20 L 17.60 6.20 Q 20.60 6.20 20.95 9.18 L 21.50 13.82 Q 21.80 16.40 19.64 17.12 L 19.09 17.30 Q 17.00 18.00 15.83 16.20 L 15.00 14.92 Q 14.40 14.00 13.30 14.00 L 10.70 14.00 Q 9.60 14.00 9.00 14.92 L 8.17 16.20 Q 7.00 18.00 4.91 17.30 L 4.36 17.12 Q 2.20 16.40 2.50 13.82 Z M 3.26 13.82 Q 3.02 15.88 4.67 16.43 L 5.10 16.58 Q 6.69 17.11 7.60 15.70 L 8.88 13.73 Q 9.19 13.25 9.77 13.25 L 14.23 13.25 Q 14.81 13.25 15.12 13.73 L 16.40 15.70 Q 17.31 17.11 18.90 16.58 L 19.33 16.43 Q 20.98 15.88 20.74 13.82 L 20.22 9.41 Q 19.93 6.95 17.46 6.95 L 6.54 6.95 Q 4.07 6.95 3.78 9.41 Z',
      fill: 'url(#gicon-gamepad-2-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.68 8.30 A 0.72 0.72 0 0 1 8.12 8.30 L 8.12 9.68 L 9.50 9.68 A 0.72 0.72 0 0 1 9.50 11.12 L 8.12 11.12 L 8.12 12.50 A 0.72 0.72 0 0 1 6.68 12.50 L 6.68 11.12 L 5.30 11.12 A 0.72 0.72 0 0 1 5.30 9.68 L 6.68 9.68 Z M 14.15 9.60 A 1.05 1.05 0 1 1 16.25 9.60 A 1.05 1.05 0 1 1 14.15 9.60 Z M 16.75 11.20 A 1.05 1.05 0 1 1 18.85 11.20 A 1.05 1.05 0 1 1 16.75 11.20 Z',
      fill: 'url(#gicon-gamepad-2-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
