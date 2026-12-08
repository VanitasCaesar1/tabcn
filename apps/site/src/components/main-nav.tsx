'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { docs } from '@/lib/docs';

const GUIDES = new Set(docs.filter((d) => d.group === 'Guides').map((d) => d.href));

/** The header's sections, as ui.shadcn.com lists Docs, Components and Blocks. */
export const MAIN_NAV = [
  { id: 'docs', label: 'Docs', href: '/docs/' },
  { id: 'designs', label: 'Designs', href: '/designs/' },
  { id: 'guides', label: 'Guides', href: '/docs/panels/' },
  { id: 'components', label: 'Components', href: '/components/menu/' },
  // Persona has its own site.
  { id: 'avatars', label: 'AI avatars', href: 'https://vanitascaesar1.github.io/persona/' },
] as const;

type Id = (typeof MAIN_NAV)[number]['id'];

function sectionOf(pathname: string): Id | null {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (path.startsWith('/designs/')) return 'designs';
  if (path.startsWith('/components/')) return 'components';
  if (GUIDES.has(path)) return 'guides';
  if (path.startsWith('/docs/')) return 'docs';
  return null;
}

// The site's sections. The one you're in is in ink; the rest are quiet until hovered.
export function MainNav() {
  const active = sectionOf(usePathname() ?? '/');
  return (
    <nav aria-label="Site" className="flex items-center gap-1">
      {MAIN_NAV.map((l) => (
        <Link
          key={l.id}
          href={l.href}
          aria-current={active === l.id ? 'page' : undefined}
          className={cn(
            'flex h-9 items-center rounded-full px-3 text-[14px] outline-hidden transition-[color,background-color] duration-150 ease-out hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-solid focus-visible:-outline-offset-2 motion-reduce:transition-none',
            active === l.id
              ? 'font-medium text-foreground underline decoration-[1.5px] underline-offset-[6px]'
              : 'text-muted',
          )}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
