import Link from 'next/link';
import type { Design } from '@/lib/designs';
import { designPath } from '@/lib/site';
import { Arrow } from './arrow';
import { GroupLink } from './group-link';
import { LoopTile } from './loop-tile';
import { layoutTag } from './specimen-card';

export interface SheetSection {
  id: string;
  label: string;
  note: string;
  items: Design[];
}

/** How many designs each row shows before "All n". */
const PER_ROW = 4;

// The home page's designs, set like a type foundry's specimen sheet: one ruled row per look,
// numbered in the catalogue's order, with its name, a line about it and a link to all of them;
// under the rule, the first few bars in hairline cells, each with its name and layout in small
// mono print. Hovering a cell plays the bar.
export function SpecimenSheet({ sections }: { sections: SheetSection[] }) {
  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      {sections.map((s, i) => (
        <section key={s.id} aria-labelledby={`sheet-${s.id}`}>
          <div className="rule grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 pt-3 sm:grid-cols-[3rem_minmax(0,14rem)_minmax(0,1fr)_auto] sm:gap-x-6">
            <span className="mono-cap col-start-1 row-start-1 tabular-nums">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3
              id={`sheet-${s.id}`}
              className="display col-start-2 row-start-1 text-[28px] sm:text-[34px]"
            >
              {s.label}
            </h3>
            <p className="col-span-3 col-start-1 row-start-2 text-pretty text-[14px] text-muted sm:col-span-1 sm:col-start-3 sm:row-start-1">
              {s.note}
            </p>
            <GroupLink
              param={s.id === 'panels' ? 'c' : 's'}
              group={s.id}
              className="mono-cap group/all col-start-3 row-start-1 inline-flex items-center gap-1.5 justify-self-end rounded-[3px] outline-hidden hover:underline focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-solid focus-visible:outline-offset-2 sm:col-start-4"
            >
              All {s.items.length}
              <Arrow
                direction="right"
                className="size-3 transition-[translate] duration-150 ease-out group-hover/all:translate-x-0.5 motion-reduce:transition-none"
              />
            </GroupLink>
          </div>
          <ul className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-[3px] bg-card-border min-[560px]:grid-cols-2 lg:grid-cols-4">
            {s.items.slice(0, PER_ROW).map((d) => (
              <Cell key={d.id} design={d} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Cell({ design }: { design: Design }) {
  const describedBy = `${design.id}-sheet-about`;
  return (
    <li data-loop-host className="specimen-cell group/cell relative bg-card">
      <LoopTile
        id={design.id}
        title={design.title}
        poster={design.loopPoster ?? design.fallbackPoster}
        loop={design.loop}
        panel={design.kind === 'panel'}
      />
      <div className="flex items-baseline justify-between gap-3 px-3.5 pt-2.5 pb-3">
        <Link
          href={designPath(design.id)}
          aria-describedby={describedBy}
          className="truncate font-medium text-[14px] outline-hidden after:absolute after:inset-0 group-hover/cell:underline focus-visible:after:outline-2 focus-visible:after:outline-current focus-visible:after:outline-solid focus-visible:after:-outline-offset-2"
        >
          {design.title}
        </Link>
        <span className="mono-cap shrink-0 text-muted">{layoutTag(design)}</span>
        <span id={describedBy} className="sr-only">
          {design.description}
        </span>
      </div>
    </li>
  );
}
