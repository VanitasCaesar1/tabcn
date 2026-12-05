import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'superscript',
  name: 'Superscript',
  category: 'Editor',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-superscript-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-superscript-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 8.42 9.27 Q 8.60 9.45 8.78 9.27 L 11.03 7.02 Q 12.01 6.04 12.89 6.92 L 13.08 7.11 Q 13.96 7.99 12.98 8.97 L 10.73 11.22 Q 10.55 11.40 10.73 11.58 L 12.98 13.83 Q 13.96 14.81 13.08 15.69 L 12.89 15.88 Q 12.01 16.76 11.03 15.78 L 8.78 13.53 Q 8.60 13.35 8.42 13.53 L 6.17 15.78 Q 5.19 16.76 4.31 15.88 L 4.12 15.69 Q 3.24 14.81 4.22 13.83 L 6.47 11.58 Q 6.65 11.40 6.47 11.22 L 4.22 8.97 Q 3.24 7.99 4.12 7.11 L 4.31 6.92 Q 5.19 6.04 6.17 7.02 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-superscript-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.42 9.27 Q 8.60 9.45 8.78 9.27 L 11.03 7.02 Q 12.01 6.04 12.89 6.92 L 13.08 7.11 Q 13.96 7.99 12.98 8.97 L 10.73 11.22 Q 10.55 11.40 10.73 11.58 L 12.98 13.83 Q 13.96 14.81 13.08 15.69 L 12.89 15.88 Q 12.01 16.76 11.03 15.78 L 8.78 13.53 Q 8.60 13.35 8.42 13.53 L 6.17 15.78 Q 5.19 16.76 4.31 15.88 L 4.12 15.69 Q 3.24 14.81 4.22 13.83 L 6.47 11.58 Q 6.65 11.40 6.47 11.22 L 4.22 8.97 Q 3.24 7.99 4.12 7.11 L 4.31 6.92 Q 5.19 6.04 6.17 7.02 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-superscript-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.3,
      x2: 0,
      y2: 18.7,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-superscript-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.7,
      x2: 0,
      y2: 11.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-superscript-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 17.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-superscript-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 5.2,
      x2: 0,
      y2: 12.89,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-superscript-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 8.42 9.27 Q 8.60 9.45 8.78 9.27 L 11.03 7.02 Q 12.01 6.04 12.89 6.92 L 13.08 7.11 Q 13.96 7.99 12.98 8.97 L 10.73 11.22 Q 10.55 11.40 10.73 11.58 L 12.98 13.83 Q 13.96 14.81 13.08 15.69 L 12.89 15.88 Q 12.01 16.76 11.03 15.78 L 8.78 13.53 Q 8.60 13.35 8.42 13.53 L 6.17 15.78 Q 5.19 16.76 4.31 15.88 L 4.12 15.69 Q 3.24 14.81 4.22 13.83 L 6.47 11.58 Q 6.65 11.40 6.47 11.22 L 4.22 8.97 Q 3.24 7.99 4.12 7.11 L 4.31 6.92 Q 5.19 6.04 6.17 7.02 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-superscript-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 9.17 10.11 Q 9.35 10.28 9.53 10.11 L 11.73 7.91 Q 12.66 6.97 13.50 7.81 L 13.69 8.00 Q 14.53 8.84 13.59 9.77 L 11.39 11.97 Q 11.22 12.15 11.39 12.33 L 13.59 14.53 Q 14.53 15.46 13.69 16.30 L 13.50 16.49 Q 12.66 17.33 11.73 16.39 L 9.53 14.19 Q 9.35 14.02 9.17 14.19 L 6.97 16.39 Q 6.04 17.33 5.20 16.49 L 5.01 16.30 Q 4.17 15.46 5.11 14.53 L 7.31 12.33 Q 7.48 12.15 7.31 11.97 L 5.11 9.77 Q 4.17 8.84 5.01 8.00 L 5.20 7.81 Q 6.04 6.97 6.97 7.91 Z',
          fill: 'url(#gicon-superscript-glass-b0)',
          fillRule: 'nonzero',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-superscript-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 15.42 4.91 L 16.87 3.70 L 19.96 3.70 L 21.28 6.35 L 18.23 9.70 L 20.60 9.70 A 0.90 0.90 0 0 1 20.60 11.50 L 16.20 11.50 L 15.53 9.99 L 19.12 6.05 L 18.84 5.50 L 17.53 5.50 L 16.58 6.29 A 0.90 0.90 0 0 1 15.42 4.91 Z',
          fill: 'url(#gicon-superscript-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-superscript-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-superscript-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 9.17 10.11 Q 9.35 10.28 9.53 10.11 L 11.73 7.91 Q 12.66 6.97 13.50 7.81 L 13.69 8.00 Q 14.53 8.84 13.59 9.77 L 11.39 11.97 Q 11.22 12.15 11.39 12.33 L 13.59 14.53 Q 14.53 15.46 13.69 16.30 L 13.50 16.49 Q 12.66 17.33 11.73 16.39 L 9.53 14.19 Q 9.35 14.02 9.17 14.19 L 6.97 16.39 Q 6.04 17.33 5.20 16.49 L 5.01 16.30 Q 4.17 15.46 5.11 14.53 L 7.31 12.33 Q 7.48 12.15 7.31 11.97 L 5.11 9.77 Q 4.17 8.84 5.01 8.00 L 5.20 7.81 Q 6.04 6.97 6.97 7.91 Z',
              fill: 'url(#gicon-superscript-glass-b0)',
              fillRule: 'nonzero',
            },
            {
              tag: 'path',
              d: 'M 15.42 4.91 L 16.87 3.70 L 19.96 3.70 L 21.28 6.35 L 18.23 9.70 L 20.60 9.70 A 0.90 0.90 0 0 1 20.60 11.50 L 16.20 11.50 L 15.53 9.99 L 19.12 6.05 L 18.84 5.50 L 17.53 5.50 L 16.58 6.29 A 0.90 0.90 0 0 1 15.42 4.91 Z',
              fill: 'url(#gicon-superscript-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 8.42 9.27 Q 8.60 9.45 8.78 9.27 L 11.03 7.02 Q 12.01 6.04 12.89 6.92 L 13.08 7.11 Q 13.96 7.99 12.98 8.97 L 10.73 11.22 Q 10.55 11.40 10.73 11.58 L 12.98 13.83 Q 13.96 14.81 13.08 15.69 L 12.89 15.88 Q 12.01 16.76 11.03 15.78 L 8.78 13.53 Q 8.60 13.35 8.42 13.53 L 6.17 15.78 Q 5.19 16.76 4.31 15.88 L 4.12 15.69 Q 3.24 14.81 4.22 13.83 L 6.47 11.58 Q 6.65 11.40 6.47 11.22 L 4.22 8.97 Q 3.24 7.99 4.12 7.11 L 4.31 6.92 Q 5.19 6.04 6.17 7.02 Z',
      fill: 'url(#gicon-superscript-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-superscript-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 8.42 9.27 Q 8.60 9.45 8.78 9.27 L 11.03 7.02 Q 12.01 6.04 12.89 6.92 L 13.08 7.11 Q 13.96 7.99 12.98 8.97 L 10.73 11.22 Q 10.55 11.40 10.73 11.58 L 12.98 13.83 Q 13.96 14.81 13.08 15.69 L 12.89 15.88 Q 12.01 16.76 11.03 15.78 L 8.78 13.53 Q 8.60 13.35 8.42 13.53 L 6.17 15.78 Q 5.19 16.76 4.31 15.88 L 4.12 15.69 Q 3.24 14.81 4.22 13.83 L 6.47 11.58 Q 6.65 11.40 6.47 11.22 L 4.22 8.97 Q 3.24 7.99 4.12 7.11 L 4.31 6.92 Q 5.19 6.04 6.17 7.02 Z',
          fill: 'none',
          stroke: 'url(#gicon-superscript-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
