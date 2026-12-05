import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'container',
  name: 'Container',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-container-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-container-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.95 4.77 Q 12.00 4.20 13.05 4.77 L 19.75 8.43 Q 20.80 9.00 19.72 9.52 L 13.08 12.68 Q 12.00 13.20 10.92 12.68 L 4.28 9.52 Q 3.20 9.00 4.25 8.43 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-container-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.95 4.77 Q 12.00 4.20 13.05 4.77 L 19.75 8.43 Q 20.80 9.00 19.72 9.52 L 13.08 12.68 Q 12.00 13.20 10.92 12.68 L 4.28 9.52 Q 3.20 9.00 4.25 8.43 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-container-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.8,
      x2: 0,
      y2: 21.4,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-container-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 13.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-container-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.2,
      x2: 0,
      y2: 9.78,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-container-glass-f0',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 12.6,
      x2: 0,
      y2: 19.2,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-container-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 2.20 10.80 Q 2.20 9.40 3.42 8.71 L 10.44 4.69 Q 12.00 3.80 13.56 4.69 L 20.58 8.71 Q 21.80 9.40 21.80 10.80 L 21.80 15.60 Q 21.80 17.40 20.13 18.08 L 13.67 20.72 Q 12.00 21.40 10.33 20.72 L 3.87 18.08 Q 2.20 17.40 2.20 15.60 Z',
          fill: 'url(#gicon-container-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-container-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-container-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 2.20 10.80 Q 2.20 9.40 3.42 8.71 L 10.44 4.69 Q 12.00 3.80 13.56 4.69 L 20.58 8.71 Q 21.80 9.40 21.80 10.80 L 21.80 15.60 Q 21.80 17.40 20.13 18.08 L 13.67 20.72 Q 12.00 21.40 10.33 20.72 L 3.87 18.08 Q 2.20 17.40 2.20 15.60 Z',
              fill: 'url(#gicon-container-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.95 4.77 Q 12.00 4.20 13.05 4.77 L 19.75 8.43 Q 20.80 9.00 19.72 9.52 L 13.08 12.68 Q 12.00 13.20 10.92 12.68 L 4.28 9.52 Q 3.20 9.00 4.25 8.43 Z',
      fill: 'url(#gicon-container-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.95 4.77 Q 12.00 4.20 13.05 4.77 L 19.75 8.43 Q 20.80 9.00 19.72 9.52 L 13.08 12.68 Q 12.00 13.20 10.92 12.68 L 4.28 9.52 Q 3.20 9.00 4.25 8.43 Z M 5.44 8.63 Q 4.85 8.96 5.46 9.25 L 11.39 12.08 Q 12.00 12.37 12.61 12.08 L 18.54 9.25 Q 19.15 8.96 18.56 8.63 L 12.59 5.38 Q 12.00 5.05 11.41 5.38 Z',
      fill: 'url(#gicon-container-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.10 12.60 L 6.10 12.60 A 0.90 0.90 0 0 1 7.00 13.50 L 7.00 16.90 A 0.90 0.90 0 0 1 6.10 17.80 L 6.10 17.80 A 0.90 0.90 0 0 1 5.20 16.90 L 5.20 13.50 A 0.90 0.90 0 0 1 6.10 12.60 Z M 10.10 14.00 L 10.10 14.00 A 0.90 0.90 0 0 1 11.00 14.90 L 11.00 18.30 A 0.90 0.90 0 0 1 10.10 19.20 L 10.10 19.20 A 0.90 0.90 0 0 1 9.20 18.30 L 9.20 14.90 A 0.90 0.90 0 0 1 10.10 14.00 Z M 14.10 14.00 L 14.10 14.00 A 0.90 0.90 0 0 1 15.00 14.90 L 15.00 18.30 A 0.90 0.90 0 0 1 14.10 19.20 L 14.10 19.20 A 0.90 0.90 0 0 1 13.20 18.30 L 13.20 14.90 A 0.90 0.90 0 0 1 14.10 14.00 Z M 18.10 12.60 L 18.10 12.60 A 0.90 0.90 0 0 1 19.00 13.50 L 19.00 16.90 A 0.90 0.90 0 0 1 18.10 17.80 L 18.10 17.80 A 0.90 0.90 0 0 1 17.20 16.90 L 17.20 13.50 A 0.90 0.90 0 0 1 18.10 12.60 Z',
      fill: 'url(#gicon-container-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
