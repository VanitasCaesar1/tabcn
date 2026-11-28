/**
 * The demo engine: a looping clip under the controls, with frames of it as "photos". It runs
 * where there is no camera (Expo Go, web, the simulator) and for recordings of the controls.
 * Zoom is a scale on the clip; the clip itself is the app's to bundle (`createDemoEngine`).
 */
import { useEffect, useMemo } from 'react';
import { Image, Platform, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { nextRotation, orientationFromGravity, uiRotationFor } from '../controller/orientation';
import {
  type CameraDeviceInfo,
  type CameraEngine,
  CameraError,
  type DeviceOrientation,
  type EngineSession,
  type PreviewProps,
  type Shot,
} from './types';

/** What `expo-video` takes as a source: an asset (`require`), a URL, or `{ uri }`. */
export type DemoSource = number | string | { uri: string };

type Video = typeof import('expo-video');
type Player = import('expo-video').VideoPlayer;

/** Pretends to be a three-lens iPhone, so the pills and the zoom dial have something to do. */
const BACK: CameraDeviceInfo = {
  id: 'demo-back',
  position: 'back',
  lenses: ['ultra-wide', 'wide', 'telephoto'],
  minZoom: 1,
  maxZoom: 30,
  zoomLensSwitchFactors: [2, 6],
  displayRatio: 0.5,
  hasFlash: true,
  hasTorch: true,
  minExposureBias: -4,
  maxExposureBias: 4,
  supportsFocusLock: true,
  supportsSpeedQuality: true,
};

const FRONT: CameraDeviceInfo = {
  ...BACK,
  id: 'demo-front',
  position: 'front',
  lenses: ['wide'],
  maxZoom: 5,
  zoomLensSwitchFactors: [],
  displayRatio: 1,
  hasFlash: false,
};

function loadVideo(): Video | null {
  try {
    return require('expo-video');
  } catch {
    return null;
  }
}

/** `expo-sensors`' motion sensor, or null where the package is missing. */
function loadMotion(): typeof import('expo-sensors').DeviceMotion | null {
  try {
    return require('expo-sensors').DeviceMotion;
  } catch {
    return null;
  }
}

function sourceUri(source: DemoSource | undefined): string {
  if (source === undefined) return '';
  if (typeof source === 'string') return source;
  if (typeof source === 'number') return Image.resolveAssetSource(source)?.uri ?? '';
  return source.uri;
}

/** Shares the playing clip with the session so a shot can take a frame of it. */
class DemoSession implements EngineSession {
  player: Player | null = null;
  readonly uri: string;
  private startedAt: number | null = null;
  private pausedAt: number | null = null;
  private pausedFor = 0;

  constructor(readonly source?: DemoSource) {
    this.uri = sourceUri(source);
  }

  /** A still of the clip as it is now. Left out where the platform cannot make one. */
  private async frame(): Promise<{ preview?: object; width: number; height: number }> {
    const player = this.player;
    if (!player) throw new CameraError('engine-not-ready');
    try {
      const [thumb] = await player.generateThumbnailsAsync(player.currentTime);
      if (thumb) return { preview: thumb, width: thumb.width, height: thumb.height };
    } catch {
      // Web has no thumbnails; the shot then has a size and no preview.
    }
    return { width: 1080, height: 1440 };
  }

  async takePhoto(request: { onWillCapture?: () => void }): Promise<Shot> {
    request.onWillCapture?.();
    return { kind: 'photo', uri: this.uri, timestamp: Date.now(), ...(await this.frame()) };
  }

  async startRecording() {
    if (!this.player) throw new CameraError('engine-not-ready');
    this.startedAt = Date.now();
    this.pausedAt = null;
    this.pausedFor = 0;
  }

  async stopRecording(): Promise<Shot> {
    if (this.startedAt === null) throw new CameraError('recording-failed', 'Not recording.');
    const end = this.pausedAt ?? Date.now();
    const duration = (end - this.startedAt - this.pausedFor) / 1000;
    this.startedAt = null;
    this.pausedAt = null;
    return {
      kind: 'video',
      uri: this.uri,
      duration,
      timestamp: Date.now(),
      ...(await this.frame()),
    };
  }

  async pauseRecording() {
    if (this.startedAt !== null && this.pausedAt === null) this.pausedAt = Date.now();
  }

  async resumeRecording() {
    if (this.pausedAt === null) return;
    this.pausedFor += Date.now() - this.pausedAt;
    this.pausedAt = null;
  }

  async cancelRecording() {
    this.startedAt = null;
    this.pausedAt = null;
  }

  async focus() {}
  async resetFocus() {}
}

function useDemoMotion(onUIRotation: PreviewProps['onUIRotation'], active: boolean) {
  useEffect(() => {
    const motion = loadMotion();
    if (!motion || !onUIRotation || !active) return;
    let held: DeviceOrientation = 'up';
    let angle = 0;
    // iOS reports gravity with the opposite sign to Android, whose convention `orientationFromGravity` uses.
    const sign = Platform.OS === 'ios' ? -1 : 1;
    motion.setUpdateInterval(200);
    const subscription = motion.addListener((measurement) => {
      const g = measurement.accelerationIncludingGravity;
      if (!g) return;
      const next = orientationFromGravity({ x: g.x * sign, y: g.y * sign }, held);
      if (next === held) return;
      held = next;
      angle = nextRotation(angle, uiRotationFor(next));
      onUIRotation(angle);
    });
    return () => subscription.remove();
  }, [onUIRotation, active]);
}

function DemoPreview(props: PreviewProps) {
  const { session, active, zoom, deviceId, fit, layered, onPreviewStarted, onUIRotation } = props;
  const video = useMemo(loadVideo, []);
  const ratio = deviceId === FRONT.id ? FRONT.displayRatio : BACK.displayRatio;

  const scale = useAnimatedStyle(() => ({
    transform: [{ scale: Math.max(1, zoom.value * ratio) }],
  }));

  useDemoMotion(onUIRotation, active);

  // The first frame of a "camera" arrives a moment after it starts, and again after a flip.
  // biome-ignore lint/correctness/useExhaustiveDependencies: `deviceId` is the trigger.
  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => onPreviewStarted?.(), 150);
    return () => clearTimeout(timer);
  }, [deviceId, active, onPreviewStarted]);

  const source = session instanceof DemoSession ? session.source : undefined;
  if (!video || !(session instanceof DemoSession) || source === undefined) {
    return <Animated.View style={styles.fill} />;
  }
  return (
    <DemoClip
      video={video}
      source={source}
      session={session}
      active={active}
      fit={fit}
      layered={layered}
      style={scale}
    />
  );
}

function DemoClip(props: {
  video: Video;
  source: DemoSource;
  session: DemoSession;
  active: boolean;
  fit: 'cover' | 'contain';
  layered?: boolean;
  style: object;
}) {
  const { video, source, session, active, fit, layered, style } = props;
  const player = video.useVideoPlayer(source, (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });
  const { VideoView } = video;

  useEffect(() => {
    session.player = player;
    return () => {
      session.player = null;
    };
  }, [session, player]);

  useEffect(() => {
    if (active) player.play();
    else player.pause();
  }, [active, player]);

  return (
    <Animated.View style={[styles.fill, style]} pointerEvents="none">
      <VideoView
        player={player}
        style={styles.fill}
        contentFit={fit}
        // A TextureView on Android, so glass drawn over the clip can read it (see PreviewProps).
        surfaceType={layered ? 'textureView' : undefined}
        nativeControls={false}
        pointerEvents="none"
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({ fill: StyleSheet.absoluteFill });

/**
 * A demo engine playing `source` under the controls. Photos are frames of the clip, so no file is
 * made: `Shot.uri` is the clip and `Shot.preview` is the frame, where the platform can make one.
 */
export function createDemoEngine(options: { source?: DemoSource } = {}): CameraEngine {
  return {
    id: 'demo',
    devices: () => [BACK, FRONT],
    createSession: () => new DemoSession(options.source),
    Preview: DemoPreview,
    permission: () => 'granted',
    requestPermission: async () => true,
  };
}
