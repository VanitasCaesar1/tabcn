'use client';

import { motion } from 'motion/react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  darkPalette,
  type LocationAttachment,
  LocationBubble,
  LocationShareComposer,
  lightPalette,
  type WindowRect,
} from 'react-native-tabcn-location-share/web';
import { DesignPhone, type ScreenMedia } from './phone';

interface Message {
  id: number;
  mine: boolean;
  text?: string;
  attachment?: LocationAttachment;
  from?: WindowRect | null;
  ended?: boolean;
}

const START: Message[] = [
  { id: 1, mine: false, text: 'Are you close? The table’s ready' },
  { id: 2, mine: true, text: 'Parking now' },
  { id: 3, mine: false, text: 'Which entrance?' },
];

const DARK_QUERY = '(prefers-color-scheme: dark)';
function subscribe(onChange: () => void) {
  const media = matchMedia(DARK_QUERY);
  const observer = new MutationObserver(onChange);
  media.addEventListener('change', onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => {
    media.removeEventListener('change', onChange);
    observer.disconnect();
  };
}
function siteTheme(): 'light' | 'dark' {
  const stored = document.documentElement.dataset.theme;
  if (stored === 'light' || stored === 'dark') return stored;
  return matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

// The Location Share page's opening: the web build of the component, live in the page. Send a
// request and "Sam" answers with live location; share yours and stop it from the bubble or
// the + menu.
export function LocationShareShowcase({ iphone }: { iphone?: ScreenMedia }) {
  const scheme = useSyncExternalStore(subscribe, siteTheme, () => 'light' as const);
  const palette = scheme === 'dark' ? darkPalette : lightPalette;
  const [messages, setMessages] = useState<Message[]>(START);
  const [sharing, setSharing] = useState<{ id: number; end: Date | null } | null>(null);
  const nextId = useRef(START.length + 1);
  const thread = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll to the newest message whenever one arrives.
  useEffect(() => {
    thread.current?.scrollTo({ top: thread.current.scrollHeight, behavior: 'smooth' });
  }, [messages.length]);

  const add = (message: Omit<Message, 'id'>) => {
    const id = nextId.current++;
    setMessages((all) => [...all, { ...message, id }]);
    return id;
  };
  const stop = (id: number | undefined) => {
    setSharing(null);
    setMessages((all) => all.map((m) => (m.id === id ? { ...m, ended: true } : m)));
  };

  return (
    <div className="flex flex-wrap items-start justify-center gap-x-10 gap-y-8 rounded-[24px] bg-surface px-4 py-8 shadow-raised sm:px-8">
      {iphone?.video ? (
        <figure className="flex flex-col items-center gap-3">
          <DesignPhone media={iphone} className="w-[240px]" />
          <figcaption className="text-center text-[13px] text-muted">
            <span className="font-medium text-foreground">iPhone</span> · React Native
          </figcaption>
        </figure>
      ) : null}
      <figure className="flex w-full max-w-[340px] flex-col items-center gap-3">
        <div
          className="flex h-[520px] w-full max-w-[340px] flex-col overflow-hidden rounded-[28px] border border-border"
          style={{ background: scheme === 'dark' ? '#0c0c0e' : '#f6f6f8' }}
        >
          <div
            className="flex flex-col items-center py-3"
            style={{ borderBottom: `0.5px solid ${palette.border}` }}
          >
            <span className="text-[15px] font-semibold" style={{ color: palette.text }}>
              Sam
            </span>
            {sharing ? (
              <span className="text-[12px]" style={{ color: palette.muted }}>
                Sharing your location
              </span>
            ) : null}
          </div>
          <div ref={thread} className="flex flex-1 flex-col gap-2 overflow-y-auto p-3.5">
            <div className="flex-1" />
            {messages.map((m) => (
              <motion.div
                key={m.id}
                layout="position"
                initial={m.from ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex max-w-[78%] flex-col gap-1 ${m.mine ? 'items-end self-end' : 'items-start self-start'}`}
              >
                {m.attachment ? (
                  <LocationBubble
                    attachment={m.attachment}
                    from={m.from}
                    ended={m.ended}
                    palette={palette}
                    onStop={m.mine && sharing?.id === m.id ? () => stop(m.id) : undefined}
                  />
                ) : null}
                {m.text ? (
                  <div
                    className="rounded-[18px] px-[13px] py-2 text-[15px] leading-5"
                    style={
                      m.mine
                        ? { background: palette.primary, color: palette.onPrimary }
                        : {
                            background: palette.surface,
                            color: palette.text,
                            border: `0.5px solid ${palette.border}`,
                          }
                    }
                  >
                    {m.text}
                  </div>
                ) : null}
              </motion.div>
            ))}
          </div>
          <div className="px-3 pt-1.5 pb-3">
            <LocationShareComposer
              scheme={scheme}
              sharing={sharing}
              onStopSharing={() => stop(sharing?.id)}
              onPickPhotos={() => {}}
              onPickFiles={() => {}}
              onSend={({ text, attachment, from }) => {
                const id = add({
                  mine: true,
                  text: text || undefined,
                  attachment: attachment ?? undefined,
                  from,
                });
                if (attachment?.kind === 'live') {
                  // A new live share replaces the last one, which ends.
                  const previous = sharing?.id;
                  if (previous !== undefined) {
                    setMessages((all) =>
                      all.map((m) => (m.id === previous ? { ...m, ended: true } : m)),
                    );
                  }
                  setSharing({ id, end: attachment.end });
                }
                if (attachment?.kind === 'request') {
                  timers.current.push(
                    setTimeout(() => {
                      add({ mine: false, text: 'Here, sharing until I get there' });
                      add({
                        mine: false,
                        attachment: {
                          kind: 'live',
                          place: 'Park Slope',
                          end: new Date(Date.now() + 60 * 60_000),
                        },
                      });
                    }, 2400),
                  );
                }
              }}
            />
          </div>
        </div>
        <figcaption className="text-center text-[13px] text-muted">
          <span className="font-medium text-foreground">Live here</span> · the web build
        </figcaption>
      </figure>
    </div>
  );
}
