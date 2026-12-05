import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'text-cursor-input',
  name: 'Text cursor input',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-text-cursor-input-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-text-cursor-input-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.80 6.20 L 18.80 6.20 A 2.80 2.80 0 0 1 21.60 9.00 L 21.60 14.40 A 2.80 2.80 0 0 1 18.80 17.20 L 4.80 17.20 A 2.80 2.80 0 0 1 2.00 14.40 L 2.00 9.00 A 2.80 2.80 0 0 1 4.80 6.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-text-cursor-input-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.80 6.20 L 18.80 6.20 A 2.80 2.80 0 0 1 21.60 9.00 L 21.60 14.40 A 2.80 2.80 0 0 1 18.80 17.20 L 4.80 17.20 A 2.80 2.80 0 0 1 2.00 14.40 L 2.00 9.00 A 2.80 2.80 0 0 1 4.80 6.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-text-cursor-input-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.9,
      x2: 0,
      y2: 17.9,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-text-cursor-input-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 17.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-text-cursor-input-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 13.02,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-text-cursor-input-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.4,
      x2: 0,
      y2: 15,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-text-cursor-input-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.40 6.90 L 19.40 6.90 A 2.80 2.80 0 0 1 22.20 9.70 L 22.20 15.10 A 2.80 2.80 0 0 1 19.40 17.90 L 5.40 17.90 A 2.80 2.80 0 0 1 2.60 15.10 L 2.60 9.70 A 2.80 2.80 0 0 1 5.40 6.90 Z',
          fill: 'url(#gicon-text-cursor-input-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-text-cursor-input-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-text-cursor-input-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.40 6.90 L 19.40 6.90 A 2.80 2.80 0 0 1 22.20 9.70 L 22.20 15.10 A 2.80 2.80 0 0 1 19.40 17.90 L 5.40 17.90 A 2.80 2.80 0 0 1 2.60 15.10 L 2.60 9.70 A 2.80 2.80 0 0 1 5.40 6.90 Z',
              fill: 'url(#gicon-text-cursor-input-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.80 6.20 L 18.80 6.20 A 2.80 2.80 0 0 1 21.60 9.00 L 21.60 14.40 A 2.80 2.80 0 0 1 18.80 17.20 L 4.80 17.20 A 2.80 2.80 0 0 1 2.00 14.40 L 2.00 9.00 A 2.80 2.80 0 0 1 4.80 6.20 Z',
      fill: 'url(#gicon-text-cursor-input-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.80 6.20 L 18.80 6.20 A 2.80 2.80 0 0 1 21.60 9.00 L 21.60 14.40 A 2.80 2.80 0 0 1 18.80 17.20 L 4.80 17.20 A 2.80 2.80 0 0 1 2.00 14.40 L 2.00 9.00 A 2.80 2.80 0 0 1 4.80 6.20 Z M 4.80 6.95 A 2.05 2.05 0 0 0 2.75 9.00 L 2.75 14.40 A 2.05 2.05 0 0 0 4.80 16.45 L 18.80 16.45 A 2.05 2.05 0 0 0 20.85 14.40 L 20.85 9.00 A 2.05 2.05 0 0 0 18.80 6.95 Z',
      fill: 'url(#gicon-text-cursor-input-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.70 8.40 L 8.70 8.40 A 0.90 0.90 0 0 1 9.60 9.30 L 9.60 14.10 A 0.90 0.90 0 0 1 8.70 15.00 L 8.70 15.00 A 0.90 0.90 0 0 1 7.80 14.10 L 7.80 9.30 A 0.90 0.90 0 0 1 8.70 8.40 Z M 7.05 8.40 L 10.35 8.40 A 0.65 0.65 0 0 1 11.00 9.05 L 11.00 9.05 A 0.65 0.65 0 0 1 10.35 9.70 L 7.05 9.70 A 0.65 0.65 0 0 1 6.40 9.05 L 6.40 9.05 A 0.65 0.65 0 0 1 7.05 8.40 Z M 7.05 13.70 L 10.35 13.70 A 0.65 0.65 0 0 1 11.00 14.35 L 11.00 14.35 A 0.65 0.65 0 0 1 10.35 15.00 L 7.05 15.00 A 0.65 0.65 0 0 1 6.40 14.35 L 6.40 14.35 A 0.65 0.65 0 0 1 7.05 13.70 Z',
      fill: 'url(#gicon-text-cursor-input-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
