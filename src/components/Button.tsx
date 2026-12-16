import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type PressableProps } from 'react-native';

import { haptics } from '@/engines/haptics/haptics';
import type { Colors } from '@/core/theme/themedStyles';
import { opacity, radius, size, spacing } from '@/core/theme/tokens';
import { useStyles } from '@/core/theme/useTheme';
import { Text } from './Text';

type Props = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: 'primary' | 'secondary';
  /** Share the width of a ButtonRow equally with the other buttons in it. */
  grow?: boolean;
};

const makeStyles = (c: Colors) =>
  StyleSheet.create({
    base: {
      minHeight: size.control,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.ms,
      borderRadius: radius.md,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    primary: { backgroundColor: c.primary, borderColor: c.primary },
    secondary: { backgroundColor: c.surface, borderColor: c.border },
    grow: { flex: 1, paddingHorizontal: spacing.sm },
    idle: { opacity: 1 },
    pressed: { opacity: opacity.pressed },
    disabled: { opacity: opacity.disabled },
    row: { flexDirection: 'row', gap: spacing.sm },
  });

export function Button({ label, variant = 'primary', grow, onPress, disabled, style, ...rest }: Props) {
  const s = useStyles(makeStyles);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={(e) => {
        haptics.tap();
        onPress?.(e);
      }}
      style={(state) => [
        s.base,
        s[variant],
        grow && s.grow,
        disabled ? s.disabled : state.pressed ? s.pressed : s.idle,
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}>
      <Text variant="label" color={variant === 'primary' ? 'onPrimary' : 'text'}>
        {label}
      </Text>
    </Pressable>
  );
}

export function ButtonRow({ children }: { children: ReactNode }) {
  const s = useStyles(makeStyles);
  return <View style={s.row}>{children}</View>;
}
