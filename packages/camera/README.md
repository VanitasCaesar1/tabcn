# react-native-tabcn-camera

An iPhone-style camera for Expo. This is the headless core: the capture engines, the mode state machine, the lens and zoom model, and the glass-or-fill material choice. The screen and its controls come in a later release.

> **Status:** 0.1.0, work in progress. The design is in [`docs/designs/camera.md`](../../docs/designs/camera.md).

## Install

```sh
bunx expo install react-native-tabcn-camera react-native-vision-camera react-native-nitro-modules react-native-nitro-image
```

VisionCamera 5 is a Nitro module and needs a development build. In Expo Go and on the web the package plays a looping clip instead (the demo engine; add `expo-video`, and optionally `expo-sensors`).

VisionCamera ships no config plugin, so this package does. Add it to `app.json`:

```json
{
  "expo": {
    "plugins": [
      [
        "react-native-tabcn-camera",
        {
          "cameraPermission": "Allow $(PRODUCT_NAME) to use the camera.",
          "microphonePermission": "Allow $(PRODUCT_NAME) to record video."
        }
      ]
    ]
  }
}
```

It writes `NSCameraUsageDescription`, `NSMicrophoneUsageDescription` and the Android `CAMERA` and `RECORD_AUDIO` permissions. Pass `microphonePermission: false` for an app that only takes photos.

## Use

```tsx
import { CameraConfigProvider, useCameraController } from 'react-native-tabcn-camera';

function Screen() {
  const camera = useCameraController({ onShot: (shot) => console.log(shot.uri) });
  const { engine, previewProps, actions } = camera;
  return previewProps ? <engine.Preview {...previewProps} /> : null;
}
```

`useCameraController` returns the state, the engine, shared values for zoom, exposure and rotation (so a pinch never renders React), and the actions: `capture`, `startRecording`, `stopRecording`, `setMode`, `flip`, `setZoomTarget`, `focus`, `lock`, `setFlash`, `setTimer`, `setAspect`.

`useCameraMaterial()` reports which surface renderer (`system`, `ios-glass`, `android-glass`, `blur` or `fill`) a control would use here, and why.

**Glass on Android.** Install `react-native-tabcn-glass` (an optional peer, and a native module, so it needs a development build). The controls then draw with the same native glass engine as `react-native-tabcn-menu` and the glass `Button`, on Android 13 and later. Over a glass control, the preview switches to a `TextureView` so the glass can see it. Without the package, or below Android 13, the controls draw a dark fill.

Shots are files in the cache directory. Nothing is saved to the photo library.
