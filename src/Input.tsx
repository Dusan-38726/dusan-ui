import type { ReactNode } from 'react';
import { StyleSheet, Text, TextInput, View, type StyleProp, type TextInputProps, type ViewStyle } from 'react-native';
import { useTheme } from './theme';

// A text field: a 1pt outline with an 8pt corner and 16pt text. Named after shadcn/ui's Input. Takes
// everything a TextInput takes. `suffix` is a small gray note inside the right end, such as a
// character count ("5/20"). The field has no fill, so it looks the same on a screen, a card or a drawer.
export function Input({
  suffix,
  containerStyle,
  style,
  ...props
}: TextInputProps & { suffix?: ReactNode; containerStyle?: StyleProp<ViewStyle> }) {
  const theme = useTheme();
  return (
    <View style={[styles.box, { borderColor: theme.input }, containerStyle]}>
      <TextInput
        placeholderTextColor={theme.mutedForeground}
        {...props}
        style={[styles.text, { color: theme.foreground }, style]}
      />
      {suffix != null ? <Text style={[styles.suffix, { color: theme.mutedForeground }]}>{suffix}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderRadius: 8, borderCurve: 'continuous', paddingHorizontal: 12 },
  text: { flex: 1, fontSize: 16, paddingVertical: 12 },
  suffix: { fontSize: 13 },
});
