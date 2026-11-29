import Link from 'next/link';
import { Arrow } from '@/components/arrow';
import { BarWall } from '@/components/bar-wall';
import { CodeBlock } from '@/components/code-block';
import { GlassIconsPreview } from '@/components/glass-icons-preview';
import { Hero } from '@/components/hero';
import { InstallCommand } from '@/components/install-command';
import { LegacyGalleryLink } from '@/components/legacy-gallery-link';
import { ReleaseStatus } from '@/components/release-status';
import { SpecimenSheet } from '@/components/specimen-sheet';
import { designs, getDesign, sections, usageSnippet } from '@/lib/designs';
import { HERO_DESIGN, npmVersion, registryUrl } from '@/lib/site';

const example = getDesign(HERO_DESIGN) ?? designs[0];
const barCount = designs.filter((d) => d.kind === 'bar').length;
const panelCount = designs.filter((d) => d.kind === 'panel').length;
/** The wall behind the closing band: the bars in reverse, so it doesn't repeat the hero's. */
const wall = designs
  .flatMap((d) => (d.kind === 'bar' && d.loopPoster ? [d.loopPoster] : []))
  .reverse();

const HOW = [
  {
    title: 'The package',
    body: 'react-native-tabcn holds what every tab bar needs: the navigator connection, tab state, safe areas, the animated highlight, press feedback, badges, haptics, reduced motion and accessibility. Fixes reach you with an update.',
  },
  {
    title: 'The design',
    body: 'One short file built on the package. The shadcn CLI copies it into your project and it is yours: change icons, labels and colours through props, or edit the file to change the look and motion.',
  },
  {
    title: 'Your navigator',
    body: "The design is the tabBar of Expo Router's Tabs or React Navigation's bottom tabs. Screens, deep links, the Android back button and screen-reader roles work as before.",
  },
];

const textLink =
  'group/more inline-flex items-center gap-1.5 rounded-[3px] font-medium text-[15px] outline-hidden hover:underline focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-solid focus-visible:outline-offset-4';

export default function Home() {
  return (
    <main id="content" tabIndex={-1} className="flex-1 outline-hidden">
      {/* Old links to the gallery (/?s=glass#designs) now land on the designs page. */}
      <LegacyGalleryLink />
      <Hero />

      <section
        id="designs"
        aria-labelledby="designs-title"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-4 pt-28 sm:px-6 sm:pt-36"
      >
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 id="designs-title" className="display text-[48px] sm:text-[72px]">
            The designs
          </h2>
          <p className="mono-cap pb-2 tabular-nums">
            {barCount} tab bars, {panelCount} panels
          </p>
        </div>
        <div className="mt-10">
          <SpecimenSheet sections={sections} />
        </div>
        <Link href="/designs/" className="btn mt-14" data-variant="ink">
          Browse all {designs.length} designs
          <Arrow direction="right" className="btn-arrow size-3.5" />
        </Link>
      </section>

      <GlassIconsPreview />

      <section
        id="how"
        aria-labelledby="how-title"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-4 pt-28 sm:px-6 sm:pt-36"
      >
        <h2 id="how-title" className="display text-[48px] sm:text-[72px]">
          How it works
        </h2>
        <ul className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {HOW.map((part) => (
            <li key={part.title} className="rule pt-4">
              <h3 className="font-medium text-[18px] tracking-[-0.01em]">{part.title}</h3>
              <p className="mt-3 text-pretty text-[15px] text-muted leading-relaxed">{part.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="quick-start"
        aria-labelledby="quick-title"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-4 pt-28 sm:px-6 sm:pt-36"
      >
        <h2 id="quick-title" className="display text-[48px] sm:text-[72px]">
          Quick start
        </h2>
        {npmVersion ? (
          <ReleaseStatus />
        ) : (
          <p className="mt-4 max-w-[52ch] text-pretty text-[16px] text-muted">
            The npm package is not published yet. These are the steps it will take.
          </p>
        )}
        <ol className="mt-10 flex flex-col gap-12">
          <Step n={1} title="Install the package">
            <CodeBlock
              filename="Terminal"
              code="npx expo install react-native-tabcn react-native-reanimated react-native-worklets"
            />
          </Step>
          <Step n={2} title="Add a design">
            {example && (
              <InstallCommand url={registryUrl(example.id)} title={example.title} inline />
            )}
          </Step>
          <Step n={3} title="Pass it to your tabs">
            {example && (
              <CodeBlock filename="app/(tabs)/_layout.tsx" code={usageSnippet(example)} />
            )}
          </Step>
        </ol>
        <Link href="/docs/" className={`${textLink} mt-10`}>
          Read the introduction
          <Arrow
            direction="right"
            className="size-3 transition-[translate] duration-150 ease-out group-hover/more:translate-x-0.5 motion-reduce:transition-none"
          />
        </Link>
      </section>

      <section
        aria-labelledby="cta-title"
        className="relative isolate mt-28 overflow-hidden sm:mt-36"
      >
        <BarWall tiles={wall} focus="50%" fadeBottom={false} />
        <div className="mx-auto flex min-h-[520px] max-w-[1200px] flex-col items-center justify-center px-4 py-24 text-center sm:min-h-[600px] sm:px-6">
          <h2 id="cta-title" className="display max-w-[16ch] text-[44px] sm:text-[64px]">
            Find the bar your app is missing
          </h2>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/designs/" className="btn" data-variant="ink">
              Browse {designs.length} designs
              <Arrow direction="right" className="btn-arrow size-3.5" />
            </Link>
            <Link href="/docs/" className="btn" data-variant="line">
              Read the docs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="rule grid gap-4 pt-4 md:grid-cols-[240px_minmax(0,1fr)] md:gap-10">
      <div className="flex items-baseline gap-3 md:flex-col md:gap-1.5">
        <span className="mono-cap tabular-nums">Step {n}</span>
        <h3 className="font-medium text-[18px] tracking-[-0.01em]">{title}</h3>
      </div>
      <div className="min-w-0">{children}</div>
    </li>
  );
}
