import { useColorScheme } from 'react-native';

import { useSettings } from '@/core/settings/store';
import { stylesFor, type StyleFactory } from './themedStyles';
import { palette, type Scheme } from './tokens';

/** The active scheme: the user's choice in Settings, or the device's when 'system'. */
export function useScheme(): Scheme {
  const choice = useSettings((s) => s.theme);
  const device = useColorScheme();
  if (choice !== 'system') return choice;
  return device === 'dark' ? 'dark' : 'light';
}

export function useTheme() {
  const scheme = useScheme();
  return { scheme, colors: palette[scheme] };
}

/** Themed styles for the active scheme. Define the factory at module level so its cache is shared. */
export function useStyles<T>(make: StyleFactory<T>): T {
  return stylesFor(make, useScheme());
}
