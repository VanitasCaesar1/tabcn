import type { Metadata } from 'next';
import { Catalogue } from '@/components/catalogue';
import { SpecimenCard } from '@/components/specimen-card';
import { SpecimenRow } from '@/components/specimen-row';
import { designs, ordered, siteGroups, styleCounts } from '@/lib/designs';
import { absoluteUrl } from '@/lib/site';

const barCount = designs.filter((d) => d.kind === 'bar').length;
const panelCount = designs.filter((d) => d.kind === 'panel').length;
const description = `All ${barCount} tab bars and ${panelCount} panels, by style. Hover a card to watch it, open it to try it live and copy it in.`;

export const metadata: Metadata = {
  title: 'Designs',
  description,
  alternates: { canonical: absoluteUrl('/designs/') },
};

// Every design, as ui.shadcn.com lists its components: a headline, then the gallery with its style
// chips, layout filter, search and grid/list switch. Filters live in the URL (?s=, ?c=, ?view=).
export default function DesignsPage() {
  return (
    <main
      id="content"
      tabIndex={-1}
      className="flex w-full flex-1 flex-col px-4 pt-10 pb-16 outline-hidden sm:px-6 lg:pt-14 lg:pl-0"
    >
      <h1 className="display text-[44px] sm:text-[60px]">Every tab bar, every panel</h1>
      <p className="mt-4 max-w-[60ch] text-pretty text-[17px] text-muted leading-relaxed">
        {description}
      </p>
      <section
        id="designs"
        aria-labelledby="designs-title"
        className="@container/cat mt-10 scroll-mt-20"
      >
        <Catalogue
          titleId="designs-title"
          styles={styleCounts.map(({ id, label }) => ({ id, label }))}
          layouts={siteGroups.map(({ id, label }) => ({ id, label }))}
          sections={styleCounts.map(({ id, label, note }) => ({ id, label, note }))}
          entries={ordered.map((d) => ({
            id: d.id,
            title: d.title,
            description: d.description,
            layoutLabel: d.layoutLabel,
            group: d.group,
            style: d.style,
            styleLabel: d.styleLabel,
            section: d.style,
          }))}
          cards={ordered.map((d) => <SpecimenCard key={d.id} design={d} />)}
          rows={ordered.map((d) => <SpecimenRow key={d.id} design={d} />)}
        />
      </section>
    </main>
  );
}
