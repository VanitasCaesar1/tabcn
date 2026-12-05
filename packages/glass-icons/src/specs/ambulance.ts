import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'ambulance',
  name: 'Ambulance',
  category: 'Health',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-ambulance-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-ambulance-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.60 8.00 Q 2.60 5.80 4.80 5.80 L 13.60 5.80 Q 15.40 5.80 16.37 7.32 L 17.45 9.02 Q 18.20 10.20 19.51 10.69 L 19.96 10.86 Q 21.40 11.40 21.40 13.00 L 21.40 15.80 Q 21.40 17.60 19.60 17.60 L 4.40 17.60 Q 2.60 17.60 2.60 15.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-ambulance-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.60 8.00 Q 2.60 5.80 4.80 5.80 L 13.60 5.80 Q 15.40 5.80 16.37 7.32 L 17.45 9.02 Q 18.20 10.20 19.51 10.69 L 19.96 10.86 Q 21.40 11.40 21.40 13.00 L 21.40 15.80 Q 21.40 17.60 19.60 17.60 L 4.40 17.60 Q 2.60 17.60 2.60 15.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ambulance-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ambulance-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ambulance-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 13.12,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ambulance-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.6,
      x2: 0,
      y2: 14.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-ambulance-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16.95,
      x2: 0,
      y2: 19.05,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-ambulance-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.60 3.40 L 10.40 3.40 A 1.20 1.20 0 0 1 11.60 4.60 L 11.60 5.00 A 1.20 1.20 0 0 1 10.40 6.20 L 9.60 6.20 A 1.20 1.20 0 0 1 8.40 5.00 L 8.40 4.60 A 1.20 1.20 0 0 1 9.60 3.40 Z M 4.20 18.00 A 2.80 2.80 0 1 1 9.80 18.00 A 2.80 2.80 0 1 1 4.20 18.00 Z M 14.40 18.00 A 2.80 2.80 0 1 1 20.00 18.00 A 2.80 2.80 0 1 1 14.40 18.00 Z M 3.15 8.65 Q 3.15 6.45 5.35 6.45 L 14.15 6.45 Q 15.95 6.45 16.92 7.97 L 18.00 9.67 Q 18.75 10.85 20.06 11.34 L 20.51 11.51 Q 21.95 12.05 21.95 13.65 L 21.95 16.45 Q 21.95 18.25 20.15 18.25 L 4.95 18.25 Q 3.15 18.25 3.15 16.45 Z',
          fill: 'url(#gicon-ambulance-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-ambulance-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-ambulance-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.60 3.40 L 10.40 3.40 A 1.20 1.20 0 0 1 11.60 4.60 L 11.60 5.00 A 1.20 1.20 0 0 1 10.40 6.20 L 9.60 6.20 A 1.20 1.20 0 0 1 8.40 5.00 L 8.40 4.60 A 1.20 1.20 0 0 1 9.60 3.40 Z M 4.20 18.00 A 2.80 2.80 0 1 1 9.80 18.00 A 2.80 2.80 0 1 1 4.20 18.00 Z M 14.40 18.00 A 2.80 2.80 0 1 1 20.00 18.00 A 2.80 2.80 0 1 1 14.40 18.00 Z M 3.15 8.65 Q 3.15 6.45 5.35 6.45 L 14.15 6.45 Q 15.95 6.45 16.92 7.97 L 18.00 9.67 Q 18.75 10.85 20.06 11.34 L 20.51 11.51 Q 21.95 12.05 21.95 13.65 L 21.95 16.45 Q 21.95 18.25 20.15 18.25 L 4.95 18.25 Q 3.15 18.25 3.15 16.45 Z',
              fill: 'url(#gicon-ambulance-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.60 8.00 Q 2.60 5.80 4.80 5.80 L 13.60 5.80 Q 15.40 5.80 16.37 7.32 L 17.45 9.02 Q 18.20 10.20 19.51 10.69 L 19.96 10.86 Q 21.40 11.40 21.40 13.00 L 21.40 15.80 Q 21.40 17.60 19.60 17.60 L 4.40 17.60 Q 2.60 17.60 2.60 15.80 Z',
      fill: 'url(#gicon-ambulance-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.60 8.00 Q 2.60 5.80 4.80 5.80 L 13.60 5.80 Q 15.40 5.80 16.37 7.32 L 17.45 9.02 Q 18.20 10.20 19.51 10.69 L 19.96 10.86 Q 21.40 11.40 21.40 13.00 L 21.40 15.80 Q 21.40 17.60 19.60 17.60 L 4.40 17.60 Q 2.60 17.60 2.60 15.80 Z M 3.35 15.58 Q 3.35 16.85 4.63 16.85 L 19.38 16.85 Q 20.65 16.85 20.65 15.58 L 20.65 12.99 Q 20.65 11.92 19.64 11.54 L 18.52 11.12 Q 17.70 10.81 17.23 10.08 L 15.67 7.63 Q 14.99 6.55 13.71 6.55 L 5.03 6.55 Q 3.35 6.55 3.35 8.23 Z',
      fill: 'url(#gicon-ambulance-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.88 9.00 A 0.92 0.92 0 0 1 9.72 9.00 L 9.72 10.68 L 11.40 10.68 A 0.92 0.92 0 0 1 11.40 12.52 L 9.72 12.52 L 9.72 14.20 A 0.92 0.92 0 0 1 7.88 14.20 L 7.88 12.52 L 6.20 12.52 A 0.92 0.92 0 0 1 6.20 10.68 L 7.88 10.68 Z M 14.20 8.40 Q 14.20 7.60 15.00 7.60 L 15.60 7.60 Q 16.40 7.60 16.72 8.33 L 17.68 10.47 Q 18.00 11.20 17.20 11.20 L 15.00 11.20 Q 14.20 11.20 14.20 10.40 Z',
      fill: 'url(#gicon-ambulance-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.95 18.00 A 1.05 1.05 0 1 1 8.05 18.00 A 1.05 1.05 0 1 1 5.95 18.00 Z M 16.15 18.00 A 1.05 1.05 0 1 1 18.25 18.00 A 1.05 1.05 0 1 1 16.15 18.00 Z',
      fill: 'url(#gicon-ambulance-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
