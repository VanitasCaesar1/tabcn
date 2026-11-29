/**
 * react-native-tabcn-glass over a photo: glass buttons floating on the image, the same buttons
 * without glass underneath for comparison, and (later) glass switches. Apple's glass draws them on
 * iOS 26, the shared glass engine on Android 13+, PanelUI's own buttons elsewhere.
 */
import { router } from 'expo-router';
import { PanelUIProvider } from 'panelui-native';
import { BookmarkIcon, ChevronLeftIcon, HeartIcon } from 'panelui-native/icons';
import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BottomSheet,
  Button,
  Dialog,
  Glass,
  NumberInput,
  nativeGlassAvailable,
  Popover,
  SearchBar,
  Select,
  Slider,
  Switch,
  Tabs,
  ToggleButton,
  ToggleButtonGroup,
} from 'react-native-tabcn-glass';
import { embed, notifyParent } from '@/embed';
import { POSTS } from '@/scenes/photos';

/** iOS's grouped-list colours, so the comparison with Apple's controls is like for like. */
const PALETTES = {
  light: {
    page: '#F2F2F7',
    card: '#FFFFFF',
    text: '#000000',
    secondary: 'rgba(60, 60, 67, 0.6)',
    separator: 'rgba(60, 60, 67, 0.29)',
  },
  dark: {
    page: '#000000',
    card: '#1C1C1E',
    text: '#FFFFFF',
    secondary: 'rgba(235, 235, 245, 0.6)',
    separator: 'rgba(84, 84, 88, 0.65)',
  },
} as const;
type Palette = (typeof PALETTES)[keyof typeof PALETTES];

const DISHES = [
  ['Shakshuka', 'Eggs baked in tomato and pepper, feta, sourdough', '14'],
  ['Ricotta pancakes', 'Honeycomb butter, berries', '13'],
  ['Mushrooms on toast', 'Garlic, thyme, crème fraîche', '12'],
  ['Smoked salmon bagel', 'Cream cheese, capers, dill', '13'],
  ['Granola', 'Yoghurt, poached rhubarb', '9'],
  ['Halloumi burger', 'Harissa mayo, pickled onion, fries', '16'],
  ['Caesar salad', 'Grilled chicken, anchovy, parmesan', '15'],
  ['Fish tacos', 'Lime slaw, chipotle, coriander', '16'],
  ['Chocolate tart', 'Sea salt, crème fraîche', '8'],
  ['Affogato', 'Vanilla ice cream, espresso', '6'],
] as const;

const FILTERS = ['All', 'Brunch', 'Dinner', 'Rooftop', 'Late night', 'Outdoor', 'Vegetarian'];

export function GlassDemo() {
  const insets = useSafeAreaInsets();
  const colors = PALETTES[useColorScheme() === 'dark' ? 'dark' : 'light'];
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
  const [query, setQuery] = useState('');
  const [confirming, setConfirming] = useState(false);
  const [seating, setSeating] = useState<string | undefined>('indoor');
  const [guests, setGuests] = useState(2);
  const [request, setRequest] = useState('');

  useEffect(() => {
    notifyParent({ type: 'tabcn:ready' });
  }, []);

  return (
    <PanelUIProvider background={false}>
      <ScrollView
        style={[styles.page, { backgroundColor: colors.page }]}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
      >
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
                systemImage="chevron.left"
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
                systemImage={liked ? 'heart.fill' : 'heart'}
                onPress={() => setLiked((value) => !value)}
              >
                <HeartIcon size={20} />
              </Button>
              <Button
                glass
                variant="secondary"
                size="icon"
                accessibilityLabel="Save"
                systemImage="bookmark"
              >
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
          {/* A glass search field and a glass card over the photo. */}
          <View style={[styles.search, { top: insets.top + 68 }]}>
            <SearchBar glass placeholder="Search places" value={query} onChangeText={setQuery} />
          </View>
          <Glass radius={20} className="gap-0.5 px-4 py-3" style={styles.infoCard}>
            <Text style={[styles.infoTitle, { color: colors.text }]}>Café Lumen</Text>
            <Text style={[styles.infoDetail, { color: colors.secondary }]}>
              Open until 23:00 · 0.4 km
            </Text>
          </Glass>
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
          <Text style={[styles.heading, { color: colors.text }]}>Settings</Text>
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <SettingRow colors={colors} label="Wi-Fi" value={wifi} onValueChange={setWifi} />
            <SettingRow
              colors={colors}
              label="Bluetooth"
              value={bluetooth}
              onValueChange={setBluetooth}
            />
            <SettingRow
              colors={colors}
              label="Airplane mode"
              value={airplane}
              onValueChange={setAirplane}
              last
            />
          </View>
          <Text style={[styles.heading, { color: colors.text }]}>More controls</Text>
          <View style={[styles.card, styles.controls, { backgroundColor: colors.card }]}>
            <Tabs glass variant="segmented" value={view} onValueChange={setView} defaultValue="map">
              <Tabs.List>
                <Tabs.Trigger value="map">Map</Tabs.Trigger>
                <Tabs.Trigger value="transit">Transit</Tabs.Trigger>
                <Tabs.Trigger value="satellite">Satellite</Tabs.Trigger>
              </Tabs.List>
              <Tabs.Content value="map">
                <Text style={[styles.panelText, { color: colors.secondary }]}>
                  Streets and places.
                </Text>
              </Tabs.Content>
              <Tabs.Content value="transit">
                <Text style={[styles.panelText, { color: colors.secondary }]}>
                  Lines, stops and times.
                </Text>
              </Tabs.Content>
              <Tabs.Content value="satellite">
                <Text style={[styles.panelText, { color: colors.secondary }]}>
                  Imagery from above.
                </Text>
              </Tabs.Content>
            </Tabs>
            <View style={styles.sliderRow}>
              <Text style={[styles.settingLabel, { color: colors.text }]}>Brightness</Text>
              <Text style={[styles.value, { color: colors.secondary }]}>
                {Math.round(brightness)}%
              </Text>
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
          <Text style={[styles.heading, { color: colors.text }]}>Booking</Text>
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <View
              style={[
                styles.settingRow,
                styles.settingDivider,
                { borderBottomColor: colors.separator },
              ]}
            >
              <Text style={[styles.settingLabel, { color: colors.text }]}>Seating</Text>
              <Select glass value={seating} onValueChange={setSeating} placeholder="Choose">
                <Select.Group label="Inside">
                  <Select.Item value="indoor" label="Dining room" />
                  <Select.Item value="bar" label="At the bar" />
                </Select.Group>
                <Select.Group label="Outside">
                  <Select.Item value="terrace" label="Terrace" />
                  <Select.Item value="rooftop" label="Rooftop" disabled />
                </Select.Group>
              </Select>
            </View>
            <View style={[styles.stepperRow, { borderBottomColor: colors.separator }]}>
              <NumberInput
                glass
                label="Guests"
                min={1}
                max={12}
                value={guests}
                onValueChange={setGuests}
              />
            </View>
            <View style={styles.settingRow}>
              <Text style={[styles.settingLabel, { color: colors.text }]}>Opening hours</Text>
              <Popover glass>
                <Popover.Trigger>
                  <Button glass variant="secondary" size="sm">
                    Today
                  </Button>
                </Popover.Trigger>
                <Popover.Content placement="bottom" align="end" width={264}>
                  <Popover.Title>Open until 23:00</Popover.Title>
                  <Popover.Description>
                    Kitchen closes at 22:00. Brunch on weekends from 9:00.
                  </Popover.Description>
                </Popover.Content>
              </Popover>
            </View>
            <View
              style={[
                styles.settingRow,
                styles.settingTopDivider,
                { borderTopColor: colors.separator },
              ]}
            >
              <Text style={[styles.settingLabel, { color: colors.text }]}>Menu</Text>
              <BottomSheet glass snapPoints={['half', 'full']}>
                <BottomSheet.Trigger>
                  <Button glass variant="secondary" size="sm">
                    View
                  </Button>
                </BottomSheet.Trigger>
                <BottomSheet.Content>
                  <BottomSheet.Header
                    title="Today's menu"
                    description="Brunch until 15:00, then lunch"
                  />
                  <BottomSheet.Body>
                    {DISHES.map(([name, detail, price]) => (
                      <View
                        key={name}
                        style={[styles.dish, { borderBottomColor: colors.separator }]}
                      >
                        <View style={styles.dishText}>
                          <Text style={[styles.settingLabel, { color: colors.text }]}>{name}</Text>
                          <Text style={[styles.panelText, { color: colors.secondary }]}>
                            {detail}
                          </Text>
                        </View>
                        <Text style={[styles.value, { color: colors.text }]}>£{price}</Text>
                      </View>
                    ))}
                  </BottomSheet.Body>
                </BottomSheet.Content>
              </BottomSheet>
            </View>
            <View
              style={[
                styles.settingRow,
                styles.settingTopDivider,
                { borderTopColor: colors.separator },
              ]}
            >
              <Text style={[styles.settingLabel, { color: colors.text }]}>House rules</Text>
              <BottomSheet glass>
                <BottomSheet.Trigger>
                  <Button glass variant="secondary" size="sm">
                    Read
                  </Button>
                </BottomSheet.Trigger>
                <BottomSheet.Content>
                  <BottomSheet.Header
                    title="House rules"
                    description="We keep your table for 15 minutes. Dogs are welcome on the terrace. Tables of 7 or more get a set menu."
                  />
                </BottomSheet.Content>
              </BottomSheet>
            </View>
            <View
              style={[
                styles.settingRow,
                styles.settingTopDivider,
                { borderTopColor: colors.separator },
              ]}
            >
              <Text style={[styles.settingLabel, { color: colors.text }]}>Requests</Text>
              <BottomSheet glass>
                <BottomSheet.Trigger>
                  <Button glass variant="secondary" size="sm">
                    Add
                  </Button>
                </BottomSheet.Trigger>
                <BottomSheet.Content>
                  <BottomSheet.Header title="Special requests" />
                  <TextInput
                    value={request}
                    onChangeText={setRequest}
                    placeholder="Allergies, a birthday, a high chair"
                    placeholderTextColor={colors.secondary}
                    style={[
                      styles.requestField,
                      { color: colors.text, borderColor: colors.separator },
                    ]}
                  />
                </BottomSheet.Content>
              </BottomSheet>
            </View>
          </View>
          <Dialog open={confirming} onOpenChange={setConfirming}>
            <Dialog.Trigger>
              <Button glass variant="destructive">
                Cancel booking
              </Button>
            </Dialog.Trigger>
            <Dialog.Content glass>
              <Dialog.Title>Cancel your booking?</Dialog.Title>
              <Dialog.Description>
                Café Lumen keeps your table for 15 minutes after this.
              </Dialog.Description>
              <Dialog.Actions>
                <Dialog.Action>Keep it</Dialog.Action>
                <Dialog.Action variant="destructive">Cancel</Dialog.Action>
              </Dialog.Actions>
            </Dialog.Content>
          </Dialog>
          <Text style={[styles.heading, { color: colors.text }]}>Without glass</Text>
          <View style={styles.row}>
            <Button variant="secondary">Details</Button>
            <Button variant="primary">Book a table</Button>
          </View>
          <Text style={[styles.note, { color: colors.secondary }]}>
            {nativeGlassAvailable ? 'Drawn by the Android glass engine.' : 'Glass by the platform.'}{' '}
            Pressed {presses} {presses === 1 ? 'time' : 'times'}.
          </Text>
        </View>
      </ScrollView>
    </PanelUIProvider>
  );
}

function SettingRow({
  colors,
  label,
  value,
  onValueChange,
  last = false,
}: {
  colors: Palette;
  label: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  last?: boolean;
}) {
  return (
    <View
      style={[
        styles.settingRow,
        !last && [styles.settingDivider, { borderBottomColor: colors.separator }],
      ]}
    >
      <Text style={[styles.settingLabel, { color: colors.text }]}>{label}</Text>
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
  search: { position: 'absolute', left: 16, right: 16 },
  infoCard: { position: 'absolute', left: 16, top: 200 },
  infoTitle: { fontSize: 17, fontWeight: '600' },
  infoDetail: { fontSize: 14 },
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
  settingTopDivider: { borderTopWidth: StyleSheet.hairlineWidth },
  dish: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  dishText: { flex: 1, gap: 2 },
  requestField: {
    minHeight: 44,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 17,
  },
  settingDivider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#e4e4e7' },
  settingLabel: { fontSize: 17, color: '#09090b' },
  controls: { paddingVertical: 16, gap: 12 },
  stepperRow: {
    minHeight: 52,
    justifyContent: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  panelText: { fontSize: 15, color: '#52525b' },
  sliderRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  value: { fontSize: 17, color: '#52525b', fontVariant: ['tabular-nums'] },
  toggles: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
