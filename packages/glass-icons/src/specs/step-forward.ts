import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'step-forward',
  name: 'Step forward',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-step-forward-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-step-forward-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 4.40 6.60 Q 4.40 5.00 5.73 5.89 L 13.47 11.11 Q 14.80 12.00 13.47 12.89 L 5.73 18.11 Q 4.40 19.00 4.40 17.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-step-forward-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 4.40 6.60 Q 4.40 5.00 5.73 5.89 L 13.47 11.11 Q 14.80 12.00 13.47 12.89 L 5.73 18.11 Q 4.40 19.00 4.40 17.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-step-forward-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.8,
      x2: 0,
      y2: 19.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-step-forward-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 19,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-step-forward-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5,
      x2: 0,
      y2: 13.68,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-step-forward-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 18.40 4.80 L 18.40 4.80 A 1.40 1.40 0 0 1 19.80 6.20 L 19.80 17.80 A 1.40 1.40 0 0 1 18.40 19.20 L 18.40 19.20 A 1.40 1.40 0 0 1 17.00 17.80 L 17.00 6.20 A 1.40 1.40 0 0 1 18.40 4.80 Z M 5.10 7.35 Q 5.10 5.75 6.43 6.64 L 14.17 11.86 Q 15.50 12.75 14.17 13.64 L 6.43 18.86 Q 5.10 19.75 5.10 18.15 Z',
          fill: 'url(#gicon-step-forward-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-step-forward-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-step-forward-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 18.40 4.80 L 18.40 4.80 A 1.40 1.40 0 0 1 19.80 6.20 L 19.80 17.80 A 1.40 1.40 0 0 1 18.40 19.20 L 18.40 19.20 A 1.40 1.40 0 0 1 17.00 17.80 L 17.00 6.20 A 1.40 1.40 0 0 1 18.40 4.80 Z M 5.10 7.35 Q 5.10 5.75 6.43 6.64 L 14.17 11.86 Q 15.50 12.75 14.17 13.64 L 6.43 18.86 Q 5.10 19.75 5.10 18.15 Z',
              fill: 'url(#gicon-step-forward-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 4.40 6.60 Q 4.40 5.00 5.73 5.89 L 13.47 11.11 Q 14.80 12.00 13.47 12.89 L 5.73 18.11 Q 4.40 19.00 4.40 17.40 Z',
      fill: 'url(#gicon-step-forward-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 4.40 6.60 Q 4.40 5.00 5.73 5.89 L 13.47 11.11 Q 14.80 12.00 13.47 12.89 L 5.73 18.11 Q 4.40 19.00 4.40 17.40 Z M 5.15 16.52 Q 5.15 17.59 6.04 16.99 L 12.57 12.60 Q 13.46 12.00 12.57 11.40 L 6.04 7.01 Q 5.15 6.41 5.15 7.48 Z',
      fill: 'url(#gicon-step-forward-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
