import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'ticket',
  name: 'Ticket',
  category: 'Commerce',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-ticket-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-ticket-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.20 8.84 Q 2.20 7.40 4.80 7.40 L 17.00 7.40 Q 19.60 7.40 19.60 8.84 L 19.60 9.80 Q 19.60 10.60 19.06 11.19 L 18.54 11.78 Q 17.80 12.60 18.54 13.42 L 19.06 14.01 Q 19.60 14.60 19.60 15.40 L 19.60 16.91 Q 19.60 18.80 17.00 18.80 L 4.80 18.80 Q 2.20 18.80 2.20 16.91 L 2.20 15.40 Q 2.20 14.60 2.74 14.01 L 3.26 13.42 Q 4.00 12.60 3.26 11.78 L 2.74 11.19 Q 2.20 10.60 2.20 9.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-ticket-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.20 8.84 Q 2.20 7.40 4.80 7.40 L 17.00 7.40 Q 19.60 7.40 19.60 8.84 L 19.60 9.80 Q 19.60 10.60 19.06 11.19 L 18.54 11.78 Q 17.80 12.60 18.54 13.42 L 19.06 14.01 Q 19.60 14.60 19.60 15.40 L 19.60 16.91 Q 19.60 18.80 17.00 18.80 L 4.80 18.80 Q 2.20 18.80 2.20 16.91 L 2.20 15.40 Q 2.20 14.60 2.74 14.01 L 3.26 13.42 Q 4.00 12.60 3.26 11.78 L 2.74 11.19 Q 2.20 10.60 2.20 9.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ticket-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 15,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ticket-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.4,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ticket-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.4,
      x2: 0,
      y2: 14.47,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ticket-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.5,
      x2: 0,
      y2: 17,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-ticket-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.40 3.60 L 19.00 3.60 A 2.80 2.80 0 0 1 21.80 6.40 L 21.80 12.20 A 2.80 2.80 0 0 1 19.00 15.00 L 8.40 15.00 A 2.80 2.80 0 0 1 5.60 12.20 L 5.60 6.40 A 2.80 2.80 0 0 1 8.40 3.60 Z',
          fill: 'url(#gicon-ticket-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-ticket-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-ticket-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.40 3.60 L 19.00 3.60 A 2.80 2.80 0 0 1 21.80 6.40 L 21.80 12.20 A 2.80 2.80 0 0 1 19.00 15.00 L 8.40 15.00 A 2.80 2.80 0 0 1 5.60 12.20 L 5.60 6.40 A 2.80 2.80 0 0 1 8.40 3.60 Z',
              fill: 'url(#gicon-ticket-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.20 8.84 Q 2.20 7.40 4.80 7.40 L 17.00 7.40 Q 19.60 7.40 19.60 8.84 L 19.60 9.80 Q 19.60 10.60 19.06 11.19 L 18.54 11.78 Q 17.80 12.60 18.54 13.42 L 19.06 14.01 Q 19.60 14.60 19.60 15.40 L 19.60 16.91 Q 19.60 18.80 17.00 18.80 L 4.80 18.80 Q 2.20 18.80 2.20 16.91 L 2.20 15.40 Q 2.20 14.60 2.74 14.01 L 3.26 13.42 Q 4.00 12.60 3.26 11.78 L 2.74 11.19 Q 2.20 10.60 2.20 9.80 Z',
      fill: 'url(#gicon-ticket-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.20 8.84 Q 2.20 7.40 4.80 7.40 L 17.00 7.40 Q 19.60 7.40 19.60 8.84 L 19.60 9.80 Q 19.60 10.60 19.06 11.19 L 18.54 11.78 Q 17.80 12.60 18.54 13.42 L 19.06 14.01 Q 19.60 14.60 19.60 15.40 L 19.60 16.91 Q 19.60 18.80 17.00 18.80 L 4.80 18.80 Q 2.20 18.80 2.20 16.91 L 2.20 15.40 Q 2.20 14.60 2.74 14.01 L 3.26 13.42 Q 4.00 12.60 3.26 11.78 L 2.74 11.19 Q 2.20 10.60 2.20 9.80 Z M 2.95 9.96 Q 2.95 10.31 3.18 10.57 L 4.62 12.17 Q 5.01 12.60 4.62 13.03 L 3.18 14.63 Q 2.95 14.89 2.95 15.24 L 2.95 16.63 Q 2.95 18.05 5.02 18.05 L 16.78 18.05 Q 18.85 18.05 18.85 16.63 L 18.85 15.24 Q 18.85 14.89 18.62 14.63 L 17.18 13.03 Q 16.79 12.60 17.18 12.17 L 18.62 10.57 Q 18.85 10.31 18.85 9.96 L 18.85 9.12 Q 18.85 8.15 16.78 8.15 L 5.03 8.15 Q 2.95 8.15 2.95 9.12 Z',
      fill: 'url(#gicon-ticket-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 13.55 9.50 L 13.55 9.50 A 0.75 0.75 0 0 1 14.30 10.25 L 14.30 10.65 A 0.75 0.75 0 0 1 13.55 11.40 L 13.55 11.40 A 0.75 0.75 0 0 1 12.80 10.65 L 12.80 10.25 A 0.75 0.75 0 0 1 13.55 9.50 Z M 13.55 12.30 L 13.55 12.30 A 0.75 0.75 0 0 1 14.30 13.05 L 14.30 13.45 A 0.75 0.75 0 0 1 13.55 14.20 L 13.55 14.20 A 0.75 0.75 0 0 1 12.80 13.45 L 12.80 13.05 A 0.75 0.75 0 0 1 13.55 12.30 Z M 13.55 15.10 L 13.55 15.10 A 0.75 0.75 0 0 1 14.30 15.85 L 14.30 16.25 A 0.75 0.75 0 0 1 13.55 17.00 L 13.55 17.00 A 0.75 0.75 0 0 1 12.80 16.25 L 12.80 15.85 A 0.75 0.75 0 0 1 13.55 15.10 Z',
      fill: 'url(#gicon-ticket-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
