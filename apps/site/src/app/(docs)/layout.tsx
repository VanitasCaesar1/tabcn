import { Sidebar } from '@/components/sidebar';

// Docs, guides, components and every design: the sidebar on the left under the header, the page
// beside it, as on ui.shadcn.com's docs.
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-1 lg:gap-6 lg:pl-3 xl:gap-10">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}
