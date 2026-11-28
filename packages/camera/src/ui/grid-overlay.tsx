import { StyleSheet, View } from 'react-native';

const LINE = 'rgba(255,255,255,0.35)';

/** The rule-of-thirds grid: two vertical and two horizontal hairlines over the preview. */
export function GridOverlay() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={[styles.v, { left: '33.333%' }]} />
      <View style={[styles.v, { left: '66.667%' }]} />
      <View style={[styles.h, { top: '33.333%' }]} />
      <View style={[styles.h, { top: '66.667%' }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  v: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: StyleSheet.hairlineWidth * 1.5,
    backgroundColor: LINE,
  },
  h: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth * 1.5,
    backgroundColor: LINE,
  },
});
