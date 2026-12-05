import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'disc',
  name: 'Disc',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-disc-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-disc-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.40 12.00 A 7.60 7.60 0 1 1 19.60 12.00 A 7.60 7.60 0 1 1 4.40 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-disc-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.40 12.00 A 7.60 7.60 0 1 1 19.60 12.00 A 7.60 7.60 0 1 1 4.40 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-disc-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.3,
      x2: 0,
      y2: 21.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-disc-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-disc-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.82,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-disc-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.9,
      x2: 0,
      y2: 15.1,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-disc-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.30 12.00 A 9.70 9.70 0 1 1 21.70 12.00 A 9.70 9.70 0 1 1 2.30 12.00 Z',
          fill: 'url(#gicon-disc-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-disc-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-disc-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.30 12.00 A 9.70 9.70 0 1 1 21.70 12.00 A 9.70 9.70 0 1 1 2.30 12.00 Z',
              fill: 'url(#gicon-disc-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.40 12.00 A 7.60 7.60 0 1 1 19.60 12.00 A 7.60 7.60 0 1 1 4.40 12.00 Z',
      fill: 'url(#gicon-disc-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.40 12.00 A 7.60 7.60 0 1 1 19.60 12.00 A 7.60 7.60 0 1 1 4.40 12.00 Z M 5.15 12.00 A 6.85 6.85 0 1 0 18.85 12.00 A 6.85 6.85 0 1 0 5.15 12.00 Z',
      fill: 'url(#gicon-disc-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.90 12.00 A 3.10 3.10 0 1 1 15.10 12.00 A 3.10 3.10 0 1 1 8.90 12.00 Z M 10.75 12.00 A 1.25 1.25 0 1 0 13.25 12.00 A 1.25 1.25 0 1 0 10.75 12.00 Z',
      fill: 'url(#gicon-disc-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
