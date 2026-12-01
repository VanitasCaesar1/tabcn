import type { Metadata } from 'next';
import { CodeBlock } from '@/components/code-block';
import { Code, DocSection, DocsPage, ProseLink } from '@/components/docs-page';
import { LocationShareShowcase } from '@/components/location-share-showcase';
import { locationShareMedia } from '@/lib/components';
import { docs } from '@/lib/docs';
import { absoluteUrl, site } from '@/lib/site';

const page = docs.find((d) => d.href === '/components/location-share/') as (typeof docs)[number];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: absoluteUrl(page.href) },
};

const SOURCE = `${site.repo}/tree/main/packages/location-share`;

const SECTIONS = [
  { id: 'try', title: 'Try it' },
  { id: 'install', title: 'Install' },
  { id: 'native', title: 'React Native' },
  { id: 'web', title: 'Web' },
  { id: 'locate', title: 'Real locations' },
  { id: 'parts', title: 'The parts on their own' },
  { id: 'motion', title: 'Motion' },
  { id: 'credits', title: 'Credits' },
] as const;
const [tryIt, install, native, web, locate, parts, motion, credits] = SECTIONS;

const NATIVE_INSTALL =
  'npx expo install react-native-tabcn-location-share react-native-reanimated react-native-gesture-handler react-native-svg expo-haptics';
const WEB_INSTALL = 'npm install react-native-tabcn-location-share motion';

const NATIVE = `import { useState } from 'react';
import {
  LocationBubble,
  LocationShareComposer,
  type LocationAttachment,
  type WindowRect,
} from 'react-native-tabcn-location-share';

type Sent = { id: string; attachment: LocationAttachment; from: WindowRect | null };

export function Chat() {
  const [sent, setSent] = useState<Sent[]>([]);
  const [sharing, setSharing] = useState<{ end: Date | null } | null>(null);
  return (
    <>
      {sent.map((m) => (
        // \`from\` makes the bubble fly in from the composer.
        <LocationBubble key={m.id} attachment={m.attachment} from={m.from} />
      ))}
      <LocationShareComposer
        sharing={sharing}
        onStopSharing={() => setSharing(null)}
        onSend={({ text, attachment, from }) => {
          if (!attachment) return sendText(text);
          setSent((all) => [...all, { id: String(Date.now()), attachment, from }]);
          if (attachment.kind === 'live') setSharing({ end: attachment.end });
        }}
      />
    </>
  );
}
`;

const WEB = `import { useState } from 'react';
import {
  LocationBubble,
  LocationShareComposer,
  type LocationAttachment,
  type WindowRect,
} from 'react-native-tabcn-location-share/web';

type Sent = { id: string; attachment: LocationAttachment; from: WindowRect | null };

export function Chat() {
  const [sent, setSent] = useState<Sent[]>([]);
  return (
    <>
      {sent.map((m) => (
        // \`from\` makes the bubble fly in from the composer.
        <LocationBubble key={m.id} attachment={m.attachment} from={m.from} />
      ))}
      <LocationShareComposer
        onSend={({ attachment, from }) => {
          if (attachment) setSent((all) => [...all, { id: crypto.randomUUID(), attachment, from }]);
        }}
      />
    </>
  );
}
`;

const LOCATE_NATIVE = `import * as Location from 'expo-location';

async function locate(report: (accuracy: number) => void, signal: { aborted: boolean }) {
  const { granted } = await Location.requestForegroundPermissionsAsync();
  if (!granted) throw new Error('Location permission denied');
  const coarse = await Location.getLastKnownPositionAsync();
  if (coarse?.coords.accuracy) report(coarse.coords.accuracy);
  const fix = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
  if (signal.aborted) throw new Error('closed');
  const [place] = await Location.reverseGeocodeAsync(fix.coords);
  return {
    place: place?.district ?? place?.street ?? 'Current location',
    accuracy: fix.coords.accuracy ?? 20,
  };
}

<LocationShareComposer locate={locate} onSend={send} />
`;

const PARTS = `import { BlurText, LocatingMap, TimeRuler } from 'react-native-tabcn-location-share';

// React Native. On the web, import from 'react-native-tabcn-location-share/web' and write
// fontVariantNumeric: 'tabular-nums' in place of fontVariant.
<BlurText text={price} style={{ fontSize: 28, fontVariant: ['tabular-nums'] }} />
<TimeRuler now={now} steps={steps} onChange={setSteps} />
<LocatingMap state="locating" accuracy={accuracy} style={{ height: 160 }} />
`;

export default function LocationSharePage() {
  return (
    <DocsPage href="/components/location-share/" sections={SECTIONS}>
      <DocSection section={tryIt}>
        <p>
          A chat composer&rsquo;s whole location flow, as one surface that changes shape. The menu
          grows out of <Code>+</Code>; choose Location and it grows into a card while the Location
          icon grows into the map that finds you. Custom shrinks the map into the card&rsquo;s icon
          and brings in a ruler; Request or Start sharing lands the map in the composer as the
          attachment, and Send lifts it into the chat.
        </p>
        <LocationShareShowcase iphone={locationShareMedia} />
      </DocSection>

      <DocSection section={install}>
        <p>
          One package, two entries: the main entry for React Native (Reanimated 4, Gesture Handler,
          react-native-svg and expo-haptics) and <Code>/web</Code> for React DOM, built on{' '}
          <ProseLink href="https://motion.dev">Motion</ProseLink>. Install only what your platform
          needs.
        </p>
        <CodeBlock filename="React Native (Expo)" code={NATIVE_INSTALL} />
        <CodeBlock filename="Web (React)" code={WEB_INSTALL} />
      </DocSection>

      <DocSection section={native}>
        <p>
          <Code>onSend</Code> hands back the attachment and where its preview was on screen. Pass
          that as the sent bubble&rsquo;s <Code>from</Code> and it flies there. While you share,
          pass <Code>sharing</Code>: the <Code>+</Code> carries a blue dot and the menu leads with a
          Stop row. Needs a <Code>GestureHandlerRootView</Code> around the app.
        </p>
        <CodeBlock filename="chat.tsx" code={NATIVE} />
      </DocSection>

      <DocSection section={web}>
        <p>
          The web entry has the same props and the same motion, built on Motion. Escape closes
          what&rsquo;s open, arrow keys move through the menus and along the ruler, and a wheel or
          trackpad scrolls the ruler.
        </p>
        <CodeBlock filename="chat.tsx" code={WEB} />
      </DocSection>

      <DocSection section={locate}>
        <p>
          By default the card simulates a fix that lands on Prospect Heights. Pass{' '}
          <Code>locate</Code> to find the person for real: call <Code>report</Code> as the accuracy
          narrows, resolve with a place name, and stop when <Code>signal.aborted</Code> turns true.
          If it rejects (say, permission denied), the card says &ldquo;Location unavailable&rdquo;
          and Request still works. On the web, build it on <Code>navigator.geolocation</Code>. The
          map is drawn, not real; pass <Code>renderMap</Code> to put MapLibre or react-native-maps
          in the card.
        </p>
        <CodeBlock filename="locate.ts" code={LOCATE_NATIVE} />
      </DocSection>

      <DocSection section={parts}>
        <p>
          The pieces work on their own, on both platforms: <Code>BlurText</Code> swaps only the
          characters that change, each with a blur, which suits prices, timers and counts.{' '}
          <Code>TimeRuler</Code> picks a time in quarter hours up to a week out.{' '}
          <Code>LocatingMap</Code> draws the map and dot at any size (it crops rather than scales,
          so it can morph), and <Code>LocationBubble</Code> is the chat card. The time helpers (
          <Code>describeEnd</Code>, <Code>untilLabel</Code>, <Code>presets</Code>) are exported too.
        </p>
        <CodeBlock filename="parts.tsx" code={PARTS} />
      </DocSection>

      <DocSection section={motion}>
        <p>
          The motion follows tabcn&rsquo;s: a critically damped spring for things that move and
          resize, a 200 ms ease-out for fades, and exits at about 70% of the enter time. The card
          springs with a little give as it grows out of the composer. The ruler follows the finger,
          keeps a flick&rsquo;s speed and settles on a quarter hour, with a haptic tick at each one
          on a phone. With reduce motion on, the streaks, pulses and blurs are left out.
        </p>
      </DocSection>

      <DocSection section={credits}>
        <p>
          The flow follows a concept that{' '}
          <ProseLink href="https://x.com/kshvbgde/status/2127309170450010159">
            kshvbgde shared on X
          </ProseLink>
          . The code, the drawn map and the glyphs were written for tabcn. The source is in{' '}
          <ProseLink href={SOURCE}>packages/location-share</ProseLink>.
        </p>
      </DocSection>
    </DocsPage>
  );
}
