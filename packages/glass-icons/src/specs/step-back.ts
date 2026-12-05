import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'step-back',
  name: 'Step back',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-step-back-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-step-back-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 18.27 5.89 Q 19.60 5.00 19.60 6.60 L 19.60 17.40 Q 19.60 19.00 18.27 18.11 L 10.53 12.89 Q 9.20 12.00 10.53 11.11 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-step-back-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 18.27 5.89 Q 19.60 5.00 19.60 6.60 L 19.60 17.40 Q 19.60 19.00 18.27 18.11 L 10.53 12.89 Q 9.20 12.00 10.53 11.11 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-step-back-glass-b0',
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
      id: 'gicon-step-back-glass-g0',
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
      id: 'gicon-step-back-glass-r0',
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
      mask: 'url(#gicon-step-back-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.60 4.80 L 5.60 4.80 A 1.40 1.40 0 0 1 7.00 6.20 L 7.00 17.80 A 1.40 1.40 0 0 1 5.60 19.20 L 5.60 19.20 A 1.40 1.40 0 0 1 4.20 17.80 L 4.20 6.20 A 1.40 1.40 0 0 1 5.60 4.80 Z M 18.97 6.64 Q 20.30 5.75 20.30 7.35 L 20.30 18.15 Q 20.30 19.75 18.97 18.86 L 11.23 13.64 Q 9.90 12.75 11.23 11.86 Z',
          fill: 'url(#gicon-step-back-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-step-back-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-step-back-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.60 4.80 L 5.60 4.80 A 1.40 1.40 0 0 1 7.00 6.20 L 7.00 17.80 A 1.40 1.40 0 0 1 5.60 19.20 L 5.60 19.20 A 1.40 1.40 0 0 1 4.20 17.80 L 4.20 6.20 A 1.40 1.40 0 0 1 5.60 4.80 Z M 18.97 6.64 Q 20.30 5.75 20.30 7.35 L 20.30 18.15 Q 20.30 19.75 18.97 18.86 L 11.23 13.64 Q 9.90 12.75 11.23 11.86 Z',
              fill: 'url(#gicon-step-back-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 18.27 5.89 Q 19.60 5.00 19.60 6.60 L 19.60 17.40 Q 19.60 19.00 18.27 18.11 L 10.53 12.89 Q 9.20 12.00 10.53 11.11 Z',
      fill: 'url(#gicon-step-back-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 18.27 5.89 Q 19.60 5.00 19.60 6.60 L 19.60 17.40 Q 19.60 19.00 18.27 18.11 L 10.53 12.89 Q 9.20 12.00 10.53 11.11 Z M 11.43 11.40 Q 10.54 12.00 11.43 12.60 L 17.96 16.99 Q 18.85 17.59 18.85 16.52 L 18.85 7.48 Q 18.85 6.41 17.96 7.01 Z',
      fill: 'url(#gicon-step-back-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
