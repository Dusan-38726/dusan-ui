import type { ReactNode } from 'react';
import { StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { InputContainer } from './InputContainer';
import { useTheme } from './theme';

// The box that opens a picker (a date, a time, a length, a choice from a list): an `InputContainer` that is a
// button, so it is the same outlined box as `Input`. Named after shadcn/ui's SelectTrigger. Give it the chosen
// `value` as text; with none it shows `placeholder` in gray. Or pass `children` to draw the inside yourself.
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
    <InputContainer onPress={onPress} disabled={disabled} accessibilityLabel={accessibilityLabel} style={containerStyle}>
      {children ?? (
        <Text numberOfLines={1} style={[styles.text, { color: empty ? theme.mutedForeground : theme.foreground }]}>
          {empty ? placeholder : value}
        </Text>
      )}
    </InputContainer>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: 16 },
});
