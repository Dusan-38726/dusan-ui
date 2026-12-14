import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from './theme';

// A group of choices where exactly one is on (shadcn/ui's ToggleGroup, type "single"): Mono | Stereo,
// Off | +48V, Gig | Rehearsal | Other, Earning | Expense. A raised pill holds the choices; the chosen one is lit.
// `options`: each with a `value`, a `label` and, optionally, `disabled` (dimmed, can't be chosen).
// `disabled`: the whole group grayed. `full`: stretches across its row, each choice an equal share.
export type ToggleOption<T extends string> = { value: T; label?: string; disabled?: boolean };

export function ToggleGroup<T extends string>({
  options,
  value,
  onValueChange,
  disabled,
  full,
}: {
  options: ToggleOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  disabled?: boolean;
  full?: boolean;
}) {
  const theme = useTheme();
  return (
    <View
      style={[styles.group, { backgroundColor: theme.secondary }, full ? styles.full : styles.fit, disabled && styles.disabled]}
      accessibilityRole="radiogroup"
      accessibilityState={{ disabled: !!disabled }}
      pointerEvents={disabled ? 'none' : 'auto'}
    >
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onValueChange(o.value)}
            disabled={o.disabled}
            accessibilityRole="radio"
            accessibilityState={{ selected: on, disabled: !!o.disabled }}
            style={({ pressed }) => [
              styles.item,
              full && styles.itemFull,
              on && { backgroundColor: theme.mutedForeground },
              o.disabled && !on && styles.itemDisabled,
              pressed && { opacity: 0.7 },
            ]}
          >
            <Text style={[styles.text, { color: on ? theme.primaryForeground : theme.secondaryForeground }]} numberOfLines={1}>
              {o.label ?? o.value}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { flexDirection: 'row', borderRadius: 20, borderCurve: 'continuous', padding: 3 },
  fit: { alignSelf: 'flex-start' },
  full: { alignSelf: 'stretch' },
  disabled: { opacity: 0.35 },
  item: { height: 34, borderRadius: 17, borderCurve: 'continuous', paddingHorizontal: 22, alignItems: 'center', justifyContent: 'center' },
  itemFull: { flex: 1, paddingHorizontal: 8 },
  itemDisabled: { opacity: 0.4 },
  text: { fontSize: 15, fontWeight: '600' },
});
