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
import {
  Button,
  nativeGlassAvailable,
  Slider,
  Switch,
  Tabs,
  ToggleButton,
  ToggleButtonGroup,
} from 'react-native-tabcn-glass';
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
  const [view, setView] = useState('map');
  const [brightness, setBrightness] = useState(60);
  const [marks, setMarks] = useState<string[]>(['bold']);
  const [saved, setSaved] = useState(false);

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
          <Text style={styles.heading}>More controls</Text>
          <View style={[styles.card, styles.controls]}>
            <Tabs glass variant="segmented" value={view} onValueChange={setView} defaultValue="map">
              <Tabs.List>
                <Tabs.Trigger value="map">Map</Tabs.Trigger>
                <Tabs.Trigger value="transit">Transit</Tabs.Trigger>
                <Tabs.Trigger value="satellite">Satellite</Tabs.Trigger>
              </Tabs.List>
              <Tabs.Content value="map">
                <Text style={styles.panelText}>Streets and places.</Text>
              </Tabs.Content>
              <Tabs.Content value="transit">
                <Text style={styles.panelText}>Lines, stops and times.</Text>
              </Tabs.Content>
              <Tabs.Content value="satellite">
                <Text style={styles.panelText}>Imagery from above.</Text>
              </Tabs.Content>
            </Tabs>
            <View style={styles.sliderRow}>
              <Text style={styles.settingLabel}>Brightness</Text>
              <Text style={styles.value}>{Math.round(brightness)}%</Text>
            </View>
            <Slider
              glass
              label="Brightness"
              min={0}
              max={100}
              step={1}
              value={brightness}
              onValueChange={setBrightness}
            />
            <View style={styles.toggles}>
              <ToggleButtonGroup
                glass
                selectionMode="multiple"
                value={marks}
                onValueChange={setMarks}
              >
                <ToggleButton id="bold">Bold</ToggleButton>
                <ToggleButton id="italic">Italic</ToggleButton>
                <ToggleButton id="underline">Underline</ToggleButton>
              </ToggleButtonGroup>
              <ToggleButton
                glass
                iconOnly
                systemImage="heart"
                accessibilityLabel="Save"
                selected={saved}
                onSelectedChange={setSaved}
              >
                <HeartIcon size={18} />
              </ToggleButton>
            </View>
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
  controls: { paddingVertical: 16, gap: 12 },
  panelText: { fontSize: 15, color: '#52525b' },
  sliderRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  value: { fontSize: 17, color: '#52525b', fontVariant: ['tabular-nums'] },
  toggles: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
