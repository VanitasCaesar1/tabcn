import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'command',
  name: 'Command',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-command-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-command-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.50 4.00 L 16.50 4.00 A 3.50 3.50 0 0 1 20.00 7.50 L 20.00 16.50 A 3.50 3.50 0 0 1 16.50 20.00 L 7.50 20.00 A 3.50 3.50 0 0 1 4.00 16.50 L 4.00 7.50 A 3.50 3.50 0 0 1 7.50 4.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-command-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.50 4.00 L 16.50 4.00 A 3.50 3.50 0 0 1 20.00 7.50 L 20.00 16.50 A 3.50 3.50 0 0 1 16.50 20.00 L 7.50 20.00 A 3.50 3.50 0 0 1 4.00 16.50 L 4.00 7.50 A 3.50 3.50 0 0 1 7.50 4.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-command-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-command-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-command-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 13.92,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-command-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.3,
      x2: 0,
      y2: 17.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-command-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.20 2.40 L 16.80 2.40 A 4.80 4.80 0 0 1 21.60 7.20 L 21.60 16.80 A 4.80 4.80 0 0 1 16.80 21.60 L 7.20 21.60 A 4.80 4.80 0 0 1 2.40 16.80 L 2.40 7.20 A 4.80 4.80 0 0 1 7.20 2.40 Z',
          fill: 'url(#gicon-command-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-command-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-command-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.20 2.40 L 16.80 2.40 A 4.80 4.80 0 0 1 21.60 7.20 L 21.60 16.80 A 4.80 4.80 0 0 1 16.80 21.60 L 7.20 21.60 A 4.80 4.80 0 0 1 2.40 16.80 L 2.40 7.20 A 4.80 4.80 0 0 1 7.20 2.40 Z',
              fill: 'url(#gicon-command-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.50 4.00 L 16.50 4.00 A 3.50 3.50 0 0 1 20.00 7.50 L 20.00 16.50 A 3.50 3.50 0 0 1 16.50 20.00 L 7.50 20.00 A 3.50 3.50 0 0 1 4.00 16.50 L 4.00 7.50 A 3.50 3.50 0 0 1 7.50 4.00 Z',
      fill: 'url(#gicon-command-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.50 4.00 L 16.50 4.00 A 3.50 3.50 0 0 1 20.00 7.50 L 20.00 16.50 A 3.50 3.50 0 0 1 16.50 20.00 L 7.50 20.00 A 3.50 3.50 0 0 1 4.00 16.50 L 4.00 7.50 A 3.50 3.50 0 0 1 7.50 4.00 Z M 7.50 4.75 A 2.75 2.75 0 0 0 4.75 7.50 L 4.75 16.50 A 2.75 2.75 0 0 0 7.50 19.25 L 16.50 19.25 A 2.75 2.75 0 0 0 19.25 16.50 L 19.25 7.50 A 2.75 2.75 0 0 0 16.50 4.75 Z',
      fill: 'url(#gicon-command-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.95 6.60 L 9.95 6.60 A 0.75 0.75 0 0 1 10.70 7.35 L 10.70 16.65 A 0.75 0.75 0 0 1 9.95 17.40 L 9.95 17.40 A 0.75 0.75 0 0 1 9.20 16.65 L 9.20 7.35 A 0.75 0.75 0 0 1 9.95 6.60 Z M 14.05 6.60 L 14.05 6.60 A 0.75 0.75 0 0 1 14.80 7.35 L 14.80 16.65 A 0.75 0.75 0 0 1 14.05 17.40 L 14.05 17.40 A 0.75 0.75 0 0 1 13.30 16.65 L 13.30 7.35 A 0.75 0.75 0 0 1 14.05 6.60 Z M 7.35 9.20 L 16.65 9.20 A 0.75 0.75 0 0 1 17.40 9.95 L 17.40 9.95 A 0.75 0.75 0 0 1 16.65 10.70 L 7.35 10.70 A 0.75 0.75 0 0 1 6.60 9.95 L 6.60 9.95 A 0.75 0.75 0 0 1 7.35 9.20 Z M 7.35 13.30 L 16.65 13.30 A 0.75 0.75 0 0 1 17.40 14.05 L 17.40 14.05 A 0.75 0.75 0 0 1 16.65 14.80 L 7.35 14.80 A 0.75 0.75 0 0 1 6.60 14.05 L 6.60 14.05 A 0.75 0.75 0 0 1 7.35 13.30 Z M 6.30 8.40 A 2.10 2.10 0 1 1 10.50 8.40 A 2.10 2.10 0 1 1 6.30 8.40 Z M 7.65 8.40 A 0.75 0.75 0 1 0 9.15 8.40 A 0.75 0.75 0 1 0 7.65 8.40 Z M 13.50 8.40 A 2.10 2.10 0 1 1 17.70 8.40 A 2.10 2.10 0 1 1 13.50 8.40 Z M 14.85 8.40 A 0.75 0.75 0 1 0 16.35 8.40 A 0.75 0.75 0 1 0 14.85 8.40 Z M 6.30 15.60 A 2.10 2.10 0 1 1 10.50 15.60 A 2.10 2.10 0 1 1 6.30 15.60 Z M 7.65 15.60 A 0.75 0.75 0 1 0 9.15 15.60 A 0.75 0.75 0 1 0 7.65 15.60 Z M 13.50 15.60 A 2.10 2.10 0 1 1 17.70 15.60 A 2.10 2.10 0 1 1 13.50 15.60 Z M 14.85 15.60 A 0.75 0.75 0 1 0 16.35 15.60 A 0.75 0.75 0 1 0 14.85 15.60 Z',
      fill: 'url(#gicon-command-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
