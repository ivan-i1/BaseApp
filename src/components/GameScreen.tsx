import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { Colors } from '@/core/theme/themedStyles';
import { spacing } from '@/core/theme/tokens';
import { useStyles } from '@/core/theme/useTheme';
import { MenuHost, type MenuRegistry } from '@/menu';
import { Text } from './Text';

const makeStyles = (c: Colors) =>
  StyleSheet.create({
    fill: { flex: 1, backgroundColor: c.background },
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

/** Full-bleed screen for a game: the game view as children, a HUD over it, and menus over both. */
export function GameScreen({ children, hud, menus }: { children: ReactNode; hud?: ReactNode; menus: MenuRegistry }) {
  const s = useStyles(makeStyles);
  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={s.fill}>
      {children}
      {hud}
      <MenuHost menus={menus} />
    </SafeAreaView>
  );
}

/** Score line and hint over the game. Only `action` takes touches; the rest reach the game. */
export function Hud({ title, hint, action }: { title: string; hint?: string; action?: ReactNode }) {
  const s = useStyles(makeStyles);
  return (
    <View pointerEvents="box-none" style={s.hud}>
      <View pointerEvents="none" style={s.hudText}>
        <Text variant="heading">{title}</Text>
        {hint ? <Text variant="caption">{hint}</Text> : null}
      </View>
      {action}
    </View>
  );
}
