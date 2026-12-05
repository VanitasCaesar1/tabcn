import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'subtitles',
  name: 'Subtitles',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-subtitles-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-subtitles-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.20 5.80 L 17.80 5.80 A 2.60 2.60 0 0 1 20.40 8.40 L 20.40 15.60 A 2.60 2.60 0 0 1 17.80 18.20 L 6.20 18.20 A 2.60 2.60 0 0 1 3.60 15.60 L 3.60 8.40 A 2.60 2.60 0 0 1 6.20 5.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-subtitles-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.20 5.80 L 17.80 5.80 A 2.60 2.60 0 0 1 20.40 8.40 L 20.40 15.60 A 2.60 2.60 0 0 1 17.80 18.20 L 6.20 18.20 A 2.60 2.60 0 0 1 3.60 15.60 L 3.60 8.40 A 2.60 2.60 0 0 1 6.20 5.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-subtitles-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-subtitles-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 18.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-subtitles-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.8,
      x2: 0,
      y2: 13.49,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-subtitles-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.2,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-subtitles-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.80 4.40 L 18.20 4.40 A 3.60 3.60 0 0 1 21.80 8.00 L 21.80 16.00 A 3.60 3.60 0 0 1 18.20 19.60 L 5.80 19.60 A 3.60 3.60 0 0 1 2.20 16.00 L 2.20 8.00 A 3.60 3.60 0 0 1 5.80 4.40 Z',
          fill: 'url(#gicon-subtitles-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-subtitles-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-subtitles-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.80 4.40 L 18.20 4.40 A 3.60 3.60 0 0 1 21.80 8.00 L 21.80 16.00 A 3.60 3.60 0 0 1 18.20 19.60 L 5.80 19.60 A 3.60 3.60 0 0 1 2.20 16.00 L 2.20 8.00 A 3.60 3.60 0 0 1 5.80 4.40 Z',
              fill: 'url(#gicon-subtitles-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.20 5.80 L 17.80 5.80 A 2.60 2.60 0 0 1 20.40 8.40 L 20.40 15.60 A 2.60 2.60 0 0 1 17.80 18.20 L 6.20 18.20 A 2.60 2.60 0 0 1 3.60 15.60 L 3.60 8.40 A 2.60 2.60 0 0 1 6.20 5.80 Z',
      fill: 'url(#gicon-subtitles-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.20 5.80 L 17.80 5.80 A 2.60 2.60 0 0 1 20.40 8.40 L 20.40 15.60 A 2.60 2.60 0 0 1 17.80 18.20 L 6.20 18.20 A 2.60 2.60 0 0 1 3.60 15.60 L 3.60 8.40 A 2.60 2.60 0 0 1 6.20 5.80 Z M 6.20 6.55 A 1.85 1.85 0 0 0 4.35 8.40 L 4.35 15.60 A 1.85 1.85 0 0 0 6.20 17.45 L 17.80 17.45 A 1.85 1.85 0 0 0 19.65 15.60 L 19.65 8.40 A 1.85 1.85 0 0 0 17.80 6.55 Z',
      fill: 'url(#gicon-subtitles-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 12.20 L 9.60 12.20 A 0.80 0.80 0 0 1 10.40 13.00 L 10.40 13.00 A 0.80 0.80 0 0 1 9.60 13.80 L 6.40 13.80 A 0.80 0.80 0 0 1 5.60 13.00 L 5.60 13.00 A 0.80 0.80 0 0 1 6.40 12.20 Z M 12.60 12.20 L 17.60 12.20 A 0.80 0.80 0 0 1 18.40 13.00 L 18.40 13.00 A 0.80 0.80 0 0 1 17.60 13.80 L 12.60 13.80 A 0.80 0.80 0 0 1 11.80 13.00 L 11.80 13.00 A 0.80 0.80 0 0 1 12.60 12.20 Z M 6.40 15.20 L 12.00 15.20 A 0.80 0.80 0 0 1 12.80 16.00 L 12.80 16.00 A 0.80 0.80 0 0 1 12.00 16.80 L 6.40 16.80 A 0.80 0.80 0 0 1 5.60 16.00 L 5.60 16.00 A 0.80 0.80 0 0 1 6.40 15.20 Z M 15.00 15.20 L 17.60 15.20 A 0.80 0.80 0 0 1 18.40 16.00 L 18.40 16.00 A 0.80 0.80 0 0 1 17.60 16.80 L 15.00 16.80 A 0.80 0.80 0 0 1 14.20 16.00 L 14.20 16.00 A 0.80 0.80 0 0 1 15.00 15.20 Z',
      fill: 'url(#gicon-subtitles-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
