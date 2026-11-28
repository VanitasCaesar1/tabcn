import type { Metadata } from 'next';
import { CodeBlock } from '@/components/code-block';
import { Code, DocSection, DocsPage, ProseLink } from '@/components/docs-page';
import { MenuShowcase } from '@/components/menu-showcase';
import { docs } from '@/lib/docs';
import { absoluteUrl, site } from '@/lib/site';

const page = docs.find((d) => d.href === '/components/menu/') as (typeof docs)[number];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: absoluteUrl(page.href) },
};

const SOURCE = `${site.repo}/tree/main/packages/menu`;

const SECTIONS = [
  { id: 'three-menus', title: 'One menu, three renderers' },
  { id: 'install', title: 'Install' },
  { id: 'usage', title: 'Usage' },
  { id: 'context-menu', title: 'Context menu' },
  { id: 'props', title: 'What it adds' },
  { id: 'renderer', title: 'Choosing a renderer' },
  { id: 'support', title: 'What each renderer draws' },
  { id: 'limits', title: 'Limits' },
  { id: 'credits', title: 'Credits' },
] as const;
const [three, install, usage, context, props, renderer, support, limits, credits] = SECTIONS;

const INSTALL = 'npx expo install react-native-tabcn-menu panelui-native @expo/ui';

const GLOBAL_CSS = `@import 'tailwindcss';
@import 'uniwind';
@import 'panelui-native/theme.css';

/* PanelUI's components carry their own classes; let Tailwind find them.
   The path is from this file to node_modules. */
@source '../node_modules/panelui-native/src';
`;

const USAGE = `import { EllipsisIcon, FolderIcon, PencilIcon, TrashIcon } from 'panelui-native/icons';
import { Pressable } from 'react-native';
import { Menu } from 'react-native-tabcn-menu';

export function FileMenu({ file }: { file: File }) {
  return (
    <Menu>
      <Menu.Trigger>
        <Pressable accessibilityLabel={\`More for \${file.name}\`}>
          <EllipsisIcon size={20} />
        </Pressable>
      </Menu.Trigger>
      <Menu.Content align="end">
        <Menu.Item
          icon={<PencilIcon size={18} />}
          systemImage="pencil"
          onSelect={rename}
        >
          Rename
        </Menu.Item>
        <Menu.Sub>
          <Menu.SubTrigger icon={<FolderIcon size={18} />} systemImage="folder">
            Move to
          </Menu.SubTrigger>
          <Menu.SubContent>
            <Menu.Item onSelect={() => move('Projects')}>Projects</Menu.Item>
            <Menu.Item onSelect={() => move('Photos')}>Photos</Menu.Item>
          </Menu.SubContent>
        </Menu.Sub>
        <Menu.Separator />
        <Menu.Item
          variant="destructive"
          icon={<TrashIcon size={18} />}
          systemImage="trash"
          onSelect={remove}
        >
          Delete
        </Menu.Item>
      </Menu.Content>
    </Menu>
  );
}
`;

const SORT = `<Menu.Content>
  <Menu.Label>Sort by</Menu.Label>
  <Menu.RadioGroup value={sort} onValueChange={setSort}>
    <Menu.RadioItem value="name" systemImage="textformat">
      Name
    </Menu.RadioItem>
    <Menu.RadioItem value="date" systemImage="calendar">
      Date edited
    </Menu.RadioItem>
  </Menu.RadioGroup>
  <Menu.Separator />
  <Menu.CheckboxItem checked={kinds} onCheckedChange={setKinds} systemImage="doc">
    Show file types
  </Menu.CheckboxItem>
</Menu.Content>
`;

const FAB = `import { Fab } from 'react-native-tabcn-menu';

<Fab.Group glass icon={<PlusIcon size={24} />} accessibilityLabel="New">
  <Fab.Action icon={<FolderIcon size={18} />} systemImage="folder.badge.plus" label="New folder" onPress={newFolder} />
  <Fab.Action icon={<UploadIcon size={18} />} systemImage="square.and.arrow.up" label="Upload" onPress={upload} />
</Fab.Group>`;

const CONTEXT = `import { ContextMenu } from 'react-native-tabcn-menu';

<ContextMenu>
  <ContextMenu.Trigger style={styles.card}>
    <Image source={photo} style={styles.photo} />
  </ContextMenu.Trigger>
  <ContextMenu.Content>
    <ContextMenu.Item systemImage="doc.on.doc" onSelect={copy}>
      Copy
    </ContextMenu.Item>
    <ContextMenu.Item systemImage="square.and.arrow.up" onSelect={share}>
      Share
    </ContextMenu.Item>
  </ContextMenu.Content>
</ContextMenu>
`;

const RENDERER = `import { MenuConfigProvider, useMenuRenderer } from 'react-native-tabcn-menu';

// One menu, always PanelUI's:
<Menu renderer="panel">…</Menu>

// Every menu in the app, for example from remote config:
<MenuConfigProvider renderer={nativeMenus ? 'auto' : 'panel'}>
  <App />
</MenuConfigProvider>

// Which renderer a menu here would use, and why:
const { renderer, reason } = useMenuRenderer();
`;

const RENDERERS = [
  {
    name: 'System',
    where: 'iOS',
    body: 'Apple’s own menu through @expo/ui, with Liquid Glass on iOS 26.',
  },
  {
    name: 'Glass',
    where: 'Android 13+',
    body: 'A Liquid Glass menu that grows out of its trigger and stretches toward your finger. Drag across the rows and lift to choose. Needs a development or release build.',
  },
  {
    name: 'Panel',
    where: 'Everywhere else',
    body: 'PanelUI’s own menu, unchanged: older Android, low-memory phones, the web, and any device where the glass can’t run.',
  },
] as const;

type Cell = 'yes' | 'no' | string;

const FEATURES: { feature: React.ReactNode; system: Cell; glass: Cell; panel: Cell }[] = [
  {
    feature: 'Item, description, destructive, disabled',
    system: 'yes',
    glass: 'yes',
    panel: 'yes',
  },
  {
    feature: 'CheckboxItem, RadioGroup, Label, Separator',
    system: 'yes',
    glass: 'yes',
    panel: 'yes',
  },
  { feature: <Code>icon</Code>, system: 'systemImage only', glass: 'yes', panel: 'yes' },
  {
    feature: <Code>closeOnSelect={'{false}'}</Code>,
    system: 'iOS 16.4+',
    glass: 'yes',
    panel: 'yes',
  },
  { feature: 'Sub, SubTrigger, SubContent', system: 'yes', glass: 'PanelUI’s menu', panel: 'yes' },
  { feature: 'ContextMenu', system: 'yes', glass: 'yes, opened from the finger', panel: 'yes' },
  { feature: 'ContextMenu.Preview', system: 'yes', glass: 'not yet', panel: 'yes' },
  { feature: <Code>open</Code>, system: 'no', glass: 'yes', panel: 'yes' },
  { feature: <Code>onOpenChange</Code>, system: 'no', glass: 'yes', panel: 'yes' },
  {
    feature: (
      <>
        <Code>shortcut</Code>, <Code>trailing</Code>, <Code>Menu.Background</Code>
      </>
    ),
    system: 'no',
    glass: 'no',
    panel: 'yes',
  },
];

function Mark({ value }: { value: Cell }) {
  if (value === 'yes') {
    return (
      <span className="text-foreground">
        <span aria-hidden>✓</span>
        <span className="sr-only">Yes</span>
      </span>
    );
  }
  if (value === 'no') {
    return (
      <span>
        <span aria-hidden>–</span>
        <span className="sr-only">No</span>
      </span>
    );
  }
  return <span>{value}</span>;
}

export default function MenuPage() {
  return (
    <DocsPage href={page.href} sections={SECTIONS}>
      <div className="flex flex-col gap-4">
        <MenuShowcase />
        <p className="text-pretty text-[13px] text-muted leading-relaxed">
          Press the sort button, a file&rsquo;s ⋯, or hold the photo. The screen is the{' '}
          <ProseLink href={`${site.repo}/blob/main/apps/example/src/menu-demo.tsx`}>
            example app&rsquo;s menu demo
          </ProseLink>
          .
        </p>
        <aside className="rounded-[14px] bg-cell px-4 py-3 text-[13.5px] text-muted leading-relaxed">
          <strong className="font-medium text-foreground">Version 0.1.0.</strong> Checked on iOS,
          the web and the Android emulator; not yet on a real Android phone. The source is in{' '}
          <ProseLink href={SOURCE}>
            <Code>packages/menu</Code>
          </ProseLink>
          .
        </aside>
      </div>

      <DocSection section={three}>
        <p>
          You write one menu with <ProseLink href="https://panelui.dev">PanelUI&rsquo;s</ProseLink>{' '}
          parts. Each menu then picks how to draw itself on the device it&rsquo;s on:
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {RENDERERS.map((item) => (
            <div key={item.name} className="rounded-[16px] bg-surface p-4 shadow-raised">
              <p className="font-medium text-[14px] text-foreground">{item.name}</p>
              <p className="text-[12px] text-muted">{item.where}</p>
              <p className="mt-2 text-[13.5px] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
        <p>
          A tree written for PanelUI works after changing the import, and the actions stay in your
          JavaScript whichever renderer runs them.
        </p>
      </DocSection>

      <DocSection section={install}>
        <p>Install the package with PanelUI and Expo UI:</p>
        <CodeBlock filename="Terminal" code={INSTALL} />
        <p>
          Set PanelUI up as its{' '}
          <ProseLink href="https://panelui.dev/docs/customization/theming">theming guide</ProseLink>{' '}
          describes: Uniwind in <Code>metro.config.js</Code>, a <Code>PanelUIProvider</Code> around
          the app, and the theme in your global CSS. PanelUI&rsquo;s menu is drawn with Tailwind
          classes, so the CSS also has to scan PanelUI&rsquo;s components; without that line the
          fallback menu has no layout.
        </p>
        <CodeBlock filename="global.css" code={GLOBAL_CSS} />
        <p>
          <Code>@expo/ui</Code> is optional: without it, iOS uses PanelUI&rsquo;s menu too. The
          Android glass is a native module that links on its own in a development or release build;
          there&rsquo;s no config plugin. Where it isn&rsquo;t linked, Android shows PanelUI&rsquo;s
          menu.
        </p>
      </DocSection>

      <DocSection section={usage}>
        <p>
          Give each row an <Code>icon</Code> for PanelUI&rsquo;s and the glass menu, and a{' '}
          <Code>systemImage</Code> (an SF Symbol name) for Apple&rsquo;s:
        </p>
        <CodeBlock filename="file-menu.tsx" code={USAGE} />
        <p>
          The trigger is your own control. On iOS it only draws, and Apple&rsquo;s menu takes the
          tap. Elsewhere the menu opens through the <Code>onPress</Code> it gives the trigger, so a
          trigger that is your own component has to pass <Code>onPress</Code> on to its pressable.
          Labels, radio groups and checkboxes work as in PanelUI:
        </p>
        <CodeBlock filename="sort-menu.tsx" code={SORT} />
        <p>
          A checkbox keeps the menu open by default, as in PanelUI; pass <Code>closeOnSelect</Code>{' '}
          to close it.
        </p>
      </DocSection>

      <DocSection section={context}>
        <p>
          <Code>ContextMenu</Code> opens when its trigger is held. On iOS it&rsquo;s Apple&rsquo;s
          context menu, which lifts the trigger above the rows; pass a{' '}
          <Code>ContextMenu.Preview</Code> with children to lift something else. On Android 13+ a
          long press opens the glass menu from the finger, with the content left in place; there is
          no lifted preview yet. Everywhere else it&rsquo;s PanelUI&rsquo;s.
        </p>
        <CodeBlock filename="photo-card.tsx" code={CONTEXT} />
        <p>
          <Code>Fab</Code> is PanelUI&rsquo;s floating action button. With <Code>glass</Code>, a{' '}
          <Code>Fab.Group</Code> opens Apple&rsquo;s menu on iOS and, on Android 13+, morphs from a
          clear glass button into the glass menu. Each <Code>Fab.Action</Code> is a row.
        </p>
        <CodeBlock filename="files.tsx" code={FAB} />
      </DocSection>

      <DocSection section={props}>
        <p>Three props on top of PanelUI&rsquo;s:</p>
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>
            <Code>systemImage</Code> on rows: the SF Symbol Apple&rsquo;s menu shows. It can&rsquo;t
            draw a React <Code>icon</Code>.
          </li>
          <li>
            <Code>glass</Code> on <Code>Menu.Content</Code>: options for the glass menu,{' '}
            <Code>{'{ trigger, morphOrigin, blur, tintColor, tintOpacity, jelly, speed }'}</Code>.
          </li>
          <li>
            <Code>renderer</Code> on <Code>Menu</Code> and <Code>ContextMenu</Code>:{' '}
            <Code>&apos;auto&apos;</Code> (the default), <Code>&apos;system&apos;</Code>,{' '}
            <Code>&apos;glass&apos;</Code> or <Code>&apos;panel&apos;</Code>.
          </li>
        </ul>
      </DocSection>

      <DocSection section={renderer}>
        <p>
          <Code>&apos;auto&apos;</Code> picks the native menu where it can run and PanelUI&rsquo;s
          where it can&rsquo;t. Turn the native menus off for one menu, or for the whole app:
        </p>
        <CodeBlock filename="app/_layout.tsx" code={RENDERER} />
      </DocSection>

      <DocSection section={support}>
        <div className="overflow-hidden rounded-[16px] bg-surface shadow-raised">
          <table className="w-full table-fixed text-left text-[13px]">
            <thead className="text-[12px] text-muted">
              <tr className="border-border border-b">
                <th scope="col" className="w-[34%] px-3 py-3 font-normal sm:px-4">
                  <span className="sr-only">Feature</span>
                </th>
                <th scope="col" className="px-3 py-3 font-normal sm:px-4">
                  System (iOS)
                </th>
                <th scope="col" className="px-3 py-3 font-normal sm:px-4">
                  Glass (Android 13+)
                </th>
                <th scope="col" className="px-3 py-3 font-normal sm:px-4">
                  Panel
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {FEATURES.map((row, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: a fixed list that never reorders.
                <tr key={index}>
                  <th
                    scope="row"
                    className="break-words px-3 py-3 align-top font-normal text-foreground sm:px-4"
                  >
                    {row.feature}
                  </th>
                  <td className="break-words px-3 py-3 align-top sm:px-4">
                    <Mark value={row.system} />
                  </td>
                  <td className="break-words px-3 py-3 align-top sm:px-4">
                    <Mark value={row.glass} />
                  </td>
                  <td className="break-words px-3 py-3 align-top sm:px-4">
                    <Mark value={row.panel} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>In development, each feature a renderer ignores is reported once.</p>
      </DocSection>

      <DocSection section={limits}>
        <ul className="flex list-disc flex-col gap-2 pl-5">
          <li>
            <strong>iOS owns its menu&rsquo;s open state.</strong> SwiftUI can&rsquo;t open a menu
            from code and doesn&rsquo;t say when one opens or closes, so <Code>open</Code>,{' '}
            <Code>defaultOpen</Code> and <Code>onOpenChange</Code> do nothing there, with a warning
            in development. Do the work in each row&rsquo;s <Code>onSelect</Code>.
          </li>
          <li>
            <strong>Rows need plain text labels.</strong> A menu whose row label is anything else
            uses PanelUI&rsquo;s menu, and so does a menu containing your own component that returns
            a part. Use the parts directly to get the native menus.
          </li>
          <li>
            <strong>
              Rows run <Code>onSelect</Code>, not <Code>onPress</Code>,
            </strong>{' '}
            in the native menus.
          </li>
        </ul>
      </DocSection>

      <DocSection section={credits}>
        <p>
          The Android glass is a fork of{' '}
          <ProseLink href="https://github.com/rit3zh/expo-glass-custom-menu">
            rit3zh/expo-glass-custom-menu
          </ProseLink>
          , under MIT. The API is PanelUI&rsquo;s (MIT), and the iOS mapping follows Expo&rsquo;s{' '}
          <Code>@expo/ui</Code> <Code>MenuView</Code> (MIT). Details are in the package&rsquo;s{' '}
          <ProseLink href={`${site.repo}/blob/main/packages/menu/NOTICE`}>NOTICE</ProseLink>; the
          design is in{' '}
          <ProseLink href={`${site.repo}/blob/main/docs/designs/menu.md`}>
            docs/designs/menu.md
          </ProseLink>
          .
        </p>
      </DocSection>
    </DocsPage>
  );
}
