import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { spacing } from '@/core/theme/tokens';
import { useTheme } from '@/core/theme/useTheme';
import { MenuHost, type MenuRegistry } from '@/menu';
import { Text } from './Text';

/** Full-bleed screen for a game: the game view as children, a HUD over it, and menus over both. */
export function GameScreen({ children, hud, menus }: { children: ReactNode; hud?: ReactNode; menus: MenuRegistry }) {
  const { colors } = useTheme();
  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={[styles.fill, { backgroundColor: colors.background }]}>
      {children}
      {hud}
      <MenuHost menus={menus} />
    </SafeAreaView>
  );
}

/** Score line and hint over the game. Only `action` takes touches; the rest reach the game. */
export function Hud({ title, hint, action }: { title: string; hint?: string; action?: ReactNode }) {
  return (
    <View pointerEvents="box-none" style={styles.hud}>
      <View pointerEvents="none" style={styles.hudText}>
        <Text variant="heading">{title}</Text>
        {hint ? <Text variant="caption">{hint}</Text> : null}
      </View>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  hud: {
    position: 'absolute',
    top: spacing.ms,
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.ms,
  },
  hudText: { flex: 1, gap: spacing.xs },
});
