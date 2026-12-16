import { StyleSheet, Text as RNText, type TextProps } from 'react-native';

import type { Colors } from '@/core/theme/themedStyles';
import { typography, type ColorName, type TextRole } from '@/core/theme/tokens';
import { useStyles, useTheme } from '@/core/theme/useTheme';

type Props = TextProps & {
  variant?: Exclude<TextRole, 'input' | 'headerTitle'>;
  /** A theme colour, when the variant's own one doesn't fit. */
  color?: ColorName;
};

// Font, size and weight come from the typography roles; this only adds each variant's colour.
const makeStyles = (c: Colors) =>
  StyleSheet.create({
    title: { ...typography.title, color: c.text },
    heading: { ...typography.heading, color: c.text },
    body: { ...typography.body, color: c.text },
    caption: { ...typography.caption, color: c.textMuted },
    label: { ...typography.label, color: c.text },
    emphasis: { ...typography.emphasis, color: c.text },
    tag: { ...typography.tag, color: c.primary },
  });

export function Text({ variant = 'body', color, style, ...rest }: Props) {
  const s = useStyles(makeStyles);
  const { colors } = useTheme();
  return <RNText style={[s[variant], color && { color: colors[color] }, style]} {...rest} />;
}
