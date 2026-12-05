import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'bot-message-square',
  name: 'Bot message square',
  category: 'Communication',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-bot-message-square-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-bot-message-square-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 3.40 9.40 Q 3.40 6.20 6.60 6.20 L 17.40 6.20 Q 20.60 6.20 20.60 9.40 L 20.60 14.60 Q 20.60 17.80 17.40 17.80 L 9.70 17.80 Q 8.60 17.80 7.70 18.43 L 4.30 20.77 Q 3.40 21.40 3.40 20.30 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-bot-message-square-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 3.40 9.40 Q 3.40 6.20 6.60 6.20 L 17.40 6.20 Q 20.60 6.20 20.60 9.40 L 20.60 14.60 Q 20.60 17.80 17.40 17.80 L 9.70 17.80 Q 8.60 17.80 7.70 18.43 L 4.30 20.77 Q 3.40 21.40 3.40 20.30 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bot-message-square-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.8,
      x2: 0,
      y2: 22.1,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bot-message-square-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bot-message-square-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 15.62,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-bot-message-square-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.35,
      x2: 0,
      y2: 13.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-bot-message-square-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.00 2.40 L 12.00 2.40 A 1.20 1.20 0 0 1 13.20 3.60 L 13.20 5.80 A 1.20 1.20 0 0 1 12.00 7.00 L 12.00 7.00 A 1.20 1.20 0 0 1 10.80 5.80 L 10.80 3.60 A 1.20 1.20 0 0 1 12.00 2.40 Z M 9.80 1.80 L 14.20 1.80 A 1.00 1.00 0 0 1 15.20 2.80 L 15.20 2.80 A 1.00 1.00 0 0 1 14.20 3.80 L 9.80 3.80 A 1.00 1.00 0 0 1 8.80 2.80 L 8.80 2.80 A 1.00 1.00 0 0 1 9.80 1.80 Z M 4.00 10.10 Q 4.00 6.90 7.20 6.90 L 18.00 6.90 Q 21.20 6.90 21.20 10.10 L 21.20 15.30 Q 21.20 18.50 18.00 18.50 L 10.30 18.50 Q 9.20 18.50 8.30 19.13 L 4.90 21.47 Q 4.00 22.10 4.00 21.00 Z',
          fill: 'url(#gicon-bot-message-square-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-bot-message-square-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-bot-message-square-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 12.00 2.40 L 12.00 2.40 A 1.20 1.20 0 0 1 13.20 3.60 L 13.20 5.80 A 1.20 1.20 0 0 1 12.00 7.00 L 12.00 7.00 A 1.20 1.20 0 0 1 10.80 5.80 L 10.80 3.60 A 1.20 1.20 0 0 1 12.00 2.40 Z M 9.80 1.80 L 14.20 1.80 A 1.00 1.00 0 0 1 15.20 2.80 L 15.20 2.80 A 1.00 1.00 0 0 1 14.20 3.80 L 9.80 3.80 A 1.00 1.00 0 0 1 8.80 2.80 L 8.80 2.80 A 1.00 1.00 0 0 1 9.80 1.80 Z M 4.00 10.10 Q 4.00 6.90 7.20 6.90 L 18.00 6.90 Q 21.20 6.90 21.20 10.10 L 21.20 15.30 Q 21.20 18.50 18.00 18.50 L 10.30 18.50 Q 9.20 18.50 8.30 19.13 L 4.90 21.47 Q 4.00 22.10 4.00 21.00 Z',
              fill: 'url(#gicon-bot-message-square-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 3.40 9.40 Q 3.40 6.20 6.60 6.20 L 17.40 6.20 Q 20.60 6.20 20.60 9.40 L 20.60 14.60 Q 20.60 17.80 17.40 17.80 L 9.70 17.80 Q 8.60 17.80 7.70 18.43 L 4.30 20.77 Q 3.40 21.40 3.40 20.30 Z',
      fill: 'url(#gicon-bot-message-square-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 3.40 9.40 Q 3.40 6.20 6.60 6.20 L 17.40 6.20 Q 20.60 6.20 20.60 9.40 L 20.60 14.60 Q 20.60 17.80 17.40 17.80 L 9.70 17.80 Q 8.60 17.80 7.70 18.43 L 4.30 20.77 Q 3.40 21.40 3.40 20.30 Z M 4.15 19.39 Q 4.15 19.97 4.62 19.64 L 7.89 17.38 Q 8.37 17.05 8.94 17.05 L 17.18 17.05 Q 19.85 17.05 19.85 14.38 L 19.85 9.62 Q 19.85 6.95 17.18 6.95 L 6.83 6.95 Q 4.15 6.95 4.15 9.63 Z',
      fill: 'url(#gicon-bot-message-square-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.35 11.80 A 1.45 1.45 0 1 1 10.25 11.80 A 1.45 1.45 0 1 1 7.35 11.80 Z M 13.75 11.80 A 1.45 1.45 0 1 1 16.65 11.80 A 1.45 1.45 0 1 1 13.75 11.80 Z',
      fill: 'url(#gicon-bot-message-square-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
