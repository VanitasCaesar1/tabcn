import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import type { PermissionState, Shot } from '../engine/types';
import { Glyph } from './glyphs';
import { ShotImage, useInsets } from './optional';

export interface PermissionCopy {
  title?: string;
  body?: string;
}

/** Shown instead of the camera until it is allowed: the app's own words, then the system's prompt. */
export function PermissionScreen({
  state,
  copy,
  onContinue,
  onClose,
}: {
  state: PermissionState;
  copy?: PermissionCopy;
  onContinue: () => void;
  onClose?: () => void;
}) {
  const denied = state === 'denied';
  const restricted = state === 'restricted';
  // Restricted (parental controls, device management): Settings can't change it, so no button.
  if (restricted) {
    return (
      <View style={styles.center}>
        <Text accessibilityRole="header" style={styles.title}>
          Camera access is restricted
        </Text>
        <Text style={styles.body}>
          This device doesn't allow this app to use the camera. Ask whoever manages it to change
          that.
        </Text>
        {onClose ? (
          <Pressable accessibilityRole="button" onPress={onClose} style={styles.secondary}>
            <Text style={styles.secondaryText}>Close</Text>
          </Pressable>
        ) : null}
      </View>
    );
  }
  return (
    <View style={styles.center}>
      <Text accessibilityRole="header" style={styles.title}>
        {denied ? 'Camera access is off' : (copy?.title ?? 'Allow camera access')}
      </Text>
      <Text style={styles.body}>
        {denied
          ? 'Turn the camera on for this app in Settings to take photos and videos.'
          : (copy?.body ?? 'Take photos and videos right here, without leaving the app.')}
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={denied ? () => void Linking.openSettings() : onContinue}
        style={styles.primary}
      >
        <Text style={styles.primaryText}>{denied ? 'Open Settings' : 'Continue'}</Text>
      </Pressable>
      {onClose ? (
        <Pressable accessibilityRole="button" onPress={onClose} style={styles.secondary}>
          <Text style={styles.secondaryText}>Not now</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

/** The shot full-bleed. `onUse` is set in the single flow (Retake / Use); otherwise it just closes. */
export function ReviewScreen({
  shot,
  onRetake,
  onUse,
  onClose,
}: {
  shot: Shot;
  onRetake?: () => void;
  onUse?: () => void;
  onClose?: () => void;
}) {
  const noun = shot.kind === 'video' ? 'Video' : 'Photo';
  const insets = useInsets();
  return (
    <View style={[StyleSheet.absoluteFill, styles.review]}>
      <ShotImage shot={shot} style={StyleSheet.absoluteFill} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close"
        onPress={onUse ? onRetake : onClose}
        style={[styles.pill, styles.closeButton, { top: insets.top + 8 }]}
      >
        <Glyph name="close" size={18} />
      </Pressable>
      <View style={styles.reviewBar}>
        {onUse ? (
          <>
            <Pressable accessibilityRole="button" onPress={onRetake} style={styles.pill}>
              <Text style={styles.pillText}>Retake</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={onUse} style={[styles.pill, styles.use]}>
              <Text style={[styles.pillText, styles.useText]}>Use {noun}</Text>
            </Pressable>
          </>
        ) : (
          <View style={styles.doneRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Done"
              onPress={onClose}
              style={[styles.pill, styles.doneButton]}
            >
              <Glyph name="check" size={18} />
              <Text style={styles.pillText}>Done</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

export function ErrorScreen({ reason, onRetry }: { reason: string; onRetry: () => void }) {
  return (
    <View style={[StyleSheet.absoluteFill, styles.center, styles.review]}>
      <Text accessibilityRole="header" style={styles.title}>
        The camera stopped
      </Text>
      <Text style={styles.body}>{reason}</Text>
      <Pressable accessibilityRole="button" onPress={onRetry} style={styles.primary}>
        <Text style={styles.primaryText}>Try again</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 12 },
  title: { color: '#fff', fontSize: 24, fontWeight: '700', textAlign: 'center' },
  body: { color: 'rgba(255,255,255,0.7)', fontSize: 16, textAlign: 'center', maxWidth: 320 },
  primary: {
    marginTop: 12,
    backgroundColor: '#fff',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 999,
    borderCurve: 'continuous',
  },
  primaryText: { color: '#000', fontSize: 17, fontWeight: '600' },
  secondary: { padding: 12 },
  secondaryText: { color: 'rgba(255,255,255,0.7)', fontSize: 16 },
  review: { backgroundColor: '#000' },
  reviewBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  pill: {
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 20,
    height: 44,
    borderRadius: 999,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButton: { position: 'absolute', left: 16, width: 44, paddingHorizontal: 0 },
  doneRow: { flex: 1, alignItems: 'center' },
  doneButton: { flexDirection: 'row', gap: 8 },
  pillText: { color: '#fff', fontSize: 17, fontWeight: '600' },
  use: { backgroundColor: '#FFD60A' },
  useText: { color: '#000' },
});
