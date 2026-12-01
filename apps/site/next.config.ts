import { resolve } from 'node:path';
import type { NextConfig } from 'next';
import { BASE_PATH } from './src/lib/base-path';

const root = resolve(process.cwd(), '../..');

// A static export for GitHub Pages, served from https://vanitascaesar1.github.io/tabcn/.
const config: NextConfig = {
  output: 'export',
  basePath: BASE_PATH,
  trailingSlash: true,
  images: { unoptimized: true },
  // The repo's own AGENTS.md covers agents; don't let the dev server write one here.
  agentRules: false,
  transpilePackages: ['react-native-tabcn-glass-icons', 'react-native-tabcn-location-share'],
  // The site reads registry/ and apps/example/src/catalog.ts from the monorepo root.
  // Glass icons and Location Share's web entry build from source, so the site needs no `bun run build` of the package first.
  turbopack: {
    root,
    // Targets resolve from apps/site.
    resolveAlias: {
      'react-native-tabcn-glass-icons/web': '../../packages/glass-icons/src/web.ts',
      'react-native-tabcn-glass-icons/manifest.json':
        '../../packages/glass-icons/src/manifest.json',
      'react-native-tabcn-location-share/web': '../../packages/location-share/src/web.ts',
    },
  },
  // The live previews load public/preview/ by its folder URL, as GitHub Pages serves it. The dev
  // server only serves files by name, so point the folder at its index.html there.
  ...(process.env.NODE_ENV === 'development' && {
    rewrites: async () => [{ source: '/preview/', destination: '/preview/index.html' }],
  }),
};

export default config;
