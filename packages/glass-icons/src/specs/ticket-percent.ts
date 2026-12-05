import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'ticket-percent',
  name: 'Ticket percent',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-ticket-percent-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-ticket-percent-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.40 7.29 Q 2.40 5.40 4.60 5.40 L 19.40 5.40 Q 21.60 5.40 21.60 7.29 L 21.60 8.80 Q 21.60 9.60 21.06 10.19 L 20.21 11.12 Q 19.40 12.00 20.21 12.88 L 21.06 13.81 Q 21.60 14.40 21.60 15.20 L 21.60 16.71 Q 21.60 18.60 19.40 18.60 L 4.60 18.60 Q 2.40 18.60 2.40 16.71 L 2.40 15.20 Q 2.40 14.40 2.94 13.81 L 3.79 12.88 Q 4.60 12.00 3.79 11.12 L 2.94 10.19 Q 2.40 9.60 2.40 8.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-ticket-percent-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.40 7.29 Q 2.40 5.40 4.60 5.40 L 19.40 5.40 Q 21.60 5.40 21.60 7.29 L 21.60 8.80 Q 21.60 9.60 21.06 10.19 L 20.21 11.12 Q 19.40 12.00 20.21 12.88 L 21.06 13.81 Q 21.60 14.40 21.60 15.20 L 21.60 16.71 Q 21.60 18.60 19.40 18.60 L 4.60 18.60 Q 2.40 18.60 2.40 16.71 L 2.40 15.20 Q 2.40 14.40 2.94 13.81 L 3.79 12.88 Q 4.60 12.00 3.79 11.12 L 2.94 10.19 Q 2.40 9.60 2.40 8.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ticket-percent-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.1,
      x2: 0,
      y2: 19.35,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ticket-percent-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 18.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ticket-percent-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 13.58,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ticket-percent-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.25,
      x2: 0,
      y2: 15.75,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-ticket-percent-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.05 8.04 Q 3.05 6.15 5.25 6.15 L 20.05 6.15 Q 22.25 6.15 22.25 8.04 L 22.25 9.55 Q 22.25 10.35 21.71 10.94 L 20.86 11.87 Q 20.05 12.75 20.86 13.63 L 21.71 14.56 Q 22.25 15.15 22.25 15.95 L 22.25 17.46 Q 22.25 19.35 20.05 19.35 L 5.25 19.35 Q 3.05 19.35 3.05 17.46 L 3.05 15.95 Q 3.05 15.15 3.59 14.56 L 4.44 13.63 Q 5.25 12.75 4.44 11.87 L 3.59 10.94 Q 3.05 10.35 3.05 9.55 Z',
          fill: 'url(#gicon-ticket-percent-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-ticket-percent-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-ticket-percent-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.05 8.04 Q 3.05 6.15 5.25 6.15 L 20.05 6.15 Q 22.25 6.15 22.25 8.04 L 22.25 9.55 Q 22.25 10.35 21.71 10.94 L 20.86 11.87 Q 20.05 12.75 20.86 13.63 L 21.71 14.56 Q 22.25 15.15 22.25 15.95 L 22.25 17.46 Q 22.25 19.35 20.05 19.35 L 5.25 19.35 Q 3.05 19.35 3.05 17.46 L 3.05 15.95 Q 3.05 15.15 3.59 14.56 L 4.44 13.63 Q 5.25 12.75 4.44 11.87 L 3.59 10.94 Q 3.05 10.35 3.05 9.55 Z',
              fill: 'url(#gicon-ticket-percent-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.40 7.29 Q 2.40 5.40 4.60 5.40 L 19.40 5.40 Q 21.60 5.40 21.60 7.29 L 21.60 8.80 Q 21.60 9.60 21.06 10.19 L 20.21 11.12 Q 19.40 12.00 20.21 12.88 L 21.06 13.81 Q 21.60 14.40 21.60 15.20 L 21.60 16.71 Q 21.60 18.60 19.40 18.60 L 4.60 18.60 Q 2.40 18.60 2.40 16.71 L 2.40 15.20 Q 2.40 14.40 2.94 13.81 L 3.79 12.88 Q 4.60 12.00 3.79 11.12 L 2.94 10.19 Q 2.40 9.60 2.40 8.80 Z',
      fill: 'url(#gicon-ticket-percent-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.40 7.29 Q 2.40 5.40 4.60 5.40 L 19.40 5.40 Q 21.60 5.40 21.60 7.29 L 21.60 8.80 Q 21.60 9.60 21.06 10.19 L 20.21 11.12 Q 19.40 12.00 20.21 12.88 L 21.06 13.81 Q 21.60 14.40 21.60 15.20 L 21.60 16.71 Q 21.60 18.60 19.40 18.60 L 4.60 18.60 Q 2.40 18.60 2.40 16.71 L 2.40 15.20 Q 2.40 14.40 2.94 13.81 L 3.79 12.88 Q 4.60 12.00 3.79 11.12 L 2.94 10.19 Q 2.40 9.60 2.40 8.80 Z M 3.15 8.96 Q 3.15 9.31 3.39 9.57 L 5.16 11.50 Q 5.62 12.00 5.16 12.50 L 3.39 14.43 Q 3.15 14.69 3.15 15.04 L 3.15 16.43 Q 3.15 17.85 4.82 17.85 L 19.18 17.85 Q 20.85 17.85 20.85 16.43 L 20.85 15.04 Q 20.85 14.69 20.61 14.43 L 18.84 12.50 Q 18.38 12.00 18.84 11.50 L 20.61 9.57 Q 20.85 9.31 20.85 8.96 L 20.85 7.57 Q 20.85 6.15 19.17 6.15 L 4.83 6.15 Q 3.15 6.15 3.15 7.57 Z',
      fill: 'url(#gicon-ticket-percent-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 15.31 9.71 L 9.71 15.31 A 0.72 0.72 0 0 1 8.69 14.29 L 14.29 8.69 A 0.72 0.72 0 0 1 15.31 9.71 Z M 8.25 9.60 A 1.35 1.35 0 1 1 10.95 9.60 A 1.35 1.35 0 1 1 8.25 9.60 Z M 13.05 14.40 A 1.35 1.35 0 1 1 15.75 14.40 A 1.35 1.35 0 1 1 13.05 14.40 Z',
      fill: 'url(#gicon-ticket-percent-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
