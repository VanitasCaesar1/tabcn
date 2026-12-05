import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'sim-card',
  name: 'Sim card',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-sim-card-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-sim-card-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.40 4.80 Q 4.40 2.60 6.60 2.60 L 13.40 2.60 Q 14.60 2.60 15.45 3.45 L 18.75 6.75 Q 19.60 7.60 19.60 8.80 L 19.60 19.20 Q 19.60 21.40 17.40 21.40 L 6.60 21.40 Q 4.40 21.40 4.40 19.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-sim-card-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.40 4.80 Q 4.40 2.60 6.60 2.60 L 13.40 2.60 Q 14.60 2.60 15.45 3.45 L 18.75 6.75 Q 19.60 7.60 19.60 8.80 L 19.60 19.20 Q 19.60 21.40 17.40 21.40 L 6.60 21.40 Q 4.40 21.40 4.40 19.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sim-card-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.5,
      x2: 0,
      y2: 22.3,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sim-card-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sim-card-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 14.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sim-card-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.6,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sim-card-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.6,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-sim-card-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.30 5.70 Q 5.30 3.50 7.50 3.50 L 14.30 3.50 Q 15.50 3.50 16.35 4.35 L 19.65 7.65 Q 20.50 8.50 20.50 9.70 L 20.50 20.10 Q 20.50 22.30 18.30 22.30 L 7.50 22.30 Q 5.30 22.30 5.30 20.10 Z',
          fill: 'url(#gicon-sim-card-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-sim-card-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-sim-card-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.30 5.70 Q 5.30 3.50 7.50 3.50 L 14.30 3.50 Q 15.50 3.50 16.35 4.35 L 19.65 7.65 Q 20.50 8.50 20.50 9.70 L 20.50 20.10 Q 20.50 22.30 18.30 22.30 L 7.50 22.30 Q 5.30 22.30 5.30 20.10 Z',
              fill: 'url(#gicon-sim-card-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.40 4.80 Q 4.40 2.60 6.60 2.60 L 13.40 2.60 Q 14.60 2.60 15.45 3.45 L 18.75 6.75 Q 19.60 7.60 19.60 8.80 L 19.60 19.20 Q 19.60 21.40 17.40 21.40 L 6.60 21.40 Q 4.40 21.40 4.40 19.20 Z',
      fill: 'url(#gicon-sim-card-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.40 4.80 Q 4.40 2.60 6.60 2.60 L 13.40 2.60 Q 14.60 2.60 15.45 3.45 L 18.75 6.75 Q 19.60 7.60 19.60 8.80 L 19.60 19.20 Q 19.60 21.40 17.40 21.40 L 6.60 21.40 Q 4.40 21.40 4.40 19.20 Z M 5.15 18.97 Q 5.15 20.65 6.83 20.65 L 17.18 20.65 Q 18.85 20.65 18.85 18.97 L 18.85 8.59 Q 18.85 7.91 18.37 7.43 L 14.77 3.83 Q 14.29 3.35 13.61 3.35 L 6.83 3.35 Q 5.15 3.35 5.15 5.03 Z',
      fill: 'url(#gicon-sim-card-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.20 10.60 L 14.80 10.60 A 1.80 1.80 0 0 1 16.60 12.40 L 16.60 16.40 A 1.80 1.80 0 0 1 14.80 18.20 L 9.20 18.20 A 1.80 1.80 0 0 1 7.40 16.40 L 7.40 12.40 A 1.80 1.80 0 0 1 9.20 10.60 Z',
      fill: 'url(#gicon-sim-card-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.80 10.60 L 12.20 10.60 A 0.50 0.50 0 0 1 12.70 11.10 L 12.70 17.70 A 0.50 0.50 0 0 1 12.20 18.20 L 11.80 18.20 A 0.50 0.50 0 0 1 11.30 17.70 L 11.30 11.10 A 0.50 0.50 0 0 1 11.80 10.60 Z M 7.90 13.70 L 16.10 13.70 A 0.50 0.50 0 0 1 16.60 14.20 L 16.60 14.60 A 0.50 0.50 0 0 1 16.10 15.10 L 7.90 15.10 A 0.50 0.50 0 0 1 7.40 14.60 L 7.40 14.20 A 0.50 0.50 0 0 1 7.90 13.70 Z',
      fill: 'url(#gicon-sim-card-glass-f1)',
      fillRule: 'nonzero',
    },
  ],
};
