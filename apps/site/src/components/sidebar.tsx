import Link from 'next/link';
import { sections } from '@/lib/designs';
import { npmVersion } from '@/lib/site';
import { Logomark } from './logomark';
import type { SidebarGroup } from './sidebar-groups';
import { SidebarGroups } from './sidebar-groups';

/** The sections as the sidebar's client list needs them (shared with the phone menu). */
export const sidebarGroups: SidebarGroup[] = sections.map((s) => ({
  id: s.id,
  label: s.label,
  count: s.items.length,
  items: s.items.map(({ id, title, isNew }) => ({ id, title, isNew })),
}));

/** The mark, the name and the version chip: the sidebar's and the phone menu's top row. */
export function Brand() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 rounded-md outline-hidden focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-solid focus-visible:outline-offset-2"
    >
      <Logomark />
      <span className="font-semibold text-[15px] text-foreground tracking-tight">tabcn</span>
      <span className="flex h-5 items-center rounded-md px-1.5 font-mono text-[11px] text-muted tabular-nums shadow-[inset_0_0_0_1px_var(--card-border)]">
        {npmVersion ? `v${npmVersion}` : 'pre-release'}
      </span>
    </Link>
  );
}

// The docs and design pages' left column, under the header as on ui.shadcn.com: the docs, then the
// designs by style and the panels, each section opening to its designs. It sticks under the
// header and scrolls on its own. (Lists from ui lab, https://lab.xevrion.dev, MIT.)
export function Sidebar() {
  return (
    <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 flex-col lg:flex">
      <nav aria-label="Docs and designs" className="flex min-h-0 flex-1 flex-col">
        <SidebarGroups groups={sidebarGroups} />
      </nav>
    </aside>
  );
}
