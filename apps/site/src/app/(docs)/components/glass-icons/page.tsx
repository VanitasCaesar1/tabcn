import type { Metadata } from 'next';
import { CodeBlock } from '@/components/code-block';
import { Code, DocSection, DocsPage } from '@/components/docs-page';
import { GlassIconsExplorer } from '@/components/glass-icons-explorer';
import { docs } from '@/lib/docs';
import { absoluteUrl, site } from '@/lib/site';

const page = docs.find((d) => d.href === '/components/glass-icons/') as (typeof docs)[number];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: absoluteUrl(page.href) },
};

const SECTIONS = [
  { id: 'explorer', title: 'Browse' },
  { id: 'install', title: 'Install' },
  { id: 'usage', title: 'Usage' },
  { id: 'props', title: 'Props' },
  { id: 'license', title: 'License' },
] as const;

const [explorer, install, usage, props, license] = SECTIONS;

const link =
  'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground';

const NATIVE_SNIPPET = `import { Search, ShieldCheck } from 'react-native-tabcn-glass-icons';
// Metro bundles the whole barrel. To ship only the icons you use, import each from its own path:
import { Sparkles } from 'react-native-tabcn-glass-icons/sparkles';

export function TabGlyphs() {
  return (
    <>
      <Search size={24} accessibilityLabel="Search" />
      <ShieldCheck size={24} />
      {/* blur={false} keeps long lists smooth on low-end Android */}
      <Sparkles size={24} blur={false} />
    </>
  );
}
`;

const WEB_SNIPPET = `import { BellDot, WalletCards } from 'react-native-tabcn-glass-icons/web';

export function HeaderIcons() {
  return (
    <>
      <BellDot size={24} title="Notifications" />
      <WalletCards size={24} glassOpacity={0.7} />
    </>
  );
}
`;

export default function GlassIconsPage() {
  return (
    <DocsPage href="/components/glass-icons/" sections={SECTIONS}>
      <DocSection section={explorer}>
        <p>
          Each icon is a dark base shape under a frosted glass layer with a bright rim. They read
          best on light and mid-grey surfaces; on near-black, the base fades into the background, so
          give dark-mode icons a raised tile. Pick an icon to see it on both, then copy its import
          or its SVG.
        </p>
        <GlassIconsExplorer />
      </DocSection>

      <DocSection section={install}>
        <p>
          Needs <Code>react-native-svg</Code> on React Native. On the web the <Code>/web</Code>{' '}
          entry renders plain <Code>&lt;svg&gt;</Code> and needs nothing else.
        </p>
        <CodeBlock
          filename="Terminal"
          code="bunx expo install react-native-tabcn-glass-icons react-native-svg"
        />
      </DocSection>

      <DocSection section={usage}>
        <p>
          Import from <Code>react-native-tabcn-glass-icons</Code> in Expo and React Native. On Expo
          web the same components render DOM <Code>&lt;svg&gt;</Code>. In Next.js or any React DOM
          app, import from <Code>react-native-tabcn-glass-icons/web</Code>. Names that would shadow
          a browser global carry an <Code>Icon</Code> suffix: <Code>ImageIcon</Code>,{' '}
          <Code>FileIcon</Code>, <Code>InfinityIcon</Code>.
        </p>
        <CodeBlock filename="TabGlyphs.tsx" code={NATIVE_SNIPPET} />
        <CodeBlock filename="HeaderIcons.tsx" code={WEB_SNIPPET} />
      </DocSection>

      <DocSection section={props}>
        <p>
          <Code>size</Code> sets width and height (default <Code>24</Code>). <Code>blur</Code>{' '}
          (default <Code>true</Code>) draws the frosted blur; <Code>false</Code> leaves it out.{' '}
          <Code>glassOpacity</Code> scales the glass layer from <Code>0</Code> to <Code>1</Code>.{' '}
          <Code>tint</Code> re-colours the dark base from a hex colour. <Code>colors</Code>{' '}
          re-colours any role (<Code>base</Code>, <Code>glass</Code>, <Code>rim</Code>,{' '}
          <Code>mark</Code>, <Code>markLight</Code>, <Code>markEdge</Code>), with two built-in
          presets (<Code>nightColors</Code> and <Code>paperColors</Code>) and CSS{' '}
          <Code>var(...)</Code> support on the web. <Code>title</Code> or{' '}
          <Code>accessibilityLabel</Code> names the icon for screen readers; without one the icon is
          decorative and hidden from them. Other props pass through to the underlying{' '}
          <Code>Svg</Code> or <Code>&lt;svg&gt;</Code>. There is no single <Code>color</Code> prop.
        </p>
      </DocSection>

      <DocSection section={license}>
        <p>
          The icons are{' '}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" className={link}>
            CC BY-SA 4.0
          </a>
          : use them in any app or site, free or paid. Credit tabcn where you credit other assets,
          such as an app’s acknowledgements screen, and share icons you change under the same
          license. Your own app’s code stays under whatever license you choose. The runtime code is
          MIT. Source and license files are in{' '}
          <a
            href={`${site.repo}/tree/main/packages/glass-icons`}
            target="_blank"
            rel="noreferrer"
            className={link}
          >
            packages/glass-icons
          </a>
          .
        </p>
      </DocSection>
    </DocsPage>
  );
}
