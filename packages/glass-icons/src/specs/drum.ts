import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'drum',
  name: 'Drum',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-drum-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-drum-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.60 8.60 L 17.40 8.60 A 3.40 3.40 0 0 1 20.80 12.00 L 20.80 16.60 A 3.40 3.40 0 0 1 17.40 20.00 L 6.60 20.00 A 3.40 3.40 0 0 1 3.20 16.60 L 3.20 12.00 A 3.40 3.40 0 0 1 6.60 8.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-drum-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.60 8.60 L 17.40 8.60 A 3.40 3.40 0 0 1 20.80 12.00 L 20.80 16.60 A 3.40 3.40 0 0 1 17.40 20.00 L 6.60 20.00 A 3.40 3.40 0 0 1 3.20 16.60 L 3.20 12.00 A 3.40 3.40 0 0 1 6.60 8.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-drum-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 20.75,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-drum-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.6,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-drum-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.6,
      x2: 0,
      y2: 15.67,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-drum-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.5,
      x2: 0,
      y2: 18.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-drum-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.83 3.62 L 10.83 8.42 A 1.00 1.00 0 0 0 11.97 6.78 L 4.97 1.98 A 1.00 1.00 0 0 0 3.83 3.62 Z M 19.03 1.98 L 12.03 6.78 A 1.00 1.00 0 0 0 13.17 8.42 L 20.17 3.62 A 1.00 1.00 0 0 0 19.03 1.98 Z M 5.60 6.20 L 18.40 6.20 A 2.40 2.40 0 0 1 20.80 8.60 L 20.80 8.60 A 2.40 2.40 0 0 1 18.40 11.00 L 5.60 11.00 A 2.40 2.40 0 0 1 3.20 8.60 L 3.20 8.60 A 2.40 2.40 0 0 1 5.60 6.20 Z M 7.25 9.35 L 18.05 9.35 A 3.40 3.40 0 0 1 21.45 12.75 L 21.45 17.35 A 3.40 3.40 0 0 1 18.05 20.75 L 7.25 20.75 A 3.40 3.40 0 0 1 3.85 17.35 L 3.85 12.75 A 3.40 3.40 0 0 1 7.25 9.35 Z',
          fill: 'url(#gicon-drum-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-drum-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-drum-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.83 3.62 L 10.83 8.42 A 1.00 1.00 0 0 0 11.97 6.78 L 4.97 1.98 A 1.00 1.00 0 0 0 3.83 3.62 Z M 19.03 1.98 L 12.03 6.78 A 1.00 1.00 0 0 0 13.17 8.42 L 20.17 3.62 A 1.00 1.00 0 0 0 19.03 1.98 Z M 5.60 6.20 L 18.40 6.20 A 2.40 2.40 0 0 1 20.80 8.60 L 20.80 8.60 A 2.40 2.40 0 0 1 18.40 11.00 L 5.60 11.00 A 2.40 2.40 0 0 1 3.20 8.60 L 3.20 8.60 A 2.40 2.40 0 0 1 5.60 6.20 Z M 7.25 9.35 L 18.05 9.35 A 3.40 3.40 0 0 1 21.45 12.75 L 21.45 17.35 A 3.40 3.40 0 0 1 18.05 20.75 L 7.25 20.75 A 3.40 3.40 0 0 1 3.85 17.35 L 3.85 12.75 A 3.40 3.40 0 0 1 7.25 9.35 Z',
              fill: 'url(#gicon-drum-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.60 8.60 L 17.40 8.60 A 3.40 3.40 0 0 1 20.80 12.00 L 20.80 16.60 A 3.40 3.40 0 0 1 17.40 20.00 L 6.60 20.00 A 3.40 3.40 0 0 1 3.20 16.60 L 3.20 12.00 A 3.40 3.40 0 0 1 6.60 8.60 Z',
      fill: 'url(#gicon-drum-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 8.60 L 17.40 8.60 A 3.40 3.40 0 0 1 20.80 12.00 L 20.80 16.60 A 3.40 3.40 0 0 1 17.40 20.00 L 6.60 20.00 A 3.40 3.40 0 0 1 3.20 16.60 L 3.20 12.00 A 3.40 3.40 0 0 1 6.60 8.60 Z M 6.60 9.35 A 2.65 2.65 0 0 0 3.95 12.00 L 3.95 16.60 A 2.65 2.65 0 0 0 6.60 19.25 L 17.40 19.25 A 2.65 2.65 0 0 0 20.05 16.60 L 20.05 12.00 A 2.65 2.65 0 0 0 17.40 9.35 Z',
      fill: 'url(#gicon-drum-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.87 10.94 L 8.60 15.41 L 10.33 10.94 L 11.67 10.94 L 13.40 15.41 L 15.13 10.94 L 16.49 10.98 L 18.49 17.18 A 0.72 0.72 0 0 1 17.11 17.62 L 15.74 13.35 L 14.07 17.66 L 12.73 17.66 L 11.00 13.19 L 9.27 17.66 L 7.93 17.66 L 5.53 11.46 A 0.72 0.72 0 0 1 6.87 10.94 Z',
      fill: 'url(#gicon-drum-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
