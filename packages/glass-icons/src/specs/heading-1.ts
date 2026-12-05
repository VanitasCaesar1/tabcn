import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'heading-1',
  name: 'Heading 1',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-heading-1-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-heading-1-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.60 6.10 Q 2.60 5.20 3.50 5.20 L 4.30 5.20 Q 5.20 5.20 5.20 6.10 L 5.20 10.30 Q 5.20 10.70 5.60 10.70 L 9.40 10.70 Q 9.80 10.70 9.80 10.30 L 9.80 6.10 Q 9.80 5.20 10.70 5.20 L 11.50 5.20 Q 12.40 5.20 12.40 6.10 L 12.40 17.90 Q 12.40 18.80 11.50 18.80 L 10.70 18.80 Q 9.80 18.80 9.80 17.90 L 9.80 13.70 Q 9.80 13.30 9.40 13.30 L 5.60 13.30 Q 5.20 13.30 5.20 13.70 L 5.20 17.90 Q 5.20 18.80 4.30 18.80 L 3.50 18.80 Q 2.60 18.80 2.60 17.90 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-heading-1-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.60 6.10 Q 2.60 5.20 3.50 5.20 L 4.30 5.20 Q 5.20 5.20 5.20 6.10 L 5.20 10.30 Q 5.20 10.70 5.60 10.70 L 9.40 10.70 Q 9.80 10.70 9.80 10.30 L 9.80 6.10 Q 9.80 5.20 10.70 5.20 L 11.50 5.20 Q 12.40 5.20 12.40 6.10 L 12.40 17.90 Q 12.40 18.80 11.50 18.80 L 10.70 18.80 Q 9.80 18.80 9.80 17.90 L 9.80 13.70 Q 9.80 13.30 9.40 13.30 L 5.60 13.30 Q 5.20 13.30 5.20 13.70 L 5.20 17.90 Q 5.20 18.80 4.30 18.80 L 3.50 18.80 Q 2.60 18.80 2.60 17.90 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-heading-1-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-heading-1-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.6,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-heading-1-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 18.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-heading-1-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 13.63,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-heading-1-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.40 6.95 Q 3.40 6.05 4.30 6.05 L 5.10 6.05 Q 6.00 6.05 6.00 6.95 L 6.00 11.15 Q 6.00 11.55 6.40 11.55 L 10.20 11.55 Q 10.60 11.55 10.60 11.15 L 10.60 6.95 Q 10.60 6.05 11.50 6.05 L 12.30 6.05 Q 13.20 6.05 13.20 6.95 L 13.20 18.75 Q 13.20 19.65 12.30 19.65 L 11.50 19.65 Q 10.60 19.65 10.60 18.75 L 10.60 14.55 Q 10.60 14.15 10.20 14.15 L 6.40 14.15 Q 6.00 14.15 6.00 14.55 L 6.00 18.75 Q 6.00 19.65 5.10 19.65 L 4.30 19.65 Q 3.40 19.65 3.40 18.75 Z',
          fill: 'url(#gicon-heading-1-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-heading-1-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 15.35 9.45 L 17.95 7.65 L 19.75 8.60 L 19.75 18.20 A 1.15 1.15 0 0 1 17.45 18.20 L 17.45 10.79 L 16.65 11.35 A 1.15 1.15 0 0 1 15.35 9.45 Z M 16.90 17.00 L 20.30 17.00 A 0.90 0.90 0 0 1 21.20 17.90 L 21.20 17.90 A 0.90 0.90 0 0 1 20.30 18.80 L 16.90 18.80 A 0.90 0.90 0 0 1 16.00 17.90 L 16.00 17.90 A 0.90 0.90 0 0 1 16.90 17.00 Z',
          fill: 'url(#gicon-heading-1-glass-b1)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-heading-1-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-heading-1-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.40 6.95 Q 3.40 6.05 4.30 6.05 L 5.10 6.05 Q 6.00 6.05 6.00 6.95 L 6.00 11.15 Q 6.00 11.55 6.40 11.55 L 10.20 11.55 Q 10.60 11.55 10.60 11.15 L 10.60 6.95 Q 10.60 6.05 11.50 6.05 L 12.30 6.05 Q 13.20 6.05 13.20 6.95 L 13.20 18.75 Q 13.20 19.65 12.30 19.65 L 11.50 19.65 Q 10.60 19.65 10.60 18.75 L 10.60 14.55 Q 10.60 14.15 10.20 14.15 L 6.40 14.15 Q 6.00 14.15 6.00 14.55 L 6.00 18.75 Q 6.00 19.65 5.10 19.65 L 4.30 19.65 Q 3.40 19.65 3.40 18.75 Z',
              fill: 'url(#gicon-heading-1-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 15.35 9.45 L 17.95 7.65 L 19.75 8.60 L 19.75 18.20 A 1.15 1.15 0 0 1 17.45 18.20 L 17.45 10.79 L 16.65 11.35 A 1.15 1.15 0 0 1 15.35 9.45 Z M 16.90 17.00 L 20.30 17.00 A 0.90 0.90 0 0 1 21.20 17.90 L 21.20 17.90 A 0.90 0.90 0 0 1 20.30 18.80 L 16.90 18.80 A 0.90 0.90 0 0 1 16.00 17.90 L 16.00 17.90 A 0.90 0.90 0 0 1 16.90 17.00 Z',
              fill: 'url(#gicon-heading-1-glass-b1)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.60 6.10 Q 2.60 5.20 3.50 5.20 L 4.30 5.20 Q 5.20 5.20 5.20 6.10 L 5.20 10.30 Q 5.20 10.70 5.60 10.70 L 9.40 10.70 Q 9.80 10.70 9.80 10.30 L 9.80 6.10 Q 9.80 5.20 10.70 5.20 L 11.50 5.20 Q 12.40 5.20 12.40 6.10 L 12.40 17.90 Q 12.40 18.80 11.50 18.80 L 10.70 18.80 Q 9.80 18.80 9.80 17.90 L 9.80 13.70 Q 9.80 13.30 9.40 13.30 L 5.60 13.30 Q 5.20 13.30 5.20 13.70 L 5.20 17.90 Q 5.20 18.80 4.30 18.80 L 3.50 18.80 Q 2.60 18.80 2.60 17.90 Z',
      fill: 'url(#gicon-heading-1-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 2.60 6.10 Q 2.60 5.20 3.50 5.20 L 4.30 5.20 Q 5.20 5.20 5.20 6.10 L 5.20 10.30 Q 5.20 10.70 5.60 10.70 L 9.40 10.70 Q 9.80 10.70 9.80 10.30 L 9.80 6.10 Q 9.80 5.20 10.70 5.20 L 11.50 5.20 Q 12.40 5.20 12.40 6.10 L 12.40 17.90 Q 12.40 18.80 11.50 18.80 L 10.70 18.80 Q 9.80 18.80 9.80 17.90 L 9.80 13.70 Q 9.80 13.30 9.40 13.30 L 5.60 13.30 Q 5.20 13.30 5.20 13.70 L 5.20 17.90 Q 5.20 18.80 4.30 18.80 L 3.50 18.80 Q 2.60 18.80 2.60 17.90 Z M 3.35 17.68 Q 3.35 18.05 3.73 18.05 L 4.08 18.05 Q 4.45 18.05 4.45 17.68 L 4.45 12.90 Q 4.45 12.55 4.80 12.55 L 10.20 12.55 Q 10.55 12.55 10.55 12.90 L 10.55 17.68 Q 10.55 18.05 10.93 18.05 L 11.28 18.05 Q 11.65 18.05 11.65 17.68 L 11.65 6.33 Q 11.65 5.95 11.28 5.95 L 10.93 5.95 Q 10.55 5.95 10.55 6.33 L 10.55 11.10 Q 10.55 11.45 10.20 11.45 L 4.80 11.45 Q 4.45 11.45 4.45 11.10 L 4.45 6.33 Q 4.45 5.95 4.08 5.95 L 3.73 5.95 Q 3.35 5.95 3.35 6.32 Z',
      fill: 'url(#gicon-heading-1-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
