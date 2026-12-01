// Build-time media for the Components pages, which show packages rather than copied designs.
// Server only: it checks the files the static export will serve.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { asset } from './base-path';

const publicDir = join(process.cwd(), 'public');
const hasPreview = existsSync(join(publicDir, 'preview', 'index.html'));

function media(file: string) {
  return existsSync(join(publicDir, 'videos', file)) ? asset(`/videos/${file}`) : null;
}

/** react-native-tabcn-menu's demo: the iPhone recording and the example app's live web build. */
export const menuMedia = {
  title: 'Menu',
  video: media('menu.mp4'),
  poster: media('menu.jpg'),
  preview: hasPreview ? asset('/preview/?embed=1&design=menu') : null,
};

/** react-native-tabcn-location-share's demo: the iPhone recording (the web build runs in the page). */
export const locationShareMedia = {
  title: 'Location Share',
  video: media('location-share.mp4'),
  poster: media('location-share.jpg'),
};
