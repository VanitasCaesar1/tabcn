import Link from 'next/link';
import { designs, summary } from '@/lib/designs';
import repo from '@/lib/repo.json';
import { site } from '@/lib/site';
import { Arrow } from './arrow';
import { GitHubIcon } from './github-icon';
import { GitHubLink } from './github-stars';
import { HeaderSearch } from './header-search';
import { Logomark } from './logomark';
import { MainNav } from './main-nav';
import { MobileNav } from './mobile-nav';
import { Brand, sidebarGroups } from './sidebar';
import { SidebarGroups } from './sidebar-groups';
import { ThemeToggle } from './theme-toggle';
import { XIcon } from './x-icon';

const roundLink =
  'grid size-9 shrink-0 place-items-center rounded-full text-muted outline-hidden transition-[color,background-color] duration-150 ease-out hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-solid focus-visible:outline-offset-2 active:bg-foreground/10 active:duration-100 motion-reduce:transition-none';

// One header across every page, as on ui.shadcn.com: the mark and name, the site's sections, then
// search, GitHub, the theme and an ink "Get started" button. It sticks to the top with the page
// faintly showing through a blur. Phones: the menu (docs and every design), the name, search and
// the theme.
export function SiteHeader() {
  const items = designs.map(summary);
  return (
    <header className="site-header sticky top-0 z-30 border-border/70 border-b">
      <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-1 lg:hidden">
          <MobileNav
            brand={<Brand />}
            footer={
              <>
                <a
                  href={site.repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="tabcn on GitHub"
                  className={roundLink}
                >
                  <GitHubIcon />
                </a>
                <a
                  href={`https://x.com/${site.x}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`@${site.x} on X`}
                  className={roundLink}
                >
                  <XIcon />
                </a>
                <span className="ml-auto" />
                <ThemeToggle />
              </>
            }
          >
            <div className="shrink-0 px-3 pt-4">
              <HeaderSearch items={items} variant="row" />
            </div>
            <nav aria-label="Docs and designs" className="flex min-h-0 flex-1 flex-col">
              <SidebarGroups groups={sidebarGroups} />
            </nav>
          </MobileNav>
        </div>

        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-full pr-1 outline-hidden focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-solid focus-visible:outline-offset-2"
        >
          <Logomark />
          <span className="font-semibold text-[16px] tracking-tight">tabcn</span>
        </Link>

        <div className="ml-6 hidden lg:flex">
          <MainNav />
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <HeaderSearch items={items} />
          <GitHubLink repo={repo.repo} saved={repo.stars} href={site.repo} />
          <ThemeToggle />
          <Link
            href="/docs/"
            className="btn ml-1.5 max-sm:hidden"
            data-variant="ink"
            data-size="sm"
          >
            Get started
            <Arrow direction="right" className="btn-arrow size-3" />
          </Link>
        </div>
      </div>
    </header>
  );
}
