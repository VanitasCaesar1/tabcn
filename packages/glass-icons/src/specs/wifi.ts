import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'wifi',
  name: 'Wi-Fi',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-wifi-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-wifi-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.07 9.16 A 12.85 12.85 0 0 1 20.93 9.16 A 1.65 1.65 0 0 1 18.63 11.53 A 9.55 9.55 0 0 0 5.37 11.53 A 1.65 1.65 0 0 1 3.07 9.16 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-wifi-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.07 9.16 A 12.85 12.85 0 0 1 20.93 9.16 A 1.65 1.65 0 0 1 18.63 11.53 A 9.55 9.55 0 0 0 5.37 11.53 A 1.65 1.65 0 0 1 3.07 9.16 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wifi-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16.2,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wifi-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.8,
      x2: 0,
      y2: 15.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wifi-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.55,
      x2: 0,
      y2: 11.53,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wifi-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.55,
      x2: 0,
      y2: 9.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-wifi-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.00 18.20 A 2.00 2.00 0 1 1 14.00 18.20 A 2.00 2.00 0 1 1 10.00 18.20 Z',
          fill: 'url(#gicon-wifi-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wifi-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.63 13.03 A 7.60 7.60 0 0 1 17.37 13.03 A 1.40 1.40 0 0 1 15.39 15.01 A 4.80 4.80 0 0 0 8.61 15.01 A 1.40 1.40 0 0 1 6.63 13.03 Z',
          fill: 'url(#gicon-wifi-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wifi-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-wifi-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.00 18.20 A 2.00 2.00 0 1 1 14.00 18.20 A 2.00 2.00 0 1 1 10.00 18.20 Z',
              fill: 'url(#gicon-wifi-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 6.63 13.03 A 7.60 7.60 0 0 1 17.37 13.03 A 1.40 1.40 0 0 1 15.39 15.01 A 4.80 4.80 0 0 0 8.61 15.01 A 1.40 1.40 0 0 1 6.63 13.03 Z',
              fill: 'url(#gicon-wifi-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.07 9.16 A 12.85 12.85 0 0 1 20.93 9.16 A 1.65 1.65 0 0 1 18.63 11.53 A 9.55 9.55 0 0 0 5.37 11.53 A 1.65 1.65 0 0 1 3.07 9.16 Z',
      fill: 'url(#gicon-wifi-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.07 9.16 A 12.85 12.85 0 0 1 20.93 9.16 A 1.65 1.65 0 0 1 18.63 11.53 A 9.55 9.55 0 0 0 5.37 11.53 A 1.65 1.65 0 0 1 3.07 9.16 Z M 3.59 9.70 A 0.90 0.90 0 0 0 4.85 10.99 A 10.30 10.30 0 0 1 19.15 10.99 A 0.90 0.90 0 0 0 20.41 9.70 A 12.10 12.10 0 0 0 3.59 9.70 Z',
      fill: 'url(#gicon-wifi-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
