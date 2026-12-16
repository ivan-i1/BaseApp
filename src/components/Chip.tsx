import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type TextStyle } from 'react-native';

import type { Colors } from '@/core/theme/themedStyles';
import { radius, size, spacing } from '@/core/theme/tokens';
import { useStyles } from '@/core/theme/useTheme';

/** Text colours for a chip's content: `ink` for the label, `muted` for secondary text. */
export type ChipInk = { ink: TextStyle; muted: TextStyle };

const makeStyles = (c: Colors) =>
  StyleSheet.create({
    base: { borderWidth: 1 },
    // pill: a compact option inside a choice row (ChoiceRow).
    pill: { borderRadius: radius.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
    pillIdle: { borderColor: c.border, backgroundColor: 'transparent' },
    // block: a full-width option with a label and details.
    block: {
      minHeight: size.control,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: spacing.sm,
      flexWrap: 'wrap',
    },
    blockIdle: { borderColor: c.border, backgroundColor: c.surface },
    selected: { borderColor: c.primary, backgroundColor: c.primary },
    inkSelected: { color: c.onPrimary },
    inkIdle: { color: c.text },
    mutedIdle: { color: c.textMuted },
  });

/** A selectable radio option. Children get the text colours that fit the selected state. */
export function Chip({
  selected,
  onPress,
  shape = 'pill',
  children,
}: {
  selected: boolean;
  onPress: () => void;
  shape?: 'pill' | 'block';
  children: (ink: ChipInk) => ReactNode;
}) {
  const s = useStyles(makeStyles);
  const ink = selected ? { ink: s.inkSelected, muted: s.inkSelected } : { ink: s.inkIdle, muted: s.mutedIdle };
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={[s.base, s[shape], selected ? s.selected : s[`${shape}Idle`]]}>
      {children(ink)}
    </Pressable>
  );
}
