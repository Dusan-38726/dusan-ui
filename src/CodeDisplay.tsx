import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Text } from './Text';
import { useTheme } from './theme';
import { parts } from './tokens';

// A short code shown large and spaced out so it can be read aloud or typed: an invite code, a join code,
// a pairing code. Monospace, 22pt, with room between the letters. `code` is what to show, and
// `placeholder` stands in while there is none (six dashes by default). `actions` is anything beside it,
// such as a copy button and a new-code button, in a row with the same 12pt gap. The code stays on ONE line: if
// it and its actions do not fit, it shrinks (down to 80%) instead of wrapping, so a longer code beside two
// icons, or a narrow phone, never breaks it in two.
export function CodeDisplay({
  code,
  placeholder = '------',
  actions,
  style,
}: {
  code?: string | null;
  placeholder?: string;
  actions?: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  return (
    <View style={[styles.row, style]}>
      <Text
        selectable
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}
        accessibilityLabel={code ? `Code ${code.split('').join(' ')}` : 'No code yet'}
        style={{
          color: theme.foreground,
          fontSize: parts.codeDisplay.fontSize,
          letterSpacing: parts.codeDisplay.letterSpacing,
          fontFamily: 'monospace',
          flexShrink: 1,
        }}
      >
        {code || placeholder}
      </Text>
      {actions}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: parts.codeDisplay.gap },
});
