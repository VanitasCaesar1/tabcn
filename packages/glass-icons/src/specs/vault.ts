import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'vault',
  name: 'Vault',
  category: 'Security',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-vault-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-vault-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.20 4.40 L 16.80 4.40 A 2.80 2.80 0 0 1 19.60 7.20 L 19.60 16.80 A 2.80 2.80 0 0 1 16.80 19.60 L 7.20 19.60 A 2.80 2.80 0 0 1 4.40 16.80 L 4.40 7.20 A 2.80 2.80 0 0 1 7.20 4.40 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-vault-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.20 4.40 L 16.80 4.40 A 2.80 2.80 0 0 1 19.60 7.20 L 19.60 16.80 A 2.80 2.80 0 0 1 16.80 19.60 L 7.20 19.60 A 2.80 2.80 0 0 1 4.40 16.80 L 4.40 7.20 A 2.80 2.80 0 0 1 7.20 4.40 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-vault-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 2.4,
      x2: 0,
      y2: 21.6,
      stops: [
        { stopColor: '#6c6c72', stopOpacity: 1 },
        { offset: '1', stopColor: '#2d2d32', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-vault-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 19.6,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-vault-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4.4,
      x2: 0,
      y2: 13.82,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-vault-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.2,
      x2: 0,
      y2: 16.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-vault-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 6.40 2.40 L 17.60 2.40 A 4.00 4.00 0 0 1 21.60 6.40 L 21.60 17.60 A 4.00 4.00 0 0 1 17.60 21.60 L 6.40 21.60 A 4.00 4.00 0 0 1 2.40 17.60 L 2.40 6.40 A 4.00 4.00 0 0 1 6.40 2.40 Z',
          fill: 'url(#gicon-vault-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-vault-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-vault-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 6.40 2.40 L 17.60 2.40 A 4.00 4.00 0 0 1 21.60 6.40 L 21.60 17.60 A 4.00 4.00 0 0 1 17.60 21.60 L 6.40 21.60 A 4.00 4.00 0 0 1 2.40 17.60 L 2.40 6.40 A 4.00 4.00 0 0 1 6.40 2.40 Z',
              fill: 'url(#gicon-vault-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.20 4.40 L 16.80 4.40 A 2.80 2.80 0 0 1 19.60 7.20 L 19.60 16.80 A 2.80 2.80 0 0 1 16.80 19.60 L 7.20 19.60 A 2.80 2.80 0 0 1 4.40 16.80 L 4.40 7.20 A 2.80 2.80 0 0 1 7.20 4.40 Z',
      fill: 'url(#gicon-vault-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.20 4.40 L 16.80 4.40 A 2.80 2.80 0 0 1 19.60 7.20 L 19.60 16.80 A 2.80 2.80 0 0 1 16.80 19.60 L 7.20 19.60 A 2.80 2.80 0 0 1 4.40 16.80 L 4.40 7.20 A 2.80 2.80 0 0 1 7.20 4.40 Z M 7.20 5.15 A 2.05 2.05 0 0 0 5.15 7.20 L 5.15 16.80 A 2.05 2.05 0 0 0 7.20 18.85 L 16.80 18.85 A 2.05 2.05 0 0 0 18.85 16.80 L 18.85 7.20 A 2.05 2.05 0 0 0 16.80 5.15 Z',
      fill: 'url(#gicon-vault-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 8.20 12.00 A 4.00 4.00 0 1 1 16.20 12.00 A 4.00 4.00 0 1 1 8.20 12.00 Z M 10.00 12.00 A 2.20 2.20 0 1 0 14.40 12.00 A 2.20 2.20 0 1 0 10.00 12.00 Z M 11.05 12.00 A 1.15 1.15 0 1 1 13.35 12.00 A 1.15 1.15 0 1 1 11.05 12.00 Z M 4.40 7.20 L 4.60 7.20 A 0.80 0.80 0 0 1 5.40 8.00 L 5.40 9.40 A 0.80 0.80 0 0 1 4.60 10.20 L 4.40 10.20 A 0.80 0.80 0 0 1 3.60 9.40 L 3.60 8.00 A 0.80 0.80 0 0 1 4.40 7.20 Z M 4.40 13.80 L 4.60 13.80 A 0.80 0.80 0 0 1 5.40 14.60 L 5.40 16.00 A 0.80 0.80 0 0 1 4.60 16.80 L 4.40 16.80 A 0.80 0.80 0 0 1 3.60 16.00 L 3.60 14.60 A 0.80 0.80 0 0 1 4.40 13.80 Z',
      fill: 'url(#gicon-vault-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
