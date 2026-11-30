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
  { id: 'panels', title: 'Alerts, menus and sheets' },
  { id: 'limits', title: 'What glass changes' },
  { id: 'parity', title: 'How close Android is to iOS' },
  { id: 'credits', title: 'Credits' },
] as const;
const [where, install, usage, more, panels, limits, parity, credits] = SECTIONS;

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

const PANELS = `import { BottomSheet, Button, Dialog, NumberInput, Select } from 'react-native-tabcn-glass';

<Select glass value={seating} onValueChange={setSeating}>
  <Select.Group label="Inside">
    <Select.Item value="indoor" label="Dining room" />
    <Select.Item value="bar" label="At the bar" />
  </Select.Group>
</Select>

<NumberInput glass label="Guests" min={1} max={12} value={guests} onValueChange={setGuests} />

<BottomSheet glass snapPoints={['half', 'full']}>
  <BottomSheet.Trigger>
    <Button glass variant="secondary" size="sm">View</Button>
  </BottomSheet.Trigger>
  <BottomSheet.Content>
    <BottomSheet.Header title="Today's menu" />
    <BottomSheet.Body>{dishes}</BottomSheet.Body>
  </BottomSheet.Content>
</BottomSheet>

<Dialog open={confirming} onOpenChange={setConfirming}>
  <Dialog.Trigger>
    <Button glass variant="destructive">Cancel booking</Button>
  </Dialog.Trigger>
  <Dialog.Content glass>
    <Dialog.Title>Cancel your booking?</Dialog.Title>
    <Dialog.Description>Café Lumen keeps your table for 15 minutes.</Dialog.Description>
    <Dialog.Actions>
      <Dialog.Action>Keep it</Dialog.Action>
      <Dialog.Action variant="destructive">Cancel</Dialog.Action>
    </Dialog.Actions>
  </Dialog.Content>
</Dialog>`;

const PLATFORMS = [
  {
    name: 'iOS 26',
    body: 'Apple’s own: SwiftUI’s glass button, toggle, slider, menu, popover, stepper and sheet, through @expo/ui.',
  },
  {
    name: 'Android 13+',
    body: 'This package’s native glass, tuned against recordings of Apple’s controls. Needs a development or release build.',
  },
  {
    name: 'Everywhere else',
    body: 'PanelUI’s own controls, unchanged: the web, older Android, low-memory phones, and any device where the glass fails.',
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
  ['Alert', '320 pt glass panel, light dim, grey capsule actions', 'The same, zooming in place'],
  [
    'Sheet',
    'Floats 8 pt in at half height, docks opaque at full height',
    'The same, blending with the drag',
  ],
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
          <strong className="font-medium text-foreground">Version 0.2.0.</strong> Checked on the iOS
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
          Add <Code>glass</Code> to one of{' '}
          <ProseLink href="https://panelui.dev">PanelUI&rsquo;s</ProseLink> controls (
          <Code>Button</Code>, <Code>Switch</Code>, <Code>ToggleButton</Code>, <Code>Slider</Code>,
          segmented <Code>Tabs</Code>, <Code>Dialog</Code>, <Code>SearchBar</Code>,{' '}
          <Code>Select</Code>, <Code>Popover</Code>, <Code>NumberInput</Code> or{' '}
          <Code>BottomSheet</Code>) and it draws itself as close to iOS as its platform allows:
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
        <p>
          On Android each control draws its glass as part of the page, from what the page draws
          before it. It scrolls, fades and stretches with its row in the same frame, a header or a
          toast drawn after it covers it, and glass refracts the glass behind it.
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

      <DocSection section={panels}>
        <p>
          The controls that open something follow Apple&rsquo;s too. On iOS 26 they are
          Apple&rsquo;s alert, pop-up menu, popover, stepper and sheet. On Android the select grows
          into the glass <ProseLink href="/components/menu/">menu</ProseLink>, the popover is glass
          with iOS&rsquo;s arrow, and the sheet floats 8 points in at partial heights, then widens,
          squares its corners and turns opaque as you drag it to full height.
        </p>
        <CodeBlock filename="Booking.tsx" code={PANELS} />
        <p>
          For real detents, native drag and nested scrolling, install{' '}
          <ProseLink href="https://sheet.lodev09.com">TrueSheet</ProseLink> (
          <Code>@lodev09/react-native-true-sheet</Code>); the glass sheet uses it on both platforms
          when it&rsquo;s there. Without it, Android draws one height per sheet.
        </p>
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
            <strong>Dialog:</strong> <Code>glass</Code> on <Code>Dialog.Content</Code> draws iOS
            26&rsquo;s alert, with <Code>Dialog.Action</Code> buttons in <Code>Dialog.Actions</Code>{' '}
            (red text for <Code>destructive</Code>). The open state and trigger are PanelUI&rsquo;s.
          </li>
          <li>
            <strong>SearchBar:</strong> <Code>glass</Code> draws the field alone in a glass capsule;
            a results <Code>panel</Code> and the text <Code>cancel</Code> button aren&rsquo;t drawn.
          </li>
          <li>
            <strong>Select:</strong> write the <Code>Select.Item</Code>s out;{' '}
            <Code>searchable</Code> keeps PanelUI&rsquo;s select, and the sheet, overlay and class
            props don&rsquo;t apply.
          </li>
          <li>
            <strong>Popover:</strong> give <Code>Popover.Content</Code> a <Code>width</Code>. The
            arrow is always drawn, as on iOS; <Code>presentation=&quot;bottom-sheet&quot;</Code>{' '}
            stays PanelUI&rsquo;s.
          </li>
          <li>
            <strong>NumberInput:</strong> Apple&rsquo;s stepper in a settings row, with no text
            field: <Code>editable</Code>, <Code>placeholder</Code>, <Code>variant</Code> and{' '}
            <Code>size</Code> don&rsquo;t apply. Holding a half repeats, as on iOS.
          </li>
          <li>
            <strong>BottomSheet:</strong> a close button only with <Code>showClose</Code>;{' '}
            <Code>blur</Code> and <Code>className</Code> don&rsquo;t apply.
          </li>
          <li>
            <strong>Glass:</strong> PanelUI&rsquo;s primitive, with real glass on Android too, for
            your own floating surfaces.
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
          , under MIT. The API and the fallbacks are PanelUI&rsquo;s (MIT), iOS draws with
          Expo&rsquo;s <Code>@expo/ui</Code> (MIT), and sheets can use lodev09&rsquo;s TrueSheet
          (MIT). Details are in the package&rsquo;s{' '}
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
