const warned = new Set<string>();

/** One development warning per message. */
export function warnOnce(message: string) {
  if (!__DEV__ || warned.has(message)) return;
  warned.add(message);
  console.warn(`[react-native-tabcn-glass] ${message}`);
}
