import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'microscope',
  name: 'Microscope',
  category: 'Science',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-microscope-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-microscope-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.43 13.02 L 15.63 5.22 A 2.20 2.20 0 0 0 11.97 2.78 L 6.77 10.58 A 2.20 2.20 0 0 0 10.43 13.02 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-microscope-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.43 13.02 L 15.63 5.22 A 2.20 2.20 0 0 0 11.97 2.78 L 6.77 10.58 A 2.20 2.20 0 0 0 10.43 13.02 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-microscope-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.5,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-microscope-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.8,
      x2: 0,
      y2: 14,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-microscope-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 1.8,
      x2: 0,
      y2: 9.36,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-microscope-glass-f0',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 18.1,
      x2: 0,
      y2: 20.3,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-microscope-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.30 19.00 L 18.70 19.00 A 1.30 1.30 0 0 1 20.00 20.30 L 20.00 20.30 A 1.30 1.30 0 0 1 18.70 21.60 L 5.30 21.60 A 1.30 1.30 0 0 1 4.00 20.30 L 4.00 20.30 A 1.30 1.30 0 0 1 5.30 19.00 Z M 11.00 14.40 L 15.80 14.40 A 1.00 1.00 0 0 1 16.80 15.40 L 16.80 15.40 A 1.00 1.00 0 0 1 15.80 16.40 L 11.00 16.40 A 1.00 1.00 0 0 1 10.00 15.40 L 10.00 15.40 A 1.00 1.00 0 0 1 11.00 14.40 Z M 15.77 6.18 A 6.85 6.85 0 0 1 14.60 19.62 A 1.45 1.45 0 0 1 14.34 16.73 A 3.95 3.95 0 0 0 15.02 8.98 A 1.45 1.45 0 0 1 15.77 6.18 Z M 11.03 13.67 L 16.23 5.87 A 2.20 2.20 0 0 0 12.57 3.43 L 7.37 11.23 A 2.20 2.20 0 0 0 11.03 13.67 Z',
          fill: 'url(#gicon-microscope-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-microscope-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-microscope-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.30 19.00 L 18.70 19.00 A 1.30 1.30 0 0 1 20.00 20.30 L 20.00 20.30 A 1.30 1.30 0 0 1 18.70 21.60 L 5.30 21.60 A 1.30 1.30 0 0 1 4.00 20.30 L 4.00 20.30 A 1.30 1.30 0 0 1 5.30 19.00 Z M 11.00 14.40 L 15.80 14.40 A 1.00 1.00 0 0 1 16.80 15.40 L 16.80 15.40 A 1.00 1.00 0 0 1 15.80 16.40 L 11.00 16.40 A 1.00 1.00 0 0 1 10.00 15.40 L 10.00 15.40 A 1.00 1.00 0 0 1 11.00 14.40 Z M 15.77 6.18 A 6.85 6.85 0 0 1 14.60 19.62 A 1.45 1.45 0 0 1 14.34 16.73 A 3.95 3.95 0 0 0 15.02 8.98 A 1.45 1.45 0 0 1 15.77 6.18 Z M 11.03 13.67 L 16.23 5.87 A 2.20 2.20 0 0 0 12.57 3.43 L 7.37 11.23 A 2.20 2.20 0 0 0 11.03 13.67 Z',
              fill: 'url(#gicon-microscope-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.43 13.02 L 15.63 5.22 A 2.20 2.20 0 0 0 11.97 2.78 L 6.77 10.58 A 2.20 2.20 0 0 0 10.43 13.02 Z',
      fill: 'url(#gicon-microscope-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.43 13.02 L 15.63 5.22 A 2.20 2.20 0 0 0 11.97 2.78 L 6.77 10.58 A 2.20 2.20 0 0 0 10.43 13.02 Z M 9.81 12.60 A 1.45 1.45 0 0 1 7.39 11.00 L 12.59 3.20 A 1.45 1.45 0 0 1 15.01 4.80 Z',
      fill: 'url(#gicon-microscope-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 12.70 19.20 A 1.10 1.10 0 1 1 14.90 19.20 A 1.10 1.10 0 1 1 12.70 19.20 Z',
      fill: 'url(#gicon-microscope-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
