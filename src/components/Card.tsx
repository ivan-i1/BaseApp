import { StyleSheet, View, type ViewProps } from 'react-native';

import { radius, spacing } from '@/core/theme/tokens';
import { useTheme } from '@/core/theme/useTheme';

/** Bordered surface that stacks its children: `md` inside a screen, `lg` for menus and dialogs. */
export function Card({ size = 'md', style, ...rest }: ViewProps & { size?: 'md' | 'lg' }) {
  const { colors } = useTheme();
  return <View style={[styles.base, styles[size], { backgroundColor: colors.surface, borderColor: colors.border }, style]} {...rest} />;
}

const styles = StyleSheet.create({
  base: { borderWidth: 1 },
  md: { borderRadius: radius.md, padding: spacing.md, gap: spacing.ms },
  lg: { borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md },
});
