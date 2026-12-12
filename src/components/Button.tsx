import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type PressableProps } from 'react-native';

import { haptics } from '@/engines/haptics/haptics';
import { opacity, radius, size, spacing } from '@/core/theme/tokens';
import { useTheme } from '@/core/theme/useTheme';
import { Text } from './Text';

type Props = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: 'primary' | 'secondary';
  /** Share the width of a ButtonRow equally with the other buttons in it. */
  grow?: boolean;
};

export function Button({ label, variant = 'primary', grow, onPress, disabled, style, ...rest }: Props) {
  const { colors } = useTheme();
  const primary = variant === 'primary';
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
        styles.base,
        grow && styles.grow,
        {
          backgroundColor: primary ? colors.primary : colors.surface,
          borderColor: primary ? colors.primary : colors.border,
          opacity: disabled ? opacity.disabled : state.pressed ? opacity.pressed : 1,
        },
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}>
      <Text variant="label" color={primary ? 'onPrimary' : 'text'}>
        {label}
      </Text>
    </Pressable>
  );
}

export function ButtonRow({ children }: { children: ReactNode }) {
  return <View style={styles.row}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    minHeight: size.button,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.ms,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grow: { flex: 1, paddingHorizontal: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.sm },
});
