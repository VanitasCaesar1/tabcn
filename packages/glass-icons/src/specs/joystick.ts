import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'joystick',
  name: 'Joystick',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-joystick-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-joystick-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.50 7.20 A 4.50 4.50 0 1 1 16.50 7.20 A 4.50 4.50 0 1 1 7.50 7.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-joystick-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.50 7.20 A 4.50 4.50 0 1 1 16.50 7.20 A 4.50 4.50 0 1 1 7.50 7.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-joystick-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-joystick-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.7,
      x2: 0,
      y2: 11.7,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-joystick-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.7,
      x2: 0,
      y2: 8.28,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-joystick-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.00 14.80 L 18.00 14.80 A 2.40 2.40 0 0 1 20.40 17.20 L 20.40 18.60 A 2.40 2.40 0 0 1 18.00 21.00 L 6.00 21.00 A 2.40 2.40 0 0 1 3.60 18.60 L 3.60 17.20 A 2.40 2.40 0 0 1 6.00 14.80 Z M 10.65 9.40 L 10.65 15.80 A 1.35 1.35 0 0 0 13.35 15.80 L 13.35 9.40 A 1.35 1.35 0 0 0 10.65 9.40 Z M 6.50 12.80 L 7.90 12.80 A 1.10 1.10 0 0 1 9.00 13.90 L 9.00 14.30 A 1.10 1.10 0 0 1 7.90 15.40 L 6.50 15.40 A 1.10 1.10 0 0 1 5.40 14.30 L 5.40 13.90 A 1.10 1.10 0 0 1 6.50 12.80 Z',
          fill: 'url(#gicon-joystick-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-joystick-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-joystick-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.00 14.80 L 18.00 14.80 A 2.40 2.40 0 0 1 20.40 17.20 L 20.40 18.60 A 2.40 2.40 0 0 1 18.00 21.00 L 6.00 21.00 A 2.40 2.40 0 0 1 3.60 18.60 L 3.60 17.20 A 2.40 2.40 0 0 1 6.00 14.80 Z M 10.65 9.40 L 10.65 15.80 A 1.35 1.35 0 0 0 13.35 15.80 L 13.35 9.40 A 1.35 1.35 0 0 0 10.65 9.40 Z M 6.50 12.80 L 7.90 12.80 A 1.10 1.10 0 0 1 9.00 13.90 L 9.00 14.30 A 1.10 1.10 0 0 1 7.90 15.40 L 6.50 15.40 A 1.10 1.10 0 0 1 5.40 14.30 L 5.40 13.90 A 1.10 1.10 0 0 1 6.50 12.80 Z',
              fill: 'url(#gicon-joystick-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.50 7.20 A 4.50 4.50 0 1 1 16.50 7.20 A 4.50 4.50 0 1 1 7.50 7.20 Z',
      fill: 'url(#gicon-joystick-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.50 7.20 A 4.50 4.50 0 1 1 16.50 7.20 A 4.50 4.50 0 1 1 7.50 7.20 Z M 8.25 7.20 A 3.75 3.75 0 1 0 15.75 7.20 A 3.75 3.75 0 1 0 8.25 7.20 Z',
      fill: 'url(#gicon-joystick-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
