/**
 * react-native-tabcn-menu in a small Files screen: a sort menu with radio rows and checkboxes, a
 * ⋯ menu on every file with a submenu and a destructive row, and a photo you press and hold for
 * a context menu. Apple's menu draws it on iOS, PanelUI's on the web and on Android without the native module
 * (the site's live preview opens it with ?embed=1&design=menu), and the glass menu in an Android
 * 13+ build.
 *
 * File names are invented.
 */
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { PanelUIProvider } from 'panelui-native';
import {
  CameraIcon,
  CopyIcon,
  EllipsisIcon,
  FileIcon,
  FolderIcon,
  ListIcon,
  PencilIcon,
  PlusIcon,
  ShareNodesIcon,
  StarIcon,
  TrashIcon,
  UploadIcon,
} from 'panelui-native/icons';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import Animated, { FadeInDown, FadeOutDown, ReduceMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ContextMenu, Fab, Menu, useMenuRenderer } from 'react-native-tabcn-menu';

import { embed, notifyParent } from '@/embed';
import { Glyph, ICONS, num, type Palette, Photo, scenePalette, useSceneTop } from '@/scenes/kit';
import { FILES, POSTS } from '@/scenes/photos';

type SortKey = 'name' | 'date' | 'size';

interface File {
  id: string;
  name: string;
  kind: string;
  /** Days since it was edited, for sorting by date. */
  age: number;
  /** In kilobytes, for sorting by size. */
  kb: number;
  folder?: string;
}

const FILE_LIST: File[] = [
  { id: 'lease', name: 'Lease agreement.pdf', kind: 'PDF', age: 16, kb: 2_400 },
  { id: 'moodboard', name: 'Moodboard final.fig', kind: 'FIG', age: 18, kb: 18_600 },
  { id: 'budget', name: 'Budget 2027.xlsx', kind: 'XLS', age: 20, kb: 640 },
  { id: 'notes', name: 'Interview notes.docx', kind: 'DOC', age: 22, kb: 88 },
  { id: 'film', name: 'Launch film v3.mov', kind: 'MOV', age: 26, kb: 1_200_000 },
];

const FOLDERS = ['Projects', 'Photos', 'Invoices'] as const;

const SORTS: Record<SortKey, { label: string; compare: (a: File, b: File) => number }> = {
  name: { label: 'Name', compare: (a, b) => a.name.localeCompare(b.name) },
  date: { label: 'Date edited', compare: (a, b) => a.age - b.age },
  size: { label: 'Size', compare: (a, b) => b.kb - a.kb },
};

function size(kb: number) {
  if (kb >= 1_000_000) return `${(kb / 1_000_000).toFixed(1)} GB`;
  if (kb >= 1_000) return `${(kb / 1_000).toFixed(1)} MB`;
  return `${kb} KB`;
}

/** A short note at the bottom about what a row did, with Undo after a delete. */
interface Note {
  text: string;
  undo?: () => void;
}

export function MenuDemo() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const palette = scenePalette('files', scheme, undefined);
  const top = useSceneTop();
  const insets = useSafeAreaInsets();
  const { renderer } = useMenuRenderer();

  const [files, setFiles] = useState(FILE_LIST);
  const [sort, setSort] = useState<SortKey>('date');
  const [kinds, setKinds] = useState(true);
  const [favourite, setFavourite] = useState(false);
  const [note, setNote] = useState<Note | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // The site's live preview swaps its recording for this screen once it says it's ready.
  useEffect(() => notifyParent({ type: 'tabcn:ready' }), []);
  useEffect(() => () => clearTimeout(timer.current), []);

  const say = (next: Note) => {
    clearTimeout(timer.current);
    setNote(next);
    timer.current = setTimeout(() => setNote(null), next.undo ? 6000 : 2500);
  };

  const remove = (file: File) => {
    const before = files;
    setFiles(files.filter((f) => f.id !== file.id));
    say({ text: `“${file.name}” moved to Trash`, undo: () => setFiles(before) });
  };

  const move = (file: File, folder: string) => {
    setFiles(files.map((f) => (f.id === file.id ? { ...f, folder } : f)));
    say({ text: `Moved to ${folder}` });
  };

  const sorted = [...files].sort(SORTS[sort].compare);

  return (
    <PanelUIProvider background={false}>
      <View style={[styles.page, { backgroundColor: palette.background }]}>
        <ScrollView
          contentContainerStyle={{ paddingTop: top + 8, paddingBottom: insets.bottom + 96 }}
        >
          <View style={styles.bar}>
            {embed ? (
              <View />
            ) : (
              <Pressable
                role="button"
                accessibilityLabel="Back"
                hitSlop={10}
                onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
                style={[styles.round, { backgroundColor: palette.surface }]}
              >
                <Glyph d={ICONS.back} color={palette.text} size={20} />
              </Pressable>
            )}
            <SortMenu
              palette={palette}
              sort={sort}
              setSort={setSort}
              kinds={kinds}
              setKinds={setKinds}
            />
          </View>

          <Text style={[styles.title, { color: palette.text }]}>Documents</Text>
          <Text style={[styles.lede, { color: palette.subtle }]}>
            <Text style={num}>{files.length}</Text> files, by {SORTS[sort].label.toLowerCase()}
          </Text>

          {/* Margins go on a wrapper: Apple's context menu stretches its trigger's host. */}
          <View style={styles.featuredSlot}>
            <ContextMenu>
              <ContextMenu.Trigger style={styles.featured}>
                <Photo source={POSTS[0]} palette={palette} style={styles.featuredPhoto} />
                <LinearGradient
                  colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.5)']}
                  style={styles.featuredShade}
                />
                <View style={styles.featuredText}>
                  <Text style={styles.featuredTitle}>Fjord trip.jpg</Text>
                  <Text style={styles.featuredHint}>
                    {favourite ? 'Favourite · ' : ''}Press and hold
                  </Text>
                </View>
              </ContextMenu.Trigger>
              <ContextMenu.Content>
                <ContextMenu.Item
                  icon={<CopyIcon size={18} />}
                  systemImage="doc.on.doc"
                  onSelect={() => say({ text: 'Copied “Fjord trip.jpg”' })}
                >
                  Copy
                </ContextMenu.Item>
                <ContextMenu.Item
                  icon={<ShareNodesIcon size={18} />}
                  systemImage="square.and.arrow.up"
                  onSelect={() => say({ text: 'Link copied' })}
                >
                  Share
                </ContextMenu.Item>
                <ContextMenu.CheckboxItem
                  checked={favourite}
                  onCheckedChange={setFavourite}
                  closeOnSelect
                  systemImage="star"
                >
                  Favourite
                </ContextMenu.CheckboxItem>
              </ContextMenu.Content>
            </ContextMenu>
          </View>

          <View style={[styles.list, { backgroundColor: palette.surface }]}>
            {sorted.map((file, index) => (
              <FileRow
                key={file.id}
                file={file}
                kinds={kinds}
                palette={palette}
                last={index === sorted.length - 1}
                onSay={say}
                onMove={move}
                onRemove={remove}
              />
            ))}
            {sorted.length === 0 ? (
              <Text style={[styles.empty, { color: palette.subtle }]}>Trash has them all.</Text>
            ) : null}
          </View>

          <Text style={[styles.footnote, { color: palette.subtle }]}>
            Drawn by {RENDERER_NAMES[renderer]}.
          </Text>
        </ScrollView>

        {/* A glass FAB: Apple's menu on iOS, the glass menu grown out of the button on Android. */}
        <View style={[StyleSheet.absoluteFill, { bottom: insets.bottom }]} pointerEvents="box-none">
          <Fab.Group glass icon={<PlusIcon size={24} color="#ffffff" />} accessibilityLabel="New">
            <Fab.Action
              icon={<FolderIcon size={18} />}
              systemImage="folder.badge.plus"
              label="New folder"
              onPress={() => say({ text: 'Created a folder' })}
            />
            <Fab.Action
              icon={<UploadIcon size={18} />}
              systemImage="square.and.arrow.up"
              label="Upload"
              onPress={() => say({ text: 'Choose files to upload' })}
            />
            <Fab.Action
              icon={<CameraIcon size={18} />}
              systemImage="camera"
              label="Scan"
              onPress={() => say({ text: 'Scanning…' })}
            />
          </Fab.Group>
        </View>

        {note ? (
          <Animated.View
            entering={FadeInDown.duration(220).reduceMotion(ReduceMotion.System)}
            exiting={FadeOutDown.duration(150).reduceMotion(ReduceMotion.System)}
            style={[styles.note, { bottom: insets.bottom + 16, backgroundColor: palette.text }]}
            accessibilityLiveRegion="polite"
          >
            <Text numberOfLines={1} style={[styles.noteText, { color: palette.background }]}>
              {note.text}
            </Text>
            {note.undo ? (
              <Pressable
                role="button"
                hitSlop={10}
                onPress={() => {
                  note.undo?.();
                  setNote(null);
                }}
              >
                <Text style={[styles.noteUndo, { color: palette.background }]}>Undo</Text>
              </Pressable>
            ) : null}
          </Animated.View>
        ) : null}
      </View>
    </PanelUIProvider>
  );
}

const RENDERER_NAMES = {
  system: 'Apple’s menu',
  glass: 'the Liquid Glass menu',
  panel: 'PanelUI’s menu',
} as const;

function SortMenu({
  palette,
  sort,
  setSort,
  kinds,
  setKinds,
}: {
  palette: Palette;
  sort: SortKey;
  setSort: (sort: SortKey) => void;
  kinds: boolean;
  setKinds: (kinds: boolean) => void;
}) {
  return (
    <Menu>
      <Menu.Trigger>
        <RoundTrigger label="Sort and view" palette={palette}>
          <ListIcon size={20} color={palette.text} />
        </RoundTrigger>
      </Menu.Trigger>
      <Menu.Content align="end">
        <Menu.Label>Sort by</Menu.Label>
        <Menu.RadioGroup value={sort} onValueChange={(value) => setSort(value as SortKey)}>
          <Menu.RadioItem value="name" systemImage="textformat">
            Name
          </Menu.RadioItem>
          <Menu.RadioItem value="date" systemImage="calendar">
            Date edited
          </Menu.RadioItem>
          <Menu.RadioItem value="size" systemImage="internaldrive">
            Size
          </Menu.RadioItem>
        </Menu.RadioGroup>
        <Menu.Separator />
        <Menu.CheckboxItem checked={kinds} onCheckedChange={setKinds} systemImage="doc">
          Show file types
        </Menu.CheckboxItem>
      </Menu.Content>
    </Menu>
  );
}

function FileRow({
  file,
  kinds,
  palette,
  last,
  onSay,
  onMove,
  onRemove,
}: {
  file: File;
  kinds: boolean;
  palette: Palette;
  last: boolean;
  onSay: (note: Note) => void;
  onMove: (file: File, folder: string) => void;
  onRemove: (file: File) => void;
}) {
  const shown = kinds ? file.name : file.name.replace(/\.[^.]+$/, '');
  return (
    <View style={styles.row}>
      <View style={[styles.kind, { backgroundColor: palette.background }]}>
        {file.kind === 'MOV' ? (
          <Photo source={FILES[1]} palette={palette} style={styles.thumb} />
        ) : (
          <Text style={[styles.kindText, { color: palette.accent }]}>{file.kind}</Text>
        )}
      </View>
      <View style={styles.rowBody}>
        <Text numberOfLines={1} style={[styles.rowTitle, { color: palette.text }]}>
          {shown}
        </Text>
        <Text numberOfLines={1} style={[styles.rowMeta, num, { color: palette.subtle }]}>
          {file.folder ? `${file.folder} · ` : ''}
          {file.age} days ago · {size(file.kb)}
        </Text>
      </View>
      <Menu>
        <Menu.Trigger>
          <RoundTrigger label={`More for ${file.name}`} palette={palette} quiet>
            <EllipsisIcon size={20} color={palette.subtle} />
          </RoundTrigger>
        </Menu.Trigger>
        <Menu.Content align="end">
          <Menu.Item
            icon={<FileIcon size={18} />}
            systemImage="doc.text"
            description={`${file.kind} · ${size(file.kb)}`}
            onSelect={() => onSay({ text: `Opening “${file.name}”` })}
          >
            Open
          </Menu.Item>
          <Menu.Item
            icon={<PencilIcon size={18} />}
            systemImage="pencil"
            onSelect={() => onSay({ text: 'Rename isn’t part of the demo' })}
          >
            Rename
          </Menu.Item>
          <Menu.Item
            icon={<CopyIcon size={18} />}
            systemImage="plus.square.on.square"
            onSelect={() => onSay({ text: `Duplicated “${file.name}”` })}
          >
            Duplicate
          </Menu.Item>
          <Menu.Sub>
            <Menu.SubTrigger icon={<FolderIcon size={18} />} systemImage="folder">
              Move to
            </Menu.SubTrigger>
            <Menu.SubContent>
              {FOLDERS.map((folder) => (
                <Menu.Item
                  key={folder}
                  systemImage="folder"
                  disabled={file.folder === folder}
                  onSelect={() => onMove(file, folder)}
                >
                  {folder}
                </Menu.Item>
              ))}
            </Menu.SubContent>
          </Menu.Sub>
          <Menu.Item
            icon={<StarIcon size={18} />}
            systemImage="star"
            onSelect={() => onSay({ text: 'Added to Favourites' })}
          >
            Add to Favourites
          </Menu.Item>
          <Menu.Separator />
          <Menu.Item
            variant="destructive"
            icon={<TrashIcon size={18} />}
            systemImage="trash"
            onSelect={() => onRemove(file)}
          >
            Delete
          </Menu.Item>
        </Menu.Content>
      </Menu>
      {last ? null : <View style={[styles.separator, { backgroundColor: palette.background }]} />}
    </View>
  );
}

/**
 * A 36 pt round button for a menu's trigger. PanelUI's menu opens through the `onPress` it hands
 * its trigger, so that goes on to the Pressable; on iOS Apple's menu takes the tap itself.
 */
function RoundTrigger({
  label,
  palette,
  quiet,
  onPress,
  children,
}: {
  label: string;
  palette: Palette;
  quiet?: boolean;
  onPress?: () => void;
  children: ReactNode;
}) {
  return (
    <Pressable
      role="button"
      accessibilityLabel={label}
      hitSlop={6}
      onPress={onPress}
      style={({ pressed }) => [
        styles.round,
        { backgroundColor: quiet ? 'transparent' : palette.surface, opacity: pressed ? 0.6 : 1 },
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  round: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: 0.3,
    paddingHorizontal: 20,
    marginTop: 12,
  },
  lede: { fontSize: 15, paddingHorizontal: 20, marginTop: 2 },
  featuredSlot: { marginHorizontal: 16, marginTop: 20 },
  featured: {
    height: 190,
    borderRadius: 22,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },
  featuredPhoto: StyleSheet.absoluteFill,
  featuredShade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 96,
  },
  featuredText: { position: 'absolute', left: 16, bottom: 14, right: 16 },
  featuredTitle: { color: '#ffffff', fontSize: 17, fontWeight: '600' },
  featuredHint: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 2 },
  list: {
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 18,
    borderCurve: 'continuous',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingLeft: 14,
    paddingRight: 8,
    paddingVertical: 10,
  },
  kind: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  kindText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.4 },
  thumb: { width: 40, height: 40 },
  rowBody: { flex: 1, gap: 2 },
  rowTitle: { fontSize: 16, fontWeight: '500' },
  rowMeta: { fontSize: 13 },
  separator: {
    position: 'absolute',
    left: 66,
    right: 0,
    bottom: 0,
    height: StyleSheet.hairlineWidth,
  },
  empty: { fontSize: 15, padding: 20, textAlign: 'center' },
  footnote: { fontSize: 13, textAlign: 'center', marginTop: 20 },
  note: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderRadius: 16,
    borderCurve: 'continuous',
  },
  noteText: { flex: 1, fontSize: 15, fontWeight: '500' },
  noteUndo: { fontSize: 15, fontWeight: '700' },
});
