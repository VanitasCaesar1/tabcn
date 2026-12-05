import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'washing-machine',
  name: 'Washing machine',
  category: 'Home & lifestyle',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-washing-machine-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-washing-machine-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.60 2.40 L 17.00 2.40 A 3.00 3.00 0 0 1 20.00 5.40 L 20.00 18.20 A 3.00 3.00 0 0 1 17.00 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 5.40 A 3.00 3.00 0 0 1 6.60 2.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-washing-machine-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.60 2.40 L 17.00 2.40 A 3.00 3.00 0 0 1 20.00 5.40 L 20.00 18.20 A 3.00 3.00 0 0 1 17.00 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 5.40 A 3.00 3.00 0 0 1 6.60 2.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-washing-machine-glass-b0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 21.8,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-washing-machine-glass-g0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.2,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-washing-machine-glass-r0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 14.06,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-washing-machine-glass-f0',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 18.5,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-washing-machine-glass-f1',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11.8,
      x2: 0,
      y2: 15.4,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-washing-machine-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 7.20 3.00 L 17.60 3.00 A 3.00 3.00 0 0 1 20.60 6.00 L 20.60 18.80 A 3.00 3.00 0 0 1 17.60 21.80 L 7.20 21.80 A 3.00 3.00 0 0 1 4.20 18.80 L 4.20 6.00 A 3.00 3.00 0 0 1 7.20 3.00 Z',
          fill: 'url(#gicon-washing-machine-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-washing-machine-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-washing-machine-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 7.20 3.00 L 17.60 3.00 A 3.00 3.00 0 0 1 20.60 6.00 L 20.60 18.80 A 3.00 3.00 0 0 1 17.60 21.80 L 7.20 21.80 A 3.00 3.00 0 0 1 4.20 18.80 L 4.20 6.00 A 3.00 3.00 0 0 1 7.20 3.00 Z',
              fill: 'url(#gicon-washing-machine-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.60 2.40 L 17.00 2.40 A 3.00 3.00 0 0 1 20.00 5.40 L 20.00 18.20 A 3.00 3.00 0 0 1 17.00 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 5.40 A 3.00 3.00 0 0 1 6.60 2.40 Z',
      fill: 'url(#gicon-washing-machine-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.60 2.40 L 17.00 2.40 A 3.00 3.00 0 0 1 20.00 5.40 L 20.00 18.20 A 3.00 3.00 0 0 1 17.00 21.20 L 6.60 21.20 A 3.00 3.00 0 0 1 3.60 18.20 L 3.60 5.40 A 3.00 3.00 0 0 1 6.60 2.40 Z M 6.60 3.15 A 2.25 2.25 0 0 0 4.35 5.40 L 4.35 18.20 A 2.25 2.25 0 0 0 6.60 20.45 L 17.00 20.45 A 2.25 2.25 0 0 0 19.25 18.20 L 19.25 5.40 A 2.25 2.25 0 0 0 17.00 3.15 Z',
      fill: 'url(#gicon-washing-machine-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.55 4.40 L 9.45 4.40 A 0.75 0.75 0 0 1 10.20 5.15 L 10.20 5.15 A 0.75 0.75 0 0 1 9.45 5.90 L 6.55 5.90 A 0.75 0.75 0 0 1 5.80 5.15 L 5.80 5.15 A 0.75 0.75 0 0 1 6.55 4.40 Z M 15.45 5.15 A 1.15 1.15 0 1 1 17.75 5.15 A 1.15 1.15 0 1 1 15.45 5.15 Z M 6.90 13.60 A 4.90 4.90 0 1 1 16.70 13.60 A 4.90 4.90 0 1 1 6.90 13.60 Z',
      fill: 'url(#gicon-washing-machine-glass-f0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.17 13.39 L 10.64 11.66 L 13.04 13.66 L 14.57 12.59 A 0.75 0.75 0 0 1 15.43 13.81 L 12.96 15.54 L 10.56 13.54 L 9.03 14.61 A 0.75 0.75 0 0 1 8.17 13.39 Z',
      fill: 'url(#gicon-washing-machine-glass-f1)',
      fillRule: 'evenodd',
    },
  ],
};
