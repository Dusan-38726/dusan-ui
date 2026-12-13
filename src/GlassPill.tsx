import { Pressable, StyleSheet, Text } from 'react-native';
import { Glass } from './Glass';
import { useTheme } from './theme';

// A text button in frosted glass, for the top of a screen or drawer: "Save", "Cancel", "Remove". Not
// ready yet (`disabled`): grey text.
export function GlassPill({ label, onPress, disabled }: { label: string; onPress?: () => void; disabled?: boolean }) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => pressed && { opacity: 0.7 }}
    >
      <Glass style={styles.pill} scheme={theme.scheme}>
        <Text style={[styles.text, { color: disabled ? theme.mutedForeground : theme.foreground }]}>{label}</Text>
      </Glass>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: { height: 40, borderRadius: 20, borderCurve: 'continuous', paddingHorizontal: 18, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 16, fontWeight: '600' },
});
