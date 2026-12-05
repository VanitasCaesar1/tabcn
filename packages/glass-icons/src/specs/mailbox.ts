import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mailbox',
  name: 'Mailbox',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mailbox-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mailbox-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.00 13.00 Q 3.00 10.60 3.72 8.62 L 3.88 8.18 Q 4.60 6.20 6.67 5.84 L 7.23 5.74 Q 9.20 5.40 11.20 5.40 L 15.40 5.40 Q 17.80 5.40 19.15 6.39 L 19.45 6.61 Q 20.80 7.60 20.90 10.00 L 21.12 15.00 Q 21.20 16.80 19.40 16.80 L 4.80 16.80 Q 3.00 16.80 3.00 15.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mailbox-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.00 13.00 Q 3.00 10.60 3.72 8.62 L 3.88 8.18 Q 4.60 6.20 6.67 5.84 L 7.23 5.74 Q 9.20 5.40 11.20 5.40 L 15.40 5.40 Q 17.80 5.40 19.15 6.39 L 19.45 6.61 Q 20.80 7.60 20.90 10.00 L 21.12 15.00 Q 21.20 16.80 19.40 16.80 L 4.80 16.80 Q 3.00 16.80 3.00 15.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mailbox-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mailbox-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mailbox-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.4,
      x2: 0,
      y2: 12.47,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mailbox-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11,
      x2: 0,
      y2: 12.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-mailbox-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 11.80 16.20 L 12.00 16.20 A 1.20 1.20 0 0 1 13.20 17.40 L 13.20 20.40 A 1.20 1.20 0 0 1 12.00 21.60 L 11.80 21.60 A 1.20 1.20 0 0 1 10.60 20.40 L 10.60 17.40 A 1.20 1.20 0 0 1 11.80 16.20 Z M 15.60 2.20 L 15.80 2.20 A 0.80 0.80 0 0 1 16.60 3.00 L 16.60 6.60 A 0.80 0.80 0 0 1 15.80 7.40 L 15.60 7.40 A 0.80 0.80 0 0 1 14.80 6.60 L 14.80 3.00 A 0.80 0.80 0 0 1 15.60 2.20 Z M 15.70 2.20 L 18.50 2.20 A 0.90 0.90 0 0 1 19.40 3.10 L 19.40 3.70 A 0.90 0.90 0 0 1 18.50 4.60 L 15.70 4.60 A 0.90 0.90 0 0 1 14.80 3.70 L 14.80 3.10 A 0.90 0.90 0 0 1 15.70 2.20 Z M 3.60 13.70 Q 3.60 11.30 4.32 9.32 L 4.48 8.88 Q 5.20 6.90 7.27 6.54 L 7.83 6.44 Q 9.80 6.10 11.80 6.10 L 16.00 6.10 Q 18.40 6.10 19.75 7.09 L 20.05 7.31 Q 21.40 8.30 21.50 10.70 L 21.72 15.70 Q 21.80 17.50 20.00 17.50 L 5.40 17.50 Q 3.60 17.50 3.60 15.70 Z',
          fill: 'url(#gicon-mailbox-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-mailbox-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-mailbox-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 11.80 16.20 L 12.00 16.20 A 1.20 1.20 0 0 1 13.20 17.40 L 13.20 20.40 A 1.20 1.20 0 0 1 12.00 21.60 L 11.80 21.60 A 1.20 1.20 0 0 1 10.60 20.40 L 10.60 17.40 A 1.20 1.20 0 0 1 11.80 16.20 Z M 15.60 2.20 L 15.80 2.20 A 0.80 0.80 0 0 1 16.60 3.00 L 16.60 6.60 A 0.80 0.80 0 0 1 15.80 7.40 L 15.60 7.40 A 0.80 0.80 0 0 1 14.80 6.60 L 14.80 3.00 A 0.80 0.80 0 0 1 15.60 2.20 Z M 15.70 2.20 L 18.50 2.20 A 0.90 0.90 0 0 1 19.40 3.10 L 19.40 3.70 A 0.90 0.90 0 0 1 18.50 4.60 L 15.70 4.60 A 0.90 0.90 0 0 1 14.80 3.70 L 14.80 3.10 A 0.90 0.90 0 0 1 15.70 2.20 Z M 3.60 13.70 Q 3.60 11.30 4.32 9.32 L 4.48 8.88 Q 5.20 6.90 7.27 6.54 L 7.83 6.44 Q 9.80 6.10 11.80 6.10 L 16.00 6.10 Q 18.40 6.10 19.75 7.09 L 20.05 7.31 Q 21.40 8.30 21.50 10.70 L 21.72 15.70 Q 21.80 17.50 20.00 17.50 L 5.40 17.50 Q 3.60 17.50 3.60 15.70 Z',
              fill: 'url(#gicon-mailbox-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.00 13.00 Q 3.00 10.60 3.72 8.62 L 3.88 8.18 Q 4.60 6.20 6.67 5.84 L 7.23 5.74 Q 9.20 5.40 11.20 5.40 L 15.40 5.40 Q 17.80 5.40 19.15 6.39 L 19.45 6.61 Q 20.80 7.60 20.90 10.00 L 21.12 15.00 Q 21.20 16.80 19.40 16.80 L 4.80 16.80 Q 3.00 16.80 3.00 15.00 Z',
      fill: 'url(#gicon-mailbox-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.00 13.00 Q 3.00 10.60 3.72 8.62 L 3.88 8.18 Q 4.60 6.20 6.67 5.84 L 7.23 5.74 Q 9.20 5.40 11.20 5.40 L 15.40 5.40 Q 17.80 5.40 19.15 6.39 L 19.45 6.61 Q 20.80 7.60 20.90 10.00 L 21.12 15.00 Q 21.20 16.80 19.40 16.80 L 4.80 16.80 Q 3.00 16.80 3.00 15.00 Z M 3.75 14.78 Q 3.75 16.05 5.03 16.05 L 19.14 16.05 Q 20.42 16.05 20.36 14.78 L 20.15 9.87 Q 20.07 7.99 18.94 7.16 L 18.68 6.98 Q 17.55 6.15 15.68 6.15 L 10.74 6.15 Q 9.26 6.15 7.81 6.40 L 6.81 6.58 Q 5.16 6.86 4.58 8.44 L 4.38 8.99 Q 3.75 10.73 3.75 12.61 Z',
      fill: 'url(#gicon-mailbox-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.35 11.00 L 10.65 11.00 A 0.75 0.75 0 0 1 11.40 11.75 L 11.40 11.75 A 0.75 0.75 0 0 1 10.65 12.50 L 6.35 12.50 A 0.75 0.75 0 0 1 5.60 11.75 L 5.60 11.75 A 0.75 0.75 0 0 1 6.35 11.00 Z',
      fill: 'url(#gicon-mailbox-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
