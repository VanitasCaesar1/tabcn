import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'briefcase-medical',
  name: 'Briefcase medical',
  category: 'Health',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-briefcase-medical-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-briefcase-medical-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.80 6.60 L 18.20 6.60 A 3.20 3.20 0 0 1 21.40 9.80 L 21.40 17.40 A 3.20 3.20 0 0 1 18.20 20.60 L 5.80 20.60 A 3.20 3.20 0 0 1 2.60 17.40 L 2.60 9.80 A 3.20 3.20 0 0 1 5.80 6.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-briefcase-medical-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 6.60 L 18.20 6.60 A 3.20 3.20 0 0 1 21.40 9.80 L 21.40 17.40 A 3.20 3.20 0 0 1 18.20 20.60 L 5.80 20.60 A 3.20 3.20 0 0 1 2.60 17.40 L 2.60 9.80 A 3.20 3.20 0 0 1 5.80 6.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-briefcase-medical-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-briefcase-medical-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.6,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-briefcase-medical-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.6,
      x2: 0,
      y2: 15.28,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-briefcase-medical-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.2,
      x2: 0,
      y2: 17,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-briefcase-medical-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.60 7.60 Q 8.00 7.60 8.00 6.00 L 8.00 5.60 Q 8.00 4.00 9.60 4.00 L 14.40 4.00 Q 16.00 4.00 16.00 5.60 L 16.00 6.00 Q 16.00 7.60 14.40 7.60 Z M 6.40 7.20 L 18.80 7.20 A 3.20 3.20 0 0 1 22.00 10.40 L 22.00 18.00 A 3.20 3.20 0 0 1 18.80 21.20 L 6.40 21.20 A 3.20 3.20 0 0 1 3.20 18.00 L 3.20 10.40 A 3.20 3.20 0 0 1 6.40 7.20 Z',
          fill: 'url(#gicon-briefcase-medical-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-briefcase-medical-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-briefcase-medical-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.60 7.60 Q 8.00 7.60 8.00 6.00 L 8.00 5.60 Q 8.00 4.00 9.60 4.00 L 14.40 4.00 Q 16.00 4.00 16.00 5.60 L 16.00 6.00 Q 16.00 7.60 14.40 7.60 Z M 6.40 7.20 L 18.80 7.20 A 3.20 3.20 0 0 1 22.00 10.40 L 22.00 18.00 A 3.20 3.20 0 0 1 18.80 21.20 L 6.40 21.20 A 3.20 3.20 0 0 1 3.20 18.00 L 3.20 10.40 A 3.20 3.20 0 0 1 6.40 7.20 Z',
              fill: 'url(#gicon-briefcase-medical-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.80 6.60 L 18.20 6.60 A 3.20 3.20 0 0 1 21.40 9.80 L 21.40 17.40 A 3.20 3.20 0 0 1 18.20 20.60 L 5.80 20.60 A 3.20 3.20 0 0 1 2.60 17.40 L 2.60 9.80 A 3.20 3.20 0 0 1 5.80 6.60 Z',
      fill: 'url(#gicon-briefcase-medical-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 6.60 L 18.20 6.60 A 3.20 3.20 0 0 1 21.40 9.80 L 21.40 17.40 A 3.20 3.20 0 0 1 18.20 20.60 L 5.80 20.60 A 3.20 3.20 0 0 1 2.60 17.40 L 2.60 9.80 A 3.20 3.20 0 0 1 5.80 6.60 Z M 5.80 7.35 A 2.45 2.45 0 0 0 3.35 9.80 L 3.35 17.40 A 2.45 2.45 0 0 0 5.80 19.85 L 18.20 19.85 A 2.45 2.45 0 0 0 20.65 17.40 L 20.65 9.80 A 2.45 2.45 0 0 0 18.20 7.35 Z',
      fill: 'url(#gicon-briefcase-medical-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.85 10.20 A 1.15 1.15 0 0 1 13.15 10.20 L 13.15 12.45 L 15.40 12.45 A 1.15 1.15 0 0 1 15.40 14.75 L 13.15 14.75 L 13.15 17.00 A 1.15 1.15 0 0 1 10.85 17.00 L 10.85 14.75 L 8.60 14.75 A 1.15 1.15 0 0 1 8.60 12.45 L 10.85 12.45 Z',
      fill: 'url(#gicon-briefcase-medical-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
