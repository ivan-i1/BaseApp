import { Text as RNText, type TextProps } from 'react-native';

import { textVariants, type ColorName, type TextVariant } from '@/core/theme/tokens';
import { useTheme } from '@/core/theme/useTheme';

type Props = TextProps & {
  variant?: TextVariant;
  /** A theme colour, when the variant's own one doesn't fit. */
  color?: ColorName;
};

export function Text({ variant = 'body', color, style, ...rest }: Props) {
  const { colors } = useTheme();
  const { color: variantColor, ...type } = textVariants[variant];
  return <RNText style={[type, { color: colors[color ?? variantColor] }, style]} {...rest} />;
}
