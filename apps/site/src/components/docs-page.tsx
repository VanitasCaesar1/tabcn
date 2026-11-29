import Link from 'next/link';
import { docNeighbours, docs } from '@/lib/docs';
import { Pager } from './pager';

export interface DocSection {
  id: string;
  title: string;
}

// A docs page: title and lead, the prose, and its sections listed beside it on wide screens.
// Pages pass their sections so the list and the headings share ids.
export function DocsPage({
  href,
  sections,
  children,
}: {
  href: string;
  sections: readonly DocSection[];
  children: React.ReactNode;
}) {
  const page = docs.find((entry) => entry.href === href);
  if (!page) throw new Error(`${href} is not in lib/docs.ts`);
  const { previous, next } = docNeighbours(href);
  return (
    <main
      id="content"
      tabIndex={-1}
      className="flex w-full flex-1 gap-12 px-4 pt-10 pb-8 outline-hidden sm:px-6 lg:pt-14 lg:pl-0"
    >
      <article className="min-w-0 max-w-[720px] flex-1">
        <p className="text-[13px] text-muted">{page.group}</p>
        <h1 className="display mt-2 text-[40px] sm:text-[52px]">{page.title}</h1>
        <p className="mt-4 max-w-[60ch] text-pretty text-[17px] text-muted leading-relaxed">
          {page.description}
        </p>
        <div className="mt-10 flex flex-col gap-12">{children}</div>
        <div className="mt-16">
          <Pager label="More docs" previous={previous} next={next} />
        </div>
      </article>
      {sections.length > 1 ? (
        <nav
          aria-label="On this page"
          className="sticky top-24 hidden w-52 shrink-0 self-start xl:block"
        >
          <p className="font-medium text-[13px]">On this page</p>
          <ul className="mt-3 flex flex-col gap-2 text-[13px]">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="rounded-sm text-muted outline-hidden transition-[color] duration-150 ease-out hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-solid focus-visible:outline-offset-2 motion-reduce:transition-none"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </main>
  );
}

/** A section of a docs page, with a heading that can be linked to. */
export function DocSection({
  section,
  children,
}: {
  section: DocSection;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={section.id} className="scroll-mt-20">
      <h2 id={section.id} className="display text-[28px] sm:text-[32px]">
        <a href={`#${section.id}`} className="outline-hidden focus-visible:underline">
          {section.title}
        </a>
      </h2>
      <div className="mt-3 flex flex-col gap-4 text-pretty text-[15px] leading-relaxed text-muted [&_strong]:font-medium [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  );
}

/** Inline code in docs prose. */
export function Code({ children }: { children: React.ReactNode }) {
  return <code className="font-mono text-[13px] text-foreground">{children}</code>;
}

/** A link inside docs prose. */
export function ProseLink({ href, children }: { href: string; children: React.ReactNode }) {
  const className =
    'rounded-sm text-foreground underline decoration-border underline-offset-4 outline-hidden transition-[text-decoration-color] duration-150 ease-out hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-solid focus-visible:outline-offset-2';
  // Site pages go through next/link, which adds the base path.
  if (!href.startsWith('http')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}
