import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'blocks',
  name: 'Blocks',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-blocks-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-blocks-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 15.40 2.80 L 19.00 2.80 A 2.20 2.20 0 0 1 21.20 5.00 L 21.20 8.60 A 2.20 2.20 0 0 1 19.00 10.80 L 15.40 10.80 A 2.20 2.20 0 0 1 13.20 8.60 L 13.20 5.00 A 2.20 2.20 0 0 1 15.40 2.80 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-blocks-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 15.40 2.80 L 19.00 2.80 A 2.20 2.20 0 0 1 21.20 5.00 L 21.20 8.60 A 2.20 2.20 0 0 1 19.00 10.80 L 15.40 10.80 A 2.20 2.20 0 0 1 13.20 8.60 L 13.20 5.00 A 2.20 2.20 0 0 1 15.40 2.80 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-blocks-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-blocks-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 10.8,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-blocks-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.8,
      x2: 0,
      y2: 7.76,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-blocks-glass-f0',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.4,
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
      mask: 'url(#gicon-blocks-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.00 8.40 Q 3.00 6.00 5.40 6.00 L 10.10 6.00 Q 11.50 6.00 11.50 7.40 L 11.50 11.50 Q 11.50 12.50 12.50 12.50 L 16.60 12.50 Q 18.00 12.50 18.00 13.90 L 18.00 18.60 Q 18.00 21.00 15.60 21.00 L 5.40 21.00 Q 3.00 21.00 3.00 18.60 Z',
          fill: 'url(#gicon-blocks-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-blocks-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-blocks-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.00 8.40 Q 3.00 6.00 5.40 6.00 L 10.10 6.00 Q 11.50 6.00 11.50 7.40 L 11.50 11.50 Q 11.50 12.50 12.50 12.50 L 16.60 12.50 Q 18.00 12.50 18.00 13.90 L 18.00 18.60 Q 18.00 21.00 15.60 21.00 L 5.40 21.00 Q 3.00 21.00 3.00 18.60 Z',
              fill: 'url(#gicon-blocks-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 15.40 2.80 L 19.00 2.80 A 2.20 2.20 0 0 1 21.20 5.00 L 21.20 8.60 A 2.20 2.20 0 0 1 19.00 10.80 L 15.40 10.80 A 2.20 2.20 0 0 1 13.20 8.60 L 13.20 5.00 A 2.20 2.20 0 0 1 15.40 2.80 Z',
      fill: 'url(#gicon-blocks-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 15.40 2.80 L 19.00 2.80 A 2.20 2.20 0 0 1 21.20 5.00 L 21.20 8.60 A 2.20 2.20 0 0 1 19.00 10.80 L 15.40 10.80 A 2.20 2.20 0 0 1 13.20 8.60 L 13.20 5.00 A 2.20 2.20 0 0 1 15.40 2.80 Z M 15.40 3.55 A 1.45 1.45 0 0 0 13.95 5.00 L 13.95 8.60 A 1.45 1.45 0 0 0 15.40 10.05 L 19.00 10.05 A 1.45 1.45 0 0 0 20.45 8.60 L 20.45 5.00 A 1.45 1.45 0 0 0 19.00 3.55 Z',
      fill: 'url(#gicon-blocks-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.40 14.80 L 8.40 14.80 A 1.20 1.20 0 0 1 9.60 16.00 L 9.60 18.00 A 1.20 1.20 0 0 1 8.40 19.20 L 6.40 19.20 A 1.20 1.20 0 0 1 5.20 18.00 L 5.20 16.00 A 1.20 1.20 0 0 1 6.40 14.80 Z M 6.40 8.40 L 8.40 8.40 A 1.20 1.20 0 0 1 9.60 9.60 L 9.60 11.60 A 1.20 1.20 0 0 1 8.40 12.80 L 6.40 12.80 A 1.20 1.20 0 0 1 5.20 11.60 L 5.20 9.60 A 1.20 1.20 0 0 1 6.40 8.40 Z',
      fill: 'url(#gicon-blocks-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
