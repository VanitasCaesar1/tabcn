import type { IconSpec } from '../spec-types';

export const spec: IconSpec = {
  id: 'audio-waveform',
  name: 'Audio waveform',
  category: 'Media',
  viewBox: '0 0 24 24',
  defs: [
    {
      tag: 'filter',
      id: 'gicon-audio-waveform-glass-blur',
      x: '-50%',
      y: '-50%',
      width: '200%',
      height: '200%',
      filterUnits: 'objectBoundingBox',
      stdDeviation: 1.6,
    },
    {
      tag: 'mask',
      id: 'gicon-audio-waveform-glass-out',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        { tag: 'rect', x: -12, y: -12, width: 48, height: 48, fill: '#fff' },
        {
          tag: 'path',
          d: 'M 2.40 10.75 L 3.93 10.75 L 5.43 6.76 L 7.81 6.90 L 9.06 11.97 L 10.57 4.16 L 13.02 4.14 L 14.87 12.86 L 15.98 8.11 L 18.29 7.79 L 19.94 10.75 L 21.60 10.75 A 1.25 1.25 0 0 1 21.60 13.25 L 18.46 13.25 L 17.68 11.83 L 16.02 18.89 L 13.58 18.86 L 11.85 10.69 L 10.43 18.04 L 7.99 18.10 L 6.35 11.43 L 5.67 13.25 L 2.40 13.25 A 1.25 1.25 0 0 1 2.40 10.75 Z',
          fill: '#000',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'mask',
      id: 'gicon-audio-waveform-glass-in',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.40 10.75 L 3.93 10.75 L 5.43 6.76 L 7.81 6.90 L 9.06 11.97 L 10.57 4.16 L 13.02 4.14 L 14.87 12.86 L 15.98 8.11 L 18.29 7.79 L 19.94 10.75 L 21.60 10.75 A 1.25 1.25 0 0 1 21.60 13.25 L 18.46 13.25 L 17.68 11.83 L 16.02 18.89 L 13.58 18.86 L 11.85 10.69 L 10.43 18.04 L 7.99 18.10 L 6.35 11.43 L 5.67 13.25 L 2.40 13.25 A 1.25 1.25 0 0 1 2.40 10.75 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-audio-waveform-glass-b0',
      role: 'base',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 4,
      x2: 0,
      y2: 21,
      stops: [
        { stopColor: '#5b5b5e', stopOpacity: 1 },
        { offset: '1', stopColor: '#161617', stopOpacity: 1 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-audio-waveform-glass-g0',
      role: 'glass',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 20,
      stops: [
        { stopColor: '#e3e3e5', stopOpacity: 0.62 },
        { offset: '1', stopColor: '#bbbbc0', stopOpacity: 0.62 },
      ],
    },
    {
      tag: 'linearGradient',
      id: 'gicon-audio-waveform-glass-r0',
      role: 'rim',
      gradientUnits: 'userSpaceOnUse',
      x1: 0,
      y1: 3,
      x2: 0,
      y2: 13.54,
      stops: [{ stopColor: '#fff' }, { offset: '1', stopColor: '#fff', stopOpacity: 0 }],
    },
    {
      tag: 'mask',
      id: 'gicon-audio-waveform-glass-rimmask-0',
      maskUnits: 'userSpaceOnUse',
      x: -12,
      y: -12,
      width: 48,
      height: 48,
      children: [
        {
          tag: 'path',
          d: 'M 2.40 10.75 L 3.93 10.75 L 5.43 6.76 L 7.81 6.90 L 9.06 11.97 L 10.57 4.16 L 13.02 4.14 L 14.87 12.86 L 15.98 8.11 L 18.29 7.79 L 19.94 10.75 L 21.60 10.75 A 1.25 1.25 0 0 1 21.60 13.25 L 18.46 13.25 L 17.68 11.83 L 16.02 18.89 L 13.58 18.86 L 11.85 10.69 L 10.43 18.04 L 7.99 18.10 L 6.35 11.43 L 5.67 13.25 L 2.40 13.25 A 1.25 1.25 0 0 1 2.40 10.75 Z',
          fill: '#fff',
          fillRule: 'evenodd',
        },
      ],
    },
  ],
  body: [
    {
      tag: 'g',
      mask: 'url(#gicon-audio-waveform-glass-out)',
      children: [
        {
          tag: 'path',
          d: 'M 3.15 11.70 L 4.75 11.70 L 6.27 7.65 L 8.47 7.78 L 9.82 13.29 L 11.42 5.03 L 13.68 5.01 L 15.61 14.17 L 16.83 8.99 L 18.96 8.69 L 20.63 11.70 L 22.35 11.70 A 1.15 1.15 0 0 1 22.35 14.00 L 19.27 14.00 L 18.39 12.41 L 16.67 19.71 L 14.42 19.69 L 12.60 11.04 L 11.08 18.87 L 8.83 18.92 L 7.12 11.94 L 6.35 14.00 L 3.15 14.00 A 1.15 1.15 0 0 1 3.15 11.70 Z',
          fill: 'url(#gicon-audio-waveform-glass-b0)',
          fillRule: 'evenodd',
        },
      ],
    },
    {
      tag: 'g',
      mask: 'url(#gicon-audio-waveform-glass-in)',
      children: [
        {
          tag: 'g',
          filter: 'url(#gicon-audio-waveform-glass-blur)',
          children: [
            {
              tag: 'path',
              d: 'M 3.15 11.70 L 4.75 11.70 L 6.27 7.65 L 8.47 7.78 L 9.82 13.29 L 11.42 5.03 L 13.68 5.01 L 15.61 14.17 L 16.83 8.99 L 18.96 8.69 L 20.63 11.70 L 22.35 11.70 A 1.15 1.15 0 0 1 22.35 14.00 L 19.27 14.00 L 18.39 12.41 L 16.67 19.71 L 14.42 19.69 L 12.60 11.04 L 11.08 18.87 L 8.83 18.92 L 7.12 11.94 L 6.35 14.00 L 3.15 14.00 A 1.15 1.15 0 0 1 3.15 11.70 Z',
              fill: 'url(#gicon-audio-waveform-glass-b0)',
              fillRule: 'evenodd',
            },
          ],
        },
      ],
    },
    {
      tag: 'path',
      d: 'M 2.40 10.75 L 3.93 10.75 L 5.43 6.76 L 7.81 6.90 L 9.06 11.97 L 10.57 4.16 L 13.02 4.14 L 14.87 12.86 L 15.98 8.11 L 18.29 7.79 L 19.94 10.75 L 21.60 10.75 A 1.25 1.25 0 0 1 21.60 13.25 L 18.46 13.25 L 17.68 11.83 L 16.02 18.89 L 13.58 18.86 L 11.85 10.69 L 10.43 18.04 L 7.99 18.10 L 6.35 11.43 L 5.67 13.25 L 2.40 13.25 A 1.25 1.25 0 0 1 2.40 10.75 Z',
      fill: 'url(#gicon-audio-waveform-glass-g0)',
      fillRule: 'evenodd',
    },
    {
      tag: 'g',
      mask: 'url(#gicon-audio-waveform-glass-rimmask-0)',
      children: [
        {
          tag: 'path',
          d: 'M 2.40 10.75 L 3.93 10.75 L 5.43 6.76 L 7.81 6.90 L 9.06 11.97 L 10.57 4.16 L 13.02 4.14 L 14.87 12.86 L 15.98 8.11 L 18.29 7.79 L 19.94 10.75 L 21.60 10.75 A 1.25 1.25 0 0 1 21.60 13.25 L 18.46 13.25 L 17.68 11.83 L 16.02 18.89 L 13.58 18.86 L 11.85 10.69 L 10.43 18.04 L 7.99 18.10 L 6.35 11.43 L 5.67 13.25 L 2.40 13.25 A 1.25 1.25 0 0 1 2.40 10.75 Z',
          fill: 'none',
          stroke: 'url(#gicon-audio-waveform-glass-r0)',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      ],
    },
  ],
};
