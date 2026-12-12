import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { size, spacing } from '@/core/theme/tokens';
import { useTheme } from '@/core/theme/useTheme';
import { Card } from './Card';
import { Text } from './Text';

/** Standard screen: themed background, safe-area padding, optional scroll. */
export function Screen({ children, scroll = true }: { children: ReactNode; scroll?: boolean }) {
  const { colors } = useTheme();
  const body = <View style={styles.content}>{children}</View>;
  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={[styles.root, { backgroundColor: colors.background }]}>
      {scroll ? <ScrollView contentContainerStyle={styles.scroll}>{body}</ScrollView> : body}
    </SafeAreaView>
  );
}

/** A card within a screen, with an optional heading. */
export function Section({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <Card>
      {title ? <Text variant="heading">{title}</Text> : null}
      {children}
    </Card>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1 },
  content: { flex: 1, padding: spacing.md, gap: spacing.md, width: '100%', maxWidth: size.contentWidth, alignSelf: 'center' },
});
