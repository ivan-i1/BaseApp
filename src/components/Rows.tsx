import Slider from '@react-native-community/slider';
import { StyleSheet, Switch, View } from 'react-native';

import { opacity, size, spacing } from '@/core/theme/tokens';
import { useTheme } from '@/core/theme/useTheme';
import { Chip } from './Chip';
import { Text } from './Text';

export function SwitchRow({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Switch
        accessibilityLabel={label}
        value={value}
        onValueChange={onChange}
        trackColor={{ true: colors.primary, false: colors.border }}
      />
    </View>
  );
}

export function SliderRow({
  label,
  value,
  onChange,
  min = 0,
  max = 1,
  step = 0.05,
  disabled,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <View style={[styles.slider, disabled ? styles.disabled : styles.enabled]}>
      <Text>
        {label}: {Math.round(value * 100)}%
      </Text>
      <Slider
        accessibilityLabel={label}
        disabled={disabled}
        value={value}
        minimumValue={min}
        maximumValue={max}
        step={step}
        // onSlidingComplete, not onValueChange: persisting on every tick floods storage.
        onSlidingComplete={onChange}
        minimumTrackTintColor={colors.primary}
        maximumTrackTintColor={colors.border}
        thumbTintColor={colors.primary}
      />
    </View>
  );
}

export function ChoiceRow<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <View style={styles.choice}>
      <Text>{label}</Text>
      <View style={styles.chips} accessibilityRole="radiogroup">
        {options.map((o) => (
          <Chip key={o.value} selected={o.value === value} onPress={() => onChange(o.value)}>
            {({ ink }) => <Text style={ink}>{o.label}</Text>}
          </Chip>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: size.row },
  label: { flex: 1, paddingRight: spacing.md },
  slider: { gap: spacing.xs },
  enabled: { opacity: 1 },
  disabled: { opacity: opacity.disabled },
  choice: { gap: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
