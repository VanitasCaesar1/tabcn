import Link from 'next/link';
import added from '@/lib/added.json';
import { designs, getDesign } from '@/lib/designs';
import { designPath, HERO_DESIGN, HERO_SHOWCASE, registryUrl } from '@/lib/site';
import { Arrow } from './arrow';
import { BarWall } from './bar-wall';
import { HeroWorkbench, type WorkbenchItem } from './hero-workbench';
import { layoutTag } from './specimen-card';

/** The three newest additions, designs and components alike, newest first. */
const COMPONENTS = [{ title: 'Menu', href: '/components/menu/', added: added.components.menu }];
const whatsNew = [
  ...designs.map((d, order) => ({ title: d.title, href: designPath(d.id), added: d.added, order })),
  ...COMPONENTS.map((c) => ({ ...c, order: designs.length })),
]
  .sort((a, b) => (b.added ?? '').localeCompare(a.added ?? '') || b.order - a.order)
  .slice(0, 3);
/** Every bar's cropped poster, for the wall behind the hero. */
const wall = designs.flatMap((d) => (d.kind === 'bar' && d.loopPoster ? [d.loopPoster] : []));
const barCount = designs.filter((d) => d.kind === 'bar').length;
const panelCount = designs.filter((d) => d.kind === 'panel').length;

/** The designs the hero's window lists, in order: the first plays on load. */
const WORKBENCH = [
  HERO_DESIGN,
  ...HERO_SHOWCASE.filter((id) => id !== HERO_DESIGN),
  'ask-dock',
  'reply-stack',
];
const items: WorkbenchItem[] = WORKBENCH.flatMap((id) => {
  const d = getDesign(id);
  if (!d?.video) return [];
  return [
    {
      id: d.id,
      title: d.title,
      video: d.video,
      poster: d.poster,
      thumb: d.thumb,
      style: d.kind === 'panel' ? 'Panel' : d.styleLabel,
      layout: layoutTag(d),
      tabs: d.tabs,
      scheme: d.scheme,
      command: `npx shadcn@latest add ${registryUrl(d.id)}`,
    },
  ];
});

// The first screen: tabcn's own bars tiled behind it as a wall, cleared in the middle for the
// headline and two buttons, and the product over the wall: tabcn's design page in a dark window,
// with real recordings playing.
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <BarWall tiles={wall} />
      <div className="mx-auto max-w-[1200px] px-4 pt-20 text-center sm:px-6 sm:pt-28">
        {whatsNew.length > 0 && (
          <p className="rise inline-flex h-8 items-center gap-2 rounded-full bg-background/80 pr-3 pl-1 text-[13px] text-muted ring-1 ring-border backdrop-blur-md">
            <span className="flex h-6 items-center rounded-full bg-foreground px-2.5 font-medium text-[12px] text-background">
              New
            </span>
            {whatsNew.map((item, i) => (
              <span key={item.href} className="inline-flex items-center gap-2">
                {i > 0 && (
                  <span aria-hidden className="text-border">
                    ·
                  </span>
                )}
                <Link
                  href={item.href}
                  className="rounded-sm text-foreground outline-hidden transition-[color] duration-150 ease-out hover:text-muted focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-solid focus-visible:outline-offset-2 motion-reduce:transition-none"
                >
                  {item.title}
                </Link>
              </span>
            ))}
          </p>
        )}
        <h1 className="rise display mx-auto mt-7 max-w-[13ch] text-[clamp(48px,7.4vw,96px)] [--rise-delay:60ms]">
          Tab bars you copy in and make your own
        </h1>
        <p className="rise mx-auto mt-6 max-w-[48ch] text-pretty text-[17px] text-muted leading-[1.55] sm:text-[18px] [--rise-delay:120ms]">
          {barCount} tab bars and {panelCount} panels for React Native and Expo, each a single file
          you add with the shadcn CLI.
        </p>
        <div className="rise mt-9 flex flex-wrap items-center justify-center gap-3 [--rise-delay:160ms]">
          <Link href="/designs/" className="btn" data-variant="ink">
            Browse {designs.length} designs
            <Arrow direction="right" className="btn-arrow size-3.5" />
          </Link>
          <Link href="/docs/" className="btn" data-variant="line">
            Read the docs
          </Link>
        </div>
      </div>
      <div className="rise mx-auto mt-16 max-w-[1180px] px-3 pb-16 sm:mt-20 sm:px-6 sm:pb-24 [--rise-delay:200ms]">
        <HeroWorkbench items={items} total={designs.length} />
      </div>
    </section>
  );
}
