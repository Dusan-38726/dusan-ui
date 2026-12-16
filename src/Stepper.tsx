import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { Icon } from './Icon';
import { useTheme } from './theme';
import { size } from './tokens';

// A number with a round minus and plus beside it, between `min` and `max` (a count of voters, an amount of
// something small). A button that can't go further is dimmed.
export function Stepper({
  value,
  min,
  max,
  onChange,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  const theme = useTheme();
  const atMin = value <= min;
  const atMax = value >= max;
  return (
    <View style={styles.stepper}>
      <Pressable
        style={[styles.button, { backgroundColor: theme.secondary }]}
        onPress={() => onChange(Math.max(min, value - 1))}
        disabled={atMin}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Less"
      >
        <Icon as={Minus} size={size.controlIcon} color={atMin ? theme.mutedForeground : theme.foreground} />
      </Pressable>
      <Text style={[styles.value, { color: theme.foreground }]}>{value}</Text>
      <Pressable
        style={[styles.button, { backgroundColor: theme.secondary }]}
        onPress={() => onChange(Math.min(max, value + 1))}
        disabled={atMax}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="More"
      >
        <Icon as={Plus} size={size.controlIcon} color={atMax ? theme.mutedForeground : theme.foreground} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  button: { width: 33, height: 33, borderRadius: 999, borderCurve: 'continuous', alignItems: 'center', justifyContent: 'center' },
  value: { fontSize: 16, fontWeight: '700', width: 28, textAlign: 'center' },
});
