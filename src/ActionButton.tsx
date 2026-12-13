import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { size as sizes } from './tokens';
import { useTheme } from './theme';

// A button that does something: Save, Cancel, Add an instrument. (Pills that choose or filter are
// FilterPill.) `kind`, named after shadcn/ui's button variants:
//   'primary'      the one main action on a screen (filled with the theme's primary color)
//   'plain'        a raised pill (shadcn's "secondary")
//   'secondary'    the same shape outlined (shadcn's "outline")
//   'ghost'        text only, no pill: "Start from $0"
//   'destructive'  filled red with white text, for the action that deletes something (Delete my account)
// `danger` makes a 'ghost' or 'secondary' button red (the red text link "Delete Event", an outlined Delete).
// `size`: 'control' (the default) is 48pt with 16pt text, for every action including the one at the foot of a
// drawer; 'compact' is 31pt with 14pt text. `full` stretches it across its row.
export function ActionButton({
  label,
  kind = 'plain',
  size = 'control',
  danger,
  disabled,
  full,
  onPress,
  style,
}: {
  label: string;
  kind?: 'plain' | 'primary' | 'secondary' | 'ghost' | 'destructive';
  size?: 'control' | 'compact';
  danger?: boolean;
  disabled?: boolean;
  full?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const fill = kind === 'primary' ? theme.actionPrimary : kind === 'plain' ? theme.action : kind === 'destructive' ? theme.danger : 'transparent';
  const text = kind === 'primary' ? theme.actionPrimaryText : kind === 'plain' ? theme.actionText : kind === 'destructive' ? '#FFFFFF' : theme.text;
  const color = danger && (kind === 'ghost' || kind === 'secondary') ? theme.danger : text;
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
        kind === 'secondary' && { borderWidth: 1, borderColor: danger ? theme.danger : theme.actionPrimary },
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
  control: { height: sizes.action, paddingHorizontal: 16 },
  compact: { minHeight: 31, paddingVertical: 7, paddingHorizontal: 14 },
  full: { alignSelf: 'stretch' },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.7 },
  text: { fontSize: 16, fontWeight: '600' },
  textSmall: { fontSize: 14, fontWeight: '600' },
});
