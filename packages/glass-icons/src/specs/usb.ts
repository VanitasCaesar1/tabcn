import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'usb',
  name: 'USB',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-usb-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-usb-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.40 7.60 L 14.60 7.60 A 4.20 4.20 0 0 1 18.80 11.80 L 18.80 17.40 A 4.20 4.20 0 0 1 14.60 21.60 L 9.40 21.60 A 4.20 4.20 0 0 1 5.20 17.40 L 5.20 11.80 A 4.20 4.20 0 0 1 9.40 7.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-usb-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.40 7.60 L 14.60 7.60 A 4.20 4.20 0 0 1 18.80 11.80 L 18.80 17.40 A 4.20 4.20 0 0 1 14.60 21.60 L 9.40 21.60 A 4.20 4.20 0 0 1 5.20 17.40 L 5.20 11.80 A 4.20 4.20 0 0 1 9.40 7.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-usb-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 8.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-usb-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-usb-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 16.28,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-usb-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.1,
      x2: 0,
      y2: 6.1,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-usb-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.2,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-usb-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.00 2.40 L 15.00 2.40 A 1.60 1.60 0 0 1 16.60 4.00 L 16.60 7.00 A 1.60 1.60 0 0 1 15.00 8.60 L 9.00 8.60 A 1.60 1.60 0 0 1 7.40 7.00 L 7.40 4.00 A 1.60 1.60 0 0 1 9.00 2.40 Z',
          fill: 'url(#gicon-usb-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-usb-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-usb-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.00 2.40 L 15.00 2.40 A 1.60 1.60 0 0 1 16.60 4.00 L 16.60 7.00 A 1.60 1.60 0 0 1 15.00 8.60 L 9.00 8.60 A 1.60 1.60 0 0 1 7.40 7.00 L 7.40 4.00 A 1.60 1.60 0 0 1 9.00 2.40 Z',
              fill: 'url(#gicon-usb-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.40 7.60 L 14.60 7.60 A 4.20 4.20 0 0 1 18.80 11.80 L 18.80 17.40 A 4.20 4.20 0 0 1 14.60 21.60 L 9.40 21.60 A 4.20 4.20 0 0 1 5.20 17.40 L 5.20 11.80 A 4.20 4.20 0 0 1 9.40 7.60 Z',
      fill: 'url(#gicon-usb-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.40 7.60 L 14.60 7.60 A 4.20 4.20 0 0 1 18.80 11.80 L 18.80 17.40 A 4.20 4.20 0 0 1 14.60 21.60 L 9.40 21.60 A 4.20 4.20 0 0 1 5.20 17.40 L 5.20 11.80 A 4.20 4.20 0 0 1 9.40 7.60 Z M 9.40 8.35 A 3.45 3.45 0 0 0 5.95 11.80 L 5.95 17.40 A 3.45 3.45 0 0 0 9.40 20.85 L 14.60 20.85 A 3.45 3.45 0 0 0 18.05 17.40 L 18.05 11.80 A 3.45 3.45 0 0 0 14.60 8.35 Z',
      fill: 'url(#gicon-usb-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.60 4.10 L 10.40 4.10 A 0.60 0.60 0 0 1 11.00 4.70 L 11.00 5.50 A 0.60 0.60 0 0 1 10.40 6.10 L 9.60 6.10 A 0.60 0.60 0 0 1 9.00 5.50 L 9.00 4.70 A 0.60 0.60 0 0 1 9.60 4.10 Z M 13.60 4.10 L 14.40 4.10 A 0.60 0.60 0 0 1 15.00 4.70 L 15.00 5.50 A 0.60 0.60 0 0 1 14.40 6.10 L 13.60 6.10 A 0.60 0.60 0 0 1 13.00 5.50 L 13.00 4.70 A 0.60 0.60 0 0 1 13.60 4.10 Z',
      fill: 'url(#gicon-usb-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.40 12.20 L 14.60 12.20 A 0.80 0.80 0 0 1 15.40 13.00 L 15.40 13.00 A 0.80 0.80 0 0 1 14.60 13.80 L 9.40 13.80 A 0.80 0.80 0 0 1 8.60 13.00 L 8.60 13.00 A 0.80 0.80 0 0 1 9.40 12.20 Z M 9.40 15.20 L 14.60 15.20 A 0.80 0.80 0 0 1 15.40 16.00 L 15.40 16.00 A 0.80 0.80 0 0 1 14.60 16.80 L 9.40 16.80 A 0.80 0.80 0 0 1 8.60 16.00 L 8.60 16.00 A 0.80 0.80 0 0 1 9.40 15.20 Z',
      fill: 'url(#gicon-usb-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
