/**
 * Expo config plugin for react-native-tabcn-camera. VisionCamera 5 ships no plugin of its own, so
 * this writes what a capture screen needs:
 *
 * - iOS: `NSCameraUsageDescription` and `NSMicrophoneUsageDescription`;
 * - Android: the `CAMERA` and `RECORD_AUDIO` permissions.
 *
 * ```json
 * ["react-native-tabcn-camera", { "cameraPermission": "…", "microphonePermission": "…" }]
 * ```
 *
 * Set `microphonePermission: false` for an app that only takes photos: it then asks for neither
 * the iOS string nor `RECORD_AUDIO`.
 */
const { AndroidConfig, withAndroidManifest, withInfoPlist } = require('expo/config-plugins');

const DEFAULT_CAMERA = 'Allow $(PRODUCT_NAME) to use the camera.';
const DEFAULT_MICROPHONE = 'Allow $(PRODUCT_NAME) to use the microphone to record video.';

/** The usage string for one permission: the option, the default, or `null` when turned off. */
function usageString(option, fallback) {
  if (option === false) return null;
  return typeof option === 'string' && option.length > 0 ? option : fallback;
}

function withTabcnCamera(config, options = {}) {
  const camera = usageString(options.cameraPermission, DEFAULT_CAMERA);
  const microphone = usageString(options.microphonePermission, DEFAULT_MICROPHONE);

  config = withInfoPlist(config, (mod) => {
    if (camera) mod.modResults.NSCameraUsageDescription = camera;
    if (microphone) mod.modResults.NSMicrophoneUsageDescription = microphone;
    return mod;
  });

  const permissions = ['android.permission.CAMERA'];
  if (microphone) permissions.push('android.permission.RECORD_AUDIO');

  return withAndroidManifest(config, (mod) => {
    AndroidConfig.Permissions.ensurePermissions(mod.modResults, permissions);
    return mod;
  });
}

module.exports = withTabcnCamera;
