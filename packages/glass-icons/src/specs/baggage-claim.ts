import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'baggage-claim',
  name: 'Baggage claim',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-baggage-claim-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-baggage-claim-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.60 5.80 L 16.00 5.80 A 2.60 2.60 0 0 1 18.60 8.40 L 18.60 13.60 A 2.60 2.60 0 0 1 16.00 16.20 L 7.60 16.20 A 2.60 2.60 0 0 1 5.00 13.60 L 5.00 8.40 A 2.60 2.60 0 0 1 7.60 5.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-baggage-claim-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.60 5.80 L 16.00 5.80 A 2.60 2.60 0 0 1 18.60 8.40 L 18.60 13.60 A 2.60 2.60 0 0 1 16.00 16.20 L 7.60 16.20 A 2.60 2.60 0 0 1 5.00 13.60 L 5.00 8.40 A 2.60 2.60 0 0 1 7.60 5.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-baggage-claim-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 22.05,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-baggage-claim-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 16.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-baggage-claim-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 12.25,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-baggage-claim-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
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
      mask: 'url(#gicon-baggage-claim-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.40 3.00 L 13.60 3.00 A 1.40 1.40 0 0 1 15.00 4.40 L 15.00 5.40 A 1.40 1.40 0 0 1 13.60 6.80 L 10.40 6.80 A 1.40 1.40 0 0 1 9.00 5.40 L 9.00 4.40 A 1.40 1.40 0 0 1 10.40 3.00 Z M 3.40 17.20 L 20.60 17.20 A 1.00 1.00 0 0 1 21.60 18.20 L 21.60 18.20 A 1.00 1.00 0 0 1 20.60 19.20 L 3.40 19.20 A 1.00 1.00 0 0 1 2.40 18.20 L 2.40 18.20 A 1.00 1.00 0 0 1 3.40 17.20 Z M 4.35 20.60 A 1.45 1.45 0 1 1 7.25 20.60 A 1.45 1.45 0 1 1 4.35 20.60 Z M 8.55 20.60 A 1.45 1.45 0 1 1 11.45 20.60 A 1.45 1.45 0 1 1 8.55 20.60 Z M 12.55 20.60 A 1.45 1.45 0 1 1 15.45 20.60 A 1.45 1.45 0 1 1 12.55 20.60 Z M 16.75 20.60 A 1.45 1.45 0 1 1 19.65 20.60 A 1.45 1.45 0 1 1 16.75 20.60 Z M 8.20 6.40 L 16.60 6.40 A 2.60 2.60 0 0 1 19.20 9.00 L 19.20 14.20 A 2.60 2.60 0 0 1 16.60 16.80 L 8.20 16.80 A 2.60 2.60 0 0 1 5.60 14.20 L 5.60 9.00 A 2.60 2.60 0 0 1 8.20 6.40 Z',
          fill: 'url(#gicon-baggage-claim-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-baggage-claim-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-baggage-claim-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.40 3.00 L 13.60 3.00 A 1.40 1.40 0 0 1 15.00 4.40 L 15.00 5.40 A 1.40 1.40 0 0 1 13.60 6.80 L 10.40 6.80 A 1.40 1.40 0 0 1 9.00 5.40 L 9.00 4.40 A 1.40 1.40 0 0 1 10.40 3.00 Z M 3.40 17.20 L 20.60 17.20 A 1.00 1.00 0 0 1 21.60 18.20 L 21.60 18.20 A 1.00 1.00 0 0 1 20.60 19.20 L 3.40 19.20 A 1.00 1.00 0 0 1 2.40 18.20 L 2.40 18.20 A 1.00 1.00 0 0 1 3.40 17.20 Z M 4.35 20.60 A 1.45 1.45 0 1 1 7.25 20.60 A 1.45 1.45 0 1 1 4.35 20.60 Z M 8.55 20.60 A 1.45 1.45 0 1 1 11.45 20.60 A 1.45 1.45 0 1 1 8.55 20.60 Z M 12.55 20.60 A 1.45 1.45 0 1 1 15.45 20.60 A 1.45 1.45 0 1 1 12.55 20.60 Z M 16.75 20.60 A 1.45 1.45 0 1 1 19.65 20.60 A 1.45 1.45 0 1 1 16.75 20.60 Z M 8.20 6.40 L 16.60 6.40 A 2.60 2.60 0 0 1 19.20 9.00 L 19.20 14.20 A 2.60 2.60 0 0 1 16.60 16.80 L 8.20 16.80 A 2.60 2.60 0 0 1 5.60 14.20 L 5.60 9.00 A 2.60 2.60 0 0 1 8.20 6.40 Z',
              fill: 'url(#gicon-baggage-claim-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.60 5.80 L 16.00 5.80 A 2.60 2.60 0 0 1 18.60 8.40 L 18.60 13.60 A 2.60 2.60 0 0 1 16.00 16.20 L 7.60 16.20 A 2.60 2.60 0 0 1 5.00 13.60 L 5.00 8.40 A 2.60 2.60 0 0 1 7.60 5.80 Z',
      fill: 'url(#gicon-baggage-claim-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.60 5.80 L 16.00 5.80 A 2.60 2.60 0 0 1 18.60 8.40 L 18.60 13.60 A 2.60 2.60 0 0 1 16.00 16.20 L 7.60 16.20 A 2.60 2.60 0 0 1 5.00 13.60 L 5.00 8.40 A 2.60 2.60 0 0 1 7.60 5.80 Z M 7.60 6.55 A 1.85 1.85 0 0 0 5.75 8.40 L 5.75 13.60 A 1.85 1.85 0 0 0 7.60 15.45 L 16.00 15.45 A 1.85 1.85 0 0 0 17.85 13.60 L 17.85 8.40 A 1.85 1.85 0 0 0 16.00 6.55 Z',
      fill: 'url(#gicon-baggage-claim-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.15 6.00 L 9.15 6.00 A 0.75 0.75 0 0 1 9.90 6.75 L 9.90 15.25 A 0.75 0.75 0 0 1 9.15 16.00 L 9.15 16.00 A 0.75 0.75 0 0 1 8.40 15.25 L 8.40 6.75 A 0.75 0.75 0 0 1 9.15 6.00 Z M 14.75 6.00 L 14.75 6.00 A 0.75 0.75 0 0 1 15.50 6.75 L 15.50 15.25 A 0.75 0.75 0 0 1 14.75 16.00 L 14.75 16.00 A 0.75 0.75 0 0 1 14.00 15.25 L 14.00 6.75 A 0.75 0.75 0 0 1 14.75 6.00 Z',
      fill: 'url(#gicon-baggage-claim-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
