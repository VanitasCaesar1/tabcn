import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google';
import Script from 'next/script';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { themeScript } from '@/components/theme-toggle';
import { absoluteUrl, site } from '@/lib/site';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
// The display face for headlines (globals.css, .display).
const spaceGrotesk = Space_Grotesk({ variable: '--font-display', subsets: ['latin'] });

const shareAlt = 'tabcn: nine of its animated tab bars for React Native and Expo';

export const metadata: Metadata = {
  metadataBase: new URL(`${site.url}/`),
  title: {
    default: `${site.name}: ${site.tagline.toLowerCase()}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    'react native',
    'expo',
    'expo router',
    'react navigation',
    'tab bar',
    'bottom tabs',
    'reanimated',
    'shadcn',
  ],
  // Link previews: scripts/og-images.py makes these from the simulator recordings.
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: site.locale,
    url: './',
    images: [{ url: absoluteUrl('/og.jpg'), width: 1200, height: 630, alt: shareAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: `@${site.x}`,
    images: [{ url: absoluteUrl('/og.jpg'), alt: shareAlt }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f5f2' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0a' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      // Follows the system until someone picks a theme; the theme script applies a saved choice
      // before first paint.
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <Script id="theme" strategy="beforeInteractive">
          {themeScript}
        </Script>
      </head>
      <body className="min-h-full font-sans">
        <a
          href="#content"
          className="sr-only rounded-full bg-foreground px-4 py-2 font-medium text-background text-sm outline-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-solid focus-visible:outline-offset-2"
        >
          Skip to content
        </a>
        {/* One header across the top, as on ui.shadcn.com; the docs and design pages add their
            sidebar under it ((docs)/layout.tsx), the home page runs full width. */}
        <div className="flex min-h-dvh flex-col">
          <SiteHeader />
          <div className="flex min-w-0 flex-1 flex-col">{children}</div>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
