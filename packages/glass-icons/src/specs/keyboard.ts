import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'keyboard',
  name: 'Keyboard',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-keyboard-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-keyboard-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.20 6.20 L 17.40 6.20 A 3.20 3.20 0 0 1 20.60 9.40 L 20.60 15.80 A 3.20 3.20 0 0 1 17.40 19.00 L 5.20 19.00 A 3.20 3.20 0 0 1 2.00 15.80 L 2.00 9.40 A 3.20 3.20 0 0 1 5.20 6.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-keyboard-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.20 6.20 L 17.40 6.20 A 3.20 3.20 0 0 1 20.60 9.40 L 20.60 15.80 A 3.20 3.20 0 0 1 17.40 19.00 L 5.20 19.00 A 3.20 3.20 0 0 1 2.00 15.80 L 2.00 9.40 A 3.20 3.20 0 0 1 5.20 6.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-keyboard-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 17,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-keyboard-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 19,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-keyboard-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 14.14,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-keyboard-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9,
      x2: 0,
      y2: 17.05,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-keyboard-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.60 4.40 L 18.60 4.40 A 3.20 3.20 0 0 1 21.80 7.60 L 21.80 13.80 A 3.20 3.20 0 0 1 18.60 17.00 L 6.60 17.00 A 3.20 3.20 0 0 1 3.40 13.80 L 3.40 7.60 A 3.20 3.20 0 0 1 6.60 4.40 Z',
          fill: 'url(#gicon-keyboard-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-keyboard-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-keyboard-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.60 4.40 L 18.60 4.40 A 3.20 3.20 0 0 1 21.80 7.60 L 21.80 13.80 A 3.20 3.20 0 0 1 18.60 17.00 L 6.60 17.00 A 3.20 3.20 0 0 1 3.40 13.80 L 3.40 7.60 A 3.20 3.20 0 0 1 6.60 4.40 Z',
              fill: 'url(#gicon-keyboard-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.20 6.20 L 17.40 6.20 A 3.20 3.20 0 0 1 20.60 9.40 L 20.60 15.80 A 3.20 3.20 0 0 1 17.40 19.00 L 5.20 19.00 A 3.20 3.20 0 0 1 2.00 15.80 L 2.00 9.40 A 3.20 3.20 0 0 1 5.20 6.20 Z',
      fill: 'url(#gicon-keyboard-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 6.20 L 17.40 6.20 A 3.20 3.20 0 0 1 20.60 9.40 L 20.60 15.80 A 3.20 3.20 0 0 1 17.40 19.00 L 5.20 19.00 A 3.20 3.20 0 0 1 2.00 15.80 L 2.00 9.40 A 3.20 3.20 0 0 1 5.20 6.20 Z M 5.20 6.95 A 2.45 2.45 0 0 0 2.75 9.40 L 2.75 15.80 A 2.45 2.45 0 0 0 5.20 18.25 L 17.40 18.25 A 2.45 2.45 0 0 0 19.85 15.80 L 19.85 9.40 A 2.45 2.45 0 0 0 17.40 6.95 Z',
      fill: 'url(#gicon-keyboard-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.20 9.00 L 6.10 9.00 A 0.70 0.70 0 0 1 6.80 9.70 L 6.80 10.30 A 0.70 0.70 0 0 1 6.10 11.00 L 5.20 11.00 A 0.70 0.70 0 0 1 4.50 10.30 L 4.50 9.70 A 0.70 0.70 0 0 1 5.20 9.00 Z M 8.70 9.00 L 9.60 9.00 A 0.70 0.70 0 0 1 10.30 9.70 L 10.30 10.30 A 0.70 0.70 0 0 1 9.60 11.00 L 8.70 11.00 A 0.70 0.70 0 0 1 8.00 10.30 L 8.00 9.70 A 0.70 0.70 0 0 1 8.70 9.00 Z M 12.20 9.00 L 13.10 9.00 A 0.70 0.70 0 0 1 13.80 9.70 L 13.80 10.30 A 0.70 0.70 0 0 1 13.10 11.00 L 12.20 11.00 A 0.70 0.70 0 0 1 11.50 10.30 L 11.50 9.70 A 0.70 0.70 0 0 1 12.20 9.00 Z M 15.70 9.00 L 16.60 9.00 A 0.70 0.70 0 0 1 17.30 9.70 L 17.30 10.30 A 0.70 0.70 0 0 1 16.60 11.00 L 15.70 11.00 A 0.70 0.70 0 0 1 15.00 10.30 L 15.00 9.70 A 0.70 0.70 0 0 1 15.70 9.00 Z M 5.20 12.10 L 6.10 12.10 A 0.70 0.70 0 0 1 6.80 12.80 L 6.80 13.40 A 0.70 0.70 0 0 1 6.10 14.10 L 5.20 14.10 A 0.70 0.70 0 0 1 4.50 13.40 L 4.50 12.80 A 0.70 0.70 0 0 1 5.20 12.10 Z M 8.70 12.10 L 9.60 12.10 A 0.70 0.70 0 0 1 10.30 12.80 L 10.30 13.40 A 0.70 0.70 0 0 1 9.60 14.10 L 8.70 14.10 A 0.70 0.70 0 0 1 8.00 13.40 L 8.00 12.80 A 0.70 0.70 0 0 1 8.70 12.10 Z M 12.20 12.10 L 13.10 12.10 A 0.70 0.70 0 0 1 13.80 12.80 L 13.80 13.40 A 0.70 0.70 0 0 1 13.10 14.10 L 12.20 14.10 A 0.70 0.70 0 0 1 11.50 13.40 L 11.50 12.80 A 0.70 0.70 0 0 1 12.20 12.10 Z M 15.70 12.10 L 16.60 12.10 A 0.70 0.70 0 0 1 17.30 12.80 L 17.30 13.40 A 0.70 0.70 0 0 1 16.60 14.10 L 15.70 14.10 A 0.70 0.70 0 0 1 15.00 13.40 L 15.00 12.80 A 0.70 0.70 0 0 1 15.70 12.10 Z M 7.40 15.20 L 15.20 15.20 A 0.90 0.90 0 0 1 16.10 16.10 L 16.10 16.15 A 0.90 0.90 0 0 1 15.20 17.05 L 7.40 17.05 A 0.90 0.90 0 0 1 6.50 16.15 L 6.50 16.10 A 0.90 0.90 0 0 1 7.40 15.20 Z',
      fill: 'url(#gicon-keyboard-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
