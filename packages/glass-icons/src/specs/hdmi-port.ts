import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'hdmi-port',
  name: 'HDMI port',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-hdmi-port-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-hdmi-port-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.00 10.40 L 17.00 10.40 A 1.20 1.20 0 0 1 18.20 11.60 L 18.20 12.60 A 1.20 1.20 0 0 1 17.00 13.80 L 7.00 13.80 A 1.20 1.20 0 0 1 5.80 12.60 L 5.80 11.60 A 1.20 1.20 0 0 1 7.00 10.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-hdmi-port-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.00 10.40 L 17.00 10.40 A 1.20 1.20 0 0 1 18.20 11.60 L 18.20 12.60 A 1.20 1.20 0 0 1 17.00 13.80 L 7.00 13.80 A 1.20 1.20 0 0 1 5.80 12.60 L 5.80 11.60 A 1.20 1.20 0 0 1 7.00 10.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hdmi-port-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 16.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hdmi-port-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.4,
      x2: 0,
      y2: 13.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hdmi-port-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.4,
      x2: 0,
      y2: 12.51,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-hdmi-port-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.60 9.20 Q 2.60 7.60 4.20 7.60 L 19.80 7.60 Q 21.40 7.60 21.40 9.20 L 21.40 12.20 Q 21.40 13.20 20.77 13.98 L 19.81 15.16 Q 18.80 16.40 17.20 16.40 L 6.80 16.40 Q 5.20 16.40 4.19 15.16 L 3.23 13.98 Q 2.60 13.20 2.60 12.20 Z',
          fill: 'url(#gicon-hdmi-port-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-hdmi-port-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-hdmi-port-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.60 9.20 Q 2.60 7.60 4.20 7.60 L 19.80 7.60 Q 21.40 7.60 21.40 9.20 L 21.40 12.20 Q 21.40 13.20 20.77 13.98 L 19.81 15.16 Q 18.80 16.40 17.20 16.40 L 6.80 16.40 Q 5.20 16.40 4.19 15.16 L 3.23 13.98 Q 2.60 13.20 2.60 12.20 Z',
              fill: 'url(#gicon-hdmi-port-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.00 10.40 L 17.00 10.40 A 1.20 1.20 0 0 1 18.20 11.60 L 18.20 12.60 A 1.20 1.20 0 0 1 17.00 13.80 L 7.00 13.80 A 1.20 1.20 0 0 1 5.80 12.60 L 5.80 11.60 A 1.20 1.20 0 0 1 7.00 10.40 Z',
      fill: 'url(#gicon-hdmi-port-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.00 10.40 L 17.00 10.40 A 1.20 1.20 0 0 1 18.20 11.60 L 18.20 12.60 A 1.20 1.20 0 0 1 17.00 13.80 L 7.00 13.80 A 1.20 1.20 0 0 1 5.80 12.60 L 5.80 11.60 A 1.20 1.20 0 0 1 7.00 10.40 Z M 7.00 11.15 A 0.45 0.45 0 0 0 6.55 11.60 L 6.55 12.60 A 0.45 0.45 0 0 0 7.00 13.05 L 17.00 13.05 A 0.45 0.45 0 0 0 17.45 12.60 L 17.45 11.60 A 0.45 0.45 0 0 0 17.00 11.15 Z',
      fill: 'url(#gicon-hdmi-port-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
