import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'save',
  name: 'Save',
  category: 'Files',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-save-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-save-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.60 11.60 L 16.40 11.60 A 2.20 2.20 0 0 1 18.60 13.80 L 18.60 19.00 A 2.20 2.20 0 0 1 16.40 21.20 L 7.60 21.20 A 2.20 2.20 0 0 1 5.40 19.00 L 5.40 13.80 A 2.20 2.20 0 0 1 7.60 11.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-save-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.60 11.60 L 16.40 11.60 A 2.20 2.20 0 0 1 18.60 13.80 L 18.60 19.00 A 2.20 2.20 0 0 1 16.40 21.20 L 7.60 21.20 A 2.20 2.20 0 0 1 5.40 19.00 L 5.40 13.80 A 2.20 2.20 0 0 1 7.60 11.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-save-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-save-glass-b1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.6,
      x2: 0,
      y2: 8.4,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-save-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.6,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-save-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.6,
      x2: 0,
      y2: 17.55,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-save-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.5,
      x2: 0,
      y2: 18.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-save-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.60 5.80 Q 2.60 2.60 5.80 2.60 L 15.70 2.60 Q 17.20 2.60 18.26 3.66 L 20.34 5.74 Q 21.40 6.80 21.40 8.30 L 21.40 18.20 Q 21.40 21.40 18.20 21.40 L 5.80 21.40 Q 2.60 21.40 2.60 18.20 Z',
          fill: 'url(#gicon-save-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-save-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 8.80 2.60 L 13.80 2.60 A 1.40 1.40 0 0 1 15.20 4.00 L 15.20 7.00 A 1.40 1.40 0 0 1 13.80 8.40 L 8.80 8.40 A 1.40 1.40 0 0 1 7.40 7.00 L 7.40 4.00 A 1.40 1.40 0 0 1 8.80 2.60 Z',
          fill: 'url(#gicon-save-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-save-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-save-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.60 5.80 Q 2.60 2.60 5.80 2.60 L 15.70 2.60 Q 17.20 2.60 18.26 3.66 L 20.34 5.74 Q 21.40 6.80 21.40 8.30 L 21.40 18.20 Q 21.40 21.40 18.20 21.40 L 5.80 21.40 Q 2.60 21.40 2.60 18.20 Z',
              fill: 'url(#gicon-save-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 8.80 2.60 L 13.80 2.60 A 1.40 1.40 0 0 1 15.20 4.00 L 15.20 7.00 A 1.40 1.40 0 0 1 13.80 8.40 L 8.80 8.40 A 1.40 1.40 0 0 1 7.40 7.00 L 7.40 4.00 A 1.40 1.40 0 0 1 8.80 2.60 Z',
              fill: 'url(#gicon-save-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.60 11.60 L 16.40 11.60 A 2.20 2.20 0 0 1 18.60 13.80 L 18.60 19.00 A 2.20 2.20 0 0 1 16.40 21.20 L 7.60 21.20 A 2.20 2.20 0 0 1 5.40 19.00 L 5.40 13.80 A 2.20 2.20 0 0 1 7.60 11.60 Z',
      fill: 'url(#gicon-save-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.60 11.60 L 16.40 11.60 A 2.20 2.20 0 0 1 18.60 13.80 L 18.60 19.00 A 2.20 2.20 0 0 1 16.40 21.20 L 7.60 21.20 A 2.20 2.20 0 0 1 5.40 19.00 L 5.40 13.80 A 2.20 2.20 0 0 1 7.60 11.60 Z M 7.60 12.35 A 1.45 1.45 0 0 0 6.15 13.80 L 6.15 19.00 A 1.45 1.45 0 0 0 7.60 20.45 L 16.40 20.45 A 1.45 1.45 0 0 0 17.85 19.00 L 17.85 13.80 A 1.45 1.45 0 0 0 16.40 12.35 Z',
      fill: 'url(#gicon-save-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.70 14.50 L 15.30 14.50 A 0.70 0.70 0 0 1 16.00 15.20 L 16.00 15.20 A 0.70 0.70 0 0 1 15.30 15.90 L 8.70 15.90 A 0.70 0.70 0 0 1 8.00 15.20 L 8.00 15.20 A 0.70 0.70 0 0 1 8.70 14.50 Z M 8.70 17.30 L 13.10 17.30 A 0.70 0.70 0 0 1 13.80 18.00 L 13.80 18.00 A 0.70 0.70 0 0 1 13.10 18.70 L 8.70 18.70 A 0.70 0.70 0 0 1 8.00 18.00 L 8.00 18.00 A 0.70 0.70 0 0 1 8.70 17.30 Z',
      fill: 'url(#gicon-save-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
