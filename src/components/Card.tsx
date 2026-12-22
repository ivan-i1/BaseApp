import { StyleSheet, View, type ViewProps } from 'react-native';

import type { Colors } from '@/core/theme/themedStyles';
import { radius, spacing } from '@/core/theme/tokens';
import { useStyles } from '@/core/theme/useTheme';

const makeStyles = (c: Colors) =>
  StyleSheet.create({
    base: { borderWidth: 1, backgroundColor: c.surface, borderColor: c.border },
    md: { borderRadius: radius.md, padding: spacing.md, gap: spacing.ms },
    lg: { borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md },
  });

/** Bordered surface that stacks its children: `md` inside a screen, `lg` for menus and dialogs. */
export function Card({ size = 'md', style, ...rest }: ViewProps & { size?: 'md' | 'lg' }) {
  const s = useStyles(makeStyles);
  return <View style={[s.base, s[size], style]} {...rest} />;
}
