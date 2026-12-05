import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'wifi-zero',
  name: 'Wifi zero',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-wifi-zero-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-wifi-zero-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.55 18.00 A 2.45 2.45 0 1 1 14.45 18.00 A 2.45 2.45 0 1 1 9.55 18.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-wifi-zero-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.55 18.00 A 2.45 2.45 0 1 1 14.45 18.00 A 2.45 2.45 0 1 1 9.55 18.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wifi-zero-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.5,
      x2: 0,
      y2: 12,
      stops: [
        { stopColor: '#55555a', stopOpacity: 1 },
        { offset: '1', stopColor: '#252529', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wifi-zero-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16.1,
      x2: 0,
      y2: 21.1,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wifi-zero-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.55,
      x2: 0,
      y2: 20.45,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-wifi-zero-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.55,
      x2: 0,
      y2: 18.59,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-wifi-zero-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.69 7.36 A 13.50 13.50 0 0 1 20.31 7.36 A 1.10 1.10 0 0 1 18.96 9.10 A 11.30 11.30 0 0 0 5.04 9.10 A 1.10 1.10 0 0 1 3.69 7.36 Z M 6.27 10.67 A 9.30 9.30 0 0 1 17.73 10.67 A 1.10 1.10 0 0 1 16.37 12.41 A 7.10 7.10 0 0 0 7.63 12.41 A 1.10 1.10 0 0 1 6.27 10.67 Z',
          fill: 'url(#gicon-wifi-zero-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wifi-zero-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.15 18.60 A 2.45 2.45 0 1 1 15.05 18.60 A 2.45 2.45 0 1 1 10.15 18.60 Z',
          fill: 'url(#gicon-wifi-zero-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-wifi-zero-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-wifi-zero-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.69 7.36 A 13.50 13.50 0 0 1 20.31 7.36 A 1.10 1.10 0 0 1 18.96 9.10 A 11.30 11.30 0 0 0 5.04 9.10 A 1.10 1.10 0 0 1 3.69 7.36 Z M 6.27 10.67 A 9.30 9.30 0 0 1 17.73 10.67 A 1.10 1.10 0 0 1 16.37 12.41 A 7.10 7.10 0 0 0 7.63 12.41 A 1.10 1.10 0 0 1 6.27 10.67 Z',
              fill: 'url(#gicon-wifi-zero-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 10.15 18.60 A 2.45 2.45 0 1 1 15.05 18.60 A 2.45 2.45 0 1 1 10.15 18.60 Z',
              fill: 'url(#gicon-wifi-zero-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.55 18.00 A 2.45 2.45 0 1 1 14.45 18.00 A 2.45 2.45 0 1 1 9.55 18.00 Z',
      fill: 'url(#gicon-wifi-zero-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.55 18.00 A 2.45 2.45 0 1 1 14.45 18.00 A 2.45 2.45 0 1 1 9.55 18.00 Z M 10.30 18.00 A 1.70 1.70 0 1 0 13.70 18.00 A 1.70 1.70 0 1 0 10.30 18.00 Z',
      fill: 'url(#gicon-wifi-zero-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
