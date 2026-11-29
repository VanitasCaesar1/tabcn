/**
 * Track Dock's demo: a three-track queue of the app's own abstract covers, kept in state so the
 * pill answers a swipe, a tap on next and the play button. The queue wraps round, so there is
 * always a track on either side. Each track brings the accent colour taken from its cover; the
 * design reads nothing out of the image.
 */
import { TrackDock, type TrackDockTrack } from '@registry/track-dock/track-dock';
import { useState } from 'react';

import { usePreviewSettings } from './embed';

// Abstract covers drawn for the demo by assets/covers/generate.py; each accent is a light tone
// of the cover's own colour, so it reads on dark glass.
const QUEUE: TrackDockTrack[] = [
  {
    id: 'slow-tide',
    title: 'Slow Tide',
    artist: 'Harbor Lights',
    artwork: require('../assets/covers/slow-tide.jpg'),
    accent: '#86e3e8',
  },
  {
    id: 'paper-planes',
    title: 'Paper Planes',
    artist: 'Juniper Fields',
    artwork: require('../assets/covers/paper-planes.jpg'),
    accent: '#ffb98c',
  },
  {
    id: 'night-bus',
    title: 'Night Bus',
    artist: 'The Quiet Hours',
    artwork: require('../assets/covers/night-bus.jpg'),
    accent: '#f78fd2',
  },
];

const at = (index: number) => QUEUE[(index + QUEUE.length) % QUEUE.length] as TrackDockTrack;

export function TrackDockDemo() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const scheme = usePreviewSettings().scheme ?? 'dark';
  return (
    <TrackDock
      tint={scheme}
      track={at(index)}
      previous={at(index - 1)}
      next={at(index + 1)}
      playing={playing}
      onPlayPause={() => setPlaying((on) => !on)}
      onNext={() => setIndex((i) => i + 1)}
      onPrevious={() => setIndex((i) => i - 1)}
      onTitlePress={() => {}}
      onArtistPress={() => {}}
      onBack={() => {}}
    />
  );
}
