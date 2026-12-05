import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'ethernet-port',
  name: 'Ethernet port',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-ethernet-port-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-ethernet-port-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.80 4.60 L 17.20 4.60 A 2.80 2.80 0 0 1 20.00 7.40 L 20.00 16.60 A 2.80 2.80 0 0 1 17.20 19.40 L 6.80 19.40 A 2.80 2.80 0 0 1 4.00 16.60 L 4.00 7.40 A 2.80 2.80 0 0 1 6.80 4.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-ethernet-port-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.80 4.60 L 17.20 4.60 A 2.80 2.80 0 0 1 20.00 7.40 L 20.00 16.60 A 2.80 2.80 0 0 1 17.20 19.40 L 6.80 19.40 A 2.80 2.80 0 0 1 4.00 16.60 L 4.00 7.40 A 2.80 2.80 0 0 1 6.80 4.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ethernet-port-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ethernet-port-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 19.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ethernet-port-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.6,
      x2: 0,
      y2: 13.78,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ethernet-port-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 17,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ethernet-port-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 10.8,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-ethernet-port-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.20 3.00 L 17.80 3.00 A 3.80 3.80 0 0 1 21.60 6.80 L 21.60 17.20 A 3.80 3.80 0 0 1 17.80 21.00 L 6.20 21.00 A 3.80 3.80 0 0 1 2.40 17.20 L 2.40 6.80 A 3.80 3.80 0 0 1 6.20 3.00 Z',
          fill: 'url(#gicon-ethernet-port-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-ethernet-port-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-ethernet-port-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.20 3.00 L 17.80 3.00 A 3.80 3.80 0 0 1 21.60 6.80 L 21.60 17.20 A 3.80 3.80 0 0 1 17.80 21.00 L 6.20 21.00 A 3.80 3.80 0 0 1 2.40 17.20 L 2.40 6.80 A 3.80 3.80 0 0 1 6.20 3.00 Z',
              fill: 'url(#gicon-ethernet-port-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.80 4.60 L 17.20 4.60 A 2.80 2.80 0 0 1 20.00 7.40 L 20.00 16.60 A 2.80 2.80 0 0 1 17.20 19.40 L 6.80 19.40 A 2.80 2.80 0 0 1 4.00 16.60 L 4.00 7.40 A 2.80 2.80 0 0 1 6.80 4.60 Z',
      fill: 'url(#gicon-ethernet-port-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.80 4.60 L 17.20 4.60 A 2.80 2.80 0 0 1 20.00 7.40 L 20.00 16.60 A 2.80 2.80 0 0 1 17.20 19.40 L 6.80 19.40 A 2.80 2.80 0 0 1 4.00 16.60 L 4.00 7.40 A 2.80 2.80 0 0 1 6.80 4.60 Z M 6.80 5.35 A 2.05 2.05 0 0 0 4.75 7.40 L 4.75 16.60 A 2.05 2.05 0 0 0 6.80 18.65 L 17.20 18.65 A 2.05 2.05 0 0 0 19.25 16.60 L 19.25 7.40 A 2.05 2.05 0 0 0 17.20 5.35 Z',
      fill: 'url(#gicon-ethernet-port-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.80 9.30 Q 6.80 8.20 7.90 8.20 L 16.10 8.20 Q 17.20 8.20 17.20 9.30 L 17.20 13.80 Q 17.20 14.80 16.21 14.80 L 15.60 14.80 Q 15.00 14.80 15.00 15.40 L 15.00 16.10 Q 15.00 17.00 14.10 17.00 L 9.90 17.00 Q 9.00 17.00 9.00 16.10 L 9.00 15.40 Q 9.00 14.80 8.40 14.80 L 7.79 14.80 Q 6.80 14.80 6.80 13.80 Z',
      fill: 'url(#gicon-ethernet-port-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.30 8.20 L 9.50 8.20 A 0.50 0.50 0 0 1 10.00 8.70 L 10.00 10.30 A 0.50 0.50 0 0 1 9.50 10.80 L 9.30 10.80 A 0.50 0.50 0 0 1 8.80 10.30 L 8.80 8.70 A 0.50 0.50 0 0 1 9.30 8.20 Z M 11.90 8.20 L 12.10 8.20 A 0.50 0.50 0 0 1 12.60 8.70 L 12.60 10.30 A 0.50 0.50 0 0 1 12.10 10.80 L 11.90 10.80 A 0.50 0.50 0 0 1 11.40 10.30 L 11.40 8.70 A 0.50 0.50 0 0 1 11.90 8.20 Z M 14.50 8.20 L 14.70 8.20 A 0.50 0.50 0 0 1 15.20 8.70 L 15.20 10.30 A 0.50 0.50 0 0 1 14.70 10.80 L 14.50 10.80 A 0.50 0.50 0 0 1 14.00 10.30 L 14.00 8.70 A 0.50 0.50 0 0 1 14.50 8.20 Z',
      fill: 'url(#gicon-ethernet-port-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
