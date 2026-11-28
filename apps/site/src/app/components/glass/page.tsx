import type { Metadata } from 'next';
import { CodeBlock } from '@/components/code-block';
import { Code, DocSection, DocsPage, ProseLink } from '@/components/docs-page';
import { GlassShowcase } from '@/components/glass-showcase';
import { docs } from '@/lib/docs';
import { absoluteUrl, site } from '@/lib/site';

const page = docs.find((d) => d.href === '/components/glass/') as (typeof docs)[number];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: absoluteUrl(page.href) },
};

const SOURCE = `${site.repo}/tree/main/packages/glass`;

const SECTIONS = [
  { id: 'where', title: 'What draws it where' },
  { id: 'install', title: 'Install' },
  { id: 'usage', title: 'Usage' },
  { id: 'more', title: 'Toggle buttons, sliders and segments' },
  { id: 'limits', title: 'What glass changes' },
  { id: 'parity', title: 'How close Android is to iOS' },
  { id: 'credits', title: 'Credits' },
] as const;
const [where, install, usage, more, limits, parity, credits] = SECTIONS;

const INSTALL = 'npx expo install react-native-tabcn-glass panelui-native @expo/ui';

const USAGE = `import { HeartIcon } from 'panelui-native/icons';
import { Button, Switch } from 'react-native-tabcn-glass';

<Button glass variant="primary" onPress={book}>
  Book a table
</Button>

<Button glass variant="secondary" size="icon" accessibilityLabel="Like" onPress={like}>
  <HeartIcon size={20} />
</Button>

<Switch glass label="Wi-Fi" value={wifi} onValueChange={setWifi} />`;

const MORE = `import { Slider, Tabs, ToggleButton, ToggleButtonGroup } from 'react-native-tabcn-glass';

<ToggleButtonGroup glass selectionMode="multiple" value={marks} onValueChange={setMarks}>
  <ToggleButton id="bold">Bold</ToggleButton>
  <ToggleButton id="italic">Italic</ToggleButton>
</ToggleButtonGroup>

<Slider glass label="Brightness" min={0} max={100} value={level} onValueChange={setLevel} />

<Tabs glass variant="segmented" value={view} onValueChange={setView} defaultValue="map">
  <Tabs.List>
    <Tabs.Trigger value="map">Map</Tabs.Trigger>
    <Tabs.Trigger value="transit">Transit</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="map">…</Tabs.Content>
  <Tabs.Content value="transit">…</Tabs.Content>
</Tabs>`;

const PLATFORMS = [
  {
    name: 'iOS 26',
    body: 'Apple’s own: SwiftUI’s glass button and Apple’s toggle, through @expo/ui.',
  },
  {
    name: 'Android 13+',
    body: 'This package’s native glass, tuned against recordings of Apple’s controls. Needs a development or release build.',
  },
  {
    name: 'Everywhere else',
    body: 'PanelUI’s own Button and Switch, unchanged: the web, older Android, low-memory phones, and any device where the glass fails.',
  },
] as const;

const MEASURED = [
  ['Button height', '33.7 pt, 17 pt regular label', '34 pt, 17 pt regular'],
  ['Tinted button', 'System blue under the glass', 'The same blue'],
  [
    'Press',
    'Grows 13 to 15%, glow under the finger, label goes translucent',
    'Grows about 15%, the same',
  ],
  ['Switch', '63 × 28 track, #C5C5C7 off, #34C759 on', 'The same'],
  [
    'Switch lens',
    '57 × 38 over the track, dark outline, white bottom band, soft shadow',
    'The same features',
  ],
  ['Switch colour', 'Turns green when you let go', 'The same'],
] as const;

export default function GlassPage() {
  return (
    <DocsPage href={page.href} sections={SECTIONS}>
      <div className="flex flex-col gap-4">
        <GlassShowcase />
        <p className="text-pretty text-[13px] text-muted leading-relaxed">
          Press the blue button, pick a filter, or drag a switch. The screen is the{' '}
          <ProseLink href={`${site.repo}/blob/main/apps/example/src/glass-demo.tsx`}>
            example app&rsquo;s glass demo
          </ProseLink>
          .
        </p>
        <aside className="rounded-[14px] bg-cell px-4 py-3 text-[13.5px] text-muted leading-relaxed">
          <strong className="font-medium text-foreground">Version 0.1.0.</strong> Checked on the iOS
          26.5 simulator and the Android 16 emulator; not yet on a real Android phone. The source is
          in{' '}
          <ProseLink href={SOURCE}>
            <Code>packages/glass</Code>
          </ProseLink>
          .
        </aside>
      </div>

      <DocSection section={where}>
        <p>
          Add <Code>glass</Code> to{' '}
          <ProseLink href="https://panelui.dev">PanelUI&rsquo;s</ProseLink> <Code>Button</Code> or{' '}
          <Code>Switch</Code> and each control draws itself as close to iOS as its platform allows:
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {PLATFORMS.map((item) => (
            <div key={item.name} className="rounded-[16px] bg-surface p-4 shadow-raised">
              <p className="font-medium text-[14px] text-foreground">{item.name}</p>
              <p className="mt-2 text-[13.5px] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
        <p>
          Without <Code>glass</Code> they are PanelUI&rsquo;s controls, prop for prop. The Android
          glass shares one native module with the{' '}
          <ProseLink href="/components/menu/">menu</ProseLink>, so menus, buttons and switches on
          one screen are drawn from one copy of what&rsquo;s behind them.
        </p>
      </DocSection>

      <DocSection section={install}>
        <p>Install the package with PanelUI and Expo UI:</p>
        <CodeBlock filename="Terminal" code={INSTALL} />
        <p>
          Set PanelUI up as its{' '}
          <ProseLink href="https://panelui.dev/docs/customization/theming">theming guide</ProseLink>{' '}
          describes. The Android glass is a native module that links on its own in a development or
          release build; there&rsquo;s no config plugin. <Code>@expo/ui</Code> is optional: without
          it, iOS uses PanelUI&rsquo;s controls.
        </p>
      </DocSection>

      <DocSection section={usage}>
        <CodeBlock filename="Booking.tsx" code={USAGE} />
        <p>
          <Code>primary</Code> and <Code>destructive</Code> buttons get the tinted glass; the rest
          get clear glass. The switch is controlled, as PanelUI&rsquo;s is: it reports{' '}
          <Code>onValueChange</Code> and shows what <Code>value</Code> says.
        </p>
      </DocSection>

      <DocSection section={more}>
        <p>
          The same rule for three more of PanelUI&rsquo;s controls. On iOS they are Apple&rsquo;s
          toggle button, slider and segmented control. On Android the switch, the slider and the
          segmented control share iOS 26&rsquo;s lens: the white thumb or pill turns into clear
          glass that magnifies what&rsquo;s under it while you drag.
        </p>
        <CodeBlock filename="Editor.tsx" code={MORE} />
      </DocSection>

      <DocSection section={limits}>
        <p>Glass follows Apple&rsquo;s controls, so it takes their limits on every platform:</p>
        <ul>
          <li>
            <strong>Button:</strong> a text label, or an icon with{' '}
            <Code>size=&quot;icon&quot;</Code>. It sizes itself to its label. <Code>className</Code>
            , <Code>fullWidth</Code>, <Code>loading</Code>, <Code>startContent</Code> and{' '}
            <Code>endContent</Code> don&rsquo;t apply; a development warning names the ones you
            passed. The tint is iOS&rsquo;s system blue (red for <Code>destructive</Code>), not your
            theme&rsquo;s colour.
          </li>
          <li>
            <strong>Switch:</strong> iOS&rsquo;s size and green. <Code>size</Code> and{' '}
            <Code>className</Code> don&rsquo;t apply. <Code>label</Code> names it to VoiceOver and
            TalkBack and isn&rsquo;t drawn.
          </li>
          <li>
            <strong>ToggleButton:</strong> a text label, or an icon with <Code>iconOnly</Code> (give
            it <Code>systemImage</Code> for iOS). Selected buttons get the tinted glass.
          </li>
          <li>
            <strong>Slider:</strong> one thumb; a <Code>range</Code> uses PanelUI&rsquo;s slider.
            PanelUI&rsquo;s header and class props don&rsquo;t apply.
          </li>
          <li>
            <strong>Tabs:</strong> only with <Code>variant=&quot;segmented&quot;</Code>. The control
            replaces <Code>Tabs.List</Code>; triggers need text labels, and swiping between panels
            doesn&rsquo;t apply.
          </li>
          <li>
            <strong>Dialog:</strong> <Code>glass</Code> on <Code>Dialog.Content</Code> makes the
            panel glass; the rest is PanelUI&rsquo;s dialog.
          </li>
          <li>
            <strong>SearchBar:</strong> <Code>glass</Code> draws the field alone in a glass capsule;
            a results <Code>panel</Code> and the text <Code>cancel</Code> button aren&rsquo;t drawn.
          </li>
          <li>
            <strong>Android 13 and up only.</strong> Older phones and low-memory phones get
            PanelUI&rsquo;s controls in the same space.
          </li>
        </ul>
      </DocSection>

      <DocSection section={parity}>
        <p>
          Apple&rsquo;s controls were recorded on the iOS 26.5 simulator, measured, and compared
          frame by frame with the Android emulator:
        </p>
        <div className="overflow-hidden rounded-[16px] bg-surface shadow-raised">
          <table className="w-full table-fixed text-left text-[13px]">
            <thead>
              <tr className="text-muted">
                <th className="w-[26%] px-3 py-2 font-medium" />
                <th className="px-3 py-2 font-medium">iOS, measured</th>
                <th className="px-3 py-2 font-medium">Android now</th>
              </tr>
            </thead>
            <tbody>
              {MEASURED.map(([what, ios, android]) => (
                <tr key={what} className="border-border border-t align-top">
                  <th scope="row" className="px-3 py-2 font-medium text-foreground">
                    {what}
                  </th>
                  <td className="break-words px-3 py-2">{ios}</td>
                  <td className="break-words px-3 py-2">{android}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          What&rsquo;s still different: iOS&rsquo;s switch lens has a slightly darker outline and a
          stronger rainbow fringe, and only the default button size has been measured so far.
        </p>
      </DocSection>

      <DocSection section={credits}>
        <p>
          The Android glass engine is a fork of{' '}
          <ProseLink href="https://github.com/rit3zh/expo-glass-custom-menu">
            rit3zh/expo-glass-custom-menu
          </ProseLink>
          , under MIT. The API and the fallbacks are PanelUI&rsquo;s (MIT), and iOS draws with
          Expo&rsquo;s <Code>@expo/ui</Code> (MIT). Details are in the package&rsquo;s{' '}
          <ProseLink href={`${site.repo}/blob/main/packages/glass/NOTICE`}>NOTICE</ProseLink>; the
          design is in{' '}
          <ProseLink href={`${site.repo}/blob/main/docs/designs/glass-controls.md`}>
            docs/designs/glass-controls.md
          </ProseLink>
          .
        </p>
      </DocSection>
    </DocsPage>
  );
}
