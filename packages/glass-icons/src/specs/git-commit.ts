import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'git-commit',
  name: 'Git commit',
  category: 'Development',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-git-commit-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-git-commit-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 7.30 12.00 A 4.70 4.70 0 1 1 16.70 12.00 A 4.70 4.70 0 1 1 7.30 12.00 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-git-commit-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 7.30 12.00 A 4.70 4.70 0 1 1 16.70 12.00 A 4.70 4.70 0 1 1 7.30 12.00 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-git-commit-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.45,
      x2: 0,
      y2: 13.55,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-git-commit-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.3,
      x2: 0,
      y2: 16.7,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-git-commit-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 7.3,
      x2: 0,
      y2: 13.13,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-git-commit-glass-f0',
      role: 'mark',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.05,
      x2: 0,
      y2: 13.95,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-git-commit-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.00 13.55 L 9.00 13.55 A 1.55 1.55 0 0 0 9.00 10.45 L 3.00 10.45 A 1.55 1.55 0 0 0 3.00 13.55 Z M 15.00 13.55 L 21.00 13.55 A 1.55 1.55 0 0 0 21.00 10.45 L 15.00 10.45 A 1.55 1.55 0 0 0 15.00 13.55 Z',
          fill: 'url(#gicon-git-commit-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-git-commit-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-git-commit-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.00 13.55 L 9.00 13.55 A 1.55 1.55 0 0 0 9.00 10.45 L 3.00 10.45 A 1.55 1.55 0 0 0 3.00 13.55 Z M 15.00 13.55 L 21.00 13.55 A 1.55 1.55 0 0 0 21.00 10.45 L 15.00 10.45 A 1.55 1.55 0 0 0 15.00 13.55 Z',
              fill: 'url(#gicon-git-commit-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 7.30 12.00 A 4.70 4.70 0 1 1 16.70 12.00 A 4.70 4.70 0 1 1 7.30 12.00 Z',
      fill: 'url(#gicon-git-commit-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 7.30 12.00 A 4.70 4.70 0 1 1 16.70 12.00 A 4.70 4.70 0 1 1 7.30 12.00 Z M 8.05 12.00 A 3.95 3.95 0 1 0 15.95 12.00 A 3.95 3.95 0 1 0 8.05 12.00 Z',
      fill: 'url(#gicon-git-commit-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 10.05 12.00 A 1.95 1.95 0 1 1 13.95 12.00 A 1.95 1.95 0 1 1 10.05 12.00 Z',
      fill: 'url(#gicon-git-commit-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
