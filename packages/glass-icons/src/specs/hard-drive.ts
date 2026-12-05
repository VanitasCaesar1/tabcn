import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'hard-drive',
  name: 'Hard drive',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-hard-drive-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-hard-drive-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 5.80 11.00 L 18.20 11.00 A 3.20 3.20 0 0 1 21.40 14.20 L 21.40 17.40 A 3.20 3.20 0 0 1 18.20 20.60 L 5.80 20.60 A 3.20 3.20 0 0 1 2.60 17.40 L 2.60 14.20 A 3.20 3.20 0 0 1 5.80 11.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-hard-drive-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 5.80 11.00 L 18.20 11.00 A 3.20 3.20 0 0 1 21.40 14.20 L 21.40 17.40 A 3.20 3.20 0 0 1 18.20 20.60 L 5.80 20.60 A 3.20 3.20 0 0 1 2.60 17.40 L 2.60 14.20 A 3.20 3.20 0 0 1 5.80 11.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hard-drive-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3.6,
      x2: 0,
      y2: 12.6,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hard-drive-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11,
      x2: 0,
      y2: 20.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hard-drive-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 11,
      x2: 0,
      y2: 16.95,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-hard-drive-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 14.55,
      x2: 0,
      y2: 17.05,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-hard-drive-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 4.53 6.11 Q 5.20 3.60 7.80 3.60 L 16.20 3.60 Q 18.80 3.60 19.47 6.11 L 20.79 11.05 Q 21.20 12.60 19.60 12.60 L 4.40 12.60 Q 2.80 12.60 3.21 11.05 Z',
          fill: 'url(#gicon-hard-drive-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-hard-drive-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-hard-drive-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 4.53 6.11 Q 5.20 3.60 7.80 3.60 L 16.20 3.60 Q 18.80 3.60 19.47 6.11 L 20.79 11.05 Q 21.20 12.60 19.60 12.60 L 4.40 12.60 Q 2.80 12.60 3.21 11.05 Z',
              fill: 'url(#gicon-hard-drive-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 5.80 11.00 L 18.20 11.00 A 3.20 3.20 0 0 1 21.40 14.20 L 21.40 17.40 A 3.20 3.20 0 0 1 18.20 20.60 L 5.80 20.60 A 3.20 3.20 0 0 1 2.60 17.40 L 2.60 14.20 A 3.20 3.20 0 0 1 5.80 11.00 Z',
      fill: 'url(#gicon-hard-drive-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 5.80 11.00 L 18.20 11.00 A 3.20 3.20 0 0 1 21.40 14.20 L 21.40 17.40 A 3.20 3.20 0 0 1 18.20 20.60 L 5.80 20.60 A 3.20 3.20 0 0 1 2.60 17.40 L 2.60 14.20 A 3.20 3.20 0 0 1 5.80 11.00 Z M 5.80 11.75 A 2.45 2.45 0 0 0 3.35 14.20 L 3.35 17.40 A 2.45 2.45 0 0 0 5.80 19.85 L 18.20 19.85 A 2.45 2.45 0 0 0 20.65 17.40 L 20.65 14.20 A 2.45 2.45 0 0 0 18.20 11.75 Z',
      fill: 'url(#gicon-hard-drive-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 15.95 15.80 A 1.25 1.25 0 1 1 18.45 15.80 A 1.25 1.25 0 1 1 15.95 15.80 Z M 6.60 15.00 L 11.40 15.00 A 0.80 0.80 0 0 1 12.20 15.80 L 12.20 15.80 A 0.80 0.80 0 0 1 11.40 16.60 L 6.60 16.60 A 0.80 0.80 0 0 1 5.80 15.80 L 5.80 15.80 A 0.80 0.80 0 0 1 6.60 15.00 Z',
      fill: 'url(#gicon-hard-drive-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
