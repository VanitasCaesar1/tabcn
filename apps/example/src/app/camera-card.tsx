import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import { router, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { type ComponentRef, useEffect, useRef, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Shot } from 'react-native-tabcn-camera';
import { CameraCard, type CameraCardFrame } from 'react-native-tabcn-camera';

const THUMB = 88;
const TRAY = THUMB + 8;

const ROWS = [
  { label: 'Camera', icon: 'camera-outline' },
  { label: 'Photos', icon: 'image-outline' },
  { label: 'Files', icon: 'attach-outline' },
  { label: 'Plugins', icon: 'at-outline' },
  { label: 'Think harder', icon: 'timer-outline' },
] as const;

/**
 * The reference reproduction (Nathan Schroeder's ChatGPT attachment flow): a black chat with a
 * dark composer. + opens a glass menu above it. Camera morphs the menu into the camera card; one
 * tap on the shutter flies the frozen card into the composer's attachment slot.
 */
export default function CameraCardScreen() {
  const insets = useSafeAreaInsets();
  // The keyboard's height, from its own events: the composer rides on it.
  const [keyboard, setKeyboard] = useState(0);
  // While the camera is up the keyboard is lowered under it, but the composer keeps its place.
  const held = useRef(false);
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  useEffect(() => {
    const show = Keyboard.addListener('keyboardWillShow', (e) =>
      setKeyboard(e.endCoordinates.height),
    );
    const hide = Keyboard.addListener('keyboardWillHide', () => {
      if (!held.current) setKeyboard(0);
    });
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  const composer = useRef<ComponentRef<typeof View>>(null);
  const menu = useRef<ComponentRef<typeof View>>(null);
  // Where the composer was last measured, and the bottom padding it had then: the composer rides
  // on the keyboard, so a later keyboard change moves it by the padding's difference.
  const [composerAt, setComposerAt] = useState<{ frame: CameraCardFrame; pad: number } | null>(
    null,
  );
  const composerPad = keyboard > 0 ? keyboard + 8 : Math.max(insets.bottom, 8);
  const [from, setFrom] = useState<CameraCardFrame | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [flying, setFlying] = useState(false);
  const [shot, setShot] = useState<Shot | null>(null);
  const menuShown = useSharedValue(1);
  const menuStyle = useAnimatedStyle(() => ({
    opacity: menuShown.value,
    transform: [{ scale: 0.96 + 0.04 * menuShown.value }],
  }));

  const measureComposer = () => {
    composer.current?.measureInWindow((x, y, width, height) =>
      setComposerAt({ frame: { x, y, width, height }, pad: composerPad }),
    );
  };

  const openCamera = () => {
    composer.current?.measureInWindow((cx, cy, cw, ch) => {
      setComposerAt({ frame: { x: cx, y: cy, width: cw, height: ch }, pad: composerPad });
      menu.current?.measureInWindow((x, y, width, height) => {
        setFrom({ x, y, width, height });
        setFlying(false);
        held.current = true;
        Keyboard.dismiss();
        setOpen(true);
        menuShown.value = withTiming(0, { duration: 200 });
      });
    });
  };

  const close = () => {
    held.current = false;
    input.current?.focus();
    setOpen(false);
    menuShown.value = withTiming(1, { duration: 220 });
  };

  const taken = shot !== null || flying;
  const at = composerAt && {
    ...composerAt.frame,
    y: composerAt.frame.y - (composerPad - composerAt.pad),
  };
  // The composer opens up a tray row; the shot lands in its top-left slot.
  const slot = at && {
    x: at.x + 12,
    y: at.y - (taken ? TRAY : 0) + 12,
    width: THUMB,
    height: THUMB,
  };

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="light" />
      <View style={[styles.header, { paddingTop: insets.top + 6 }]}>
        <Pressable
          accessibilityLabel="Back"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          style={styles.headerBack}
        >
          <Ionicons name="chevron-back" size={20} color="#fff" />
        </Pressable>
        <Text style={styles.title}>Attachment Menu</Text>
        <View style={styles.headerBack0} />
      </View>
      <Pressable style={styles.chat} onPress={() => setMenuOpen(false)} />
      <View
        style={{
          paddingBottom: composerPad,
          paddingHorizontal: 12,
        }}
      >
        <View
          ref={composer}
          collapsable={false}
          style={[styles.composer, open && !flying && styles.covered]}
        >
          {taken ? (
            <View style={styles.tray}>
              {shot ? (
                <View style={styles.thumb}>
                  <Image
                    source={shot.preview ?? { uri: shot.uri }}
                    contentFit="cover"
                    style={StyleSheet.absoluteFill}
                  />
                  <Pressable
                    accessibilityLabel="Remove photo"
                    onPress={() => {
                      setShot(null);
                      setFlying(false);
                    }}
                    style={styles.remove}
                  >
                    <Ionicons name="close" size={11} color="#fff" />
                  </Pressable>
                </View>
              ) : null}
            </View>
          ) : null}
          <View style={styles.inputRow}>
            <Pressable
              accessibilityLabel="Add"
              onPress={() => setMenuOpen((m) => !m)}
              hitSlop={8}
              style={styles.plus}
            >
              <Ionicons name={menuOpen ? 'close' : 'add'} size={22} color="#fff" />
            </Pressable>
            <TextInput
              ref={input}
              autoFocus
              keyboardAppearance="dark"
              placeholder="Ask ChatGPT"
              placeholderTextColor="#8E8E93"
              style={styles.input}
            />
            <Ionicons name="mic-outline" size={20} color="#fff" />
            <View style={styles.send}>
              <Ionicons name="arrow-up" size={18} color="#000" />
            </View>
          </View>
          {menuOpen || open ? (
            <Animated.View
              ref={menu}
              collapsable={false}
              pointerEvents={open ? 'none' : 'auto'}
              style={[styles.menu, menuStyle]}
            >
              <BlurView
                tint="systemChromeMaterialDark"
                intensity={80}
                style={StyleSheet.absoluteFill}
              />
              {ROWS.map((row) => (
                <Pressable
                  key={row.label}
                  accessibilityRole="menuitem"
                  onPress={row.label === 'Camera' ? openCamera : () => setMenuOpen(false)}
                  style={styles.row}
                >
                  <Ionicons name={row.icon} size={20} color="#fff" />
                  <Text style={styles.rowText}>{row.label}</Text>
                </Pressable>
              ))}
            </Animated.View>
          ) : null}
        </View>
      </View>
      {from ? (
        <CameraCard
          from={from}
          open={open}
          scrimTop={insets.top + 6 + 44}
          shotTarget={slot ?? undefined}
          demoSource={require('../../assets/camera/demo.mp4')}
          onFlightStart={() => {
            // Measure before the keyboard and the tray row move the composer; later keyboard
            // changes shift the target by their padding delta.
            measureComposer();
            setFlying(true);
            held.current = false;
            input.current?.focus();
          }}
          onShot={(s) => {
            setShot(s);
            setOpen(false);
            setMenuOpen(false);
            menuShown.value = 1;
          }}
          onClose={() => {
            close();
            setMenuOpen(true);
          }}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 8,
    zIndex: 1,
  },
  headerBack: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBack0: { width: 32, height: 32 },
  title: { color: '#fff', fontSize: 15, fontWeight: '600' },
  chat: { flex: 1 },
  composer: {
    borderRadius: 28,
    borderCurve: 'continuous',
    backgroundColor: '#1C1C1E',
    padding: 12,
  },
  covered: { opacity: 0 },
  tray: { height: TRAY - 8, marginBottom: 8 },
  thumb: { width: THUMB, height: THUMB, borderRadius: 12, overflow: 'hidden' },
  remove: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 40 },
  plus: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  input: { flex: 1, color: '#fff', fontSize: 17, height: 40 },
  send: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menu: {
    position: 'absolute',
    left: 12,
    bottom: '100%',
    marginBottom: 8,
    width: 236,
    paddingVertical: 8,
    borderRadius: 28,
    borderCurve: 'continuous',
    overflow: 'hidden',
    backgroundColor: 'rgba(40,40,42,0.5)',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, height: 48, paddingHorizontal: 20 },
  rowText: { color: '#fff', fontSize: 16 },
});
