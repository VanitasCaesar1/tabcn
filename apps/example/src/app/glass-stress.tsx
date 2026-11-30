/**
 * A check screen for Android glass drawn in the page (docs/designs/android-glass-in-page.md): a photo
 * that stays put behind a transparent list, a sticky header over scrolled glass buttons, 24 rows
 * with a glass button each, glass on a glass card, and a glass sheet and dialog over it all. Not
 * linked from the site; open it with tabcn://glass-stress.
 */
import { PanelUIProvider } from 'panelui-native';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheet, Button, Dialog, Glass } from 'react-native-tabcn-glass';
import { POSTS } from '@/scenes/photos';

const ROWS = Array.from({ length: 24 }, (_, index) => `Row ${index + 1}`);

export default function GlassStress() {
  const insets = useSafeAreaInsets();
  const [presses, setPresses] = useState(0);

  return (
    <PanelUIProvider background={false}>
      <View style={styles.page}>
        <Image source={POSTS[2]} style={StyleSheet.absoluteFill} resizeMode="cover" />
        <ScrollView
          stickyHeaderIndices={[0]}
          contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
        >
          <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
            <Text style={styles.title}>Glass stress</Text>
            <Text style={styles.caption}>Pressed {presses} times</Text>
          </View>
          <Glass radius={24} style={styles.card}>
            <Text style={styles.cardTitle}>Glass on glass</Text>
            <Button glass onPress={() => setPresses((count) => count + 1)}>
              On the card
            </Button>
          </Glass>
          <View style={styles.actions}>
            <BottomSheet glass snapPoints={['half', 'full']}>
              <BottomSheet.Trigger>
                <Button glass variant="secondary">
                  Sheet
                </Button>
              </BottomSheet.Trigger>
              <BottomSheet.Content>
                <BottomSheet.Header title="Over glass" />
                <BottomSheet.Body>
                  {ROWS.slice(0, 8).map((row) => (
                    <Text key={row} style={styles.sheetRow}>
                      {row}
                    </Text>
                  ))}
                </BottomSheet.Body>
              </BottomSheet.Content>
            </BottomSheet>
            <Dialog>
              <Dialog.Trigger>
                <Button glass variant="secondary">
                  Dialog
                </Button>
              </Dialog.Trigger>
              <Dialog.Content glass>
                <Dialog.Title>Over glass</Dialog.Title>
                <Dialog.Description>A dialog above glass buttons.</Dialog.Description>
                <Dialog.Actions>
                  <Dialog.Action>Close</Dialog.Action>
                </Dialog.Actions>
              </Dialog.Content>
            </Dialog>
          </View>
          {ROWS.map((row) => (
            <View key={row} style={styles.row}>
              <Text style={styles.rowLabel}>{row}</Text>
              <Button glass size="sm" onPress={() => setPresses((count) => count + 1)}>
                Open
              </Button>
            </View>
          ))}
        </ScrollView>
      </View>
    </PanelUIProvider>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#000000' },
  header: { backgroundColor: '#F2F2F7', paddingHorizontal: 16, paddingBottom: 12 },
  title: { fontSize: 22, fontWeight: '700', color: '#000000' },
  caption: { fontSize: 13, color: 'rgba(60, 60, 67, 0.6)', marginTop: 2 },
  card: { margin: 16, padding: 16, gap: 12, alignItems: 'flex-start' },
  cardTitle: { fontSize: 17, fontWeight: '600', color: '#000000' },
  actions: { flexDirection: 'row', gap: 12, paddingHorizontal: 16, marginBottom: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  rowLabel: { fontSize: 17, color: '#FFFFFF' },
  sheetRow: { fontSize: 17, paddingVertical: 12 },
});
