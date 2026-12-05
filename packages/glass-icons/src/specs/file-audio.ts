import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'file-audio',
  name: 'File audio',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-file-audio-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-file-audio-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-file-audio-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-audio-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-audio-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-audio-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 14.44,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-file-audio-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.2,
      x2: 0,
      y2: 17.25,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-file-audio-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.80 2.20 L 16.40 2.20 A 3.00 3.00 0 0 1 19.40 5.20 L 19.40 16.80 A 3.00 3.00 0 0 1 16.40 19.80 L 8.80 19.80 A 3.00 3.00 0 0 1 5.80 16.80 L 5.80 5.20 A 3.00 3.00 0 0 1 8.80 2.20 Z',
          fill: 'url(#gicon-file-audio-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-file-audio-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-file-audio-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 8.80 2.20 L 16.40 2.20 A 3.00 3.00 0 0 1 19.40 5.20 L 19.40 16.80 A 3.00 3.00 0 0 1 16.40 19.80 L 8.80 19.80 A 3.00 3.00 0 0 1 5.80 16.80 L 5.80 5.20 A 3.00 3.00 0 0 1 8.80 2.20 Z',
              fill: 'url(#gicon-file-audio-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z',
      fill: 'url(#gicon-file-audio-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 3.40 L 14.80 3.40 A 3.00 3.00 0 0 1 17.80 6.40 L 17.80 18.20 A 3.00 3.00 0 0 1 14.80 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 6.40 A 3.00 3.00 0 0 1 6.60 3.40 Z M 6.60 4.15 A 2.25 2.25 0 0 0 4.35 6.40 L 4.35 18.20 A 2.25 2.25 0 0 0 6.60 20.45 L 14.80 20.45 A 2.25 2.25 0 0 0 17.05 18.20 L 17.05 6.40 A 2.25 2.25 0 0 0 14.80 4.15 Z',
      fill: 'url(#gicon-file-audio-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.35 15.40 A 1.85 1.85 0 1 1 11.05 15.40 A 1.85 1.85 0 1 1 7.35 15.40 Z M 10.32 8.20 L 10.33 8.20 A 0.72 0.72 0 0 1 11.05 8.92 L 11.05 14.68 A 0.72 0.72 0 0 1 10.33 15.40 L 10.32 15.40 A 0.72 0.72 0 0 1 9.60 14.68 L 9.60 8.92 A 0.72 0.72 0 0 1 10.32 8.20 Z M 9.60 8.80 Q 9.60 8.20 10.17 8.39 L 13.74 9.58 Q 14.40 9.80 14.40 10.50 L 14.40 11.00 Q 14.40 11.70 13.74 11.48 L 10.07 10.26 Q 9.60 10.10 9.60 9.60 Z',
      fill: 'url(#gicon-file-audio-glass-f0)',
      fillRule: 'nonzero',
    },
  ],
};
