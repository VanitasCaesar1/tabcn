// react-native-tabcn-location-share's demo: a chat with the location composer at the bottom.
// Send a request and "Sam" answers with live location a moment later; share yours and the
// + button carries a live dot until you stop.
import { router } from 'expo-router';
import { type ComponentRef, useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  darkPalette,
  type LocationAttachment,
  LocationBubble,
  LocationShareComposer,
  lightPalette,
  type WindowRect,
} from 'react-native-tabcn-location-share';

import { embed } from '@/embed';
import { Glyph, ICONS } from '@/scenes/kit';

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

export function LocationShareDemo() {
  const insets = useSafeAreaInsets();
  const dark = useColorScheme() === 'dark';
  const palette = dark ? darkPalette : lightPalette;
  const page = dark ? '#0c0c0e' : '#f6f6f8';
  const [messages, setMessages] = useState<Message[]>(START);
  const [sharing, setSharing] = useState<{ id: number; end: Date | null } | null>(null);
  const nextId = useRef(START.length + 1);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const replies = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => replies.current.forEach(clearTimeout), []);

  const add = (message: Omit<Message, 'id'>) => {
    const id = nextId.current++;
    setMessages((all) => [...all, { ...message, id }]);
    return id;
  };

  return (
    <View style={[styles.page, { backgroundColor: page }]}>
      <View
        style={[
          styles.header,
          { paddingTop: insets.top + 6, borderBottomColor: palette.border, backgroundColor: page },
        ]}
      >
        {embed ? (
          <View style={styles.backSpace} />
        ) : (
          <Pressable
            role="button"
            accessibilityLabel="Back"
            hitSlop={10}
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
            style={({ pressed }) => [styles.back, { opacity: pressed ? 0.6 : 1 }]}
          >
            <Glyph d={ICONS.back} color={palette.text} size={20} />
          </Pressable>
        )}
        <View style={styles.headerText}>
          <Text style={[styles.name, { color: palette.text }]}>Sam</Text>
          {sharing ? (
            <Text style={[styles.status, { color: palette.muted }]}>Sharing your location</Text>
          ) : null}
        </View>
        <View style={styles.backSpace} />
      </View>

      <KeyboardAvoidingView style={styles.flex} behavior="padding" keyboardVerticalOffset={0}>
        <ScrollView
          ref={scroll}
          // The sent bubble flies in from the composer, below the list's edge, so the list
          // doesn't clip.
          style={[styles.flex, styles.unclipped]}
          contentContainerStyle={styles.thread}
          keyboardDismissMode="interactive"
          onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}
        >
          {messages.map((m) => (
            <Animated.View
              key={m.id}
              layout={LinearTransition}
              entering={m.from ? undefined : FadeIn.duration(200)}
              style={[styles.row, m.mine ? styles.mine : styles.theirs]}
            >
              {m.attachment ? (
                <LocationBubble
                  attachment={m.attachment}
                  from={m.from}
                  ended={m.ended}
                  onStop={
                    m.mine && sharing?.id === m.id
                      ? () => {
                          setSharing(null);
                          setMessages((all) =>
                            all.map((x) => (x.id === m.id ? { ...x, ended: true } : x)),
                          );
                        }
                      : undefined
                  }
                />
              ) : null}
              {m.text ? (
                <View
                  style={[
                    styles.bubble,
                    m.mine
                      ? { backgroundColor: palette.primary }
                      : { backgroundColor: palette.surface, borderColor: palette.border },
                  ]}
                >
                  <Text style={[styles.text, { color: m.mine ? palette.onPrimary : palette.text }]}>
                    {m.text}
                  </Text>
                </View>
              ) : null}
            </Animated.View>
          ))}
        </ScrollView>

        <View
          style={[
            styles.composer,
            // Covers the thread, which doesn't clip (so the sent bubble can fly out of here).
            { paddingBottom: Math.max(insets.bottom, 10), backgroundColor: page },
          ]}
        >
          <LocationShareComposer
            sharing={sharing}
            onStopSharing={() => {
              const id = sharing?.id;
              setSharing(null);
              setMessages((all) => all.map((x) => (x.id === id ? { ...x, ended: true } : x)));
            }}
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
                    all.map((x) => (x.id === previous ? { ...x, ended: true } : x)),
                  );
                }
                setSharing({ id, end: attachment.end });
              }
              if (attachment?.kind === 'request') {
                replies.current.push(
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
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  unclipped: { overflow: 'visible' },
  flex: { flex: 1 },
  header: {
    zIndex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  back: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  backSpace: { width: 36 },
  headerText: { flex: 1, alignItems: 'center' },
  name: { fontSize: 16, fontWeight: '600' },
  status: { fontSize: 12, marginTop: 1 },
  thread: { padding: 14, gap: 8, flexGrow: 1, justifyContent: 'flex-end' },
  row: { maxWidth: '78%', gap: 4 },
  mine: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  theirs: { alignSelf: 'flex-start', alignItems: 'flex-start' },
  bubble: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 18,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'transparent',
  },
  text: { fontSize: 15, lineHeight: 20 },
  composer: { paddingHorizontal: 12, paddingTop: 6 },
});
