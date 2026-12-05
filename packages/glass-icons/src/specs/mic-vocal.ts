import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'mic-vocal',
  name: 'Mic vocal',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-mic-vocal-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-mic-vocal-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.80 8.60 A 5.40 5.40 0 1 1 20.60 8.60 A 5.40 5.40 0 1 1 9.80 8.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-mic-vocal-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.80 8.60 A 5.40 5.40 0 1 1 20.60 8.60 A 5.40 5.40 0 1 1 9.80 8.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mic-vocal-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.95,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mic-vocal-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 14,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mic-vocal-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.2,
      x2: 0,
      y2: 9.9,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-mic-vocal-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.05,
      x2: 0,
      y2: 13.35,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-mic-vocal-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.45 12.35 Q 10.40 11.40 11.35 12.35 L 12.25 13.25 Q 13.20 14.20 12.25 15.15 L 7.15 20.25 Q 6.20 21.20 5.25 20.25 L 4.35 19.35 Q 3.40 18.40 4.35 17.45 Z M 10.45 9.35 A 5.40 5.40 0 1 1 21.25 9.35 A 5.40 5.40 0 1 1 10.45 9.35 Z',
          fill: 'url(#gicon-mic-vocal-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-mic-vocal-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-mic-vocal-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.45 12.35 Q 10.40 11.40 11.35 12.35 L 12.25 13.25 Q 13.20 14.20 12.25 15.15 L 7.15 20.25 Q 6.20 21.20 5.25 20.25 L 4.35 19.35 Q 3.40 18.40 4.35 17.45 Z M 10.45 9.35 A 5.40 5.40 0 1 1 21.25 9.35 A 5.40 5.40 0 1 1 10.45 9.35 Z',
              fill: 'url(#gicon-mic-vocal-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.80 8.60 A 5.40 5.40 0 1 1 20.60 8.60 A 5.40 5.40 0 1 1 9.80 8.60 Z',
      fill: 'url(#gicon-mic-vocal-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.80 8.60 A 5.40 5.40 0 1 1 20.60 8.60 A 5.40 5.40 0 1 1 9.80 8.60 Z M 10.55 8.60 A 4.65 4.65 0 1 0 19.85 8.60 A 4.65 4.65 0 1 0 10.55 8.60 Z',
      fill: 'url(#gicon-mic-vocal-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.73 5.67 L 18.13 13.07 A 0.95 0.95 0 0 0 19.47 11.73 L 12.07 4.33 A 0.95 0.95 0 0 0 10.73 5.67 Z',
      fill: 'url(#gicon-mic-vocal-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
