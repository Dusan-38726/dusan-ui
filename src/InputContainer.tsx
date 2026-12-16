import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { parts } from './tokens';
import { useTheme } from './theme';

// A card that looks like a text field: the same 1pt outline, 8pt corner and 12pt padding as an `Input`, with
// no fill, so it sits among the other fields of a form or a drawer. Put anything in it (a `SelectedField`, an
// `ImageUpload`, a line of text). Give `onPress` to make the whole box a button (an empty place field that
// opens its search drawer). `accessibilityLabel` words it for the screen reader when it is a button.
export function InputContainer({
  children,
  onPress,
  accessibilityLabel,
  style,
}: {
  children: ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const box = [styles.box, { borderColor: theme.input }, style];
  if (!onPress) return <View style={box}>{children}</View>;
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={accessibilityLabel} style={({ pressed }) => [box, pressed && styles.pressed]}>
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: { borderWidth: parts.inputBox.line, borderRadius: parts.inputBox.radius, borderCurve: 'continuous', padding: parts.inputBox.padding },
  pressed: { opacity: 0.7 },
});
