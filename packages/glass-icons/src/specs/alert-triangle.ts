import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'alert-triangle',
  name: 'Alert triangle',
  category: 'Time & dates',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-alert-triangle-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-alert-triangle-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.99 6.54 Q 12.00 4.70 13.01 6.54 L 18.89 17.26 Q 19.90 19.10 17.80 19.10 L 6.20 19.10 Q 4.10 19.10 5.11 17.26 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-alert-triangle-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.99 6.54 Q 12.00 4.70 13.01 6.54 L 18.89 17.26 Q 19.90 19.10 17.80 19.10 L 6.20 19.10 Q 4.10 19.10 5.11 17.26 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alert-triangle-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alert-triangle-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.7,
      x2: 0,
      y2: 19.1,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alert-triangle-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.7,
      x2: 0,
      y2: 13.63,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-alert-triangle-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 9.6,
      x2: 0,
      y2: 17.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-alert-triangle-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.75 4.68 Q 12.00 2.40 13.25 4.68 L 20.75 18.32 Q 22.00 20.60 19.40 20.60 L 4.60 20.60 Q 2.00 20.60 3.25 18.32 Z',
          fill: 'url(#gicon-alert-triangle-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-alert-triangle-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-alert-triangle-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.75 4.68 Q 12.00 2.40 13.25 4.68 L 20.75 18.32 Q 22.00 20.60 19.40 20.60 L 4.60 20.60 Q 2.00 20.60 3.25 18.32 Z',
              fill: 'url(#gicon-alert-triangle-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.99 6.54 Q 12.00 4.70 13.01 6.54 L 18.89 17.26 Q 19.90 19.10 17.80 19.10 L 6.20 19.10 Q 4.10 19.10 5.11 17.26 Z',
      fill: 'url(#gicon-alert-triangle-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.99 6.54 Q 12.00 4.70 13.01 6.54 L 18.89 17.26 Q 19.90 19.10 17.80 19.10 L 6.20 19.10 Q 4.10 19.10 5.11 17.26 Z M 6.12 16.97 Q 5.37 18.35 6.94 18.35 L 17.06 18.35 Q 18.63 18.35 17.88 16.97 L 12.76 7.64 Q 12.00 6.26 11.24 7.64 Z',
      fill: 'url(#gicon-alert-triangle-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.00 9.60 L 12.00 9.60 A 0.85 0.85 0 0 1 12.85 10.45 L 12.85 13.45 A 0.85 0.85 0 0 1 12.00 14.30 L 12.00 14.30 A 0.85 0.85 0 0 1 11.15 13.45 L 11.15 10.45 A 0.85 0.85 0 0 1 12.00 9.60 Z M 11.00 16.50 A 1.00 1.00 0 1 1 13.00 16.50 A 1.00 1.00 0 1 1 11.00 16.50 Z',
      fill: 'url(#gicon-alert-triangle-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
