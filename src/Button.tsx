import type { ComponentType } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import type { LucideProps } from 'lucide-react-native';
import { Icon } from './Icon';
import { useTheme } from './theme';
import { size as sizes } from './tokens';

// A button that does something: Save, Cancel, Add an instrument. (Pills that choose or filter are
// FilterPill.) Named after shadcn/ui's Button: `variant` is
//   'default'      the one main action on a screen (filled with the theme's primary color)
//   'secondary'    a raised pill
//   'outline'      the same shape outlined
//   'ghost'        text only, no pill: "Start from $0"
//   'destructive'  filled red with white text, for the action that deletes something (Delete my account)
//   'link'         text only, underlined, as wide as its words: "Search instead" beside a field or a button
// `danger` makes a 'ghost' or 'outline' button red (the red text link "Delete Event", an outlined Delete).
// `size`: 'default' is 48pt with 16pt text, for every action including the one at the foot of a drawer;
// 'md' is 40pt with the same 16pt text, for a button in a row beside a label (Share link, Google and Apple, Edit
// email), as tall as a round glass button; 'sm' is 31pt with 14pt text. `full` stretches it across its row.
// `icon` (a Lucide component, like DropdownMenuItem's and Toast's) is drawn before the label, 8 from it, in the label's color:
// 18pt on a 'default' button and 16pt on a 'sm' one. Without it the button is drawn as it always was.
export function Button({
  label,
  icon,
  variant = 'default',
  size = 'default',
  danger,
  disabled,
  full,
  onPress,
  style,
}: {
  label: string;
  icon?: ComponentType<LucideProps>;
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
  size?: 'default' | 'md' | 'sm';
  danger?: boolean;
  disabled?: boolean;
  full?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const fill =
    variant === 'default' ? theme.primary : variant === 'secondary' ? theme.secondary : variant === 'destructive' ? theme.destructive : 'transparent';
  const text =
    variant === 'default'
      ? theme.primaryForeground
      : variant === 'secondary'
        ? theme.secondaryForeground
        : variant === 'destructive'
          ? '#FFFFFF'
          : theme.foreground;
  const color = danger && (variant === 'ghost' || variant === 'outline') ? theme.destructive : text;
  const link = variant === 'link';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={link ? 8 : undefined}
      accessibilityRole={link ? 'link' : 'button'}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        link ? styles.link : [styles.button, size === 'sm' ? styles.sm : size === 'md' ? styles.md : styles.regular],
        { backgroundColor: fill },
        variant === 'outline' && { borderWidth: 1, borderColor: danger ? theme.destructive : theme.primary },
        full && styles.full,
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      {icon ? (
        <View style={styles.withIcon}>
          <Icon as={icon} size={size === 'sm' ? 16 : sizes.controlIcon} color={color} />
          <Text style={[size === 'sm' ? styles.textSmall : styles.text, { color }, link && styles.underline]}>{label}</Text>
        </View>
      ) : (
        <Text style={[size === 'sm' ? styles.textSmall : styles.text, { color }, link && styles.underline]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', justifyContent: 'center', borderRadius: 999, borderCurve: 'continuous' },
  regular: { height: sizes.action, paddingHorizontal: 16 },
  md: { height: sizes.control, paddingHorizontal: 16 },
  sm: { minHeight: 31, paddingVertical: 7, paddingHorizontal: 14 },
  link: { alignSelf: 'flex-start' },
  underline: { textDecorationLine: 'underline' },
  withIcon: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  full: { alignSelf: 'stretch' },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.7 },
  text: { fontSize: 16, fontWeight: '600' },
  textSmall: { fontSize: 14, fontWeight: '600' },
});
