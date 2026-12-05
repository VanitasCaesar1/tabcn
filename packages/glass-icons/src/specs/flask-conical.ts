import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'flask-conical',
  name: 'Flask conical',
  category: 'Science',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-flask-conical-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-flask-conical-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 9.20 4.80 Q 9.20 3.80 10.20 3.80 L 13.80 3.80 Q 14.80 3.80 14.80 4.80 L 14.80 7.40 Q 14.80 8.80 15.49 10.02 L 19.41 16.86 Q 20.40 18.60 19.68 19.77 L 19.52 20.03 Q 18.80 21.20 16.80 21.20 L 7.20 21.20 Q 5.20 21.20 4.48 20.03 L 4.32 19.77 Q 3.60 18.60 4.59 16.86 L 8.51 10.02 Q 9.20 8.80 9.20 7.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-flask-conical-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 9.20 4.80 Q 9.20 3.80 10.20 3.80 L 13.80 3.80 Q 14.80 3.80 14.80 4.80 L 14.80 7.40 Q 14.80 8.80 15.49 10.02 L 19.41 16.86 Q 20.40 18.60 19.68 19.77 L 19.52 20.03 Q 18.80 21.20 16.80 21.20 L 7.20 21.20 Q 5.20 21.20 4.48 20.03 L 4.32 19.77 Q 3.60 18.60 4.59 16.86 L 8.51 10.02 Q 9.20 8.80 9.20 7.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flask-conical-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.2,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flask-conical-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flask-conical-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 14.59,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-flask-conical-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.8,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-flask-conical-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.20 2.20 L 14.80 2.20 A 1.20 1.20 0 0 1 16.00 3.40 L 16.00 3.40 A 1.20 1.20 0 0 1 14.80 4.60 L 9.20 4.60 A 1.20 1.20 0 0 1 8.00 3.40 L 8.00 3.40 A 1.20 1.20 0 0 1 9.20 2.20 Z M 9.85 5.50 Q 9.85 4.50 10.85 4.50 L 14.45 4.50 Q 15.45 4.50 15.45 5.50 L 15.45 8.10 Q 15.45 9.50 16.14 10.72 L 20.06 17.56 Q 21.05 19.30 20.33 20.47 L 20.17 20.73 Q 19.45 21.90 17.45 21.90 L 7.85 21.90 Q 5.85 21.90 5.13 20.73 L 4.97 20.47 Q 4.25 19.30 5.24 17.56 L 9.16 10.72 Q 9.85 9.50 9.85 8.10 Z',
          fill: 'url(#gicon-flask-conical-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-flask-conical-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-flask-conical-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.20 2.20 L 14.80 2.20 A 1.20 1.20 0 0 1 16.00 3.40 L 16.00 3.40 A 1.20 1.20 0 0 1 14.80 4.60 L 9.20 4.60 A 1.20 1.20 0 0 1 8.00 3.40 L 8.00 3.40 A 1.20 1.20 0 0 1 9.20 2.20 Z M 9.85 5.50 Q 9.85 4.50 10.85 4.50 L 14.45 4.50 Q 15.45 4.50 15.45 5.50 L 15.45 8.10 Q 15.45 9.50 16.14 10.72 L 20.06 17.56 Q 21.05 19.30 20.33 20.47 L 20.17 20.73 Q 19.45 21.90 17.45 21.90 L 7.85 21.90 Q 5.85 21.90 5.13 20.73 L 4.97 20.47 Q 4.25 19.30 5.24 17.56 L 9.16 10.72 Q 9.85 9.50 9.85 8.10 Z',
              fill: 'url(#gicon-flask-conical-glass-b0)',
              fillRule: 'nonzero',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 9.20 4.80 Q 9.20 3.80 10.20 3.80 L 13.80 3.80 Q 14.80 3.80 14.80 4.80 L 14.80 7.40 Q 14.80 8.80 15.49 10.02 L 19.41 16.86 Q 20.40 18.60 19.68 19.77 L 19.52 20.03 Q 18.80 21.20 16.80 21.20 L 7.20 21.20 Q 5.20 21.20 4.48 20.03 L 4.32 19.77 Q 3.60 18.60 4.59 16.86 L 8.51 10.02 Q 9.20 8.80 9.20 7.40 Z',
      fill: 'url(#gicon-flask-conical-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 9.20 4.80 Q 9.20 3.80 10.20 3.80 L 13.80 3.80 Q 14.80 3.80 14.80 4.80 L 14.80 7.40 Q 14.80 8.80 15.49 10.02 L 19.41 16.86 Q 20.40 18.60 19.68 19.77 L 19.52 20.03 Q 18.80 21.20 16.80 21.20 L 7.20 21.20 Q 5.20 21.20 4.48 20.03 L 4.32 19.77 Q 3.60 18.60 4.59 16.86 L 8.51 10.02 Q 9.20 8.80 9.20 7.40 Z M 9.95 8.12 Q 9.95 9.00 9.52 9.76 L 5.20 17.31 Q 4.47 18.59 4.99 19.42 L 5.10 19.61 Q 5.62 20.45 7.09 20.45 L 16.91 20.45 Q 18.38 20.45 18.90 19.61 L 19.01 19.42 Q 19.53 18.59 18.80 17.31 L 14.48 9.76 Q 14.05 9.00 14.05 8.12 L 14.05 5.03 Q 14.05 4.55 13.58 4.55 L 10.42 4.55 Q 9.95 4.55 9.95 5.03 Z',
      fill: 'url(#gicon-flask-conical-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.50 15.54 Q 6.80 14.80 7.60 14.80 L 16.40 14.80 Q 17.20 14.80 17.50 15.54 L 18.24 17.35 Q 19.00 19.20 17.00 19.20 L 7.00 19.20 Q 5.00 19.20 5.76 17.35 Z',
      fill: 'url(#gicon-flask-conical-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
