import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'speaker',
  name: 'Speaker',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-speaker-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-speaker-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.20 3.40 L 15.80 3.40 A 2.60 2.60 0 0 1 18.40 6.00 L 18.40 18.00 A 2.60 2.60 0 0 1 15.80 20.60 L 8.20 20.60 A 2.60 2.60 0 0 1 5.60 18.00 L 5.60 6.00 A 2.60 2.60 0 0 1 8.20 3.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-speaker-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.20 3.40 L 15.80 3.40 A 2.60 2.60 0 0 1 18.40 6.00 L 18.40 18.00 A 2.60 2.60 0 0 1 15.80 20.60 L 8.20 20.60 A 2.60 2.60 0 0 1 5.60 18.00 L 5.60 6.00 A 2.60 2.60 0 0 1 8.20 3.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-speaker-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-speaker-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-speaker-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 14.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-speaker-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.85,
      x2: 0,
      y2: 18,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-speaker-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.80 2.20 L 16.20 2.20 A 3.40 3.40 0 0 1 19.60 5.60 L 19.60 18.40 A 3.40 3.40 0 0 1 16.20 21.80 L 7.80 21.80 A 3.40 3.40 0 0 1 4.40 18.40 L 4.40 5.60 A 3.40 3.40 0 0 1 7.80 2.20 Z',
          fill: 'url(#gicon-speaker-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-speaker-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-speaker-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.80 2.20 L 16.20 2.20 A 3.40 3.40 0 0 1 19.60 5.60 L 19.60 18.40 A 3.40 3.40 0 0 1 16.20 21.80 L 7.80 21.80 A 3.40 3.40 0 0 1 4.40 18.40 L 4.40 5.60 A 3.40 3.40 0 0 1 7.80 2.20 Z',
              fill: 'url(#gicon-speaker-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.20 3.40 L 15.80 3.40 A 2.60 2.60 0 0 1 18.40 6.00 L 18.40 18.00 A 2.60 2.60 0 0 1 15.80 20.60 L 8.20 20.60 A 2.60 2.60 0 0 1 5.60 18.00 L 5.60 6.00 A 2.60 2.60 0 0 1 8.20 3.40 Z',
      fill: 'url(#gicon-speaker-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.20 3.40 L 15.80 3.40 A 2.60 2.60 0 0 1 18.40 6.00 L 18.40 18.00 A 2.60 2.60 0 0 1 15.80 20.60 L 8.20 20.60 A 2.60 2.60 0 0 1 5.60 18.00 L 5.60 6.00 A 2.60 2.60 0 0 1 8.20 3.40 Z M 8.20 4.15 A 1.85 1.85 0 0 0 6.35 6.00 L 6.35 18.00 A 1.85 1.85 0 0 0 8.20 19.85 L 15.80 19.85 A 1.85 1.85 0 0 0 17.65 18.00 L 17.65 6.00 A 1.85 1.85 0 0 0 15.80 4.15 Z',
      fill: 'url(#gicon-speaker-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.65 7.20 A 1.35 1.35 0 1 1 13.35 7.20 A 1.35 1.35 0 1 1 10.65 7.20 Z M 8.40 14.40 A 3.60 3.60 0 1 1 15.60 14.40 A 3.60 3.60 0 1 1 8.40 14.40 Z M 10.20 14.40 A 1.80 1.80 0 1 0 13.80 14.40 A 1.80 1.80 0 1 0 10.20 14.40 Z',
      fill: 'url(#gicon-speaker-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
