import { Image } from 'expo-image';
import { router, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { type ComponentRef, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Shot } from 'react-native-tabcn-camera';
import { CameraCard, type CameraCardFrame } from 'react-native-tabcn-camera';

const THUMB = 56;

/**
 * The reference reproduction: a dark chat screen whose composer's + opens the camera as a card
 * that grows out of the composer. Each photo shrinks into the composer's tray.
 */
export default function CameraCardScreen() {
  const insets = useSafeAreaInsets();
  const composer = useRef<ComponentRef<typeof View>>(null);
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const [frame, setFrame] = useState<CameraCardFrame | null>(null);
  const [open, setOpen] = useState(false);
  const [shots, setShots] = useState<Shot[]>([]);

  const show = () => {
    composer.current?.measureInWindow((x, y, width, height) => {
      setFrame({ x, y, width, height });
      setOpen(true);
      Keyboard.dismiss();
    });
  };

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="light" />
      <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}>
        <Text style={[styles.back, { marginTop: insets.top + 12 }]}>Back</Text>
      </Pressable>
      <View style={styles.chat}>
        <Text style={styles.hint}>What can I help with?</Text>
      </View>
      <KeyboardAvoidingView
        behavior="padding"
        style={{ paddingBottom: Math.max(insets.bottom, 12), paddingHorizontal: 12 }}
      >
        <View ref={composer} collapsable={false} style={[styles.composer, open && styles.covered]}>
          {shots.length > 0 ? (
            <View style={styles.tray}>
              {shots.map((shot) => (
                <View key={shot.timestamp} style={styles.thumb}>
                  <Image
                    source={shot.preview ?? { uri: shot.uri }}
                    contentFit="cover"
                    style={StyleSheet.absoluteFill}
                  />
                  <Pressable
                    accessibilityLabel="Remove photo"
                    onPress={() => setShots((all) => all.filter((s) => s !== shot))}
                    style={styles.remove}
                  >
                    <Text style={styles.removeText}>×</Text>
                  </Pressable>
                </View>
              ))}
            </View>
          ) : null}
          <TextInput
            ref={input}
            autoFocus
            keyboardAppearance="dark"
            placeholder="Ask anything"
            placeholderTextColor="#8E8E93"
            style={styles.input}
          />
          <Pressable accessibilityLabel="Add" onPress={show} style={styles.plus}>
            <Text style={styles.plusText}>+</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
      {frame ? (
        <CameraCard
          from={frame}
          open={open}
          shotTarget={{ x: frame.x + 12, y: frame.y + 12, width: THUMB, height: THUMB }}
          demoSource={require('../../assets/camera/demo.mp4')}
          onShot={(shot) => setShots((all) => [...all, shot])}
          onClose={() => {
            setOpen(false);
            input.current?.focus();
          }}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#212121' },
  back: { color: '#fff', fontSize: 17, marginLeft: 16 },
  chat: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  hint: { color: '#fff', fontSize: 22, fontWeight: '600' },
  composer: {
    minHeight: 100,
    borderRadius: 28,
    borderCurve: 'continuous',
    backgroundColor: '#2F2F2F',
    padding: 12,
    justifyContent: 'flex-end',
  },
  covered: { opacity: 0 },
  tray: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  thumb: { width: THUMB, height: THUMB, borderRadius: 8, overflow: 'hidden' },
  remove: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: { color: '#fff', fontSize: 13, lineHeight: 15 },
  input: { color: '#fff', fontSize: 17, height: 40, paddingHorizontal: 4 },
  plus: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusText: { color: '#fff', fontSize: 22, lineHeight: 24 },
});
