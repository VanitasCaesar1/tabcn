/** Rows in the wall and tiles in each; rows alternate their offset so the tiles stagger. */
const ROWS = 6;
const PER_ROW = 9;

// The hero's background: tabcn's own bars, the cropped bottom of each design's recording, tiled in
// staggered rows like a contact sheet. Each picture appears once. A wash in the page's colour
// clears the middle for the headline and fades the wall out at the bottom. Decoration only.
export function BarWall({
  tiles,
  focus = '30%',
  fadeBottom = true,
}: {
  tiles: string[];
  /** How far down the cleared middle sits: where the text over the wall is. */
  focus?: string;
  /** Fade the wall into the page at the foot (the hero, where the window carries on below). */
  fadeBottom?: boolean;
}) {
  if (tiles.length === 0) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-x-[-12%] top-6 flex flex-col gap-4 opacity-70 dark:opacity-55">
        {Array.from({ length: ROWS }, (_, row) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed rows that never reorder.
            key={row}
            className="flex gap-4"
            style={{ transform: `translateX(${row % 2 ? -7 : 0}%)` }}
          >
            {Array.from({ length: PER_ROW }, (_, col) => {
              const src = tiles[(row * PER_ROW + col) % tiles.length];
              return (
                // biome-ignore lint/performance/noImgElement: static export, no image optimizer.
                <img
                  // biome-ignore lint/suspicious/noArrayIndexKey: fixed grid positions.
                  key={col}
                  src={src}
                  alt=""
                  width={804}
                  height={280}
                  decoding="async"
                  className="aspect-[804/280] w-[260px] shrink-0 rounded-[18px] object-cover ring-1 ring-black/5 sm:w-[300px] dark:ring-white/10"
                />
              );
            })}
          </div>
        ))}
      </div>
      {/* Clear the middle for the headline, and fade the wall into the page below. */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 56% 46% at 50% ${focus}, var(--background) 45%, transparent 100%)`,
        }}
      />
      {fadeBottom ? (
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_bottom,transparent,var(--background)_85%)]" />
      ) : (
        // A band: soften both edges into the page instead.
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--background),transparent_22%,transparent_78%,var(--background))]" />
      )}
    </div>
  );
}
