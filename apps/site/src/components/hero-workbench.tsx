'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import { designPath } from '@/lib/site';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import { Arrow } from './arrow';
import { CopyButton } from './copy-button';
import { PhoneFrame } from './phone';

export interface WorkbenchItem {
  id: string;
  title: string;
  video: string;
  poster: string | null;
  thumb: string | null;
  style: string;
  layout: string;
  tabs: number | null;
  scheme: 'light' | 'dark';
  command: string;
}

// The hero's product shot, drawn as tabcn's own design page in a dark window: a list of designs
// on the left (picking one plays it), the phone in the middle on a dotted stage, and on the
// right what the design is and the command that adds it. Everything in it is real: the
// recordings, the facts and the command, which copies. The window stays dark in both themes, as
// a screenshot would. Under reduced motion the poster shows and a press on the phone plays it.
export function HeroWorkbench({ items, total }: { items: WorkbenchItem[]; total: number }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const current = items[index] ?? items[0];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e?.isIntersecting ?? false), {
      threshold: 0.15,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new recording mounts per index.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (inView && !reduced) el.play().catch(() => {});
    else el.pause();
  }, [index, inView, reduced]);

  if (!current) return null;

  const list = (
    <ul aria-label="Designs" className="flex flex-col gap-0.5">
      {items.map((item, i) => (
        <li key={item.id}>
          <button
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              'flex w-full touch-manipulation items-center gap-3 rounded-[10px] px-2.5 py-2 text-left outline-hidden transition-[background-color,color] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-solid focus-visible:-outline-offset-2 motion-reduce:transition-none',
              i === index
                ? 'bg-white/10 text-white'
                : 'text-white/60 hover:bg-white/5 hover:text-white',
            )}
          >
            {item.thumb ? (
              // biome-ignore lint/performance/noImgElement: static export, no image optimizer.
              <img
                src={item.thumb}
                alt=""
                width={69}
                height={24}
                className="h-6 w-[69px] shrink-0 rounded-md object-cover ring-1 ring-white/10"
              />
            ) : (
              <span className="h-6 w-[69px] shrink-0 rounded-md bg-white/5" />
            )}
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px]">{item.title}</span>
              <span className="block truncate text-[11px] text-white/40">{item.style}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      ref={root}
      className="overflow-hidden rounded-[22px] bg-[#0e0d12]/80 text-white shadow-[0_40px_120px_-30px_rgb(0_0_0/0.85)] ring-1 ring-white/12 backdrop-blur-2xl"
    >
      {/* The window's top bar: where you are, and the way to the real page. */}
      <div className="flex h-12 items-center justify-between gap-4 border-white/10 border-b px-4 text-[13px]">
        <p className="flex min-w-0 items-center gap-2 text-white/50">
          <span>Designs</span>
          <span aria-hidden>/</span>
          <span>{current.style}</span>
          <span aria-hidden>/</span>
          <span className="truncate text-white">{current.title}</span>
        </p>
        <Link
          href={designPath(current.id)}
          className="group/open inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 text-white/70 outline-hidden transition-[color] duration-150 ease-out hover:text-white focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-solid motion-reduce:transition-none"
        >
          Open page
          <Arrow
            direction="up-right"
            className="size-3 transition-[translate] duration-150 ease-out group-hover/open:translate-x-0.5 group-hover/open:-translate-y-0.5 motion-reduce:transition-none"
          />
        </Link>
      </div>

      <div className="grid lg:grid-cols-[236px_minmax(0,1fr)_300px]">
        {/* Left: designs to pick from. */}
        <div className="hidden border-white/10 border-r p-3 lg:block">
          <div className="flex h-8 items-center justify-between px-2.5">
            <span className="text-[12px] text-white/50">Designs</span>
            <span className="text-[12px] text-white/40 tabular-nums">{total}</span>
          </div>
          <div className="mt-1">{list}</div>
          <Link
            href="/designs/"
            className="mt-2 flex items-center gap-1.5 rounded-[10px] px-2.5 py-2 text-[13px] text-white/60 outline-hidden transition-[color] duration-150 ease-out hover:text-white focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-solid motion-reduce:transition-none"
          >
            {total - items.length} more
            <Arrow direction="right" className="size-3" />
          </Link>
        </div>

        {/* Middle: the phone on a dotted stage. */}
        <div className="relative flex items-center justify-center bg-[radial-gradient(circle,rgb(255_255_255/0.09)_1px,transparent_1.5px)] bg-[length:18px_18px] px-6 py-10">
          <PhoneFrame className="w-[min(270px,64vw)]">
            <video
              key={current.id}
              ref={video}
              src={current.video}
              poster={current.poster ?? undefined}
              muted
              loop
              playsInline
              preload="auto"
              aria-label={`${current.title} recording`}
              onClick={(e) => {
                if (reduced) e.currentTarget.play().catch(() => {});
              }}
              className="rise absolute inset-0 size-full object-cover"
            />
          </PhoneFrame>
        </div>

        {/* Right: what it is, and the command that adds it. */}
        <div className="flex flex-col gap-5 border-white/10 border-t p-5 lg:border-t-0 lg:border-l">
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2.5 text-[13px]">
            <dt className="text-white/45">Style</dt>
            <dd className="text-right">{current.style}</dd>
            <dt className="text-white/45">Layout</dt>
            <dd className="text-right">{current.layout}</dd>
            {current.tabs ? (
              <>
                <dt className="text-white/45">Tabs</dt>
                <dd className="text-right tabular-nums">{current.tabs}</dd>
              </>
            ) : null}
            <dt className="text-white/45">Shown on</dt>
            <dd className="text-right">
              {current.scheme === 'dark' ? 'A dark screen' : 'A light screen'}
            </dd>
            <dt className="text-white/45">Works with</dt>
            <dd className="text-right">Expo Router, React Navigation</dd>
          </dl>
          <div>
            <p className="text-[12px] text-white/45">Install</p>
            <div className="mt-2 flex items-start gap-2 rounded-[12px] bg-white/6 p-3 ring-1 ring-white/10">
              <code className="min-w-0 flex-1 font-mono text-[11.5px] text-white/85 leading-5 [overflow-wrap:anywhere]">
                {current.command}
              </code>
              <CopyButton
                tone="solid"
                value={current.command}
                label={`Copy install command for ${current.title}`}
                className="-mt-1 -mr-1 shrink-0"
              />
            </div>
          </div>
          <Link href={designPath(current.id)} className="btn mt-auto" data-variant="paper">
            Try {current.title}
            <Arrow direction="right" className="btn-arrow size-3.5" />
          </Link>
          {/* Narrow screens: the list moves under the details. */}
          <div className="lg:hidden">{list}</div>
        </div>
      </div>
    </div>
  );
}
