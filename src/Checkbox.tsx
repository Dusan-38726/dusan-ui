import { Pressable, StyleSheet, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { parts } from './tokens';
import { Icon } from './Icon';
import { useTheme } from './theme';

// A checkbox (shadcn/ui's Checkbox): 24pt, a 2pt line. `checked` is true, false, or 'partial' (some of a group:
// a small square in the middle). Reaches 8pt past its edge for a thumb. `label` is what a screen reader says.
export function Checkbox({ checked, onChange, label }: { checked: boolean | 'partial'; onChange: (next: boolean) => void; label: string }) {
  const theme = useTheme();
  const on = checked === true;
  const partial = checked === 'partial';
  return (
    <Pressable
      onPress={() => onChange(!on)}
      hitSlop={8}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked: partial ? 'mixed' : on }}
      style={[styles.box, { borderColor: on ? theme.primary : theme.input, backgroundColor: on ? theme.primary : 'transparent' }]}
    >
      {on ? <Icon as={Check} size={16} color={theme.primaryForeground} /> : null}
      {partial ? <View style={[styles.partial, { backgroundColor: theme.mutedForeground }]} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    width: parts.checkbox.size,
    height: parts.checkbox.size,
    borderRadius: parts.checkbox.radius,
    borderWidth: parts.checkbox.line,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
  },
  partial: { width: 12, height: 12, borderRadius: 3 },
});
