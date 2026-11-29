import { router } from 'expo-router';
import { memo, useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { GlassIconComponent } from 'react-native-tabcn-glass-icons';
import * as GlassIcons from 'react-native-tabcn-glass-icons';
import manifest from 'react-native-tabcn-glass-icons/manifest.json';

import { embed } from '@/embed';
import { Glyph, ICONS } from '@/scenes/kit';
import { useColors } from '@/use-colors';

type IconMeta = (typeof manifest.icons)[number];
type SurfaceMode = 'auto' | 'light' | 'dark';

const ICON_COMPONENTS = GlassIcons as unknown as Record<string, GlassIconComponent | undefined>;

const SURFACES: { id: SurfaceMode; label: string }[] = [
  { id: 'auto', label: 'Auto' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
];

const CATEGORIES: { name: string; count: number }[] = (() => {
  const counts = new Map<string, number>();
  for (const item of manifest.icons) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
})();

const IconCell = memo(function IconCell({
  item,
  tileBg,
  cardBg,
  borderColor,
  textColor,
  blur,
  onSelect,
}: {
  item: IconMeta;
  tileBg: string;
  cardBg: string;
  borderColor: string;
  textColor: string;
  blur: boolean;
  onSelect: (item: IconMeta) => void;
}) {
  const Icon = ICON_COMPONENTS[item.componentName];
  return (
    <Pressable
      role="button"
      accessibilityLabel={`${item.name}, ${item.category}`}
      onPress={() => onSelect(item)}
      style={({ pressed }) => [styles.cellWrap, { opacity: pressed ? 0.65 : 1 }]}
    >
      <View style={[styles.cellCard, { backgroundColor: cardBg, borderColor }]}>
        <View style={[styles.swatch, { backgroundColor: tileBg }]}>
          {Icon ? <Icon size={34} blur={blur} accessibilityLabel={item.name} /> : null}
        </View>
        <Text numberOfLines={1} style={[styles.cellLabel, { color: textColor }]}>
          {item.id}
        </Text>
      </View>
    </Pressable>
  );
});

export function GlassIconsDemo() {
  const colors = useColors();
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [surface, setSurface] = useState<SurfaceMode>('auto');
  const [blur, setBlur] = useState(true);
  const [selected, setSelected] = useState<IconMeta | null>(null);

  const effectiveSurface = surface === 'auto' ? scheme : surface;
  const tileBg = effectiveSurface === 'dark' ? '#141414' : '#ffffff';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return manifest.icons.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return `${item.name} ${item.id} ${item.componentName} ${item.category}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, category]);

  const SelectedIcon = selected ? ICON_COMPONENTS[selected.componentName] : undefined;

  return (
    <View style={[styles.page, { backgroundColor: colors.background }]}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={4}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        initialNumToRender={36}
        maxToRenderPerBatch={24}
        windowSize={7}
        removeClippedSubviews={Platform.OS === 'android'}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={[
          styles.listContent,
          { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 32 },
        ]}
        ListHeaderComponent={
          <View style={styles.header}>
            {embed ? null : (
              <Pressable
                role="button"
                accessibilityLabel="Back"
                hitSlop={10}
                onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
                style={({ pressed }) => [
                  styles.backBtn,
                  { backgroundColor: colors.card, borderColor: colors.border },
                  { opacity: pressed ? 0.65 : 1 },
                ]}
              >
                <Glyph d={ICONS.back} color={colors.text} size={18} />
                <Text style={[styles.backText, { color: colors.text }]}>tabcn</Text>
              </Pressable>
            )}

            <View style={styles.titleRow}>
              <Text style={[styles.title, { color: colors.text }]}>Glass Icons</Text>
              <Text style={[styles.counter, { color: colors.muted }]}>
                {filtered.length}/{manifest.count}
              </Text>
            </View>
            <Text style={[styles.lede, { color: colors.muted }]}>
              Dual-mode frosted glass icons for React Native and Web. Tap any icon to inspect light
              and dark contrast.
            </Text>

            <View style={[styles.search, { backgroundColor: colors.field }]}>
              <Glyph d={ICONS.search} color={colors.muted} size={17} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder={`Search ${manifest.count} icons`}
                placeholderTextColor={colors.muted}
                returnKeyType="search"
                autoCorrect={false}
                clearButtonMode="while-editing"
                accessibilityLabel="Search glass icons"
                style={[styles.searchInput, { color: colors.text }]}
              />
            </View>

            <View style={styles.controlsRow}>
              <View style={[styles.segment, { backgroundColor: colors.field }]}>
                {SURFACES.map((s) => {
                  const on = surface === s.id;
                  return (
                    <Pressable
                      key={s.id}
                      role="radio"
                      accessibilityState={{ selected: on }}
                      onPress={() => setSurface(s.id)}
                      style={[styles.segmentBtn, on ? { backgroundColor: colors.card } : null]}
                    >
                      <Text
                        style={[styles.segmentText, { color: on ? colors.text : colors.muted }]}
                      >
                        {s.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <Pressable
                role="switch"
                accessibilityState={{ checked: blur }}
                onPress={() => setBlur((v) => !v)}
                style={[
                  styles.blurChip,
                  {
                    backgroundColor: blur ? colors.text : colors.card,
                    borderColor: blur ? colors.text : colors.border,
                  },
                ]}
              >
                <Text style={[styles.blurText, { color: blur ? colors.background : colors.text }]}>
                  {blur ? 'Blur On' : 'Flat'}
                </Text>
              </Pressable>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.catScroll}
              contentContainerStyle={styles.catList}
            >
              <Pressable
                role="radio"
                accessibilityState={{ selected: category === 'All' }}
                onPress={() => setCategory('All')}
                style={[
                  styles.catChip,
                  category === 'All'
                    ? { backgroundColor: colors.text, borderColor: colors.text }
                    : { borderColor: colors.border },
                ]}
              >
                <Text
                  style={[
                    styles.catText,
                    { color: category === 'All' ? colors.background : colors.text },
                  ]}
                >
                  All
                </Text>
              </Pressable>
              {CATEGORIES.map((c) => {
                const on = category === c.name;
                return (
                  <Pressable
                    key={c.name}
                    role="radio"
                    accessibilityState={{ selected: on }}
                    onPress={() => setCategory(c.name)}
                    style={[
                      styles.catChip,
                      on
                        ? { backgroundColor: colors.text, borderColor: colors.text }
                        : { borderColor: colors.border },
                    ]}
                  >
                    <Text style={[styles.catText, { color: on ? colors.background : colors.text }]}>
                      {`${c.name} ${c.count}`}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        }
        renderItem={({ item }) => (
          <IconCell
            item={item}
            tileBg={tileBg}
            cardBg={colors.card}
            borderColor={colors.border}
            textColor={colors.muted}
            blur={blur}
            onSelect={setSelected}
          />
        )}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.muted }]}>
            No icons match “{query.trim()}”.
          </Text>
        }
      />

      <Modal
        visible={selected !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelected(null)}
      >
        <Pressable style={styles.backdrop} onPress={() => setSelected(null)}>
          <Pressable
            style={[styles.modalCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => {}}
          >
            {selected && SelectedIcon ? (
              <>
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleCol}>
                    <Text style={[styles.modalTitle, { color: colors.text }]}>{selected.name}</Text>
                    <Text style={[styles.modalMeta, { color: colors.muted }]}>
                      {`${selected.category} · ${selected.id}`}
                    </Text>
                  </View>
                  <Pressable
                    role="button"
                    accessibilityLabel="Close preview"
                    onPress={() => setSelected(null)}
                    style={[styles.closeBtn, { backgroundColor: colors.field }]}
                  >
                    <Text style={[styles.closeText, { color: colors.text }]}>Done</Text>
                  </Pressable>
                </View>

                <View style={styles.previewPair}>
                  <View
                    style={[styles.previewBox, styles.previewLight, { borderColor: colors.border }]}
                  >
                    <View style={styles.previewIcons}>
                      <SelectedIcon size={72} blur={blur} accessibilityLabel={selected.name} />
                      <SelectedIcon size={24} blur={blur} accessibilityLabel={selected.name} />
                    </View>
                    <Text style={styles.previewTagLight}>Light · 72px / 24px</Text>
                  </View>
                  <View
                    style={[styles.previewBox, styles.previewDark, { borderColor: colors.border }]}
                  >
                    <View style={styles.previewIcons}>
                      <SelectedIcon size={72} blur={blur} accessibilityLabel={selected.name} />
                      <SelectedIcon size={24} blur={blur} accessibilityLabel={selected.name} />
                    </View>
                    <Text style={styles.previewTagDark}>Dark · 72px / 24px</Text>
                  </View>
                </View>

                <View style={[styles.codeBox, { backgroundColor: colors.field }]}>
                  <Text selectable style={[styles.codeText, { color: colors.text }]}>
                    {`import { ${selected.componentName} } from 'react-native-tabcn-glass-icons';`}
                  </Text>
                </View>
              </>
            ) : null}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  listContent: { paddingHorizontal: 14 },
  header: { gap: 12, paddingBottom: 14 },
  backBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
    paddingLeft: 8,
    paddingRight: 12,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  backText: { fontSize: 15, fontWeight: '600' },
  titleRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  title: { fontSize: 32, fontWeight: '700', letterSpacing: 0.2 },
  counter: { fontSize: 14, fontWeight: '600', fontVariant: ['tabular-nums'] },
  lede: { fontSize: 14, lineHeight: 20, marginTop: -4 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 38,
    paddingHorizontal: 10,
    borderRadius: 11,
    borderCurve: 'continuous',
  },
  searchInput: { flex: 1, fontSize: 16, paddingVertical: 0, outlineStyle: 'none' } as object,
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  segment: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: 10,
    gap: 2,
  },
  segmentBtn: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8 },
  segmentText: { fontSize: 13, fontWeight: '600' },
  blurChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  blurText: { fontSize: 13, fontWeight: '600' },
  catScroll: { flexGrow: 0, marginHorizontal: -14 },
  catList: { gap: 7, paddingHorizontal: 14 },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  catText: { fontSize: 13, fontWeight: '500' },
  gridRow: { gap: 8, marginBottom: 8 },
  cellWrap: { flex: 1, maxWidth: '25%' },
  cellCard: {
    borderRadius: 12,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  swatch: {
    height: 62,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellLabel: {
    fontSize: 10,
    textAlign: 'center',
    paddingHorizontal: 4,
    paddingVertical: 5,
    fontWeight: '500',
  },
  empty: { fontSize: 15, textAlign: 'center', paddingVertical: 40 },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 18,
  },
  modalCard: {
    borderRadius: 18,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    gap: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  modalTitleCol: { flex: 1, gap: 2 },
  modalTitle: { fontSize: 19, fontWeight: '700' },
  modalMeta: { fontSize: 13, fontWeight: '500' },
  closeBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 },
  closeText: { fontSize: 13, fontWeight: '600' },
  previewPair: { flexDirection: 'row', gap: 10 },
  previewBox: {
    flex: 1,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingVertical: 18,
    paddingHorizontal: 10,
    alignItems: 'center',
    gap: 10,
  },
  previewLight: { backgroundColor: '#ffffff' },
  previewDark: { backgroundColor: '#141414' },
  previewIcons: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  previewTagLight: { fontSize: 11, fontWeight: '600', color: '#52525b' },
  previewTagDark: { fontSize: 11, fontWeight: '600', color: '#a1a1aa' },
  codeBox: { borderRadius: 10, padding: 12 },
  codeText: { fontSize: 12, fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },
});
