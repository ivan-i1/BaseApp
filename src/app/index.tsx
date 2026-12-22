import { Image } from 'expo-image';
import { Link, type Href } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/Button';
import { Screen, Section } from '@/components/Screen';
import { Text } from '@/components/Text';
import { radius, spacing } from '@/core/theme/tokens';

const DEMOS: { href: Href; key: 'gameLoop' | 'phaser' | 'media' | 'api' }[] = [
  { href: '/demos/game-loop', key: 'gameLoop' },
  { href: '/demos/phaser', key: 'phaser' },
  { href: '/demos/media', key: 'media' },
  { href: '/demos/api', key: 'api' },
];

export default function Home() {
  const { t } = useTranslation();
  return (
    <Screen>
      <View style={styles.hero}>
        <Image source={require('@assets/images/icon.png')} style={styles.logo} contentFit="contain" accessibilityIgnoresInvertColors />
        <Text variant="title">{t('home.title')}</Text>
        <Text variant="caption" style={styles.center}>
          {t('home.subtitle')}
        </Text>
      </View>
      <Section title={t('home.demos')}>
        {DEMOS.map((d) => (
          <Link key={d.key} href={d.href} asChild>
            <Button variant="secondary" label={t(`${d.key}.title`)} />
          </Link>
        ))}
      </Section>
      <Link href="/settings" asChild>
        <Button label={t('home.settings')} />
      </Link>
      <Link href="/about" asChild>
        <Button variant="secondary" label={t('home.about')} />
      </Link>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.ms },
  logo: { width: 96, height: 96, borderRadius: radius.lg },
  center: { textAlign: 'center', alignSelf: 'stretch' },
});
