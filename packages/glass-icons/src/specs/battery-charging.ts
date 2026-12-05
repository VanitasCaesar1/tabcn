import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'battery-charging',
  name: 'Battery charging',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-battery-charging-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-battery-charging-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.45 5.65 L 16.15 5.65 A 3.45 3.45 0 0 1 19.60 9.10 L 19.60 14.90 A 3.45 3.45 0 0 1 16.15 18.35 L 5.45 18.35 A 3.45 3.45 0 0 1 2.00 14.90 L 2.00 9.10 A 3.45 3.45 0 0 1 5.45 5.65 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-battery-charging-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.45 5.65 L 16.15 5.65 A 3.45 3.45 0 0 1 19.60 9.10 L 19.60 14.90 A 3.45 3.45 0 0 1 16.15 18.35 L 5.45 18.35 A 3.45 3.45 0 0 1 2.00 14.90 L 2.00 9.10 A 3.45 3.45 0 0 1 5.45 5.65 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-battery-charging-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.4,
      x2: 0,
      y2: 14.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-battery-charging-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.65,
      x2: 0,
      y2: 18.35,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-battery-charging-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.65,
      x2: 0,
      y2: 13.52,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-battery-charging-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.1,
      x2: 0,
      y2: 16,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-battery-charging-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 19.95 9.40 L 20.65 9.40 A 1.35 1.35 0 0 1 22.00 10.75 L 22.00 13.25 A 1.35 1.35 0 0 1 20.65 14.60 L 19.95 14.60 A 1.35 1.35 0 0 1 18.60 13.25 L 18.60 10.75 A 1.35 1.35 0 0 1 19.95 9.40 Z',
          fill: 'url(#gicon-battery-charging-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-battery-charging-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-battery-charging-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 19.95 9.40 L 20.65 9.40 A 1.35 1.35 0 0 1 22.00 10.75 L 22.00 13.25 A 1.35 1.35 0 0 1 20.65 14.60 L 19.95 14.60 A 1.35 1.35 0 0 1 18.60 13.25 L 18.60 10.75 A 1.35 1.35 0 0 1 19.95 9.40 Z',
              fill: 'url(#gicon-battery-charging-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.45 5.65 L 16.15 5.65 A 3.45 3.45 0 0 1 19.60 9.10 L 19.60 14.90 A 3.45 3.45 0 0 1 16.15 18.35 L 5.45 18.35 A 3.45 3.45 0 0 1 2.00 14.90 L 2.00 9.10 A 3.45 3.45 0 0 1 5.45 5.65 Z',
      fill: 'url(#gicon-battery-charging-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.45 5.65 L 16.15 5.65 A 3.45 3.45 0 0 1 19.60 9.10 L 19.60 14.90 A 3.45 3.45 0 0 1 16.15 18.35 L 5.45 18.35 A 3.45 3.45 0 0 1 2.00 14.90 L 2.00 9.10 A 3.45 3.45 0 0 1 5.45 5.65 Z M 5.45 6.40 A 2.70 2.70 0 0 0 2.75 9.10 L 2.75 14.90 A 2.70 2.70 0 0 0 5.45 17.60 L 16.15 17.60 A 2.70 2.70 0 0 0 18.85 14.90 L 18.85 9.10 A 2.70 2.70 0 0 0 16.15 6.40 Z',
      fill: 'url(#gicon-battery-charging-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.65 8.60 L 6.05 8.60 A 1.05 1.05 0 0 1 7.10 9.65 L 7.10 14.35 A 1.05 1.05 0 0 1 6.05 15.40 L 5.65 15.40 A 1.05 1.05 0 0 1 4.60 14.35 L 4.60 9.65 A 1.05 1.05 0 0 1 5.65 8.60 Z M 12.58 8.54 Q 12.90 8.10 13.21 8.23 L 13.29 8.27 Q 13.60 8.40 13.54 8.95 L 13.33 10.85 Q 13.30 11.10 13.55 11.10 L 14.55 11.10 Q 15.20 11.10 14.82 11.63 L 12.02 15.55 Q 11.70 16.00 11.38 15.82 L 11.31 15.78 Q 11.00 15.60 11.06 15.05 L 11.27 13.15 Q 11.30 12.90 11.05 12.90 L 10.05 12.90 Q 9.40 12.90 9.78 12.37 Z',
      fill: 'url(#gicon-battery-charging-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
