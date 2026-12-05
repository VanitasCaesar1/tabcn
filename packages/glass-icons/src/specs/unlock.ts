import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'unlock',
  name: 'Unlock',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-unlock-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-unlock-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.74 9.50 L 16.26 9.50 A 3.74 3.74 0 0 1 20.00 13.24 L 20.00 18.26 A 3.74 3.74 0 0 1 16.26 22.00 L 7.74 22.00 A 3.74 3.74 0 0 1 4.00 18.26 L 4.00 13.24 A 3.74 3.74 0 0 1 7.74 9.50 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-unlock-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.74 9.50 L 16.26 9.50 A 3.74 3.74 0 0 1 20.00 13.24 L 20.00 18.26 A 3.74 3.74 0 0 1 16.26 22.00 L 7.74 22.00 A 3.74 3.74 0 0 1 4.00 18.26 L 4.00 13.24 A 3.74 3.74 0 0 1 7.74 9.50 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-unlock-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2,
      x2: 0,
      y2: 22.75,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-unlock-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.5,
      x2: 0,
      y2: 22,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-unlock-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.5,
      x2: 0,
      y2: 17.25,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-unlock-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.45,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-unlock-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.25 6.75 A 4.75 4.75 0 0 1 16.34 4.82 A 0.75 0.75 0 0 1 14.97 5.43 A 3.25 3.25 0 0 0 8.75 6.75 A 0.75 0.75 0 0 1 7.25 6.75 Z M 7.25 6.75 L 7.25 14.00 A 0.75 0.75 0 0 0 8.75 14.00 L 8.75 6.75 A 0.75 0.75 0 0 0 7.25 6.75 Z M 8.39 10.25 L 16.91 10.25 A 3.74 3.74 0 0 1 20.65 13.99 L 20.65 19.01 A 3.74 3.74 0 0 1 16.91 22.75 L 8.39 22.75 A 3.74 3.74 0 0 1 4.65 19.01 L 4.65 13.99 A 3.74 3.74 0 0 1 8.39 10.25 Z',
          fill: 'url(#gicon-unlock-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-unlock-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-unlock-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.25 6.75 A 4.75 4.75 0 0 1 16.34 4.82 A 0.75 0.75 0 0 1 14.97 5.43 A 3.25 3.25 0 0 0 8.75 6.75 A 0.75 0.75 0 0 1 7.25 6.75 Z M 7.25 6.75 L 7.25 14.00 A 0.75 0.75 0 0 0 8.75 14.00 L 8.75 6.75 A 0.75 0.75 0 0 0 7.25 6.75 Z M 8.39 10.25 L 16.91 10.25 A 3.74 3.74 0 0 1 20.65 13.99 L 20.65 19.01 A 3.74 3.74 0 0 1 16.91 22.75 L 8.39 22.75 A 3.74 3.74 0 0 1 4.65 19.01 L 4.65 13.99 A 3.74 3.74 0 0 1 8.39 10.25 Z',
              fill: 'url(#gicon-unlock-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.74 9.50 L 16.26 9.50 A 3.74 3.74 0 0 1 20.00 13.24 L 20.00 18.26 A 3.74 3.74 0 0 1 16.26 22.00 L 7.74 22.00 A 3.74 3.74 0 0 1 4.00 18.26 L 4.00 13.24 A 3.74 3.74 0 0 1 7.74 9.50 Z',
      fill: 'url(#gicon-unlock-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.74 9.50 L 16.26 9.50 A 3.74 3.74 0 0 1 20.00 13.24 L 20.00 18.26 A 3.74 3.74 0 0 1 16.26 22.00 L 7.74 22.00 A 3.74 3.74 0 0 1 4.00 18.26 L 4.00 13.24 A 3.74 3.74 0 0 1 7.74 9.50 Z M 7.74 10.25 A 2.99 2.99 0 0 0 4.75 13.24 L 4.75 18.26 A 2.99 2.99 0 0 0 7.74 21.25 L 16.26 21.25 A 2.99 2.99 0 0 0 19.25 18.26 L 19.25 13.24 A 2.99 2.99 0 0 0 16.26 10.25 Z',
      fill: 'url(#gicon-unlock-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.70 14.75 A 1.30 1.30 0 1 1 13.30 14.75 A 1.30 1.30 0 1 1 10.70 14.75 Z M 12.00 15.20 L 12.00 15.20 A 0.75 0.75 0 0 1 12.75 15.95 L 12.75 17.45 A 0.75 0.75 0 0 1 12.00 18.20 L 12.00 18.20 A 0.75 0.75 0 0 1 11.25 17.45 L 11.25 15.95 A 0.75 0.75 0 0 1 12.00 15.20 Z',
      fill: 'url(#gicon-unlock-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
