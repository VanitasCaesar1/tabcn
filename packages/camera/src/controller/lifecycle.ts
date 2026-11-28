import { type Context, createContext, useContext, useEffect, useState } from 'react';
import { AppState } from 'react-native';

/**
 * The session runs only while the screen is focused, the app is in front, and the view stays.
 * iOS reports `'inactive'` for Control Center, the notification shade and system alerts: the app is
 * still on screen, so the session (and a recording) carries on. Only `'background'` stops it.
 */
export function isCameraActive(input: {
  focused: boolean;
  appState: string;
  unmounting: boolean;
}): boolean {
  return input.focused && input.appState !== 'background' && !input.unmounting;
}

/** The part of a navigation object this file uses. */
interface NavigationLike {
  isFocused(): boolean;
  addListener(type: 'focus' | 'blur', listener: () => void): () => void;
}

/**
 * React Navigation's context, from `@react-navigation/native` or Expo Router's fork of it, whichever
 * is installed. Both are optional: without either, the screen counts as focused.
 */
function loadNavigationContext(): Context<NavigationLike | undefined> | null {
  for (const load of [
    () => require('@react-navigation/native'),
    () => require('expo-router/react-navigation'),
  ]) {
    try {
      const context = load().NavigationContext;
      if (context) return context;
    } catch {
      // Not installed: try the next one.
    }
  }
  return null;
}

const NoNavigation = createContext<NavigationLike | undefined>(undefined);
const NavigationContext = loadNavigationContext() ?? NoNavigation;

/**
 * Whether the screen is focused. A boolean `override` wins, for an app with its own router.
 * Reads the navigation context directly, because `useIsFocused` throws outside a navigator.
 */
export function useScreenFocused(override?: boolean): boolean {
  const navigation = useContext(NavigationContext);
  const [focused, setFocused] = useState(() => navigation?.isFocused() ?? true);

  useEffect(() => {
    if (!navigation) return;
    setFocused(navigation.isFocused());
    const offFocus = navigation.addListener('focus', () => setFocused(true));
    const offBlur = navigation.addListener('blur', () => setFocused(false));
    return () => {
      offFocus();
      offBlur();
    };
  }, [navigation]);

  return override ?? focused;
}

export function useAppState(): string {
  const [state, setState] = useState<string>(() =>
    // Some environments (Jest's mock, early startup) have no state yet: assume the app is in front.
    typeof AppState.currentState === 'string' ? AppState.currentState : 'active',
  );
  useEffect(() => {
    const subscription = AppState.addEventListener('change', setState);
    return () => subscription.remove();
  }, []);
  return state;
}

/**
 * `active = focused && appState === 'active' && !unmounting`. `unmounting` is the controller's
 * `shutDown()`, which an app calls before it removes the view, so the engine's `isActive` goes
 * false first.
 */
export function useCameraActive(options: { focused?: boolean; unmounting: boolean }): boolean {
  const focused = useScreenFocused(options.focused);
  const appState = useAppState();
  return isCameraActive({ focused, appState, unmounting: options.unmounting });
}
