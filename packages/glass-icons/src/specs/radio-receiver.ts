import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'radio-receiver',
  name: 'Radio receiver',
  category: 'Devices',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-radio-receiver-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-radio-receiver-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 6.00 8.60 L 12.40 8.60 A 1.60 1.60 0 0 1 14.00 10.20 L 14.00 13.80 A 1.60 1.60 0 0 1 12.40 15.40 L 6.00 15.40 A 1.60 1.60 0 0 1 4.40 13.80 L 4.40 10.20 A 1.60 1.60 0 0 1 6.00 8.60 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-radio-receiver-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 6.00 8.60 L 12.40 8.60 A 1.60 1.60 0 0 1 14.00 10.20 L 14.00 13.80 A 1.60 1.60 0 0 1 12.40 15.40 L 6.00 15.40 A 1.60 1.60 0 0 1 4.40 13.80 L 4.40 10.20 A 1.60 1.60 0 0 1 6.00 8.60 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-radio-receiver-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 6.2,
      x2: 0,
      y2: 17.8,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-radio-receiver-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.6,
      x2: 0,
      y2: 15.4,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-radio-receiver-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 8.6,
      x2: 0,
      y2: 12.82,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-radio-receiver-glass-f0',
      role: 'markLight',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 10.8,
      x2: 0,
      y2: 13.2,
      stops: [
        { stopColor: '#fbfbfc', stopOpacity: 0.96 },
        { offset: '1', stopColor: '#d9d9de', stopOpacity: 0.96 },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-radio-receiver-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 5.40 6.20 L 18.60 6.20 A 3.20 3.20 0 0 1 21.80 9.40 L 21.80 14.60 A 3.20 3.20 0 0 1 18.60 17.80 L 5.40 17.80 A 3.20 3.20 0 0 1 2.20 14.60 L 2.20 9.40 A 3.20 3.20 0 0 1 5.40 6.20 Z',
          fill: 'url(#gicon-radio-receiver-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-radio-receiver-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-radio-receiver-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 5.40 6.20 L 18.60 6.20 A 3.20 3.20 0 0 1 21.80 9.40 L 21.80 14.60 A 3.20 3.20 0 0 1 18.60 17.80 L 5.40 17.80 A 3.20 3.20 0 0 1 2.20 14.60 L 2.20 9.40 A 3.20 3.20 0 0 1 5.40 6.20 Z',
              fill: 'url(#gicon-radio-receiver-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 6.00 8.60 L 12.40 8.60 A 1.60 1.60 0 0 1 14.00 10.20 L 14.00 13.80 A 1.60 1.60 0 0 1 12.40 15.40 L 6.00 15.40 A 1.60 1.60 0 0 1 4.40 13.80 L 4.40 10.20 A 1.60 1.60 0 0 1 6.00 8.60 Z',
      fill: 'url(#gicon-radio-receiver-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 6.00 8.60 L 12.40 8.60 A 1.60 1.60 0 0 1 14.00 10.20 L 14.00 13.80 A 1.60 1.60 0 0 1 12.40 15.40 L 6.00 15.40 A 1.60 1.60 0 0 1 4.40 13.80 L 4.40 10.20 A 1.60 1.60 0 0 1 6.00 8.60 Z M 6.00 9.35 A 0.85 0.85 0 0 0 5.15 10.20 L 5.15 13.80 A 0.85 0.85 0 0 0 6.00 14.65 L 12.40 14.65 A 0.85 0.85 0 0 0 13.25 13.80 L 13.25 10.20 A 0.85 0.85 0 0 0 12.40 9.35 Z',
      fill: 'url(#gicon-radio-receiver-glass-r0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'path',
      d: 'M 15.20 12.00 A 1.20 1.20 0 1 1 17.60 12.00 A 1.20 1.20 0 1 1 15.20 12.00 Z M 18.20 12.00 A 1.20 1.20 0 1 1 20.60 12.00 A 1.20 1.20 0 1 1 18.20 12.00 Z',
      fill: 'url(#gicon-radio-receiver-glass-f0)',
      fillRule: 'evenodd',
    },
  ],
};
