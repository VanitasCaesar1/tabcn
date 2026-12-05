import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bold',
  name: 'Bold',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bold-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bold-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.80 5.20 Q 5.80 3.80 7.20 3.80 L 12.00 3.80 Q 13.40 3.80 14.67 4.40 L 15.27 4.68 Q 16.80 5.40 16.98 6.93 L 17.02 7.27 Q 17.20 8.80 16.12 9.97 L 15.34 10.81 Q 14.80 11.40 15.45 11.87 L 16.45 12.61 Q 17.80 13.60 17.98 15.40 L 18.02 15.80 Q 18.20 17.60 16.40 18.77 L 15.54 19.33 Q 14.20 20.20 12.60 20.20 L 7.20 20.20 Q 5.80 20.20 5.80 18.80 Z M 8.90 6.50 L 8.90 10.60 L 12.03 10.60 A 1.97 2.05 0 0 0 12.03 6.50 Z M 8.90 13.10 L 8.90 17.50 L 12.69 17.50 A 2.11 2.20 0 0 0 12.69 13.10 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bold-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 5.20 Q 5.80 3.80 7.20 3.80 L 12.00 3.80 Q 13.40 3.80 14.67 4.40 L 15.27 4.68 Q 16.80 5.40 16.98 6.93 L 17.02 7.27 Q 17.20 8.80 16.12 9.97 L 15.34 10.81 Q 14.80 11.40 15.45 11.87 L 16.45 12.61 Q 17.80 13.60 17.98 15.40 L 18.02 15.80 Q 18.20 17.60 16.40 18.77 L 15.54 19.33 Q 14.20 20.20 12.60 20.20 L 7.20 20.20 Q 5.80 20.20 5.80 18.80 Z M 8.90 6.50 L 8.90 10.60 L 12.03 10.60 A 1.97 2.05 0 0 0 12.03 6.50 Z M 8.90 13.10 L 8.90 17.50 L 12.69 17.50 A 2.11 2.20 0 0 0 12.69 13.10 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bold-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bold-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 20.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bold-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 13.97,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-bold-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 5.20 Q 5.80 3.80 7.20 3.80 L 12.00 3.80 Q 13.40 3.80 14.67 4.40 L 15.27 4.68 Q 16.80 5.40 16.98 6.93 L 17.02 7.27 Q 17.20 8.80 16.12 9.97 L 15.34 10.81 Q 14.80 11.40 15.45 11.87 L 16.45 12.61 Q 17.80 13.60 17.98 15.40 L 18.02 15.80 Q 18.20 17.60 16.40 18.77 L 15.54 19.33 Q 14.20 20.20 12.60 20.20 L 7.20 20.20 Q 5.80 20.20 5.80 18.80 Z M 8.90 6.50 L 8.90 10.60 L 12.03 10.60 A 1.97 2.05 0 0 0 12.03 6.50 Z M 8.90 13.10 L 8.90 17.50 L 12.69 17.50 A 2.11 2.20 0 0 0 12.69 13.10 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bold-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.90 6.20 Q 6.90 4.80 8.30 4.80 L 13.10 4.80 Q 14.50 4.80 15.77 5.40 L 16.37 5.68 Q 17.90 6.40 18.08 7.93 L 18.12 8.27 Q 18.30 9.80 17.22 10.97 L 16.44 11.81 Q 15.90 12.40 16.55 12.87 L 17.55 13.61 Q 18.90 14.60 19.08 16.40 L 19.12 16.80 Q 19.30 18.60 17.50 19.77 L 16.64 20.33 Q 15.30 21.20 13.70 21.20 L 8.30 21.20 Q 6.90 21.20 6.90 19.80 Z',
          fill: 'url(#gicon-bold-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bold-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bold-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.90 6.20 Q 6.90 4.80 8.30 4.80 L 13.10 4.80 Q 14.50 4.80 15.77 5.40 L 16.37 5.68 Q 17.90 6.40 18.08 7.93 L 18.12 8.27 Q 18.30 9.80 17.22 10.97 L 16.44 11.81 Q 15.90 12.40 16.55 12.87 L 17.55 13.61 Q 18.90 14.60 19.08 16.40 L 19.12 16.80 Q 19.30 18.60 17.50 19.77 L 16.64 20.33 Q 15.30 21.20 13.70 21.20 L 8.30 21.20 Q 6.90 21.20 6.90 19.80 Z',
              fill: 'url(#gicon-bold-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.80 5.20 Q 5.80 3.80 7.20 3.80 L 12.00 3.80 Q 13.40 3.80 14.67 4.40 L 15.27 4.68 Q 16.80 5.40 16.98 6.93 L 17.02 7.27 Q 17.20 8.80 16.12 9.97 L 15.34 10.81 Q 14.80 11.40 15.45 11.87 L 16.45 12.61 Q 17.80 13.60 17.98 15.40 L 18.02 15.80 Q 18.20 17.60 16.40 18.77 L 15.54 19.33 Q 14.20 20.20 12.60 20.20 L 7.20 20.20 Q 5.80 20.20 5.80 18.80 Z M 8.90 6.50 L 8.90 10.60 L 12.03 10.60 A 1.97 2.05 0 0 0 12.03 6.50 Z M 8.90 13.10 L 8.90 17.50 L 12.69 17.50 A 2.11 2.20 0 0 0 12.69 13.10 Z',
      fill: 'url(#gicon-bold-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bold-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 5.80 5.20 Q 5.80 3.80 7.20 3.80 L 12.00 3.80 Q 13.40 3.80 14.67 4.40 L 15.27 4.68 Q 16.80 5.40 16.98 6.93 L 17.02 7.27 Q 17.20 8.80 16.12 9.97 L 15.34 10.81 Q 14.80 11.40 15.45 11.87 L 16.45 12.61 Q 17.80 13.60 17.98 15.40 L 18.02 15.80 Q 18.20 17.60 16.40 18.77 L 15.54 19.33 Q 14.20 20.20 12.60 20.20 L 7.20 20.20 Q 5.80 20.20 5.80 18.80 Z M 8.90 6.50 L 8.90 10.60 L 12.03 10.60 A 1.97 2.05 0 0 0 12.03 6.50 Z M 8.90 13.10 L 8.90 17.50 L 12.69 17.50 A 2.11 2.20 0 0 0 12.69 13.10 Z',
          fill: 'none',
          stroke: 'url(#gicon-bold-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
