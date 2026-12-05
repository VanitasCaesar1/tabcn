import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'gamepad',
  name: 'Gamepad',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-gamepad-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-gamepad-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.70 6.00 L 16.30 6.00 A 5.50 5.50 0 0 1 21.80 11.50 L 21.80 12.30 A 5.50 5.50 0 0 1 16.30 17.80 L 7.70 17.80 A 5.50 5.50 0 0 1 2.20 12.30 L 2.20 11.50 A 5.50 5.50 0 0 1 7.70 6.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-gamepad-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.70 6.00 L 16.30 6.00 A 5.50 5.50 0 0 1 21.80 11.50 L 21.80 12.30 A 5.50 5.50 0 0 1 16.30 17.80 L 7.70 17.80 A 5.50 5.50 0 0 1 2.20 12.30 L 2.20 11.50 A 5.50 5.50 0 0 1 7.70 6.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gamepad-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.6,
      x2: 0,
      y2: 18.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gamepad-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gamepad-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 13.32,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-gamepad-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.55,
      x2: 0,
      y2: 14.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-gamepad-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.20 6.60 L 16.80 6.60 A 5.40 5.40 0 0 1 22.20 12.00 L 22.20 13.00 A 5.40 5.40 0 0 1 16.80 18.40 L 8.20 18.40 A 5.40 5.40 0 0 1 2.80 13.00 L 2.80 12.00 A 5.40 5.40 0 0 1 8.20 6.60 Z',
          fill: 'url(#gicon-gamepad-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-gamepad-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-gamepad-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.20 6.60 L 16.80 6.60 A 5.40 5.40 0 0 1 22.20 12.00 L 22.20 13.00 A 5.40 5.40 0 0 1 16.80 18.40 L 8.20 18.40 A 5.40 5.40 0 0 1 2.80 13.00 L 2.80 12.00 A 5.40 5.40 0 0 1 8.20 6.60 Z',
              fill: 'url(#gicon-gamepad-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.70 6.00 L 16.30 6.00 A 5.50 5.50 0 0 1 21.80 11.50 L 21.80 12.30 A 5.50 5.50 0 0 1 16.30 17.80 L 7.70 17.80 A 5.50 5.50 0 0 1 2.20 12.30 L 2.20 11.50 A 5.50 5.50 0 0 1 7.70 6.00 Z',
      fill: 'url(#gicon-gamepad-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.70 6.00 L 16.30 6.00 A 5.50 5.50 0 0 1 21.80 11.50 L 21.80 12.30 A 5.50 5.50 0 0 1 16.30 17.80 L 7.70 17.80 A 5.50 5.50 0 0 1 2.20 12.30 L 2.20 11.50 A 5.50 5.50 0 0 1 7.70 6.00 Z M 7.70 6.75 A 4.75 4.75 0 0 0 2.95 11.50 L 2.95 12.30 A 4.75 4.75 0 0 0 7.70 17.05 L 16.30 17.05 A 4.75 4.75 0 0 0 21.05 12.30 L 21.05 11.50 A 4.75 4.75 0 0 0 16.30 6.75 Z',
      fill: 'url(#gicon-gamepad-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.62 9.55 A 0.78 0.78 0 0 1 8.18 9.55 L 8.18 11.12 L 9.75 11.12 A 0.78 0.78 0 0 1 9.75 12.68 L 8.18 12.68 L 8.18 14.25 A 0.78 0.78 0 0 1 6.62 14.25 L 6.62 12.68 L 5.05 12.68 A 0.78 0.78 0 0 1 5.05 11.12 L 6.62 11.12 Z M 14.10 10.70 A 1.10 1.10 0 1 1 16.30 10.70 A 1.10 1.10 0 1 1 14.10 10.70 Z M 16.70 13.00 A 1.10 1.10 0 1 1 18.90 13.00 A 1.10 1.10 0 1 1 16.70 13.00 Z',
      fill: 'url(#gicon-gamepad-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
