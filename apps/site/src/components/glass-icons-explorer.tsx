'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import manifest from 'react-native-tabcn-glass-icons/manifest.json';
import {
  type GlassIconColors,
  type GlassIconWebComponent,
  nightColors,
  paperColors,
} from 'react-native-tabcn-glass-icons/web';
import { cn } from '@/lib/cn';
import { glassIconLoaders } from '@/lib/glass-icon-loaders';
import { site } from '@/lib/site';
import { CopyButton } from './copy-button';
import { PillRadio } from './pill-radio';

type IconMeta = (typeof manifest.icons)[number];
type ColorMode = 'glass' | 'night' | 'paper';
type SurfaceMode = 'auto' | 'light' | 'dark';
type SizeMode = '24' | '40';

const PACKAGE = 'react-native-tabcn-glass-icons';
const PAGE_SIZE = 72;
const COUNT = manifest.count.toLocaleString('en-US');

const COLOR_OPTIONS: readonly { value: ColorMode; label: string }[] = [
  { value: 'glass', label: 'Glass' },
  { value: 'night', label: 'Night' },
  { value: 'paper', label: 'Paper' },
];

const SURFACE_OPTIONS: readonly { value: SurfaceMode; label: string }[] = [
  { value: 'auto', label: 'Theme' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

const SIZE_OPTIONS: readonly { value: SizeMode; label: string }[] = [
  { value: '24', label: '24px' },
  { value: '40', label: '40px' },
];

const CATEGORIES = (() => {
  const counts = new Map<string, number>();
  for (const item of manifest.icons) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
})();

const TOP_CATEGORY_NAMES = new Set(
  [...CATEGORIES]
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, 6)
    .map((c) => c.name),
);

const DEFAULT_ICON = (manifest.icons.find((i) => i.id === 'sparkles') ??
  manifest.icons[0]) as IconMeta;

const SVG_CREDIT = `<!-- ${PACKAGE} · CC BY-SA 4.0 · ${site.repo} -->\n`;

// Each icon is its own chunk: the page loads only the ones scrolled into view, once.
const loaded = new Map<string, GlassIconWebComponent>();

function LazyIcon({
  id,
  size,
  blur,
  colors,
  onMarkup,
}: {
  id: string;
  size: number;
  blur: boolean;
  colors?: GlassIconColors;
  /** Receives the rendered `<svg>` markup, for copying. */
  onMarkup?: (svg: string) => void;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [Icon, setIcon] = useState(() => loaded.get(id));

  useEffect(() => {
    if (Icon) return;
    const el = ref.current;
    const load = glassIconLoaders[id];
    if (!el || !load) return;
    let live = true;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        load().then((component) => {
          loaded.set(id, component);
          if (live) setIcon(() => component);
        });
      },
      { rootMargin: '300px' },
    );
    io.observe(el);
    return () => {
      live = false;
      io.disconnect();
    };
  }, [id, Icon]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: blur and colors change the markup to copy.
  useEffect(() => {
    const svg = ref.current?.querySelector('svg');
    if (svg && onMarkup) onMarkup(svg.outerHTML);
  }, [Icon, blur, colors, onMarkup]);

  return (
    <span ref={ref} className="inline-flex shrink-0" style={{ width: size, height: size }}>
      {Icon ? (
        <Icon size={size} blur={blur} colors={colors} />
      ) : (
        <span className="size-full rounded-[22%] bg-foreground/6" />
      )}
    </span>
  );
}

export function GlassIconsExplorer() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [colorMode, setColorMode] = useState<ColorMode>('glass');
  const [surface, setSurface] = useState<SurfaceMode>('auto');
  const [size, setSize] = useState<SizeMode>('40');
  const [blur, setBlur] = useState(true);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<IconMeta>(DEFAULT_ICON);
  const [svg, setSvg] = useState('');

  const visibleCategories = useMemo(
    () =>
      showAllCategories
        ? CATEGORIES
        : CATEGORIES.filter((cat) => TOP_CATEGORY_NAMES.has(cat.name) || cat.name === category),
    [showAllCategories, category],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return manifest.icons.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return `${item.name} ${item.id} ${item.componentName} ${item.category}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, category]);

  const visible = useMemo(() => filtered.slice(0, limit), [filtered, limit]);
  const iconPx = Number(size);
  const activeColors =
    colorMode === 'night' ? nightColors : colorMode === 'paper' ? paperColors : undefined;
  const presetName =
    colorMode === 'night' ? 'nightColors' : colorMode === 'paper' ? 'paperColors' : undefined;
  const importLine = presetName
    ? `import { ${selected.componentName}, ${presetName} } from '${PACKAGE}';`
    : `import { ${selected.componentName} } from '${PACKAGE}';`;
  const usageLine = presetName
    ? `<${selected.componentName} colors={${presetName}} />`
    : `<${selected.componentName} />`;

  const stageClass =
    colorMode === 'night'
      ? 'bg-[#070b24] border-white/10'
      : colorMode === 'paper'
        ? 'bg-[#f8f6f1] border-black/10'
        : surface === 'light'
          ? 'bg-[#ffffff] border-black/10'
          : surface === 'dark'
            ? 'bg-[#1b1b1f] border-white/10'
            : 'bg-card-stage border-card-border';

  const firstCard =
    colorMode === 'night'
      ? { box: 'border-white/10 bg-[#070b24]', label: 'Night ink', text: 'text-[#b9c3ef]' }
      : colorMode === 'paper'
        ? { box: 'border-black/10 bg-[#f8f6f1]', label: 'Paper', text: 'text-[#4a5075]' }
        : { box: 'border-black/10 bg-[#ffffff]', label: 'Light', text: 'text-[#52525b]' };

  const secondCard =
    colorMode === 'night'
      ? { box: 'border-white/10 bg-[#10163a]', label: 'Night card', text: 'text-[#b9c3ef]' }
      : colorMode === 'paper'
        ? { box: 'border-black/10 bg-[#fffdf7]', label: 'Paper white', text: 'text-[#4a5075]' }
        : { box: 'border-white/10 bg-[#1b1b1f]', label: 'Dark', text: 'text-[#a1a1aa]' };

  const pickCategory = (name: string) => {
    setCategory(name);
    setLimit(PAGE_SIZE);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* The selected icon, on a light and a dark card */}
      <div className="rounded-2xl border border-card-border bg-card p-4 shadow-raised sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-[16px] text-foreground">{selected.name}</h3>
              <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] text-muted">
                {selected.category}
              </span>
            </div>
            <p className="mt-1 font-mono text-[12px] text-muted">{usageLine}</p>
          </div>
          <div className="flex gap-2">
            <CopyButton value={importLine} label="Copy the import" tone="solid">
              Copy import
            </CopyButton>
            <CopyButton value={SVG_CREDIT + svg} label="Copy the SVG">
              Copy SVG
            </CopyButton>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div
            className={cn(
              'flex items-center justify-between rounded-xl border px-4 py-4',
              firstCard.box,
            )}
          >
            <div className="flex items-center gap-3">
              <LazyIcon
                key={`l64-${selected.id}`}
                id={selected.id}
                size={64}
                blur={blur}
                colors={activeColors}
              />
              <LazyIcon
                key={`l24-${selected.id}`}
                id={selected.id}
                size={24}
                blur={blur}
                colors={activeColors}
                onMarkup={setSvg}
              />
            </div>
            <span className={cn('font-mono text-[11px]', firstCard.text)}>{firstCard.label}</span>
          </div>
          <div
            className={cn(
              'flex items-center justify-between rounded-xl border px-4 py-4',
              secondCard.box,
            )}
          >
            <div className="flex items-center gap-3">
              <LazyIcon
                key={`d64-${selected.id}`}
                id={selected.id}
                size={64}
                blur={blur}
                colors={activeColors}
              />
              <LazyIcon
                key={`d24-${selected.id}`}
                id={selected.id}
                size={24}
                blur={blur}
                colors={activeColors}
              />
            </div>
            <span className={cn('font-mono text-[11px]', secondCard.text)}>{secondCard.label}</span>
          </div>
        </div>

        <div className="mt-3 overflow-x-auto rounded-xl bg-surface px-3 py-2 font-mono text-[12px] text-foreground/90">
          {importLine}
        </div>
      </div>

      {/* Search, surface, size, blur and category */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <label className="relative min-w-[200px] flex-1">
            <span className="sr-only">Search {COUNT} glass icons</span>
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE_SIZE);
              }}
              placeholder="Search icons: shield, bell, camera…"
              className="h-9 w-full rounded-[10px] border border-card-border bg-card px-3 text-[13px] text-foreground outline-hidden placeholder:text-muted focus:border-foreground/40"
            />
          </label>
          <span className="px-1 font-mono text-[12px] text-muted tabular-nums" aria-live="polite">
            {filtered.length}/{manifest.count}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="rounded-xl border border-card-border bg-card p-1">
            <PillRadio
              label="Icon colours"
              options={COLOR_OPTIONS}
              value={colorMode}
              onChange={setColorMode}
            />
          </div>
          <div className="rounded-xl border border-card-border bg-card p-1">
            <PillRadio
              label="Preview surface"
              options={SURFACE_OPTIONS}
              value={surface}
              onChange={setSurface}
              disabled={colorMode !== 'glass'}
            />
          </div>
          <div className="rounded-xl border border-card-border bg-card p-1">
            <PillRadio label="Icon size" options={SIZE_OPTIONS} value={size} onChange={setSize} />
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={blur}
            onClick={() => setBlur((b) => !b)}
            className="flex h-9 items-center gap-2 rounded-xl border border-card-border bg-card px-3 font-medium text-[12px] text-foreground transition-colors hover:bg-cell"
          >
            <span
              aria-hidden
              className={cn(
                'relative h-4 w-7 rounded-full transition-colors',
                blur ? 'bg-foreground' : 'bg-foreground/20',
              )}
            >
              <span
                className={cn(
                  'absolute top-0.5 size-3 rounded-full bg-background transition-[left]',
                  blur ? 'left-3.5' : 'left-0.5',
                )}
              />
            </span>
            Frosted blur
          </button>
        </div>

        <fieldset className="m-0 flex flex-wrap gap-1.5 border-0 p-0" aria-label="Category">
          {[{ name: 'All', count: manifest.count }, ...visibleCategories].map((cat) => {
            const on = category === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                aria-pressed={on}
                onClick={() => pickCategory(cat.name)}
                className={cn(
                  'rounded-full border px-3 py-1 font-medium text-[12px] transition-colors',
                  on
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-card-border bg-card text-muted hover:text-foreground',
                )}
              >
                {cat.name} <span className="tabular-nums">({cat.count})</span>
              </button>
            );
          })}
          {CATEGORIES.length > visibleCategories.length || showAllCategories ? (
            <button
              type="button"
              aria-expanded={showAllCategories}
              onClick={() => setShowAllCategories((v) => !v)}
              className="rounded-full border border-card-border border-dashed bg-card px-3 py-1 font-medium text-[12px] text-foreground/80 transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              {showAllCategories
                ? 'Fewer categories'
                : `${CATEGORIES.length - visibleCategories.length} more categories`}
            </button>
          ) : null}
        </fieldset>
      </div>

      {/* The grid */}
      {visible.length === 0 ? (
        <div className="rounded-2xl border border-card-border bg-card py-12 text-center text-[14px] text-muted">
          No icons match &ldquo;{query.trim()}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6">
          {visible.map((item) => {
            const isSelected = selected.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.name}
                aria-pressed={isSelected}
                onClick={() => setSelected(item)}
                className={cn(
                  'group flex flex-col items-center rounded-xl border bg-card p-1.5 outline-hidden transition-colors [contain-intrinsic-size:auto_96px] [content-visibility:auto] focus-visible:ring-2 focus-visible:ring-foreground',
                  isSelected
                    ? 'border-accent ring-1 ring-accent'
                    : 'border-card-border hover:border-card-border-hover',
                )}
              >
                <div
                  className={cn(
                    'flex h-16 w-full items-center justify-center rounded-lg border transition-colors',
                    stageClass,
                  )}
                >
                  <LazyIcon id={item.id} size={iconPx} blur={blur} colors={activeColors} />
                </div>
                <span
                  aria-hidden
                  className="mt-1.5 w-full truncate px-0.5 text-center font-mono text-[10px] text-muted group-hover:text-foreground"
                >
                  {item.id}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {visible.length < filtered.length ? (
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setLimit((n) => n + PAGE_SIZE)}
            className="h-9 rounded-full border border-card-border bg-card px-4 font-medium text-[13px] text-foreground transition-colors hover:bg-cell"
          >
            Load more{' '}
            <span className="tabular-nums">({filtered.length - visible.length} left)</span>
          </button>
          <button
            type="button"
            onClick={() => setLimit(filtered.length)}
            className="h-9 rounded-full border border-card-border bg-surface px-4 font-medium text-[13px] text-muted transition-colors hover:text-foreground"
          >
            Show all {filtered.length}
          </button>
        </div>
      ) : null}
    </div>
  );
}
