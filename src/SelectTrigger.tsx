import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from './theme';

// The box that opens a picker (a date, a time, a length, a choice from a list): the same outlined box as
// `Input`, but a button. Named after shadcn/ui's SelectTrigger. Give it the chosen `value` as text; with
// none it shows `placeholder` in gray. Or pass `children` to draw the inside yourself.
export function SelectTrigger({
  value,
  placeholder,
  onPress,
  disabled,
  containerStyle,
  children,
  accessibilityLabel,
}: {
  value?: string | null;
  placeholder?: string;
  onPress: () => void;
  disabled?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  children?: ReactNode;
  accessibilityLabel?: string;
}) {
  const theme = useTheme();
  const empty = value == null || value === '';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={[styles.box, { borderColor: theme.input }, disabled && styles.disabled, containerStyle]}
    >
      {children ?? (
        <Text numberOfLines={1} style={[styles.text, { color: empty ? theme.mutedForeground : theme.foreground }]}>
          {empty ? placeholder : value}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: { borderWidth: 1, borderRadius: 8, borderCurve: 'continuous', padding: 12 },
  text: { fontSize: 16 },
  disabled: { opacity: 0.5 },
});
