import type { ComponentRef, ReactNode, Ref } from 'react';
import { StyleSheet, Text, TextInput, View, type StyleProp, type TextInputProps, type ViewStyle } from 'react-native';
import { parts } from './tokens';
import { useTheme } from './theme';

// A text field: a 1pt outline with an 8pt corner and 16pt text. Named after shadcn/ui's Input. Takes
// everything a TextInput takes. `suffix` is a small gray note inside the right end, such as a
// character count ("5/20"); `prefix` is a gray mark before the text ("$"). The field has no fill, so it looks the
// same on a screen, a card or a drawer.
export function Input({
  prefix,
  suffix,
  containerStyle,
  style,
  ...props
}: TextInputProps & { prefix?: ReactNode; suffix?: ReactNode; containerStyle?: StyleProp<ViewStyle>; ref?: Ref<ComponentRef<typeof TextInput>> }) {
  const theme = useTheme();
  return (
    <View style={[styles.box, { borderColor: theme.input }, containerStyle]}>
      {prefix != null ? <Text style={[styles.prefix, { color: theme.mutedForeground }]}>{prefix}</Text> : null}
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
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: parts.inputBox.line, borderRadius: parts.inputBox.radius, borderCurve: 'continuous', paddingHorizontal: parts.inputBox.padding },
  text: { flex: 1, fontSize: 16, paddingVertical: parts.inputBox.padding },
  prefix: { fontSize: 16, marginRight: -6 }, // 4pt between the mark and the text (the gap is 10)
  suffix: { fontSize: 13 },
});
