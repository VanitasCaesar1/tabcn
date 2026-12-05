import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'vibrate',
  name: 'Vibrate',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-vibrate-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-vibrate-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.60 3.40 L 14.40 3.40 A 2.40 2.40 0 0 1 16.80 5.80 L 16.80 18.20 A 2.40 2.40 0 0 1 14.40 20.60 L 9.60 20.60 A 2.40 2.40 0 0 1 7.20 18.20 L 7.20 5.80 A 2.40 2.40 0 0 1 9.60 3.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-vibrate-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.60 3.40 L 14.40 3.40 A 2.40 2.40 0 0 1 16.80 5.80 L 16.80 18.20 A 2.40 2.40 0 0 1 14.40 20.60 L 9.60 20.60 A 2.40 2.40 0 0 1 7.20 18.20 L 7.20 5.80 A 2.40 2.40 0 0 1 9.60 3.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-vibrate-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.15,
      x2: 0,
      y2: 21.35,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-vibrate-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-vibrate-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 14.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-vibrate-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 16.45,
      x2: 0,
      y2: 18.35,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-vibrate-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.88 7.91 L 3.48 9.78 L 5.30 12.00 L 3.48 14.22 L 4.88 16.09 A 0.85 0.85 0 0 1 3.52 17.11 L 1.32 14.18 L 3.10 12.00 L 1.32 9.82 L 3.52 6.89 A 0.85 0.85 0 0 1 4.88 7.91 Z M 20.48 6.89 L 22.68 9.82 L 20.90 12.00 L 22.68 14.18 L 20.48 17.11 A 0.85 0.85 0 0 1 19.12 16.09 L 20.52 14.22 L 18.70 12.00 L 20.52 9.78 L 19.12 7.91 A 0.85 0.85 0 0 1 20.48 6.89 Z M 10.25 4.15 L 15.05 4.15 A 2.40 2.40 0 0 1 17.45 6.55 L 17.45 18.95 A 2.40 2.40 0 0 1 15.05 21.35 L 10.25 21.35 A 2.40 2.40 0 0 1 7.85 18.95 L 7.85 6.55 A 2.40 2.40 0 0 1 10.25 4.15 Z',
          fill: 'url(#gicon-vibrate-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-vibrate-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-vibrate-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.88 7.91 L 3.48 9.78 L 5.30 12.00 L 3.48 14.22 L 4.88 16.09 A 0.85 0.85 0 0 1 3.52 17.11 L 1.32 14.18 L 3.10 12.00 L 1.32 9.82 L 3.52 6.89 A 0.85 0.85 0 0 1 4.88 7.91 Z M 20.48 6.89 L 22.68 9.82 L 20.90 12.00 L 22.68 14.18 L 20.48 17.11 A 0.85 0.85 0 0 1 19.12 16.09 L 20.52 14.22 L 18.70 12.00 L 20.52 9.78 L 19.12 7.91 A 0.85 0.85 0 0 1 20.48 6.89 Z M 10.25 4.15 L 15.05 4.15 A 2.40 2.40 0 0 1 17.45 6.55 L 17.45 18.95 A 2.40 2.40 0 0 1 15.05 21.35 L 10.25 21.35 A 2.40 2.40 0 0 1 7.85 18.95 L 7.85 6.55 A 2.40 2.40 0 0 1 10.25 4.15 Z',
              fill: 'url(#gicon-vibrate-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.60 3.40 L 14.40 3.40 A 2.40 2.40 0 0 1 16.80 5.80 L 16.80 18.20 A 2.40 2.40 0 0 1 14.40 20.60 L 9.60 20.60 A 2.40 2.40 0 0 1 7.20 18.20 L 7.20 5.80 A 2.40 2.40 0 0 1 9.60 3.40 Z',
      fill: 'url(#gicon-vibrate-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.60 3.40 L 14.40 3.40 A 2.40 2.40 0 0 1 16.80 5.80 L 16.80 18.20 A 2.40 2.40 0 0 1 14.40 20.60 L 9.60 20.60 A 2.40 2.40 0 0 1 7.20 18.20 L 7.20 5.80 A 2.40 2.40 0 0 1 9.60 3.40 Z M 9.60 4.15 A 1.65 1.65 0 0 0 7.95 5.80 L 7.95 18.20 A 1.65 1.65 0 0 0 9.60 19.85 L 14.40 19.85 A 1.65 1.65 0 0 0 16.05 18.20 L 16.05 5.80 A 1.65 1.65 0 0 0 14.40 4.15 Z',
      fill: 'url(#gicon-vibrate-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 11.05 17.40 A 0.95 0.95 0 1 1 12.95 17.40 A 0.95 0.95 0 1 1 11.05 17.40 Z',
      fill: 'url(#gicon-vibrate-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
