/**
 * A plain page for the weekly menu check (`maestro/menu.yaml`, run by
 * `.github/workflows/menu-weekly.yml`), opened with `seek://menu-check`. It shows which renderer
 * react-native-tabcn-menu chose and the last row chosen, so the flow can assert both.
 */
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ContextMenu, Menu, useMenuRenderer } from 'react-native-tabcn-menu';

export default function MenuCheck() {
  const { renderer } = useMenuRenderer();
  const [last, setLast] = useState('none');
  const [pinned, setPinned] = useState(false);
  const [view, setView] = useState('grid');
  const [open, setOpen] = useState('closed');

  return (
    <View style={styles.page}>
      <Text style={styles.text}>renderer: {renderer}</Text>
      <Text style={styles.text}>last: {last}</Text>
      <Text style={styles.text}>pinned: {pinned ? 'yes' : 'no'}</Text>
      <Text style={styles.text}>view: {view}</Text>
      {/* Apple's menu never reports opening or closing, and warns when asked to. */}
      <Text style={styles.text}>options: {renderer === 'system' ? 'not reported' : open}</Text>
      <Menu>
        <Menu.Trigger>
          <Pressable accessibilityRole="button" style={styles.button}>
            <Text style={styles.text}>Open menu</Text>
          </Pressable>
        </Menu.Trigger>
        <Menu.Content>
          <Menu.Item systemImage="a.circle" onSelect={() => setLast('Alpha')}>
            Alpha
          </Menu.Item>
          <Menu.CheckboxItem
            checked={pinned}
            onCheckedChange={setPinned}
            closeOnSelect
            systemImage="pin"
          >
            Pinned
          </Menu.CheckboxItem>
          <Menu.Separator />
          <Menu.Item variant="destructive" systemImage="trash" onSelect={() => setLast('Delete')}>
            Delete
          </Menu.Item>
        </Menu.Content>
      </Menu>
      {/* Sections, radio rows, a submenu and a subtitle: the parts Seek's own menus don't use. */}
      <Menu
        onOpenChange={
          renderer === 'system' ? undefined : (next) => setOpen(next ? 'open' : 'closed')
        }
      >
        <Menu.Trigger>
          <Pressable accessibilityRole="button" style={styles.button}>
            <Text style={styles.text}>Options</Text>
          </Pressable>
        </Menu.Trigger>
        <Menu.Content>
          <Menu.Label>View as</Menu.Label>
          <Menu.RadioGroup value={view} onValueChange={setView}>
            <Menu.RadioItem value="grid" systemImage="square.grid.2x2">
              Grid
            </Menu.RadioItem>
            <Menu.RadioItem value="list" systemImage="list.bullet">
              List
            </Menu.RadioItem>
          </Menu.RadioGroup>
          <Menu.Separator />
          <Menu.Label>More</Menu.Label>
          <Menu.Sub>
            <Menu.SubTrigger systemImage="square.and.arrow.up">Share</Menu.SubTrigger>
            <Menu.SubContent>
              <Menu.Item systemImage="link" onSelect={() => setLast('Copy link')}>
                Copy link
              </Menu.Item>
            </Menu.SubContent>
          </Menu.Sub>
          <Menu.Item
            systemImage="clock"
            description="Shown again tomorrow"
            onSelect={() => setLast('Later')}
          >
            Later
          </Menu.Item>
        </Menu.Content>
      </Menu>
      <ContextMenu>
        <ContextMenu.Trigger style={styles.card}>
          <Text style={styles.text}>Hold this card</Text>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Preview />
          <ContextMenu.Item systemImage="doc.on.doc" onSelect={() => setLast('Copy')}>
            Copy
          </ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 32, paddingTop: 120, gap: 16, backgroundColor: '#02040f' },
  text: { color: '#ffffff', fontSize: 17 },
  card: { padding: 24, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.08)' },
  button: {
    alignSelf: 'flex-start',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
});
