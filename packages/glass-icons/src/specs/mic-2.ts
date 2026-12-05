import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mic-2',
  name: 'Mic 2',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mic-2-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mic-2-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.00 2.40 L 12.00 2.40 A 4.00 4.00 0 0 1 16.00 6.40 L 16.00 9.80 A 4.00 4.00 0 0 1 12.00 13.80 L 12.00 13.80 A 4.00 4.00 0 0 1 8.00 9.80 L 8.00 6.40 A 4.00 4.00 0 0 1 12.00 2.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mic-2-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.00 2.40 L 12.00 2.40 A 4.00 4.00 0 0 1 16.00 6.40 L 16.00 9.80 A 4.00 4.00 0 0 1 12.00 13.80 L 12.00 13.80 A 4.00 4.00 0 0 1 8.00 9.80 L 8.00 6.40 A 4.00 4.00 0 0 1 12.00 2.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mic-2-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mic-2-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 13.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mic-2-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 9.47,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mic-2-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.6,
      x2: 0,
      y2: 10,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-mic-2-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.60 19.20 L 16.40 19.20 A 1.20 1.20 0 0 1 17.60 20.40 L 17.60 20.40 A 1.20 1.20 0 0 1 16.40 21.60 L 7.60 21.60 A 1.20 1.20 0 0 1 6.40 20.40 L 6.40 20.40 A 1.20 1.20 0 0 1 7.60 19.20 Z M 11.80 16.00 L 12.20 16.00 A 1.00 1.00 0 0 1 13.20 17.00 L 13.20 19.20 A 1.00 1.00 0 0 1 12.20 20.20 L 11.80 20.20 A 1.00 1.00 0 0 1 10.80 19.20 L 10.80 17.00 A 1.00 1.00 0 0 1 11.80 16.00 Z M 19.35 10.80 A 7.35 7.35 0 0 1 4.65 10.80 A 1.15 1.15 0 0 1 6.95 10.80 A 5.05 5.05 0 0 0 17.05 10.80 A 1.15 1.15 0 0 1 19.35 10.80 Z M 12.60 3.00 L 12.60 3.00 A 4.00 4.00 0 0 1 16.60 7.00 L 16.60 10.40 A 4.00 4.00 0 0 1 12.60 14.40 L 12.60 14.40 A 4.00 4.00 0 0 1 8.60 10.40 L 8.60 7.00 A 4.00 4.00 0 0 1 12.60 3.00 Z',
          fill: 'url(#gicon-mic-2-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-mic-2-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-mic-2-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.60 19.20 L 16.40 19.20 A 1.20 1.20 0 0 1 17.60 20.40 L 17.60 20.40 A 1.20 1.20 0 0 1 16.40 21.60 L 7.60 21.60 A 1.20 1.20 0 0 1 6.40 20.40 L 6.40 20.40 A 1.20 1.20 0 0 1 7.60 19.20 Z M 11.80 16.00 L 12.20 16.00 A 1.00 1.00 0 0 1 13.20 17.00 L 13.20 19.20 A 1.00 1.00 0 0 1 12.20 20.20 L 11.80 20.20 A 1.00 1.00 0 0 1 10.80 19.20 L 10.80 17.00 A 1.00 1.00 0 0 1 11.80 16.00 Z M 19.35 10.80 A 7.35 7.35 0 0 1 4.65 10.80 A 1.15 1.15 0 0 1 6.95 10.80 A 5.05 5.05 0 0 0 17.05 10.80 A 1.15 1.15 0 0 1 19.35 10.80 Z M 12.60 3.00 L 12.60 3.00 A 4.00 4.00 0 0 1 16.60 7.00 L 16.60 10.40 A 4.00 4.00 0 0 1 12.60 14.40 L 12.60 14.40 A 4.00 4.00 0 0 1 8.60 10.40 L 8.60 7.00 A 4.00 4.00 0 0 1 12.60 3.00 Z',
              fill: 'url(#gicon-mic-2-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.00 2.40 L 12.00 2.40 A 4.00 4.00 0 0 1 16.00 6.40 L 16.00 9.80 A 4.00 4.00 0 0 1 12.00 13.80 L 12.00 13.80 A 4.00 4.00 0 0 1 8.00 9.80 L 8.00 6.40 A 4.00 4.00 0 0 1 12.00 2.40 Z',
      fill: 'url(#gicon-mic-2-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 2.40 L 12.00 2.40 A 4.00 4.00 0 0 1 16.00 6.40 L 16.00 9.80 A 4.00 4.00 0 0 1 12.00 13.80 L 12.00 13.80 A 4.00 4.00 0 0 1 8.00 9.80 L 8.00 6.40 A 4.00 4.00 0 0 1 12.00 2.40 Z M 12.00 3.15 A 3.25 3.25 0 0 0 8.75 6.40 L 8.75 9.80 A 3.25 3.25 0 0 0 12.00 13.05 L 12.00 13.05 A 3.25 3.25 0 0 0 15.25 9.80 L 15.25 6.40 A 3.25 3.25 0 0 0 12.00 3.15 Z',
      fill: 'url(#gicon-mic-2-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.30 5.60 L 13.70 5.60 A 0.70 0.70 0 0 1 14.40 6.30 L 14.40 6.30 A 0.70 0.70 0 0 1 13.70 7.00 L 10.30 7.00 A 0.70 0.70 0 0 1 9.60 6.30 L 9.60 6.30 A 0.70 0.70 0 0 1 10.30 5.60 Z M 10.30 8.60 L 13.70 8.60 A 0.70 0.70 0 0 1 14.40 9.30 L 14.40 9.30 A 0.70 0.70 0 0 1 13.70 10.00 L 10.30 10.00 A 0.70 0.70 0 0 1 9.60 9.30 L 9.60 9.30 A 0.70 0.70 0 0 1 10.30 8.60 Z',
      fill: 'url(#gicon-mic-2-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
