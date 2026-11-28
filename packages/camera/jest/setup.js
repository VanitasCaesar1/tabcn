jest.mock('react-native-worklets', () => require('react-native-worklets/src/mock'));
require('react-native-gesture-handler/jestSetup');
// No SwiftUI under jest: the camera draws its React Native controls. The renderer tests mock
// `@expo/ui/swift-ui` themselves.
jest.mock('@expo/ui/swift-ui', () => ({}));
jest.mock('@expo/ui/swift-ui/modifiers', () => ({}));
