describe('the system renderer loader (iOS)', () => {
  afterEach(() => {
    jest.resetModules();
    jest.dontMock('@expo/ui/swift-ui');
  });

  const part = () => null;
  const all = {
    Host: part,
    RNHostView: part,
    Button: part,
    GlassEffectContainer: part,
    Namespace: part,
    Image: part,
    Text: part,
    HStack: part,
    VStack: part,
    ZStack: part,
    Spacer: part,
    Group: part,
    Grid: Object.assign(part, { Row: part }),
    Slider: part,
    BottomSheet: part,
    Menu: part,
    Section: part,
    Toggle: part,
  };

  it('is available when @expo/ui has every component the renderer draws', () => {
    jest.doMock('@expo/ui/swift-ui', () => all);
    jest.doMock('@expo/ui/swift-ui/modifiers', () => ({ Animation: {} }));
    const { systemAvailable } = require('../ui/system/native.ios');
    expect(systemAvailable()).toBe(true);
  });

  it('is unavailable when only the sheet is missing', () => {
    jest.doMock('@expo/ui/swift-ui', () => ({ ...all, BottomSheet: undefined }));
    jest.doMock('@expo/ui/swift-ui/modifiers', () => ({ Animation: {} }));
    const { systemAvailable } = require('../ui/system/native.ios');
    expect(systemAvailable()).toBe(false);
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
