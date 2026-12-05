import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'train',
  name: 'Train',
  category: 'Travel',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-train-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-train-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.40 4.80 L 15.60 4.80 A 2.20 2.20 0 0 1 17.80 7.00 L 17.80 9.80 A 2.20 2.20 0 0 1 15.60 12.00 L 8.40 12.00 A 2.20 2.20 0 0 1 6.20 9.80 L 6.20 7.00 A 2.20 2.20 0 0 1 8.40 4.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-train-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.40 4.80 L 15.60 4.80 A 2.20 2.20 0 0 1 17.80 7.00 L 17.80 9.80 A 2.20 2.20 0 0 1 15.60 12.00 L 8.40 12.00 A 2.20 2.20 0 0 1 6.20 9.80 L 6.20 7.00 A 2.20 2.20 0 0 1 8.40 4.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-train-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-train-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 12,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-train-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 9.26,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-train-glass-f0',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 13.95,
      x2: 0,
      y2: 16.45,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-train-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.60 2.20 L 15.40 2.20 A 4.40 4.40 0 0 1 19.80 6.60 L 19.80 14.60 A 4.40 4.40 0 0 1 15.40 19.00 L 8.60 19.00 A 4.40 4.40 0 0 1 4.20 14.60 L 4.20 6.60 A 4.40 4.40 0 0 1 8.60 2.20 Z M 6.65 17.05 L 4.45 20.85 A 1.10 1.10 0 0 0 6.35 21.95 L 8.55 18.15 A 1.10 1.10 0 0 0 6.65 17.05 Z M 15.45 18.15 L 17.65 21.95 A 1.10 1.10 0 0 0 19.55 20.85 L 17.35 17.05 A 1.10 1.10 0 0 0 15.45 18.15 Z M 6.30 19.40 L 17.70 19.40 A 0.90 0.90 0 0 1 18.60 20.30 L 18.60 20.30 A 0.90 0.90 0 0 1 17.70 21.20 L 6.30 21.20 A 0.90 0.90 0 0 1 5.40 20.30 L 5.40 20.30 A 0.90 0.90 0 0 1 6.30 19.40 Z',
          fill: 'url(#gicon-train-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-train-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-train-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.60 2.20 L 15.40 2.20 A 4.40 4.40 0 0 1 19.80 6.60 L 19.80 14.60 A 4.40 4.40 0 0 1 15.40 19.00 L 8.60 19.00 A 4.40 4.40 0 0 1 4.20 14.60 L 4.20 6.60 A 4.40 4.40 0 0 1 8.60 2.20 Z M 6.65 17.05 L 4.45 20.85 A 1.10 1.10 0 0 0 6.35 21.95 L 8.55 18.15 A 1.10 1.10 0 0 0 6.65 17.05 Z M 15.45 18.15 L 17.65 21.95 A 1.10 1.10 0 0 0 19.55 20.85 L 17.35 17.05 A 1.10 1.10 0 0 0 15.45 18.15 Z M 6.30 19.40 L 17.70 19.40 A 0.90 0.90 0 0 1 18.60 20.30 L 18.60 20.30 A 0.90 0.90 0 0 1 17.70 21.20 L 6.30 21.20 A 0.90 0.90 0 0 1 5.40 20.30 L 5.40 20.30 A 0.90 0.90 0 0 1 6.30 19.40 Z',
              fill: 'url(#gicon-train-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.40 4.80 L 15.60 4.80 A 2.20 2.20 0 0 1 17.80 7.00 L 17.80 9.80 A 2.20 2.20 0 0 1 15.60 12.00 L 8.40 12.00 A 2.20 2.20 0 0 1 6.20 9.80 L 6.20 7.00 A 2.20 2.20 0 0 1 8.40 4.80 Z',
      fill: 'url(#gicon-train-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.40 4.80 L 15.60 4.80 A 2.20 2.20 0 0 1 17.80 7.00 L 17.80 9.80 A 2.20 2.20 0 0 1 15.60 12.00 L 8.40 12.00 A 2.20 2.20 0 0 1 6.20 9.80 L 6.20 7.00 A 2.20 2.20 0 0 1 8.40 4.80 Z M 8.40 5.55 A 1.45 1.45 0 0 0 6.95 7.00 L 6.95 9.80 A 1.45 1.45 0 0 0 8.40 11.25 L 15.60 11.25 A 1.45 1.45 0 0 0 17.05 9.80 L 17.05 7.00 A 1.45 1.45 0 0 0 15.60 5.55 Z',
      fill: 'url(#gicon-train-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.15 15.20 A 1.25 1.25 0 1 1 8.65 15.20 A 1.25 1.25 0 1 1 6.15 15.20 Z M 15.35 15.20 A 1.25 1.25 0 1 1 17.85 15.20 A 1.25 1.25 0 1 1 15.35 15.20 Z',
      fill: 'url(#gicon-train-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
