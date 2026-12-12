import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from './theme';

// A filter pill: a filter, a chip, or a dropdown showing its choice. (Buttons that do something are
// ActionButton.) What tapping it does is up to the caller. `active` (the chosen filter) fills it with the
// theme's active color.
// `name` is a regular-weight word before the value ("Singer: " then "Kaca" in semibold).
// `size`: 'compact' is a 31pt filter pill with 14pt text; 'control' is a 40pt button with 16pt text.
// `full` stretches it across its row.
export function FilterPill({
  children,
  name,
  size = 'compact',
  active,
  disabled,
  full,
  onPress,
  style,
}: {
  children: string;
  name?: string;
  size?: 'compact' | 'control';
  active?: boolean;
  disabled?: boolean;
  full?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const control = size === 'control';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.pill,
        control ? styles.control : styles.compact,
        { backgroundColor: active ? theme.pillActive : theme.pill },
        full && styles.full,
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[control ? styles.textControl : styles.textCompact, { color: active ? theme.pillActiveText : theme.pillText }]}>
        {name ? <Text style={styles.name}>{name}</Text> : null}
        {children}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 999, borderCurve: 'continuous' },
  compact: { minHeight: 31, gap: 6, paddingVertical: 7, paddingHorizontal: 14 },
  control: { height: 40, paddingHorizontal: 16 },
  full: { alignSelf: 'stretch' },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.7 },
  textCompact: { fontSize: 14, fontWeight: '600' },
  textControl: { fontSize: 16, fontWeight: '600' },
  name: { fontWeight: '400' },
});
