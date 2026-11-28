describe('the system renderer loader (iOS)', () => {
  afterEach(() => {
    jest.resetModules();
    jest.dontMock('@expo/ui/swift-ui');
  });

  it('is available when @expo/ui has Host, Button and GlassEffectContainer', () => {
    const part = () => null;
    jest.doMock('@expo/ui/swift-ui', () => ({
      Host: part,
      RNHostView: part,
      Button: part,
      GlassEffectContainer: part,
      Namespace: part,
      Image: part,
      Text: part,
      HStack: part,
    }));
    jest.doMock('@expo/ui/swift-ui/modifiers', () => ({}));
    const { systemAvailable } = require('../ui/system/native.ios');
    expect(systemAvailable()).toBe(true);
  });

  it('is unavailable when a part is missing (an older @expo/ui)', () => {
    const part = () => null;
    jest.doMock('@expo/ui/swift-ui', () => ({ Host: part, Button: part }));
    jest.doMock('@expo/ui/swift-ui/modifiers', () => ({}));
    const { systemAvailable } = require('../ui/system/native.ios');
    expect(systemAvailable()).toBe(false);
  });

  it('is unavailable when @expo/ui is not installed', () => {
    jest.doMock('@expo/ui/swift-ui', () => {
      throw new Error('Cannot find module');
    });
    const { systemAvailable } = require('../ui/system/native.ios');
    expect(systemAvailable()).toBe(false);
  });

  it('is never available off iOS', () => {
    const { systemAvailable, loadSwift } = require('../ui/system/native.ts');
    expect(systemAvailable()).toBe(false);
    expect(loadSwift()).toBeNull();
  });
});
