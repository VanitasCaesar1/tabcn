/**
 * react-native-tabcn-glass over a photo: glass buttons floating on the image, the same buttons
 * without glass underneath for comparison, and (later) glass switches. Apple's glass draws them on
 * iOS 26, the shared glass engine on Android 13+, PanelUI's own buttons elsewhere.
 */
import { router } from 'expo-router';
import { PanelUIProvider } from 'panelui-native';
import { BookmarkIcon, ChevronLeftIcon, HeartIcon } from 'panelui-native/icons';
import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, nativeGlassAvailable, Switch } from 'react-native-tabcn-glass';
import { embed, notifyParent } from '@/embed';
import { POSTS } from '@/scenes/photos';

const FILTERS = ['All', 'Brunch', 'Dinner', 'Rooftop', 'Late night', 'Outdoor', 'Vegetarian'];

export function GlassDemo() {
  const insets = useSafeAreaInsets();
  const [presses, setPresses] = useState(0);
  const [liked, setLiked] = useState(false);
  const [active, setActive] = useState('All');
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(false);
  const [airplane, setAirplane] = useState(false);

  useEffect(() => {
    notifyParent({ type: 'tabcn:ready' });
  }, []);

  return (
    <PanelUIProvider background={false}>
      <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
        <View style={styles.hero}>
          <Image source={POSTS[2]} style={StyleSheet.absoluteFill} resizeMode="cover" />
          <View style={[styles.topBar, { top: insets.top + 8 }]}>
            {embed ? (
              <View />
            ) : (
              <Button
                glass
                variant="secondary"
                size="icon"
                accessibilityLabel="Back"
                onPress={() => router.back()}
              >
                <ChevronLeftIcon size={22} />
              </Button>
            )}
            <View style={styles.topActions}>
              <Button
                glass
                variant="secondary"
                size="icon"
                accessibilityLabel={liked ? 'Unlike' : 'Like'}
                onPress={() => setLiked((value) => !value)}
              >
                <HeartIcon size={20} />
              </Button>
              <Button glass variant="secondary" size="icon" accessibilityLabel="Save">
                <BookmarkIcon size={20} />
              </Button>
            </View>
          </View>
          {/* Glass in a scroll view: the chips are cut at the row's edges, not drawn past them. */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.chips}
            contentContainerStyle={styles.chipsContent}
          >
            {FILTERS.map((filter) => (
              <Button
                key={filter}
                glass
                size="sm"
                variant={filter === active ? 'primary' : 'secondary'}
                onPress={() => setActive(filter)}
              >
                {filter}
              </Button>
            ))}
          </ScrollView>
          <View style={styles.heroActions}>
            <Button glass variant="secondary" onPress={() => setPresses((count) => count + 1)}>
              Details
            </Button>
            <Button glass variant="primary" onPress={() => setPresses((count) => count + 1)}>
              Book a table
            </Button>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Settings</Text>
          <View style={styles.card}>
            <SettingRow label="Wi-Fi" value={wifi} onValueChange={setWifi} />
            <SettingRow label="Bluetooth" value={bluetooth} onValueChange={setBluetooth} />
            <SettingRow label="Airplane mode" value={airplane} onValueChange={setAirplane} last />
          </View>
          <Text style={styles.heading}>Without glass</Text>
          <View style={styles.row}>
            <Button variant="secondary">Details</Button>
            <Button variant="primary">Book a table</Button>
          </View>
          <Text style={styles.note}>
            {nativeGlassAvailable ? 'Drawn by the Android glass engine.' : 'Glass by the platform.'}{' '}
            Pressed {presses} {presses === 1 ? 'time' : 'times'}.
          </Text>
        </View>
      </ScrollView>
    </PanelUIProvider>
  );
}

function SettingRow({
  label,
  value,
  onValueChange,
  last = false,
}: {
  label: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  last?: boolean;
}) {
  return (
    <View style={[styles.settingRow, !last && styles.settingDivider]}>
      <Text style={styles.settingLabel}>{label}</Text>
      <Switch glass label={label} value={value} onValueChange={onValueChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f4f4f5' },
  hero: { height: 520, overflow: 'hidden' },
  topBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  topActions: { flexDirection: 'row', gap: 12 },
  chips: { position: 'absolute', left: 24, right: 24, bottom: 92 },
  chipsContent: { gap: 8, paddingVertical: 8 },
  heroActions: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 24,
    flexDirection: 'row',
    gap: 12,
  },
  section: { padding: 20, gap: 12 },
  heading: { fontSize: 20, fontWeight: '700', color: '#09090b' },
  row: { flexDirection: 'row', gap: 12 },
  note: { fontSize: 14, color: '#52525b' },
  card: { backgroundColor: '#ffffff', borderRadius: 20, paddingHorizontal: 16 },
  settingRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingDivider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#e4e4e7' },
  settingLabel: { fontSize: 17, color: '#09090b' },
});
