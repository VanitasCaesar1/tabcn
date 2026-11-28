import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { Viewfinder } from 'react-native-tabcn-camera';

/** The camera, full screen. Without VisionCamera linked (Expo Go, web) it plays a clip. */
export default function CameraScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <StatusBar style="light" />
      <Viewfinder
        demoSource={require('../../assets/camera/demo.mp4')}
        onClose={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      />
    </View>
  );
}
