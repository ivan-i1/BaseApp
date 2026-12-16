import { StyleSheet, TextInput, type TextInputProps } from 'react-native';

import type { Colors } from '@/core/theme/themedStyles';
import { radius, size, spacing, typography } from '@/core/theme/tokens';
import { useStyles, useTheme } from '@/core/theme/useTheme';

const makeStyles = (c: Colors) =>
  StyleSheet.create({
    input: {
      ...typography.input,
      minHeight: size.control,
      borderWidth: 1,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
      color: c.text,
      borderColor: c.border,
      // The page background, so a field reads as a well inside its card.
      backgroundColor: c.background,
    },
  });

/** The app's single-line text input. */
export function TextField({ style, ...rest }: TextInputProps) {
  const s = useStyles(makeStyles);
  const { colors } = useTheme();
  return <TextInput placeholderTextColor={colors.textMuted} style={[s.input, style]} {...rest} />;
}
