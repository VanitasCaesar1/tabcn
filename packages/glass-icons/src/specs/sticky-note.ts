import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'sticky-note',
  name: 'Sticky note',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-sticky-note-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-sticky-note-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.40 6.80 Q 4.40 4.40 6.80 4.40 L 17.20 4.40 Q 19.60 4.40 19.60 6.80 L 19.60 13.80 Q 19.60 14.80 18.89 15.51 L 15.51 18.89 Q 14.80 19.60 13.80 19.60 L 6.80 19.60 Q 4.40 19.60 4.40 17.20 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-sticky-note-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.40 6.80 Q 4.40 4.40 6.80 4.40 L 17.20 4.40 Q 19.60 4.40 19.60 6.80 L 19.60 13.80 Q 19.60 14.80 18.89 15.51 L 15.51 18.89 Q 14.80 19.60 13.80 19.60 L 6.80 19.60 Q 4.40 19.60 4.40 17.20 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sticky-note-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sticky-note-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sticky-note-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.82,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-sticky-note-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.4,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-sticky-note-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.40 6.40 Q 3.40 3.40 6.40 3.40 L 17.60 3.40 Q 20.60 3.40 20.60 6.40 L 20.60 14.00 Q 20.60 15.20 19.75 16.05 L 16.05 19.75 Q 15.20 20.60 14.00 20.60 L 6.40 20.60 Q 3.40 20.60 3.40 17.60 Z',
          fill: 'url(#gicon-sticky-note-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-sticky-note-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-sticky-note-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.40 6.40 Q 3.40 3.40 6.40 3.40 L 17.60 3.40 Q 20.60 3.40 20.60 6.40 L 20.60 14.00 Q 20.60 15.20 19.75 16.05 L 16.05 19.75 Q 15.20 20.60 14.00 20.60 L 6.40 20.60 Q 3.40 20.60 3.40 17.60 Z',
              fill: 'url(#gicon-sticky-note-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.40 6.80 Q 4.40 4.40 6.80 4.40 L 17.20 4.40 Q 19.60 4.40 19.60 6.80 L 19.60 13.80 Q 19.60 14.80 18.89 15.51 L 15.51 18.89 Q 14.80 19.60 13.80 19.60 L 6.80 19.60 Q 4.40 19.60 4.40 17.20 Z',
      fill: 'url(#gicon-sticky-note-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.40 6.80 Q 4.40 4.40 6.80 4.40 L 17.20 4.40 Q 19.60 4.40 19.60 6.80 L 19.60 13.80 Q 19.60 14.80 18.89 15.51 L 15.51 18.89 Q 14.80 19.60 13.80 19.60 L 6.80 19.60 Q 4.40 19.60 4.40 17.20 Z M 5.15 16.98 Q 5.15 18.85 7.03 18.85 L 14.01 18.85 Q 14.49 18.85 14.83 18.51 L 18.51 14.83 Q 18.85 14.49 18.85 14.01 L 18.85 7.03 Q 18.85 5.15 16.98 5.15 L 7.03 5.15 Q 5.15 5.15 5.15 7.02 Z',
      fill: 'url(#gicon-sticky-note-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 14.97 19.23 Q 14.40 19.80 14.40 19.00 L 14.40 15.60 Q 14.40 14.40 15.60 14.40 L 19.00 14.40 Q 19.80 14.40 19.23 14.97 Z',
      fill: 'url(#gicon-sticky-note-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
