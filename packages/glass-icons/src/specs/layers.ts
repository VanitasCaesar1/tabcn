import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'layers',
  name: 'Layers',
  category: 'Design',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'custom-layers-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'custom-layers-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 10.45 3.66 Q 12.00 2.85 13.55 3.66 L 19.85 6.94 Q 21.40 7.75 19.85 8.56 L 13.55 11.84 Q 12.00 12.65 10.45 11.84 L 4.15 8.56 Q 2.60 7.75 4.15 6.94 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'custom-layers-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 10.45 3.66 Q 12.00 2.85 13.55 3.66 L 19.85 6.94 Q 21.40 7.75 19.85 8.56 L 13.55 11.84 Q 12.00 12.65 10.45 11.84 L 4.15 8.56 Q 2.60 7.75 4.15 6.94 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-layers-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.75,
      x2: 0,
      y2: 17.55,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-layers-glass-b1',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 15.75,
      x2: 0,
      y2: 21.55,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-layers-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.85,
      x2: 0,
      y2: 12.65,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'custom-layers-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.85,
      x2: 0,
      y2: 8.93,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#custom-layers-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 10.45 8.56 Q 12.00 7.75 13.55 8.56 L 19.85 11.84 Q 21.40 12.65 19.85 13.46 L 13.55 16.74 Q 12.00 17.55 10.45 16.74 L 4.15 13.46 Q 2.60 12.65 4.15 11.84 Z',
          fill: 'url(#custom-layers-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#custom-layers-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.05 16.30 A 0.88 0.88 0 0 1 4.22 15.88 L 12.00 19.72 L 19.78 15.88 A 0.88 0.88 0 0 1 20.56 17.46 L 12.58 21.40 A 1.35 1.35 0 0 1 11.42 21.40 L 3.44 17.46 A 0.88 0.88 0 0 1 3.05 16.30 Z',
          fill: 'url(#custom-layers-glass-b1)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#custom-layers-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#custom-layers-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 10.45 8.56 Q 12.00 7.75 13.55 8.56 L 19.85 11.84 Q 21.40 12.65 19.85 13.46 L 13.55 16.74 Q 12.00 17.55 10.45 16.74 L 4.15 13.46 Q 2.60 12.65 4.15 11.84 Z',
              fill: 'url(#custom-layers-glass-b0)',
              fillRule: 'evenodd',
            },
            {
              tag: 'path',
              d: 'M 3.05 16.30 A 0.88 0.88 0 0 1 4.22 15.88 L 12.00 19.72 L 19.78 15.88 A 0.88 0.88 0 0 1 20.56 17.46 L 12.58 21.40 A 1.35 1.35 0 0 1 11.42 21.40 L 3.44 17.46 A 0.88 0.88 0 0 1 3.05 16.30 Z',
              fill: 'url(#custom-layers-glass-b1)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 10.45 3.66 Q 12.00 2.85 13.55 3.66 L 19.85 6.94 Q 21.40 7.75 19.85 8.56 L 13.55 11.84 Q 12.00 12.65 10.45 11.84 L 4.15 8.56 Q 2.60 7.75 4.15 6.94 Z',
      fill: 'url(#custom-layers-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.45 3.66 Q 12.00 2.85 13.55 3.66 L 19.85 6.94 Q 21.40 7.75 19.85 8.56 L 13.55 11.84 Q 12.00 12.65 10.45 11.84 L 4.15 8.56 Q 2.60 7.75 4.15 6.94 Z M 5.31 7.18 Q 4.22 7.75 5.31 8.32 L 10.91 11.24 Q 12.00 11.80 13.09 11.24 L 18.69 8.32 Q 19.78 7.75 18.69 7.18 L 13.09 4.26 Q 12.00 3.70 10.91 4.26 Z',
      fill: 'url(#custom-layers-glass-r0)',
      fillRule: 'evenodd',
    },
  ],
};
