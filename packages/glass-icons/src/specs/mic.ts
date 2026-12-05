import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mic',
  name: 'Mic',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'custom-mic-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'custom-mic-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 12.00 2.10 L 12.00 2.10 A 3.90 3.90 0 0 1 15.90 6.00 L 15.90 10.60 A 3.90 3.90 0 0 1 12.00 14.50 L 12.00 14.50 A 3.90 3.90 0 0 1 8.10 10.60 L 8.10 6.00 A 3.90 3.90 0 0 1 12.00 2.10 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'custom-mic-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 12.00 2.10 L 12.00 2.10 A 3.90 3.90 0 0 1 15.90 6.00 L 15.90 10.60 A 3.90 3.90 0 0 1 12.00 14.50 L 12.00 14.50 A 3.90 3.90 0 0 1 8.10 10.60 L 8.10 6.00 A 3.90 3.90 0 0 1 12.00 2.10 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-mic-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.35,
      x2: 0,
      y2: 21.9,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-mic-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.35,
      x2: 0,
      y2: 11.45,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-mic-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.1,
      x2: 0,
      y2: 14.5,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-mic-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.1,
      x2: 0,
      y2: 9.79,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'custom-mic-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.7,
      x2: 0,
      y2: 6.95,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-mic-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.45,
      x2: 0,
      y2: 9.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#custom-mic-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.45 10.25 A 0.88 0.88 0 0 1 7.20 10.25 L 7.20 11.35 A 4.80 4.80 0 0 0 16.80 11.35 L 16.80 10.25 A 0.88 0.88 0 0 1 18.55 10.25 L 18.55 11.35 A 6.55 6.55 0 0 1 12.88 17.84 L 12.88 20.15 L 15.10 20.15 A 0.88 0.88 0 0 1 15.10 21.90 L 8.90 21.90 A 0.88 0.88 0 0 1 8.90 20.15 L 11.12 20.15 L 11.12 17.84 A 6.55 6.55 0 0 1 5.45 11.35 Z',
          fill: 'url(#custom-mic-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#custom-mic-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 12.00 4.35 L 12.00 4.35 A 2.15 2.15 0 0 1 14.15 6.50 L 14.15 9.30 A 2.15 2.15 0 0 1 12.00 11.45 L 12.00 11.45 A 2.15 2.15 0 0 1 9.85 9.30 L 9.85 6.50 A 2.15 2.15 0 0 1 12.00 4.35 Z',
          fill: 'url(#custom-mic-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#custom-mic-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#custom-mic-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.45 10.25 A 0.88 0.88 0 0 1 7.20 10.25 L 7.20 11.35 A 4.80 4.80 0 0 0 16.80 11.35 L 16.80 10.25 A 0.88 0.88 0 0 1 18.55 10.25 L 18.55 11.35 A 6.55 6.55 0 0 1 12.88 17.84 L 12.88 20.15 L 15.10 20.15 A 0.88 0.88 0 0 1 15.10 21.90 L 8.90 21.90 A 0.88 0.88 0 0 1 8.90 20.15 L 11.12 20.15 L 11.12 17.84 A 6.55 6.55 0 0 1 5.45 11.35 Z',
              fill: 'url(#custom-mic-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 12.00 4.35 L 12.00 4.35 A 2.15 2.15 0 0 1 14.15 6.50 L 14.15 9.30 A 2.15 2.15 0 0 1 12.00 11.45 L 12.00 11.45 A 2.15 2.15 0 0 1 9.85 9.30 L 9.85 6.50 A 2.15 2.15 0 0 1 12.00 4.35 Z',
              fill: 'url(#custom-mic-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 12.00 2.10 L 12.00 2.10 A 3.90 3.90 0 0 1 15.90 6.00 L 15.90 10.60 A 3.90 3.90 0 0 1 12.00 14.50 L 12.00 14.50 A 3.90 3.90 0 0 1 8.10 10.60 L 8.10 6.00 A 3.90 3.90 0 0 1 12.00 2.10 Z',
      fill: 'url(#custom-mic-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 2.10 L 12.00 2.10 A 3.90 3.90 0 0 1 15.90 6.00 L 15.90 10.60 A 3.90 3.90 0 0 1 12.00 14.50 L 12.00 14.50 A 3.90 3.90 0 0 1 8.10 10.60 L 8.10 6.00 A 3.90 3.90 0 0 1 12.00 2.10 Z M 12.00 2.85 A 3.15 3.15 0 0 0 8.85 6.00 L 8.85 10.60 A 3.15 3.15 0 0 0 12.00 13.75 L 12.00 13.75 A 3.15 3.15 0 0 0 15.15 10.60 L 15.15 6.00 A 3.15 3.15 0 0 0 12.00 2.85 Z',
      fill: 'url(#custom-mic-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.92 5.70 L 13.08 5.70 A 0.62 0.62 0 0 1 13.70 6.32 L 13.70 6.33 A 0.62 0.62 0 0 1 13.08 6.95 L 10.92 6.95 A 0.62 0.62 0 0 1 10.30 6.33 L 10.30 6.32 A 0.62 0.62 0 0 1 10.92 5.70 Z',
      fill: 'url(#custom-mic-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.92 8.45 L 13.08 8.45 A 0.62 0.62 0 0 1 13.70 9.07 L 13.70 9.08 A 0.62 0.62 0 0 1 13.08 9.70 L 10.92 9.70 A 0.62 0.62 0 0 1 10.30 9.08 L 10.30 9.07 A 0.62 0.62 0 0 1 10.92 8.45 Z',
      fill: 'url(#custom-mic-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
