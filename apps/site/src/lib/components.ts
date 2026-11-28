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

/** react-native-tabcn-glass's demo: iPhone and Android recordings and the live web build. */
export const glassMedia = {
  title: 'Glass controls',
  ios: { video: media('glass-controls.mp4'), poster: media('glass-controls.jpg') },
  android: {
    video: media('glass-controls-android.mp4'),
    poster: media('glass-controls-android.jpg'),
  },
  preview: hasPreview ? asset('/preview/?embed=1&design=glass') : null,
};
