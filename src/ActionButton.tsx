import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from './theme';

// A button that does something: Save, Cancel, Add an instrument. (Pills that choose or filter are
// FilterPill.) `kind`: 'plain' is a raised pill; 'primary' is the one main action on a screen (filled
// with the theme's primary color); 'secondary' is the same shape outlined.
// `size`: 'large' is the full-width 16pt button at the foot of a drawer; 'control' is 40pt with 16pt text;
// 'compact' is 31pt with 14pt text. `full` stretches it across its row.
export function ActionButton({
  label,
  kind = 'plain',
  size = 'control',
  disabled,
  full,
  onPress,
  style,
}: {
  label: string;
  kind?: 'plain' | 'primary' | 'secondary';
  size?: 'large' | 'control' | 'compact';
  disabled?: boolean;
  full?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const fill = kind === 'primary' ? theme.actionPrimary : kind === 'plain' ? theme.action : 'transparent';
  const color = kind === 'primary' ? theme.actionPrimaryText : kind === 'plain' ? theme.actionText : theme.text;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.button,
        styles[size],
        { backgroundColor: fill },
        kind === 'secondary' && { borderWidth: 1, borderColor: theme.actionPrimary },
        full && styles.full,
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[size === 'compact' ? styles.textSmall : styles.text, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', justifyContent: 'center', borderRadius: 999, borderCurve: 'continuous' },
  large: { paddingVertical: 14, paddingHorizontal: 20 },
  control: { height: 40, paddingHorizontal: 16 },
  compact: { minHeight: 31, paddingVertical: 7, paddingHorizontal: 14 },
  full: { alignSelf: 'stretch' },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.7 },
  text: { fontSize: 16, fontWeight: '600' },
  textSmall: { fontSize: 14, fontWeight: '600' },
});
