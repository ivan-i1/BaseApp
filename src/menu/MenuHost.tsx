import { useEffect, type ComponentType } from 'react';
import { BackHandler, Pressable, StyleSheet, View } from 'react-native';

import { Card } from '@/components/Card';
import type { Colors } from '@/core/theme/themedStyles';
import { size, spacing } from '@/core/theme/tokens';
import { useStyles } from '@/core/theme/useTheme';
import { useMenu, useTopMenu } from './menuStore';
import type { MenuId } from './menuModel';

const makeStyles = (c: Colors) =>
  StyleSheet.create({
    center: { alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
    scrim: { backgroundColor: c.overlay },
    card: { width: '100%', maxWidth: size.menuWidth, maxHeight: '85%' },
  });

/** A menu is a plain component; it closes or navigates through useMenu(). */
export type MenuRegistry = Record<MenuId, ComponentType>;

/**
 * View for the menu system. Mount one per screen that has menus, with that screen's
 * registry. Renders the top of the stack as a modal card over the screen; Android back
 * and tapping the scrim go back one level. Unmounting closes everything, so a menu never
 * leaks onto the next screen.
 */
export function MenuHost({ menus, dismissible = true }: { menus: MenuRegistry; dismissible?: boolean }) {
  const top = useTopMenu();
  const back = useMenu((s) => s.back);
  const s = useStyles(makeStyles);

  useEffect(() => () => useMenu.getState().closeAll(), []);
  useEffect(() => {
    if (!top) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      back();
      return true;
    });
    return () => sub.remove();
  }, [top, back]);

  const Menu = top ? menus[top] : undefined;
  if (!Menu) return null;
  return (
    <View style={[StyleSheet.absoluteFill, s.center]} accessibilityViewIsModal>
      <Pressable
        accessibilityLabel="Close menu"
        style={[StyleSheet.absoluteFill, s.scrim]}
        onPress={dismissible ? back : undefined}
      />
      <Card size="lg" style={s.card}>
        <Menu />
      </Card>
    </View>
  );
}
